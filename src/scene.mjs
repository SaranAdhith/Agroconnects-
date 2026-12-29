// The fields seen from above, from the first Agro Connects design.
import { above, defs, scene } from './farm.mjs';
const BLOCK = [[0, 0, 2, 2], [2, 0, 3, 2], [5, 0, 1, 2], [0, 2, 1, 3], [1, 2, 2, 2], [3, 2, 3, 1], [3, 3, 1, 2], [4, 3, 2, 2], [1, 4, 2, 1]];
const CROPS = ['coconut', 'turmeric', 'tomato', 'paddy', 'plough', 'onion', 'fodder', 'banana', 'turmeric', 'paddy', 'tomato', 'fodder', 'coconut'];
export const farmland = () => { const cells = []; let n = 0;
  for (const v of [-3, 2, 7]) for (const u of [-2, 4, 10]) { BLOCK.forEach(([a, b, w, h], i) => cells.push([u + a, v + b, w, h, CROPS[(i + n * 4) % CROPS.length], (i + n) % 2 ? 'a' : 'b'])); n++; }
  return defs() + scene({ w: 1600, h: 860, cls: 'land', opts: { cell: 142, turn: -11, ox: -130, oy: 130, bend: 15 }, cells, gap: 3.4, r: 13, chan: 19, water: [[-3, 4], [4, 4], [4, 2], [10, 2], [10, -1], [16, -1]], things: [[4.05, 5.05, above.tree(1.9)], [3.94, 1.2, above.tree(1.7)], [10.2, 1.3, above.tree(1.9)], [5.5, 5.8, above.tractor(1.9), 90]] }); };
