// charts.js — grafik SVG digambar tangan, tanpa library.
// Semua fungsi mengembalikan string SVG yang siap disisipkan ke halaman.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function fmtNum(n) {
  return n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

// Grafik batang vertikal dari deret tahunan.
export function barChart({ labels, values, color = '#0e5a63', height = 220, width = 640, unit = '' }) {
  const w = width, h = height, padL = 52, padB = 28, padT = 18, padR = 10;
  const vals = values.map((v) => (v === null ? 0 : v));
  const min = Math.min(0, ...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const iw = w - padL - padR, ih = h - padT - padB;
  const bw = iw / values.length;
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  const zeroY = y(0);
  let bars = '';
  values.forEach((v, i) => {
    if (v === null) return;
    const bx = padL + i * bw + bw * 0.16;
    const bwid = bw * 0.68;
    const top = y(Math.max(v, 0));
    const bot = v >= 0 ? zeroY : y(Math.min(v, 0));
    const bh = Math.max(1, bot - top);
    bars += `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bwid.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${v < 0 ? '#c96f4a' : color}"><title>${esc(labels[i])}: ${fmtNum(v)}${unit ? ' ' + esc(unit) : ''}</title></rect>`;
    bars += `<text x="${(padL + i * bw + bw / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2b2d">${fmtNum(v)}</text>`;
    bars += `<text x="${(padL + i * bw + bw / 2).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b6d">${esc(labels[i])}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const gy = padT + ih * (1 - f);
    const gv = min + span * f;
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a9798">${fmtNum(gv)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang">${grid}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - padR}" y2="${zeroY.toFixed(1)}" stroke="#b9c2c2" stroke-width="1"/>${bars}</svg>`;
}

// Grafik garis dari deret tahunan.
export function lineChart({ labels, values, color = '#0e5a63', height = 220, width = 640, unit = '' }) {
  const w = width, h = height, padL = 52, padB = 28, padT = 22, padR = 14;
  const pts = values.map((v, i) => ({ i, v })).filter((p) => p.v !== null);
  const min = Math.min(...pts.map((p) => p.v));
  const max = Math.max(...pts.map((p) => p.v));
  const span = max - min || 1;
  const lo = min - span * 0.15, hi = max + span * 0.15;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (i / (values.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const path = pts.map((p, k) => `${k === 0 ? 'M' : 'L'}${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  const dots = pts.map((p) => `<circle cx="${x(p.i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="5" fill="#fff" stroke="${color}" stroke-width="2.5"><title>${esc(labels[p.i])}: ${fmtNum(p.v)}${unit ? ' ' + esc(unit) : ''}</title></circle><text x="${x(p.i).toFixed(1)}" y="${(y(p.v) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2b2d">${fmtNum(p.v)}</text>`).join('');
  const axis = labels.map((l, i) => `<text x="${x(i).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b6d">${esc(l)}</text>`).join('');
  const grid = [0, 0.5, 1].map((f) => {
    const gy = padT + ih * (1 - f);
    const gv = lo + (hi - lo) * f;
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#8a9798">${fmtNum(gv)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik garis"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="0.18"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${path} L${x(pts[pts.length - 1].i).toFixed(1)},${(padT + ih).toFixed(1)} L${x(pts[0].i).toFixed(1)},${(padT + ih).toFixed(1)} Z" fill="url(#lg)"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${axis}</svg>`;
}

// Grafik batang horizontal untuk perbandingan (mis. provinsi).
export function hbarChart({ items, valueKey, labelKey, color = '#0e5a63', height = 300, width = 640, unit = '', decimals = 2 }) {
  const w = width, h = height, padL = 150, padR = 64, padT = 8, padB = 8;
  const max = Math.max(...items.map((d) => d[valueKey]));
  const rh = (h - padT - padB) / items.length;
  const bh = Math.min(22, rh * 0.6);
  let rows = '';
  items.forEach((d, i) => {
    const y = padT + i * rh + (rh - bh) / 2;
    const bw = ((w - padL - padR) * d[valueKey]) / max;
    rows += `<text x="${padL - 8}" y="${(y + bh / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12.5" fill="#1c2b2d">${esc(d[labelKey])}</text>`;
    rows += `<rect x="${padL}" y="${y.toFixed(1)}" width="${Math.max(2, bw).toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${d.highlight ? '#e9a319' : color}"><title>${esc(d[labelKey])}: ${fmtNum(d[valueKey])}${unit ? ' ' + esc(unit) : ''}</title></rect>`;
    rows += `<text x="${(padL + bw + 6).toFixed(1)}" y="${(y + bh / 2 + 4).toFixed(1)}" font-size="12" font-weight="700" fill="#1c2b2d">${d[valueKey].toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${unit ? ' ' + esc(unit) : ''}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang horizontal">${rows}</svg>`;
}

// Donat untuk komposisi (mis. kelompok umur).
export function donut({ parts, size = 220, thickness = 34 }) {
  const r = size / 2 - thickness / 2 - 4;
  const c = 2 * Math.PI * r;
  const total = parts.reduce((s, p) => s + p.share, 0);
  let off = 0;
  let arcs = '';
  parts.forEach((p) => {
    const frac = p.share / total;
    const dash = frac * c;
    arcs += `<circle cx="${size / 2}" cy="${size / 2}" r="${r.toFixed(1)}" fill="none" stroke="${p.color}" stroke-width="${thickness}" stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"><title>${esc(p.label)}: ${fmtNum(p.share)}%</title></circle>`;
    off += dash;
  });
  const legend = parts.map((p) => `<li><span class="dot" style="background:${p.color}"></span>${esc(p.label)} — <strong>${fmtNum(p.share)}%</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donat komposisi">${arcs}<text x="50%" y="48%" text-anchor="middle" font-size="26" font-weight="800" fill="#1c2b2d">100%</text><text x="50%" y="60%" text-anchor="middle" font-size="12" fill="#5a6b6d">penduduk</text></svg><ul class="legend">${legend}</ul></div>`;
}
