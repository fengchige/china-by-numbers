// China by Numbers — charts.
//
// Every chart is hand-drawn SVG: no library, no network, nothing to load.
// Each builder takes a series ({years, values}) and returns an SVG string
// with axes, value labels and a title carried by the calling view.

const NS = 'http://www.w3.org/2000/svg';

function svgOpen(width, height, label) {
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" xmlns="${NS}">`;
}

function niceMax(values) {
  const top = Math.max(...values);
  const pow = Math.pow(10, Math.floor(Math.log10(top)));
  const step = top / pow < 1.5 ? 0.5 * pow : top / pow < 3.5 ? pow : top / pow < 7.5 ? 2 * pow : 5 * pow;
  return Math.ceil(top / step) * step;
}

function fmt(v) {
  return v >= 1000 ? v.toLocaleString('en-US') : String(v);
}

// Vertical bars, one per year, with a value label on each bar.
export function barChart(series, opts = {}) {
  const { values, years } = series;
  const W = 640, H = 300, padL = 46, padB = 30, padT = 26, padR = 8;
  const max = niceMax(values);
  const iw = W - padL - padR, ih = H - padT - padB;
  const bw = iw / values.length;
  const barW = Math.min(44, bw * 0.62);
  const color = opts.color || '#0e7c7b';
  let s = svgOpen(W, H, series.title);
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = padT + ih - (v / max) * ih;
    s += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e9e4d8" stroke-width="1"/>`;
    s += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="11" fill="#7d8a97">${fmt(v)}</text>`;
  }
  values.forEach((v, i) => {
    const x = padL + i * bw + (bw - barW) / 2;
    const h = (v / max) * ih;
    const y = padT + ih - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d2733">${fmt(v)}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#4c5a68">${years[i]}</text>`;
  });
  return s + '</svg>';
}

// Line chart with dots and value labels. When the values sit in a narrow
// band far above zero (a population series, say), the floor rises to just
// under the data so the line uses the whole height instead of hugging the
// top; value labels are kept clear of the axis labels at the edges.
export function lineChart(series, opts = {}) {
  const { values, years } = series;
  const W = 640, H = 300, padL = 46, padB = 30, padT = 26, padR = 14;
  const dmin = Math.min(...values), dmax = Math.max(...values);
  let min, max;
  if (dmin > 0 && (dmax - dmin) / dmax < 0.2) {
    const pad = (dmax - dmin) * 0.6 || dmax * 0.02;
    min = dmin - pad;
    max = dmax + pad;
  } else {
    min = 0;
    max = niceMax(values);
  }
  const iw = W - padL - padR, ih = H - padT - padB;
  const color = opts.color || '#0e7c7b';
  const px = (i) => padL + (i / (values.length - 1)) * iw;
  const py = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const labelX = (i) => Math.min(Math.max(px(i), padL + 36), W - padR - 36);
  const tick = (v) => fmt(Math.round(v * 10) / 10);
  let s = svgOpen(W, H, series.title);
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) / 4) * g;
    const y = py(v);
    s += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e9e4d8" stroke-width="1"/>`;
    s += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="11" fill="#7d8a97">${tick(v)}</text>`;
  }
  const pts = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  // Value labels only where they cannot collide: the first point, the peak
  // and the last point. Every point still gets its dot.
  const peak = values.indexOf(Math.max(...values));
  const labelled = [...new Set([0, peak, values.length - 1])];
  values.forEach((v, i) => {
    s += `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    if (labelled.includes(i)) {
      s += `<text x="${labelX(i).toFixed(1)}" y="${(py(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d2733">${fmt(v)}</text>`;
    }
    s += `<text x="${px(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#4c5a68">${years[i]}</text>`;
  });
  return s + '</svg>';
}

// Donut: shares of a whole, with a centre total.
export function donutChart(rows, opts = {}) {
  const W = 420, H = 340, cx = 130, cy = 170, r = 100, ir = 62;
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  let s = svgOpen(W, H, opts.label || 'Shares');
  let angle = -Math.PI / 2;
  for (const row of rows) {
    const frac = row.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${row.color}"/>`;
    angle = a1;
  }
  s += `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="22" font-weight="700" fill="#1d2733">${opts.centre || ''}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#7d8a97">${opts.centreSub || ''}</text>`;
  rows.forEach((row, i) => {
    const y = 56 + i * 40;
    s += `<rect x="258" y="${y - 11}" width="11" height="11" rx="3" fill="${row.color}"/>`;
    s += `<text x="275" y="${y}" font-size="12" fill="#1d2733">${row.short || row.name}</text>`;
    s += `<text x="275" y="${y + 15}" font-size="11" fill="#7d8a97">${row.share}% · ${fmt(row.value)} bn yuan</text>`;
  });
  return s + '</svg>';
}

// Horizontal bars: a name, a bar and a value on each row.
export function hbarChart(rows, opts = {}) {
  const W = 640, rowH = 34, padL = 92, padR = 76, padT = 8;
  const H = padT + rows.length * rowH + 14;
  const max = Math.max(...rows.map((r) => r.value));
  const color = opts.color || '#0e7c7b';
  let s = svgOpen(W, H, opts.label || 'Ranked bars');
  rows.forEach((row, i) => {
    const y = padT + i * rowH;
    const w = (row.value / max) * (W - padL - padR);
    s += `<text x="${padL - 8}" y="${y + 17}" text-anchor="end" font-size="12" fill="#1d2733">${row.name}</text>`;
    s += `<rect x="${padL}" y="${y + 5}" width="${w.toFixed(1)}" height="16" rx="3" fill="${row.color || color}"/>`;
    s += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + 18}" font-size="12" font-weight="700" fill="#1d2733">${opts.format ? opts.format(row.value) : fmt(row.value)}</text>`;
  });
  return s + '</svg>';
}
