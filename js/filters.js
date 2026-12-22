import { CATEGORICAL_FIELDS, NUMERIC_FIELDS } from "./constants.js";
import { el, getSelectedValues } from "./dom.js";
import { rebuildHeatLayer } from "./map.js";
import { state } from "./state.js";
import { inventoryYear, toNumber } from "./utils.js";

export function passesFilters(tree, filters) {
  for (const [field, selected] of Object.entries(filters.categorical)) {
    if (!selected || selected.length === 0) continue;
    const v = tree[field];
    if (v === null || v === undefined || String(v).trim() === "") return false;
    if (!selected.includes(String(v))) return false;
  }

  if (filters.yearMin !== null || filters.yearMax !== null) {
    const y = inventoryYear(tree);
    if (y === null) return false;
    if (filters.yearMin !== null && y < filters.yearMin) return false;
    if (filters.yearMax !== null && y > filters.yearMax) return false;
  }

  for (const [field, { min, max }] of Object.entries(filters.numeric)) {
    if (min === null && max === null) continue;
    const v = toNumber(tree[field]);
    if (v === null) return false;
    if (min !== null && v < min) return false;
    if (max !== null && v > max) return false;
  }

  return true;
}

export function readFilters() {
  const categorical = {};
  for (const field of CATEGORICAL_FIELDS) {
    const s = el(field);
    if (!s) continue;
    const selected = getSelectedValues(s);
    categorical[field] = selected;
  }

  const yearMin = toNumber(el("YearMin").value);
  const yearMax = toNumber(el("YearMax").value);

  const numeric = {};
  for (const field of NUMERIC_FIELDS) {
    numeric[field] = {
      min: toNumber(el(`${field}_min`)?.value),
      max: toNumber(el(`${field}_max`)?.value),
    };
  }

  return { categorical, numeric, yearMin, yearMax };
}

export function applyFiltersAndRender() {
  const filters = readFilters();
  state.filteredTrees = state.allTrees.filter((t) => passesFilters(t, filters));
  rebuildHeatLayer();
}
