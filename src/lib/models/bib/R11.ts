/**
 * Claude-Biber — R11 types
 *
 * Constitutions: @constitution and its R11-only compound type.
 */

import type {
  CrossCuttingFields,
  Date,
  ProvisionHistory,
} from "./core_types";

// ---------------------------------------------------------------------------
// R11-only compound types
// ---------------------------------------------------------------------------

export interface ConstitutionDatabaseSource {
  publisher?: string;
  database_name: string;
  database_currency: string;
}

// ---------------------------------------------------------------------------
// Entry type
// ---------------------------------------------------------------------------

export interface ConstitutionEntry extends CrossCuttingFields {
  type: "constitution";
  /**
   * Abbreviated per T10 for governmental entities; per T6 for
   * nongovernmental; full name for tribal nations.
   */
  jurisdiction: string;
  /** true triggers T6 abbreviation rather than T10. */
  nongovernmental?: boolean;
  in_force: boolean;
  /** Mandatory when in_force = false. */
  adoption_year?: Date;
  provision_year?: Date;
  database_source?: ConstitutionDatabaseSource;
  provision_histories?: ProvisionHistory[];
}
