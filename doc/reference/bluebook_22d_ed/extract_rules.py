#!/usr/bin/env python3
"""
Extract Bluebook rules into rules.json and examples.json.

rules.json   — recursive RuleJSON tree (rule text only, no examples)
examples.json — parallel tree of example objects:
    { id, html, polarity, marker?, label?, paired_with?,
      entry_types?, fields?, rendering_only?, mapping_confidence?, mapping_notes? }

Example HTML is de-cluttered to a minimal vocabulary:
    <p> <i> <b> <u> <s> <br/> <sup> <a href> <span class="small-caps">
    <table>/<tr>/<th>/<td> (only for tables kept intact)

Schema mappings are merged from two regeneration-safe sidecars when present:
    schema_crosswalk.json     — rule-subdivision id → entry_types/fields
    example_annotations.json  — example id → per-example overrides

Inferred negative/marker pairings and cleaning anomalies are written to
cleaning_review.log for manual audit.
"""

import os
import re
import html as html_mod
import json
from pathlib import Path
from bs4 import BeautifulSoup, Tag, NavigableString, Comment

RULES_DIR = Path(__file__).parent / "rules"
OUT_DIR   = Path(__file__).parent

CROSSWALK_PATH   = OUT_DIR / "schema_crosswalk.json"
ANNOTATIONS_PATH = OUT_DIR / "example_annotations.json"
REVIEW_LOG_PATH  = OUT_DIR / "cleaning_review.log"

REVIEW_LOG = []


# ── element classification ────────────────────────────────────────────────────

def _cls(el):
    return set(el.get("class", []))

def is_text_block(el):
    # Rule text appears both as "text inline-block" and "text inline" divs;
    # the latter variant carries inline continuations of a rule's prose
    # (e.g., the R10.2.1(f) "State of"/"Commonwealth of" clause).
    c = _cls(el)
    return "text" in c and ("inline-block" in c or "inline" in c)

def is_example(el):
    return "example" in _cls(el)

def is_table_wrapper(el):
    return "table-wrapper" in _cls(el)

def table_is_example(el):
    """Heuristic: rows using condensed font → citation-style example table."""
    for row in el.find_all("tr"):
        if "font-condensed" in " ".join(row.get("class", [])):
            return True
    # colored-text labels (Citation / Text column headers) also indicate examples
    if el.find(class_=lambda c: c and "colored-text" in c):
        return True
    return False


# ── example cleaning ──────────────────────────────────────────────────────────

PARA_SEP = "\x00P\x00"   # internal paragraph-boundary token, never in output

def _render_text(s):
    return html_mod.escape(re.sub(r"\s+", " ", s), quote=False)


def _render_inline(el, in_small_caps=False, in_italic=False):
    """Render a node to the retained HTML vocabulary. Nested <p> boundaries
    are emitted as PARA_SEP tokens and resolved by _to_paragraphs()."""
    if isinstance(el, Comment):
        return ""
    if isinstance(el, NavigableString):
        return _render_text(str(el))
    if not isinstance(el, Tag):
        return ""

    def children(sc=in_small_caps, it=in_italic):
        return "".join(_render_inline(c, sc, it) for c in el.children)

    def italic():
        if in_italic:                  # collapse nested italics
            return children()
        inner = children(it=True)
        return f"<i>{inner}</i>" if inner.strip() else inner

    c = _cls(el)
    name = el.name

    if name in ("em", "i"):
        return italic()
    if name in ("strong", "b"):
        inner = children()
        return f"<b>{inner}</b>" if inner.strip() else inner
    if name == "u":
        return f"<u>{children()}</u>"
    if name == "s":
        return f"<s>{children()}</s>"
    if name == "br":
        return "<br/>"
    if name == "a":
        href = el.get("href", "")
        return f'<a href="{html_mod.escape(href)}">{children()}</a>'
    if name == "img":
        src = el.get("src", "")
        # dot.GIF images are spacers inside spaced ellipses (". . . .")
        if "dot" in src.lower():
            return " "
        return f'<img src="{html_mod.escape(src)}"/>'
    if name == "p":
        return PARA_SEP + children() + PARA_SEP
    if name == "span":
        if "small-caps" in c:
            if in_small_caps:          # collapse nested small-caps spans
                return children()
            inner = children(True)
            return (f'<span class="small-caps">{inner}</span>'
                    if inner.strip() else inner)
        if "italic" in c:
            return italic()
        if "font-bold" in c:
            inner = children()
            return f"<b>{inner}</b>" if inner.strip() else inner
        if "align-top" in c and any(cl.startswith("text-xxx") for cl in c):
            return f"<sup>{children()}</sup>"
        return children()              # layout span → unwrap

    return children()                  # div, figure, anything else → unwrap


def _to_paragraphs(rendered):
    """Resolve PARA_SEP tokens into clean <p>…</p> paragraphs."""
    paras = []
    for part in rendered.split(PARA_SEP):
        part = part.strip()
        part = re.sub(r"^(?:<br/>\s*)+", "", part)   # strip leading/trailing brs
        part = re.sub(r"(?:\s*<br/>)+$", "", part)
        part = re.sub(r"\s+", " ", part).strip()
        if part:
            paras.append(f"<p>{part}</p>")
    return "".join(paras)


def _extract_marker(soup):
    """Pop the Not:/But:/becomes:/… marker span; return (polarity, marker)."""
    polarity, marker = "positive", None
    for cls, pol in (("text-red-100", "negative"), ("text-blue-200", "positive")):
        span = soup.find("span", class_=cls)
        if span:
            marker = span.get_text(" ", strip=True) or None
            polarity = pol if cls == "text-blue-200" else "negative"
            span.decompose()
            break
    return polarity, marker


def _row_cells(tr):
    return [cell for cell in tr.find_all(["th", "td"], recursive=False)]


def _is_nav_table(table):
    """Tables whose value cells are just internal rule links are navigation
    aids (e.g. R10 'Main Elements'), not citation examples — keep intact."""
    link_cells = total = 0
    for tr in table.find_all("tr"):
        cells = _row_cells(tr)
        if len(cells) != 2:
            continue
        text = cells[1].get_text(" ", strip=True)
        if not text:
            continue
        total += 1
        a = cells[1].find("a")
        if a and a.get("href", "").startswith("/bluebook") \
             and a.get_text(" ", strip=True) == text:
            link_cells += 1
    return total > 0 and link_cells / total >= 0.5


def _clean_table_example(wrapper, ex_id, rule_id):
    """Decompose a label+content table into per-row example objects, or keep
    the whole table intact (cleaned) when decomposition doesn't apply."""
    table = wrapper.find("table")
    rows = [(tr, _row_cells(tr)) for tr in table.find_all("tr")]
    decomposable = (
        not _is_nav_table(table)
        and rows
        and all(len(cells) == 2 for _, cells in rows)
    )

    if decomposable:
        out, r = [], 0
        for tr, cells in rows:
            label_html   = _to_paragraphs(_render_inline(cells[0]))
            content_html = _to_paragraphs(_render_inline(cells[1]))
            label_text = re.sub(r"<[^>]+>", "", label_html).strip()
            if not content_html:
                if label_text:
                    REVIEW_LOG.append(
                        f"TABLE   {rule_id} {ex_id}: header-ish row skipped: {label_text!r}")
                continue
            r += 1
            out.append({
                "id": f"{ex_id}#r{r}",
                "html": content_html,
                "polarity": "positive",
                "label": label_text or None,
            })
        if out:
            return out
        REVIEW_LOG.append(f"TABLE   {rule_id} {ex_id}: decomposition empty, kept intact")

    # Keep intact: rebuild a bare table (no <p> wrapping inside cells)
    parts = []
    for tr, cells in rows:
        cell_html = ""
        for cell in cells:
            inner = _render_inline(cell).replace(PARA_SEP, " ")
            inner = re.sub(r"\s+", " ", inner).strip()
            cell_html += f"<{cell.name}>{inner}</{cell.name}>"
        parts.append(f"<tr>{cell_html}</tr>")
    if not decomposable and not _is_nav_table(table):
        REVIEW_LOG.append(f"TABLE   {rule_id} {ex_id}: irregular shape, kept intact")
    return [{
        "id": ex_id,
        "html": f"<table>{''.join(parts)}</table>",
        "polarity": "positive",
        "label": None,
    }]


def clean_example(el, rule_id):
    """Convert a raw example/table-wrapper element into a list of clean
    example objects (a decomposed table yields one object per row)."""
    import hashlib
    ex_id = el.get("id") or \
        f"noid-{rule_id}-{hashlib.md5(str(el).encode()).hexdigest()[:8]}"
    if not el.get("id"):
        REVIEW_LOG.append(f"NOID    {rule_id}: example without source id, synthesized {ex_id}")

    soup = BeautifulSoup(str(el), "html.parser")
    root = soup.find(True)

    if soup.find("table") is not None:
        return _clean_table_example(root, ex_id, rule_id)

    polarity, marker = _extract_marker(soup)
    body = _to_paragraphs(_render_inline(root))

    # Marker rendered as plain text rather than a marker span → flag it
    plain = re.sub(r"<[^>]+>", "", body)
    if marker is None and re.match(r"^(Not|But|But also|Thus|becomes|or):", plain):
        REVIEW_LOG.append(f"PREFIX  {rule_id} {ex_id}: unmarked textual prefix: {plain[:60]!r}")

    if not plain.strip():
        REVIEW_LOG.append(f"EMPTY   {rule_id} {ex_id}: example cleaned to nothing")

    return [{
        "id": ex_id,
        "html": body,
        "polarity": polarity,
        "marker": marker,
        "label": None,
    }]


def transfer_orphan_markers(node):
    """The source HTML sometimes puts a Not:/But: marker in its own empty
    example div, with the content in the next div. Move the marker (and its
    polarity) onto the following example and drop the empty shell."""
    exs = node["_examples"]
    kept = []
    for i, ex in enumerate(exs):
        if ex.get("marker") and not ex["html"].strip():
            nxt = exs[i + 1] if i + 1 < len(exs) else None
            if nxt is not None and not nxt.get("marker"):
                nxt["marker"]   = ex["marker"]
                nxt["polarity"] = ex["polarity"]
                REVIEW_LOG.append(
                    f"XFER    {node['id']}: orphan marker {ex['marker']!r} "
                    f"moved {ex['id']} → {nxt['id']}")
            else:
                REVIEW_LOG.append(
                    f"ORPHAN  {node['id']}: empty marker example {ex['id']} "
                    f"({ex['marker']!r}) has no unmarked successor — dropped")
            continue
        kept.append(ex)
    node["_examples"] = kept
    for child in node["subdivisions"]:
        transfer_orphan_markers(child)


def pair_examples(node):
    """Within each subdivision, pair marked examples (Not:/But:/becomes:/…)
    with the nearest preceding unmarked positive example."""
    last_unmarked = None
    for ex in node["_examples"]:
        if ex.get("marker"):
            if last_unmarked is not None:
                ex["paired_with"] = last_unmarked["id"]
                REVIEW_LOG.append(
                    f"PAIR    {node['id']}: {ex['id']} ({ex['marker']!r}) → {last_unmarked['id']}")
            else:
                REVIEW_LOG.append(
                    f"NOPAIR  {node['id']}: {ex['id']} ({ex['marker']!r}) has no preceding "
                    f"unmarked example")
        else:
            last_unmarked = ex
    for child in node["subdivisions"]:
        pair_examples(child)


# ── heading parsers ───────────────────────────────────────────────────────────

def parse_h1(el):
    """Return (rule_id, name) from an h1 element."""
    spans = [s for s in el.find_all("span", recursive=False)
             if "text-blue-575" not in " ".join(s.get("class", []))]
    num  = spans[0].get_text(strip=True) if len(spans) > 0 else ""
    name = spans[1].get_text(strip=True) if len(spans) > 1 else ""

    if not num:
        text = el.get_text(" ", strip=True)
        m = re.match(r"^([\d.]+)\s+(.+?)(?:\s*\(p)", text)
        if m:
            num, name = m.group(1), m.group(2).strip()

    rule_id = f"R{num.rstrip('.')}" if num else "R?"
    return rule_id, name


def parse_h2(el):
    """Return (rule_id, name) from an h2 element like '10.2.1 – General Rules'."""
    text = el.get_text(" ", strip=True)
    m = re.match(r"^([\d.]+)\s*[–\-]\s*(.+)$", text)
    if m:
        return f"R{m.group(1).rstrip('.')}", m.group(2).strip()
    # Fallback: numbered without dash
    m = re.match(r"^([\d.]+)\s+(.+)$", text)
    if m:
        return f"R{m.group(1).rstrip('.')}", m.group(2).strip()
    return None, text


def parse_sub_heading(el, parent_id):
    """Return (qualified_id, name) from an h3/h4 like '(a) Actions and parties.'"""
    text = el.get_text(" ", strip=True)
    m = re.match(r"^(\([^)]+\))\s*(.+)$", text)
    if m:
        sub  = m.group(1)
        name = m.group(2).strip().rstrip(".")
        return f"{parent_id}{sub}", name
    return f"{parent_id}?", text


# ── node helpers ──────────────────────────────────────────────────────────────

def make_node(node_id, name):
    return {"id": node_id, "name": name,
            "_text": "", "_examples": [], "subdivisions": []}


def to_rule_json(node):
    return {
        "id": node["id"],
        "name": node["name"],
        "rule_text": {
            "text": node["_text"],
            "subdivisions": [to_rule_json(c) for c in node["subdivisions"]],
        },
    }


def to_examples_json(node, crosswalk=None, annotations=None, inherited=None):
    """Emit the examples tree, merging schema mappings: the subdivision's
    crosswalk entry (or the nearest ancestor's) supplies defaults, and
    per-example annotation sidecar entries override them."""
    crosswalk   = crosswalk or {}
    annotations = annotations or {}
    mapping = crosswalk.get(node["id"], inherited)

    examples = []
    for ex in node["_examples"]:
        out = {k: v for k, v in ex.items() if v is not None}
        if mapping:
            out.setdefault("entry_types", mapping.get("entry_types"))
            out.setdefault("fields", mapping.get("fields"))
            out.setdefault("rendering_only", mapping.get("rendering_only", False))
            out.setdefault("mapping_confidence", mapping.get("confidence", "high"))
            if mapping.get("notes"):
                out.setdefault("mapping_notes", mapping["notes"])
        override = annotations.get(ex["id"])
        if override:
            out.update({k: v for k, v in override.items()})
        examples.append({k: v for k, v in out.items() if v is not None})

    return {
        "id": node["id"],
        "name": node["name"],
        "examples": examples,
        "subdivisions": [to_examples_json(c, crosswalk, annotations, mapping)
                         for c in node["subdivisions"]],
    }


# ── content sequence extractor ────────────────────────────────────────────────

def get_content_sequence(soup):
    """
    Walk the document and return structural elements in order:
      - h2, h3, h4 headings
      - top-level text / example / table-wrapper divs
    Content divs are de-nested: once a content div is captured its
    descendants are not visited again.
    """
    result  = []
    visited = set()

    def walk(el):
        if not isinstance(el, Tag) or id(el) in visited:
            return
        visited.add(id(el))

        if el.name in ("h2", "h3", "h4"):
            result.append(el)
            return  # don't recurse into headings

        if el.name == "div":
            if is_text_block(el) or is_example(el) or is_table_wrapper(el):
                result.append(el)
                for desc in el.descendants:
                    if isinstance(desc, Tag):
                        visited.add(id(desc))
                return  # captured whole subtree

        for child in el.children:
            if isinstance(child, Tag):
                walk(child)

    body = soup.find("body") or soup
    for child in body.children:
        if isinstance(child, Tag):
            walk(child)

    return result


# ── tree builder ──────────────────────────────────────────────────────────────

def build_subtree(elements, root_id, root_name):
    """
    Convert a flat element sequence into a nested node tree.
    Stack entries: (level, node)  where level 0=root, 1=h2, 2=h3, 3=h4.
    """
    root  = make_node(root_id, root_name)
    stack = [(0, root)]

    def flush_to_level(target_level):
        while len(stack) > 1 and stack[-1][0] >= target_level:
            _, child = stack.pop()
            stack[-1][1]["subdivisions"].append(child)

    def current_node():
        return stack[-1][1]

    for el in elements:
        tag = el.name

        if tag == "h2":
            node_id, name = parse_h2(el)
            if node_id is None:
                node_id = f"{root_id}?"
            flush_to_level(1)          # pop back to root
            stack.append((1, make_node(node_id, name)))

        elif tag == "h3":
            flush_to_level(2)          # pop back to h2 (or root) first
            parent_id = current_node()["id"]
            node_id, name = parse_sub_heading(el, parent_id)
            stack.append((2, make_node(node_id, name)))

        elif tag == "h4":
            flush_to_level(3)          # pop back to h3 (or h2/root) first
            parent_id = current_node()["id"]
            node_id, name = parse_sub_heading(el, parent_id)
            stack.append((3, make_node(node_id, name)))

        elif is_text_block(el):
            current_node()["_text"] += str(el)

        elif is_example(el):
            current_node()["_examples"].extend(clean_example(el, current_node()["id"]))

        elif is_table_wrapper(el):
            if table_is_example(el):
                current_node()["_examples"].extend(clean_example(el, current_node()["id"]))
            else:
                current_node()["_text"] += str(el)

    flush_to_level(1)  # flush everything remaining into root
    return root


# ── file processors ───────────────────────────────────────────────────────────

def load_soup(path):
    with open(path, encoding="utf-8") as f:
        return BeautifulSoup(f.read(), "html.parser")


def process_single_file_rule(path):
    soup = load_soup(path)
    h1 = soup.find("h1")
    if not h1:
        return None
    rule_id, name = parse_h1(h1)
    return build_subtree(get_content_sequence(soup), rule_id, name)


def process_directory_rule(dir_path):
    index_path = dir_path / "index.html"
    if not index_path.exists():
        # Derive ID/name from directory name
        m = re.match(r"^(\d+)-(.+)", dir_path.name)
        rule_id   = f"R{m.group(1)}" if m else "R?"
        rule_name = dir_path.name.replace("-", " ").title() if m else dir_path.name
        root = make_node(rule_id, rule_name)
    else:
        soup = load_soup(index_path)
        h1 = soup.find("h1")
        rule_id, rule_name = parse_h1(h1) if h1 else ("R?", dir_path.name)
        root = make_node(rule_id, rule_name)

        # Collect only direct content from the index (no h2/h3/h4 — those live
        # in section files). We walk the sequence but skip heading elements.
        for el in get_content_sequence(soup):
            if el.name in ("h2", "h3", "h4"):
                continue  # section-level structure belongs in section files
            if is_text_block(el):
                root["_text"] += str(el)
            elif is_example(el):
                root["_examples"].extend(clean_example(el, root["id"]))
            elif is_table_wrapper(el):
                if table_is_example(el):
                    root["_examples"].extend(clean_example(el, root["id"]))
                else:
                    root["_text"] += str(el)

    # Parse each section file in numeric order, skip pass* variants
    def section_sort_key(p):
        m = re.match(r"^(\d+)", p.name)
        return int(m.group(1)) if m else 9999

    section_files = sorted(
        [p for p in dir_path.iterdir()
         if p.suffix == ".html"
         and p.name != "index.html"
         and not re.search(r"pass\d*\.html$", p.name)],
        key=section_sort_key,
    )

    for sec_path in section_files:
        soup = load_soup(sec_path)
        h1 = soup.find("h1")
        if not h1:
            continue
        sec_id, sec_name = parse_h1(h1)
        section_node = build_subtree(get_content_sequence(soup), sec_id, sec_name)
        root["subdivisions"].append(section_node)

    return root


# ── main ──────────────────────────────────────────────────────────────────────

def numeric_sort_key(path):
    m = re.match(r"^(\d+)", path.name)
    return int(m.group(1)) if m else 9999


def main():
    entries = sorted(RULES_DIR.iterdir(), key=numeric_sort_key)

    all_nodes = []
    for entry in entries:
        if entry.is_dir():
            node = process_directory_rule(entry)
        elif entry.suffix == ".html":
            node = process_single_file_rule(entry)
        else:
            continue
        if node:
            all_nodes.append(node)

    for node in all_nodes:
        transfer_orphan_markers(node)
        pair_examples(node)

    crosswalk = {}
    if CROSSWALK_PATH.exists():
        with open(CROSSWALK_PATH, encoding="utf-8") as f:
            crosswalk = json.load(f)
    annotations = {}
    if ANNOTATIONS_PATH.exists():
        with open(ANNOTATIONS_PATH, encoding="utf-8") as f:
            annotations = json.load(f)

    rules_json    = [to_rule_json(n)    for n in all_nodes]
    examples_json = [to_examples_json(n, crosswalk, annotations) for n in all_nodes]

    rules_path    = OUT_DIR / "rules.json"
    examples_path = OUT_DIR / "examples.json"

    with open(rules_path, "w", encoding="utf-8") as f:
        json.dump(rules_json, f, indent=2, ensure_ascii=False)

    with open(examples_path, "w", encoding="utf-8") as f:
        json.dump(examples_json, f, indent=2, ensure_ascii=False)

    with open(REVIEW_LOG_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(REVIEW_LOG) + "\n")

    # Summary
    print(f"rules.json    → {rules_path}")
    print(f"examples.json → {examples_path}")
    print(f"review log    → {REVIEW_LOG_PATH} ({len(REVIEW_LOG)} entries)")
    print()
    for node in all_nodes:
        def count_nodes(n):
            return 1 + sum(count_nodes(c) for c in n["subdivisions"])
        def count_examples(n):
            return len(n["_examples"]) + sum(count_examples(c) for c in n["subdivisions"])
        print(f"  {node['id']:8s} {node['name'][:45]:45s} "
              f"nodes={count_nodes(node):3d}  examples={count_examples(node):3d}")


if __name__ == "__main__":
    main()
