export function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function isValidLatLon(lat, lon) {
  return (
    typeof lat === "number" &&
    typeof lon === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lon) <= 180
  );
}

export function prettyLabel(field) {
  const spaced = String(field)
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();

  const KEEP_UPPER = new Set([
    "lb",
    "ft",
    "oz",
    "dbh",
    "id",
    "gps",
    "ns",
    "ew",
  ]);

  return spaced
    .split(" ")
    .map((w) => {
      const lower = w.toLowerCase();
      if (KEEP_UPPER.has(lower)) return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export function toNumber(v) {
  if (v === null || v === undefined) return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const s = String(v).trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function uniqueSorted(values) {
  const arr = Array.from(
    new Set(
      values.filter(
        (v) => v !== null && v !== undefined && String(v).trim() !== "",
      ),
    ),
  );
  if (arr.every((v) => !isNaN(Number(v))))
    return arr.sort((a, b) => Number(a) - Number(b));
  return arr.sort((a, b) => String(a).localeCompare(String(b)));
}

export function inventoryYear(tree) {
  const s = tree.Inventory_Date;
  if (!s) return null;
  const m = String(s).match(/^(\d{4})/);
  return m ? Number(m[1]) : null;
}

export function computeYearBounds(data) {
  let minY = Infinity,
    maxY = -Infinity,
    seen = 0;
  for (const t of data) {
    const y = inventoryYear(t);
    if (y === null) continue;
    seen++;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return seen ? { minY, maxY } : { minY: null, maxY: null };
}

export function normalize(val, min, max) {
  if (val === null || val === undefined) return null;
  if (max === min) return 1;
  const x = (val - min) / (max - min);
  return Math.max(0, Math.min(1, x));
}

export function debounce(fn, ms) {
  let t = null;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}
