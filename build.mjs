// node website/build.mjs   writes every page into website/site. Nothing to install.
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url'; import { page } from './src/layout.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), src = path.join(here, 'src'), out = path.join(here, 'site'); const pages = [];
for (const f of fs.readdirSync(path.join(src, 'pages')).sort()) { const p = (await import(pathToFileURL(path.join(src, 'pages', f)).href)).default; fs.writeFileSync(path.join(out, p.id + '.html'), page(p)); pages.push(p); }
const plain = h => h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// Search looks at headings first, then at the words on each page.
const index = pages.flatMap(p => { const name = p.title.split(':')[0].replace(' | Agro Connects', ''), hs = [...p.body.matchAll(/<(section|article|details|div|li|tr)[^>]*\bid="([\w-]+)"[^>]*>[\s\S]*?<(h[1-4]|summary)[^>]*>([\s\S]*?)<\/\3>/g)].map(m => [name, plain(m[4]), `${p.id}.html#${m[2]}`, '']); return [[name, plain(p.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || ''), p.id + '.html', plain(p.body).slice(0, 5000)], ...hs]; });
fs.writeFileSync(path.join(out, 'assets/site.css'), fs.readFileSync(path.join(src, 'site.css'), 'utf8'));
fs.writeFileSync(path.join(out, 'assets/site.js'), `const INDEX=${JSON.stringify(index)};\n` + fs.readFileSync(path.join(src, 'site.js'), 'utf8'));
console.log(pages.length, 'pages:', pages.map(p => p.id).join(', '));
