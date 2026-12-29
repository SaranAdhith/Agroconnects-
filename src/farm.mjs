// The farm seen from above. Parcels are cells of a loose grid; each crop has its own texture; one channel links them.
export const C = { paddy: '#1E7A3C', deep: '#155A2C', leaf: '#16281B', turmeric: '#F5B81F', soil: '#A4432A', blue: '#1F6F86', pale: '#D5E9EC', rice: '#FAFBF6', bund: '#F4F0DC', chilli: '#C0281C' };

const star = (x, y, r, n, k, turn = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = turn + i * Math.PI / n, q = i % 2 ? r * k : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; } return d + 'z'; };
export const crown = (x, y, r, turn = 0.3) => `<path d="${star(x + r * .18, y + r * .24, r, 8, .36, turn)}" fill="#0F3F20" opacity=".35"/><path d="${star(x, y, r, 8, .36, turn)}" fill="#1E7A3C"/><path d="${star(x, y, r * .62, 8, .34, turn + .39)}" fill="#4FA25A"/><circle cx="${x}" cy="${y}" r="${r * .13}" fill="#F5B81F"/>`;
const T = { // width, height, base colour, marks
  turmeric: [10, 10, '#F5B81F', '<path d="M5 0v10" stroke="#DE9F10" stroke-width="2.200"/>'],
  paddy: [16, 8, '#A6CF74', '<path d="M0 4q4-3.600 8 0t8 0" fill="none" stroke="#6BAA48" stroke-width="1.700"/>'],
  tomato: [18, 13, '#2F8F4B', '<path d="M0 6.500h18" stroke="#1E7A3C" stroke-width="6.500"/><circle cx="4" cy="5.200" r="1.900" fill="#E2523A"/><circle cx="13" cy="8" r="1.900" fill="#E2523A"/>'],
  coconut: [34, 34, '#8FBF66', crown(17, 17, 13)],
  banana: [22, 22, '#5FA84A', `<path d="${star(11, 11, 9, 5, .34, .2)}" fill="#CFE58B"/><circle cx="11" cy="11" r="1.600" fill="#1E7A3C"/>`],
  plough: [9, 9, '#B5573B', '<path d="M4.500 0v9" stroke="#963B23" stroke-width="2.600"/>'],
  seedling: [12, 12, '#C9805F', '<circle cx="6" cy="6" r="2.500" fill="#4FA25A"/>'],
  fodder: [12, 9, '#4FA25A', '<path d="M2 6.500l2-4M7 7.500l2-4" stroke="#2C8145" stroke-width="1.600" stroke-linecap="round"/>'],
  onion: [11, 11, '#DDEBC5', '<path d="M0 5.500h11" stroke="#BCD69B" stroke-width="4"/><circle cx="5.500" cy="5.500" r="1.500" fill="#A4432A"/>'],
  water: [26, 12, '#2A8098', '<path d="M3 4q3-2 6 0M15 9q3-2 6 0" fill="none" stroke="#8CC3CF" stroke-width="1.500" stroke-linecap="round"/>'],
  yard: [40, 40, '#EFE3C2', ''],
};
const ANG = { a: 0, b: 90, c: 24, d: -32 };
export const defs = () => `<svg id="farm-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(T).flatMap(([k, [w, h, bg, m]]) => Object.entries(ANG).map(([n, a]) => `<pattern id="${k}-${n}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><rect width="${w}" height="${h}" fill="${bg}"/>${m}</pattern>`)).join('')}</defs></svg>`;
export const crop = (k, n = 'a') => `url(#${k}-${n})`;
export const flat = k => T[k][2];

// Polygon with rounded corners, pulled in by "gap" on every side.
export function parcel(pts, gap = 2.5, r = 7) {
  const n = pts.length, cx = pts.reduce((t, p) => t + p[0], 0) / n, cy = pts.reduce((t, p) => t + p[1], 0) / n;
  const edges = pts.map((p, i) => { const q = pts[(i + 1) % n]; let nx = q[1] - p[1], ny = p[0] - q[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if ((cx - p[0]) * nx + (cy - p[1]) * ny < 0) { nx = -nx; ny = -ny; } return [[p[0] + nx * gap, p[1] + ny * gap], [q[0] + nx * gap, q[1] + ny * gap]]; });
  const meet = ([a, b], [c, d]) => { const x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = d[0] - c[0], y2 = d[1] - c[1], k = x1 * y2 - y1 * x2; if (Math.abs(k) < 1e-6) return b; const t = ((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / k; return [a[0] + x1 * t, a[1] + y1 * t]; };
  const v = edges.map((e, i) => meet(edges[(i + n - 1) % n], e)); let d = '';
  v.forEach((p, i) => { const a = v[(i + n - 1) % n], b = v[(i + 1) % n], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), q = Math.min(r, la / 2.2, lb / 2.2), f = (o, l) => `${(p[0] + (o[0] - p[0]) * q / l).toFixed(1)} ${(p[1] + (o[1] - p[1]) * q / l).toFixed(1)}`; d += `${i ? 'L' : 'M'}${f(a, la)}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${f(b, lb)}`; });
  return d + 'z';
}
// A grid laid over the land: turned, and bent a little so no two parcels are alike.
export function land({ cell = 70, turn = -14, ox = 0, oy = 0, bend = 9 }) {
  const a = turn * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  const at = (u, v) => { const x = u * cell + Math.sin(v * 1.3 + u * .4) * bend, y = v * cell + Math.sin(u * 1.1 + v * .7) * bend; return [ox + x * c - y * s, oy + x * s + y * c]; };
  const cellPts = (u, v, w = 1, h = 1) => { const p = [at(u, v)]; if (w > 1) p.push(at(u + w / 2, v)); p.push(at(u + w, v)); if (h > 1) p.push(at(u + w, v + h / 2)); p.push(at(u + w, v + h)); if (w > 1) p.push(at(u + w / 2, v + h)); p.push(at(u, v + h)); if (h > 1) p.push(at(u, v + h / 2)); return p; };
  const line = uv => { const p = uv.map(q => at(...q)); let d = `M${p[0].map(n => n.toFixed(1)).join(' ')}`; for (let i = 1; i < p.length - 1; i++) { const m = p[i], n = p[i + 1], pr = p[i - 1], la = Math.hypot(m[0] - pr[0], m[1] - pr[1]), lb = Math.hypot(n[0] - m[0], n[1] - m[1]), q = Math.min(16, la / 2, lb / 2); d += `L${(m[0] + (pr[0] - m[0]) * q / la).toFixed(1)} ${(m[1] + (pr[1] - m[1]) * q / la).toFixed(1)}Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${(m[0] + (n[0] - m[0]) * q / lb).toFixed(1)} ${(m[1] + (n[1] - m[1]) * q / lb).toFixed(1)}`; } return d + `L${p[p.length - 1].map(n => n.toFixed(1)).join(' ')}`; };
  return { at, cellPts, line, turn };
}
// Things you would see from the air. All drawn around 0,0.
export const above = {
  house: (s = 1) => `<g transform="scale(${s})"><path d="M-22 -14h46v32h-46z" fill="#0F3F20" opacity=".22"/><path d="M-24 -17h46v16h-46z" fill="#C9603F"/><path d="M-24 -1h46v16h-46z" fill="#A4432A"/><path d="M-24 -1h46" stroke="#F3DDD2" stroke-width="2"/><path d="M-16 -16v14M-8 -16v14M0 -16v14M8 -16v14M16 -16v14" stroke="#B5533A" stroke-width="1.300"/><path d="M-16 1v14M-8 1v14M0 1v14M8 1v14M16 1v14" stroke="#8E3721" stroke-width="1.300"/></g>`,
  hub: (s = 1) => `<g transform="scale(${s})"><path d="M-33 -19h70v44h-70z" fill="#0F3F20" opacity=".22"/><path d="M-36 -23h70v22h-70z" fill="#FFFFFF"/><path d="M-36 -1h70v22h-70z" fill="#DCE6DF"/><path d="M-28 -23v22M-18 -23v22M-8 -23v22M2 -23v22M12 -23v22M22 -23v22" stroke="#E3EBE5" stroke-width="1.500"/><path d="M-28 -1v22M-18 -1v22M-8 -1v22M2 -1v22M12 -1v22M22 -1v22" stroke="#C6D4CB" stroke-width="1.500"/><path d="M-22 -18h20v11h-20zM2 -18h20v11h-20z" fill="#1F6F86"/><path d="M-12 -18v11M12 -18v11M-22 -12.500h20M2 -12.500h20" stroke="#8CC3CF" stroke-width="1"/></g>`,
  well: (s = 1) => `<g transform="scale(${s})"><circle cx="1.500" cy="2" r="11" fill="#0F3F20" opacity=".25"/><circle r="11" fill="#EFE3C2"/><circle r="7.500" fill="#1F6F86"/><path d="M-4 -2q2-1.500 4 0" stroke="#8CC3CF" stroke-width="1.300" fill="none" stroke-linecap="round"/></g>`,
  tractor: (s = 1) => `<g transform="scale(${s})"><path d="M-15 -8h34v20h-34z" fill="#0F3F20" opacity=".22"/><rect x="-15" y="-13" width="13" height="6" rx="1.500" fill="#16281B"/><rect x="-15" y="7" width="13" height="6" rx="1.500" fill="#16281B"/><rect x="8" y="-10" width="7" height="4" rx="1" fill="#16281B"/><rect x="8" y="6" width="7" height="4" rx="1" fill="#16281B"/><rect x="-14" y="-7" width="32" height="14" rx="3" fill="#C0402A"/><rect x="-10" y="-6" width="13" height="12" rx="2" fill="#F4F0DC"/><path d="M8 -3h8M8 0h8M8 3h8" stroke="#8E2C1C" stroke-width="1.200"/><path d="M-22 -14v28" stroke="#5A6B5E" stroke-width="4"/><path d="M-20 0h6" stroke="#5A6B5E" stroke-width="3"/></g>`,
  van: (s = 1) => `<g transform="scale(${s})"><rect x="-19" y="-7" width="40" height="20" rx="3" fill="#0F3F20" opacity=".25"/><rect x="-21" y="-10" width="28" height="20" rx="2" fill="#FFFFFF"/><path d="M-14 -10v20M-7 -10v20M0 -10v20" stroke="#D5E9EC" stroke-width="1.500"/><path d="M8 -9h7q4 0 4 4v10q0 4-4 4H8z" fill="#1F6F86"/><path d="M13 -7v14" stroke="#D5E9EC" stroke-width="3"/></g>`,
  cow: (s = 1, f = '#FFFFFF', p = '#A4432A') => `<g transform="scale(${s})"><ellipse cx="1.500" cy="2.500" rx="13" ry="6.500" fill="#0F3F20" opacity=".22"/><ellipse rx="13" ry="6.500" fill="${f}"/><path d="M-6 -5.800q5 4 0 11.600q-6-1.500-7-5.800q1-4.500 7-5.800zM5 -6q3 3 1 6l5-2q-2-3-6-4z" fill="${p}"/><ellipse cx="16" rx="5" ry="3.800" fill="${f}"/><path d="M13 -4l1-4M13 4l1 4" stroke="#16281B" stroke-width="1.500" stroke-linecap="round"/></g>`,
  tree: (s = 1) => `<g transform="scale(${s})"><circle cx="2.500" cy="3.500" r="11" fill="#0F3F20" opacity=".25"/><circle r="11" fill="#1E7A3C"/><circle cx="-3" cy="-3" r="6.500" fill="#3C9450"/><circle cx="-4.500" cy="-4.500" r="2.800" fill="#6BB36F"/></g>`,
  palm: (s = 1) => `<g transform="scale(${s})">${crown(0, 0, 15)}</g>`,
};
const put = (at, u, v, what, rot = 0) => { const [x, y] = at(u, v); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})">${what}</g>`; };
export const channel = (d, w = 11, cls = '') => `<g class="chan ${cls}"><path d="${d}" fill="none" stroke="#F4F0DC" stroke-width="${w + 6}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#C49A7C" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" class="bed"/><path d="${d}" pathLength="1" fill="none" stroke="#2A8098" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" class="flow"/><path d="${d}" pathLength="1" fill="none" stroke="#8CC3CF" stroke-width="${w * .22}" stroke-linejoin="round" stroke-linecap="round" class="flow"/></g>`;
// cells: [u, v, w, h, crop, angle]; things: [u, v, svg, turn]; water: list of grid points
export function scene({ w, h, cells, things = [], water, road, opts, cls = '', chan = 11, gap = 2.6, fit = 'xMidYMid slice', bg = C.bund, r = 7 }) {
  const L = land(opts); let i = 0;
  return `<svg class="farm ${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}" aria-hidden="true"><rect width="${w}" height="${h}" fill="${bg}"/>${cells.map(([u, v, cw, ch, k, n = 'a']) => { const d = parcel(L.cellPts(u, v, cw, ch), gap, r); return `<path d="${d}" fill="${crop('plough', n)}" class="dry"/><path d="${d}" fill="${crop(k, n)}" class="grow" style="--i:${i++}"/>`; }).join('')}${road ? `<path d="${L.line(road)}" fill="none" stroke="#EFE3C2" stroke-width="15" stroke-linejoin="round"/><path d="${L.line(road)}" fill="none" stroke="#D9C79B" stroke-width="1.500" stroke-dasharray="7 7"/>` : ''}${water ? channel(L.line(water), chan) : ''}${things.map(([u, v, t, a = 0]) => put(L.at, u, v, t, a + L.turn)).join('')}</svg>`;
}
