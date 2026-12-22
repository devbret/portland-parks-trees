import { DEFAULT_CENTER, DEFAULT_ZOOM } from "./constants.js";
import { countPill, el } from "./dom.js";
import { isValidLatLon, toNumber } from "./utils.js";
import { state } from "./state.js";

export const map = L.map("map", { preferCanvas: true }).setView(
  DEFAULT_CENTER,
  DEFAULT_ZOOM,
);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

let heatLayer = null;

export function rebuildHeatLayer() {
  if (heatLayer) {
    map.removeLayer(heatLayer);
    heatLayer = null;
  }

  const radius = Math.max(5, Math.min(80, Number(el("radius").value) || 22));
  const blur = Math.max(0, Math.min(60, Number(el("blur").value) || 18));
  const maxZoom = Math.max(1, Math.min(20, Number(el("maxZoom").value) || 16));

  const points = [];
  const latlngs = [];

  for (const t of state.filteredTrees) {
    const lat = toNumber(t.lat);
    const lon = toNumber(t.lon);
    if (!isValidLatLon(lat, lon)) continue;

    points.push([lat, lon, 1]);
    latlngs.push([lat, lon]);
  }

  if (points.length === 0) {
    countPill.textContent = `0 / ${state.allTrees.length.toLocaleString()}`;
    window.__filteredBounds = null;
    return;
  }

  heatLayer = L.heatLayer(points, { radius, blur, maxZoom }).addTo(map);

  countPill.textContent = `${points.length.toLocaleString()} / ${state.allTrees.length.toLocaleString()}`;
  window.__filteredBounds = L.latLngBounds(latlngs);
}
