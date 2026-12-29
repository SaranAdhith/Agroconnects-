// Makes the web-sized photos, fonts, favicon and phone frame in site/assets. Run only when a photo or the logo changes.
// It borrows sharp and subset-font from the neighbouring project folders. The normal build (build.mjs) needs nothing installed.
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
import { frameSVG } from '../src/frame.mjs'; import { symbol } from '../src/logo.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), web = path.join(here, '..'), root = path.join(web, '..'), out = path.join(web, 'site/assets');
const sharp = createRequire(path.join(root, 'v2/package.json'))('sharp'), subsetFont = (await import(path.join(root, 'node_modules/subset-font/index.js'))).default;
const mine = path.join(web, 'photos/original'), v2 = path.join(root, 'v2/photos/original');
const local = ['tomato-load', 'tomato-crates', 'small-onion', 'moringa', 'chilli', 'banana', 'brinjal', 'coconut', 'turmeric', 'seedlings', 'milk', 'okra'];
for (const n of local) if (!fs.existsSync(path.join(mine, n + '.jpg'))) fs.copyFileSync(path.join(v2, n + '.jpg'), path.join(mine, n + '.jpg'));
const files = fs.readdirSync(mine).filter(f => f.endsWith('.jpg')), sizes = {};
await Promise.all(files.map(async f => { const n = f.slice(0, -4), src = sharp(path.join(mine, f)).rotate(), m = await src.metadata(); sizes[n] = [m.width, m.height];
  await Promise.all([480, 960, 1920].map(w => src.clone().resize({ width: Math.min(w, m.width) }).webp({ quality: w > 1000 ? 74 : 78 }).toFile(path.join(out, 'img', `${n}-${w}.webp`)))); }));
fs.writeFileSync(path.join(web, 'src/sizes.json'), JSON.stringify(sizes));
for (const p of ['fhome', 'splash', 'board']) fs.copyFileSync(path.join(web, 'src/phones', p + '.webp'), path.join(out, 'img', `app-${p}.webp`));
fs.writeFileSync(path.join(out, 'img/iphone.svg'), frameSVG());
fs.writeFileSync(path.join(out, 'img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#154329"/>${symbol(false, 'x="5" y="5" width="54" height="54"')}</svg>`);
const text = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + '\u00a0·–‘’“”…×½°−';
await Promise.all([400, 500, 600, 700].flatMap(w => [['latin', text], ['latin-ext', '₹']].map(async ([s, t]) => fs.writeFileSync(path.join(out, 'fonts', `hind-${s === 'latin' ? '' : 'rupee-'}${w}.woff2`), await subsetFont(fs.readFileSync(path.join(root, `node_modules/@fontsource/hind/files/hind-${s}-${w}-normal.woff2`)), t, { targetFormat: 'woff2' })))));
// QR codes for the sample lots, as one SVG path each.
const qrcode = createRequire(path.join(root, 'package.json'))('qrcode-generator'), { LOTS } = await import('../src/data.mjs');
fs.writeFileSync(path.join(web, 'src/qr.json'), JSON.stringify(Object.fromEntries(LOTS.map(l => { const q = qrcode(0, 'M'); q.addData('Agro Connects sample lot ' + l.id); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return [l.id, [n, d]]; }))));
const total = d => fs.readdirSync(d).reduce((t, f) => t + fs.statSync(path.join(d, f)).size, 0); console.log(files.length, 'photos', Math.round(total(path.join(out, 'img')) / 1024) + ' KB, fonts', Math.round(total(path.join(out, 'fonts')) / 1024) + ' KB');
