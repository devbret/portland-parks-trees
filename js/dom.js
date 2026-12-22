export const el = (id) => document.getElementById(id);

export const statusEl = document.getElementById("status");
export const countPill = document.getElementById("countPill");
export const numericRangesHost = document.getElementById("numericRanges");

export function getSelectedValues(selectEl) {
  return Array.from(selectEl.selectedOptions).map((o) => o.value);
}

export function setAllSelected(selectEl, selected) {
  for (const opt of selectEl.options) opt.selected = selected;
}
