import { CATEGORICAL_FIELDS, NUMERIC_FIELDS } from "./constants.js";
import { el, numericRangesHost, setAllSelected } from "./dom.js";
import { applyFiltersAndRender } from "./filters.js";
import { state } from "./state.js";
import { escapeHtml, prettyLabel, toNumber, uniqueSorted } from "./utils.js";

export function populateSelect(selectEl, values) {
  selectEl.innerHTML = "";
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = String(v);
    opt.textContent = String(v);
    selectEl.appendChild(opt);
  }
}

export function buildCategoricalControlsFromData(data) {
  for (const field of CATEGORICAL_FIELDS) {
    const selectEl = el(field);
    if (!selectEl) continue;

    const vals = data
      .map((t) => t[field])
      .filter((v) => v !== null && v !== undefined && String(v).trim() !== "");
    populateSelect(selectEl, uniqueSorted(vals));
  }
}

export function computeNumericStats(data) {
  for (const field of NUMERIC_FIELDS) {
    let min = Infinity,
      max = -Infinity,
      seen = 0;
    for (const t of data) {
      const v = toNumber(t[field]);
      if (v === null) continue;
      seen++;
      if (v < min) min = v;
      if (v > max) max = v;
    }
    state.numericStats[field] = seen
      ? { min: Number(min.toFixed(3)), max: Number(max.toFixed(3)) }
      : { min: null, max: null };
  }
}

export function buildNumericRangeControls() {
  numericRangesHost.innerHTML = "";

  for (const field of NUMERIC_FIELDS) {
    const stats = state.numericStats[field] || { min: null, max: null };

    const wrap = document.createElement("div");
    wrap.className = "group";
    wrap.style.margin = "10px 0 0 0";
    wrap.style.padding = "10px";
    wrap.style.background = "rgba(255,255,255,0.65)";

    const hdr = document.createElement("div");
    hdr.className = "inline";
    hdr.innerHTML = `
          <div style="font-weight:700;font-size:12px;color:#111;">${escapeHtml(
            prettyLabel(field),
          )}</div>
          <div class="pill">${stats.min ?? "?"} – ${stats.max ?? "?"}</div>
        `;
    wrap.appendChild(hdr);

    const grid = document.createElement("div");
    grid.className = "rangeGrid";
    grid.innerHTML = `
          <div>
            <label for="${field}_min">Min</label>
            <input id="${field}_min" type="number" step="any" placeholder="(no min)">
          </div>
          <div>
            <label for="${field}_max">Max</label>
            <input id="${field}_max" type="number" step="any" placeholder="(no max)">
          </div>
        `;
    wrap.appendChild(grid);

    numericRangesHost.appendChild(wrap);
  }
}

export function resetAllFilters() {
  for (const field of CATEGORICAL_FIELDS) {
    const s = el(field);
    if (s) setAllSelected(s, false);
  }

  el("YearMin").value = "";
  el("YearMax").value = "";

  for (const field of NUMERIC_FIELDS) {
    const a = el(`${field}_min`);
    const b = el(`${field}_max`);
    if (a) a.value = "";
    if (b) b.value = "";
  }

  el("radius").value = 22;
  el("blur").value = 18;
  el("maxZoom").value = 16;

  applyFiltersAndRender();
}
