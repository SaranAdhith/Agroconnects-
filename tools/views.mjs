// node website/tools/views.mjs <outdir>   pictures of the menus, dialogs, slips, errors and the logo while it turns.
import { chromium } from 'playwright-core'; import { fileURLToPath } from 'url'; import fs from 'fs';
const O = process.argv[2] + '/', S = 'file://' + fileURLToPath(new URL('../site/', import.meta.url)); fs.mkdirSync(O, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const run = async (name, page, w, h, fn) => { const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }), g = await c.newPage(); g.setDefaultTimeout(6000); g.on('pageerror', e => console.log(name, e.message)); await g.goto(S + page + '.html'); await g.evaluate(() => document.fonts.ready); try { await fn(g); await g.waitForTimeout(250); await g.screenshot({ path: O + name + '.png' }); } catch (e) { console.log(name, e.message.split('\n')[0]); } await c.close(); };
const lot = async g => { await g.click('.lot:nth-child(4) [data-lot]'); };
const order = async g => { await lot(g); await g.fill('#order [name=name]', 'Mani'); await g.fill('#order [name=phone]', '9876543210'); await g.click('#order button'); };
const find = w => async g => { await g.click('[data-open=search] >> nth=0'); await g.fill('#q', w); };
await Promise.all([
  run('v-lot', 'marketplace', 1280, 900, lot), run('v-lotm', 'marketplace', 375, 900, lot),
  run('v-slip', 'marketplace', 1280, 900, order), run('v-slipm', 'marketplace', 375, 900, order),
  run('v-menu', 'index', 1280, 900, g => g.click('.top nav button >> nth=0')), run('v-menum', 'index', 375, 900, g => g.click('.top button[aria-label*=enu]')),
  run('v-search', 'index', 1280, 900, find('loan')), run('v-searchm', 'index', 375, 900, find('cow')),
  run('v-err', 'join', 1280, 900, g => g.click('#join button')), run('v-errm', 'join', 375, 900, g => g.click('#join button')),
  run('v-print', 'marketplace', 800, 1000, async g => { await order(g); await g.evaluate(() => { window.print = () => {}; }); await g.click('.result .btn'); await g.emulateMedia({ media: 'print' }); }),
  run('v-none', 'schemes', 1280, 900, async g => { await g.selectOption('[name=who]', 'work'); await g.selectOption('[name=need]', 'water'); await g.evaluate(() => document.querySelector('#match').scrollIntoView()); }),
  run('v-nonem', 'schemes', 375, 900, async g => { await g.selectOption('[name=who]', 'work'); await g.selectOption('[name=need]', 'pension'); await g.evaluate(() => document.querySelector('.tabs').scrollIntoView()); }),
]);
const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }), g = await c.newPage(); await g.goto(S + 'index.html'); await g.waitForTimeout(100);
for (const [i, t] of [0.25, 0.9, 1.35, 1.8, 2.65].entries()) { await g.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; }), t); await g.screenshot({ path: `${O}ring-${i}.png`, clip: { x: 80, y: 40, width: 270, height: 80 } }); }
await b.close();
