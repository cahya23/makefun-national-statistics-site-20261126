// Statistik Nusantara — grafik SVG buatan tangan, tanpa pustaka luar.
// Semua grafik digambar dari data.js, jadi angka di grafik sama dengan di tabel.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const lo = Math.floor(min / s) * s;
  const out = [];
  for (let v = lo; v <= max + s * 0.5; v += s) out.push(v);
  return { ticks: out, lo, hi: out[out.length - 1] };
}

function fmt(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('id-ID');
  return String(Math.round(v * 100) / 100).replace('.', ',');
}

// Grafik garis: points = [{x: label, y: number}], judul sumbu ditulis di luar.
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 56;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys);
  let max = Math.max(...ys);
  if (min > 0) min = Math.min(min, max * 0.85);
  if (min < 0 && max > 0) {
    // biarkan nol terlihat
  } else if (min >= 0) {
    min = Math.max(0, min - (max - min) * 0.15);
  }
  const { ticks, lo, hi } = niceTicks(min, max, 4);
  const xAt = (i) => padL + (i * (w - padL - padR)) / Math.max(1, points.length - 1);
  const yAt = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo || 1);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${xAt(points.length - 1).toFixed(1)},${yAt(lo).toFixed(1)} L${xAt(0).toFixed(1)},${yAt(lo).toFixed(1)} Z`;
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${yAt(t)}" x2="${w - padR}" y2="${yAt(t)}" stroke="#e2e8f0" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${yAt(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(t)}</text>`,
    )
    .join('');
  const labels = points
    .map((p, i) => `<text x="${xAt(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${p.x}</text>`)
    .join('');
  const dots = points
    .map(
      (p, i) =>
        `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="4" fill="#0f766e" stroke="#fff" stroke-width="1.5"><title>${p.x}: ${fmt(p.y)}</title></circle>`,
    )
    .join('');
  const last = points[points.length - 1];
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik garis ${opts.label || ''}" xmlns="http://www.w3.org/2000/svg">
    ${grid}<path d="${area}" fill="#0f766e" opacity="0.10"/>
    <path d="${path}" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${labels}
    <text x="${xAt(points.length - 1)}" y="${Math.max(16, yAt(last.y) - 10)}" text-anchor="end" font-size="12" font-weight="700" fill="#0f766e">${fmt(last.y)}</text>
  </svg>`;
}

// Grafik batang: bars = [{x: label, y: number}].
export function barChart(bars, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 56;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const max = Math.max(...bars.map((b) => b.y), 0);
  const min = Math.min(...bars.map((b) => b.y), 0);
  const { ticks, lo, hi } = niceTicks(min, max, 4);
  const slot = (w - padL - padR) / bars.length;
  const bw = Math.min(46, slot * 0.62);
  const yAt = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo || 1);
  const grid = ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${yAt(t)}" x2="${w - padR}" y2="${yAt(t)}" stroke="#e2e8f0" stroke-width="1"/>` +
        `<text x="${padL - 8}" y="${yAt(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(t)}</text>`,
    )
    .join('');
  const rects = bars
    .map((b, i) => {
      const x = padL + i * slot + (slot - bw) / 2;
      const y = yAt(Math.max(b.y, 0));
      const hh = Math.abs(yAt(b.y) - yAt(0));
      const color = b.y < 0 ? '#b91c1c' : opts.color || '#0e7490';
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(hh, 2).toFixed(1)}" rx="4" fill="${color}"><title>${b.x}: ${fmt(b.y)}</title></rect>
      <text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">${fmt(b.y)}</text>
      <text x="${(x + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${b.x}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang ${opts.label || ''}" xmlns="http://www.w3.org/2000/svg">${grid}${rects}</svg>`;
}

// Bilah horizontal untuk pangsa, mis. struktur penduduk dan sektor PDB.
export function shareBars(items, opts = {}) {
  const max = Math.max(...items.map((i) => i.value));
  return items
    .map(
      (i) => `<div class="share-row"><span class="share-label">${i.label}</span>
        <span class="share-track"><span class="share-fill" style="width:${((i.value / max) * 100).toFixed(1)}%;background:${opts.color || '#0f766e'}"></span></span>
        <span class="share-value">${String(i.value).replace('.', ',')}%</span></div>`,
    )
    .join('');
}
