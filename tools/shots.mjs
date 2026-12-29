// node website/tools/shots.mjs <outdir> <page[@width][#id]> ...   full-page pictures of the built site, all at once.
import { chromium } from 'playwright-core'; import { fileURLToPath } from 'url'; import fs from 'fs';
const [out, ...want] = process.argv.slice(2), site = fileURLToPath(new URL('../site/', import.meta.url)); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
await Promise.all(want.map(async w => { const [, p, width = 1440, h = ''] = w.match(/^([\w-]+)(?:@(\d+))?(?:#(\w+))?$/), g = await b.newPage({ viewport: { width: +width, height: +width < 800 ? 812 : 900 }, reducedMotion: 'reduce' }); g.on('pageerror', e => console.log('ERR', w, e.message)); g.on('console', m => m.type() === 'error' && console.log('CONSOLE', w, m.text()));
  await g.goto('file://' + site + p + '.html'); await g.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
  if (h === 'top') await g.screenshot({ path: `${out}/${p}-${width}-top.png` }); else { await g.addStyleTag({ content: '.top{position:relative!important}' }); await g.screenshot({ path: `${out}/${p}-${width}.png`, fullPage: true }); } await g.close(); }));
await b.close();
