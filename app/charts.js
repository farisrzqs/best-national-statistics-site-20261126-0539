// AngkaNusa charts: small hand-drawn SVG charts, no library.
// Every chart is a pure function of its data, so the same input
// always draws the same picture.

const INK = "#14213d";
const TEAL = "#0f766e";
const CLAY = "#c7512f";
const GRID = "#ddd5c7";

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function fmtDec(n, digits = 2) {
  return n.toFixed(digits).replace(".", ",");
}

export function fmtPct(n, digits = 2) {
  return fmtDec(n, digits) + "%";
}

function scale(min, max, size) {
  const span = max - min || 1;
  return (v) => ((v - min) / span) * size;
}

// Vertical bar chart for a yearly series: [{label, value}].
// Negative values drop below the axis and turn clay-red.
export function barChart(series, opts = {}) {
  const w = opts.width ?? 560;
  const h = opts.height ?? 240;
  const padL = 8, padR = 8, padT = 22;
  const values = series.map((d) => d.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const padB = min < 0 ? 46 : 26;
  const plotH = h - padT - padB;
  const span = (max - min) || 1;
  const pointY = (v) => padT + ((max - v) / span) * plotH;
  const zeroY = pointY(0);
  const slot = (w - padL - padR) / series.length;
  const barW = Math.min(46, slot * 0.62);
  let bars = "";
  series.forEach((d, i) => {
    const cx = padL + slot * i + slot / 2;
    const yTop = pointY(Math.max(d.value, 0));
    const height = Math.abs(pointY(d.value) - zeroY);
    const color = d.value < 0 ? CLAY : TEAL;
    const labelY = d.value >= 0 ? yTop - 5 : yTop + height + 13;
    bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(height, 1).toFixed(1)}" fill="${color}"/>`;
    bars += `<text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" class="chart-value">${esc(opts.format ? opts.format(d.value) : d.value)}</text>`;
    bars += `<text x="${cx.toFixed(1)}" y="${h - 8}" text-anchor="middle" class="chart-label">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title ?? "grafik batang")}" class="chart"><line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - padR}" y2="${zeroY.toFixed(1)}" stroke="${INK}" stroke-width="1.2"/>${bars}</svg>`;
}

// Line chart for a yearly series: [{label, value}].
export function lineChart(series, opts = {}) {
  const w = opts.width ?? 560;
  const h = opts.height ?? 240;
  const padL = 14, padR = 14, padT = 22, padB = 26;
  const values = series.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const y = scale(min, max, h - padT - padB);
  const x = scale(0, series.length - 1, w - padL - padR);
  const pts = series.map((d, i) => [padL + x(i), padT + (y(max) - y(d.value))]);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  let dots = "";
  series.forEach((d, i) => {
    const [cx, cy] = pts[i];
    // Edge labels anchor inward so they never clip at the SVG border.
    const anchor = i === 0 ? "start" : i === series.length - 1 ? "end" : "middle";
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.4" fill="${TEAL}" stroke="#fff" stroke-width="1.4"/>`;
    dots += `<text x="${cx.toFixed(1)}" y="${(cy - 9).toFixed(1)}" text-anchor="${anchor}" class="chart-value">${esc(opts.format ? opts.format(d.value) : d.value)}</text>`;
    dots += `<text x="${cx.toFixed(1)}" y="${h - 8}" text-anchor="${anchor}" class="chart-label">${esc(d.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title ?? "grafik garis")}" class="chart"><path d="${line}" fill="none" stroke="${TEAL}" stroke-width="2.4" stroke-linejoin="round"/>${dots}</svg>`;
}

// Horizontal bars for ranked items: [{label, value}] with value text at the end.
export function hbarChart(items, opts = {}) {
  const w = opts.width ?? 560;
  const rowH = opts.rowH ?? 30;
  const labelW = opts.labelW ?? 170;
  const h = items.length * rowH + 8;
  const max = Math.max(...items.map((d) => d.value));
  const barMax = w - labelW - 92;
  let rows = "";
  items.forEach((d, i) => {
    const yTop = 4 + i * rowH;
    const bw = Math.max((d.value / max) * barMax, 2);
    rows += `<text x="0" y="${yTop + 15}" class="chart-label-left">${esc(d.label)}</text>`;
    rows += `<rect x="${labelW}" y="${yTop + 3}" width="${bw.toFixed(1)}" height="15" fill="${i === 0 ? CLAY : TEAL}"/>`;
    rows += `<text x="${labelW + bw + 7}" y="${yTop + 15}" class="chart-value">${esc(opts.format ? opts.format(d.value) : d.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title ?? "grafik batang horizontal")}" class="chart">${rows}</svg>`;
}

// Tiny inline trend line for KPI cards.
export function sparkline(values, opts = {}) {
  const w = 96, h = 30, pad = 3;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const y = scale(min, max, h - pad * 2);
  const x = scale(0, values.length - 1, w - pad * 2);
  const pts = values.map((v, i) => `${(pad + x(i)).toFixed(1)},${(pad + (y(max) - y(v))).toFixed(1)}`);
  const color = opts.color ?? TEAL;
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" aria-hidden="true"><polyline points="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="${pts[pts.length - 1].split(",")[0]}" cy="${pts[pts.length - 1].split(",")[1]}" r="2.4" fill="${color}"/></svg>`;
}

// A single 100% stacked bar for shares: [{label, pct, color}].
export function shareBar(parts, opts = {}) {
  const w = opts.width ?? 560;
  const h = 34;
  let x = 0;
  let segs = "";
  parts.forEach((p) => {
    const sw = (p.pct / 100) * w;
    segs += `<rect x="${x.toFixed(1)}" y="0" width="${sw.toFixed(1)}" height="${h}" fill="${p.color}"/>`;
    if (sw > 52) {
      segs += `<text x="${(x + sw / 2).toFixed(1)}" y="21" text-anchor="middle" class="chart-share">${fmtPct(p.pct, 1)}</text>`;
    }
    x += sw;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title ?? "komposisi")}" class="chart">${segs}</svg>`;
}

// Tile-grid cartogram: one square per province, laid out roughly where the
// province sits on the map. items: [{code, label, value, x, y, href}].
// Colour is a sequential teal ramp over the value range; the legend under
// the map names the low and high ends. Each tile is a link with a <title>.
export function tileMap(items, opts = {}) {
  const tile = opts.tile ?? 44;
  const gap = 3;
  const cols = Math.max(...items.map((d) => d.x)) + 1;
  const rows = Math.max(...items.map((d) => d.y)) + 1;
  const w = cols * (tile + gap);
  const h = rows * (tile + gap);
  const values = items.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  // Five-step ramp from pale sand-teal to deep teal (colourblind-safer than red-green).
  const ramp = ["#e8e3d0", "#cfe0d2", "#9dc3ae", "#5d9c84", "#0f766e"];
  const step = (v) => {
    const t = max === min ? 0 : (v - min) / (max - min);
    return ramp[Math.min(ramp.length - 1, Math.floor(t * ramp.length))];
  };
  let tiles = "";
  for (const d of items) {
    const x = d.x * (tile + gap);
    const y = d.y * (tile + gap);
    const fill = step(d.value);
    const dark = ramp.indexOf(fill) >= 3;
    const textFill = dark ? "#ffffff" : INK;
    tiles += `<a href="${esc(d.href)}"><title>${esc(d.label)}: ${esc(opts.format ? opts.format(d.value) : d.value)}</title><rect x="${x}" y="${y}" width="${tile}" height="${tile}" fill="${fill}" stroke="#fffdf8" stroke-width="1.5"/><text x="${x + tile / 2}" y="${y + tile / 2 - 2}" text-anchor="middle" class="tile-code" fill="${textFill}">${esc(d.code)}</text><text x="${x + tile / 2}" y="${y + tile / 2 + 12}" text-anchor="middle" class="tile-value" fill="${textFill}">${esc(opts.short ? opts.short(d.value) : d.value)}</text></a>`;
  }
  const legend = ramp.map((c, i) => `<i style="background:${c}"></i>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title ?? "peta petak provinsi")}" class="chart tilemap">${tiles}</svg><p class="tile-legend"><span>${esc(opts.lowLabel ?? "rendah")}</span>${legend}<span>${esc(opts.highLabel ?? "tinggi")}</span></p>`;
}

export const COLORS = { ink: INK, teal: TEAL, clay: CLAY, grid: GRID, sand: "#d9a441", slate: "#5b6b82", moss: "#7a8c5a" };
