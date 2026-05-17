#!/usr/bin/env python3
"""
Extract Bluebook rules into rules.json and examples.json.

rules.json   — recursive RuleJSON tree (rule text only, no examples)
examples.json — parallel tree (examples only, as flat lists of raw HTML strings)
"""

import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup, Tag

RULES_DIR = Path(__file__).parent / "rules"
OUT_DIR   = Path(__file__).parent


# ── element classification ────────────────────────────────────────────────────

def _cls(el):
    return set(el.get("class", []))

def is_text_block(el):
    c = _cls(el)
    return "text" in c and "inline-block" in c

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


def to_examples_json(node):
    return {
        "id": node["id"],
        "name": node["name"],
        "examples": node["_examples"],
        "subdivisions": [to_examples_json(c) for c in node["subdivisions"]],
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
            current_node()["_examples"].append(str(el))

        elif is_table_wrapper(el):
            if table_is_example(el):
                current_node()["_examples"].append(str(el))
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
                root["_examples"].append(str(el))
            elif is_table_wrapper(el):
                if table_is_example(el):
                    root["_examples"].append(str(el))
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

    rules_json    = [to_rule_json(n)    for n in all_nodes]
    examples_json = [to_examples_json(n) for n in all_nodes]

    rules_path    = OUT_DIR / "rules.json"
    examples_path = OUT_DIR / "examples.json"

    with open(rules_path, "w", encoding="utf-8") as f:
        json.dump(rules_json, f, indent=2, ensure_ascii=False)

    with open(examples_path, "w", encoding="utf-8") as f:
        json.dump(examples_json, f, indent=2, ensure_ascii=False)

    # Summary
    print(f"rules.json    → {rules_path}")
    print(f"examples.json → {examples_path}")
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
