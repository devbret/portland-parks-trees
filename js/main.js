import { CATEGORICAL_FIELDS, DATA_URL, NUMERIC_FIELDS } from "./constants.js";
import { countPill, el, statusEl } from "./dom.js";
import { map, rebuildHeatLayer } from "./map.js";
import { applyFiltersAndRender } from "./filters.js";
import {
  buildCategoricalControlsFromData,
  buildNumericRangeControls,
  computeNumericStats,
  resetAllFilters,
} from "./controls.js";
import { state } from "./state.js";
import {
  computeYearBounds,
  debounce,
  escapeHtml,
  isValidLatLon,
  toNumber,
} from "./utils.js";

async function loadTrees() {
  try {
    const res = await fetch(DATA_URL, { cache: "no-store" });
    if (!res.ok)
      throw new Error(`Failed to fetch ${DATA_URL} (HTTP ${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data))
      throw new Error("Expected JSON array of tree objects.");

    const cleaned = [];
    const latlngs = [];
    for (const t of data) {
      const lat = toNumber(t.lat);
      const lon = toNumber(t.lon);
      if (!isValidLatLon(lat, lon)) continue;
      cleaned.push(t);
      latlngs.push([lat, lon]);
    }
    if (cleaned.length === 0)
      throw new Error("No valid points found (missing numeric lat/lon).");

    state.allTrees = cleaned;
    state.filteredTrees = cleaned;

    map.fitBounds(L.latLngBounds(latlngs), { padding: [30, 30] });

    computeNumericStats(state.allTrees);
    buildNumericRangeControls();
    buildCategoricalControlsFromData(state.allTrees);

    const { minY, maxY } = computeYearBounds(state.allTrees);
    if (minY !== null) el("YearMin").placeholder = String(minY);
    if (maxY !== null) el("YearMax").placeholder = String(maxY);

    for (const field of CATEGORICAL_FIELDS) {
      const s = el(field);
      if (s) s.addEventListener("change", applyFiltersAndRender);
    }

    const debounced = debounce(applyFiltersAndRender, 150);

    for (const field of NUMERIC_FIELDS) {
      el(`${field}_min`)?.addEventListener("input", debounced);
      el(`${field}_max`)?.addEventListener("input", debounced);
    }
    el("YearMin").addEventListener("input", debounced);
    el("YearMax").addEventListener("input", debounced);

    el("radius").addEventListener("input", applyFiltersAndRender);
    el("blur").addEventListener("input", applyFiltersAndRender);
    el("maxZoom").addEventListener("input", applyFiltersAndRender);

    el("resetBtn").addEventListener("click", resetAllFilters);
    el("fitBtn").addEventListener("click", () => {
      if (window.__filteredBounds)
        map.fitBounds(window.__filteredBounds, { padding: [30, 30] });
    });

    countPill.textContent = `${state.allTrees.length.toLocaleString()} / ${state.allTrees.length.toLocaleString()}`;

    rebuildHeatLayer();
  } catch (err) {
    console.error(err);
    statusEl.innerHTML = `<span class="error">Error:</span> ${escapeHtml(
      err.message,
    )}`;
  }
}

loadTrees();
