import fs from 'fs'; import { SITE } from './data.mjs'; import { icon as ic } from './icons.mjs'; import { lockup, symbol } from './logo.mjs';
const SIZES = JSON.parse(fs.readFileSync(new URL('./sizes.json', import.meta.url)));
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const icon = ic;
export const img = (n, alt, { sizes = '100vw', cls = '', pos = '', eager = false } = {}) => { const [w, h] = SIZES[n]; return `<img class="${cls}" src="assets/img/${n}-960.webp" srcset="assets/img/${n}-480.webp 480w, assets/img/${n}-960.webp 960w, assets/img/${n}-1920.webp ${Math.min(1920, w)}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`; };
export const btn = (t, href, kind = '') => `<a class="btn ${kind}" href="${href}">${t}</a>`;
export const more = (t, href) => `<a class="more" href="${href}">${t}${icon('next')}</a>`;
export const MENU = [
  ['Buy and sell', [['marketplace', 'Marketplace', 'Fresh lots from the hubs'], ['value-added', 'Value added products', 'Powders, oils, ghee and chips'], ['export', 'Export desk', 'For buyers outside India'], ['payments', 'Payments', 'Statements, dues and disputes']]],
  ['Farm services', [['inputs', 'Inputs', 'Manure, biochar, seed and feed'], ['machinery', 'Machinery', 'Hire by the hour'], ['dairy', 'Dairy and poultry', 'Insemination, vet, milk and eggs'], ['waste', 'Waste exchange', 'Sell husk, stem, straw and dung']]],
  ['Hubs', 'hubs'], ['Schemes', 'schemes'], ['Learning', 'learning'], ['About', 'about'],
];
const cur = (a, b) => a === b ? ' aria-current="page"' : '';
const nav = id => MENU.map(([t, x], i) => typeof x === 'string' ? `<li><a href="${x}.html"${cur(x, id)}>${t}</a></li>` : `<li class="has"><button type="button" aria-expanded="false" aria-controls="m${i}"${x.some(y => y[0] === id) ? ' class="on"' : ''}>${t}${icon('next')}</button><ul id="m${i}">${x.map(([h, n, d]) => `<li><a href="${h}.html"${cur(h, id)}><b>${n}</b><span>${d}</span></a></li>`).join('')}</ul></li>`).join('');
const contact = (label, v, href) => `<li><span>${label}</span>${v ? `<a href="${href}${v.replace(/\s/g, '')}">${v}</a>` : 'To be announced'}</li>`;
// A handloom temple border: stepped triangles, as a weaver would make them. "up" bites into the section above, "down" into the one below.
export const temple = (dir, cls = '') => `<i class="temple ${dir} ${cls}" aria-hidden="true"></i>`;
export const slip = (title, inner, foot = '') => `<div class="slip"><div class="slip-in"><header>${lockup(true)}<h3>${title}</h3></header>${inner}${foot ? `<p class="slip-f">${foot}</p>` : ''}</div></div>`;
// Inner page opening: green with the title, and a photograph that meets it at a temple border.
export const head = ({ h1, lead, photo, alt, pos, act = '' }) => `<section class="head"><div class="wrap"><div class="head-t"><h1>${h1}</h1><p class="lead">${lead}</p>${act ? `<div class="acts">${act}</div>` : ''}</div></div><figure>${img(photo, alt, { sizes: '(max-width:900px) 100vw, 50vw', pos, eager: true })}${temple('side')}</figure></section>`;
export const sec = (inner, { id = '', cls = '' } = {}) => `<section class="sec ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap">${inner}</div></section>`;
export const intro = (h, p = '', extra = '') => `<div class="intro"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}${extra}</div>`;
let fid = 0;
export const field = ({ n, label, type = 'text', opts, req = true, hint = '', val = '', min, max, step, mode, wide, pat, msg, auto }) => { const id = `f${++fid}-${n}`, a = `id="${id}" name="${n}"${req ? ' required' : ''}${hint ? ` aria-describedby="${id}-h"` : ''}${msg ? ` data-msg="${esc(msg)}"` : ''}${auto ? ` autocomplete="${auto}"` : ''}`;
  if (type === 'check') return `<div class="field wide check"><input type="checkbox" ${a}><label for="${id}">${label}</label></div>`;
  const ctl = type === 'select' ? `<span class="sel"><select ${a}>${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${t}</option>`; }).join('')}</select>${icon('next')}</span>` : type === 'area' ? `<textarea ${a} rows="4"></textarea>` : `<input type="${type}" ${a} value="${esc(val)}"${min != null ? ` min="${min}"` : ''}${max != null ? ` max="${max}"` : ''}${step ? ` step="${step}"` : ''}${mode ? ` inputmode="${mode}"` : ''}${pat ? ` pattern="${pat}"` : ''}>`;
  return `<div class="field${wide ? ' wide' : ''}"><label for="${id}">${label}${req ? '' : ' <span>(if you like)</span>'}</label>${ctl}${hint ? `<small id="${id}-h">${hint}</small>` : ''}</div>`; };
export const PHONE = { n: 'phone', label: 'Mobile number', type: 'tel', mode: 'numeric', pat: '[6-9][0-9]{9}', msg: 'Enter a 10 digit Indian mobile number', auto: 'tel-national' };
export const NAME = { n: 'name', label: 'Your name', auto: 'name' };
// Requests are not sent anywhere yet. The page says so before and after, and gives a slip to print.
export const form = ({ title, fields, send, done, cls = '' }) => `<form class="form ${cls}" novalidate data-title="${esc(title)}" data-done="${esc(done || '')}"><div class="fields">${fields.map(field).join('')}</div><button class="btn dark" type="submit">${send}</button><p class="small">Online requests open with the first hub. For now this makes a slip you can print or keep. Nothing you type leaves this page.</p></form>`;
const strip = `<div class="strip"><div class="wrap"><p>The Agro Connects app is releasing soon on Google Play and the App Store.</p><a href="index.html#app">See the app${icon('next')}</a></div></div>`;
export const page = ({ id, title, desc, body, cls = '' }) => `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#154329">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/site.css">
<script>try{var n=performance.getEntriesByType('navigation')[0];if(${id === 'index'}||!sessionStorage.acTurn||n&&n.type==='reload')document.documentElement.className='turn';sessionStorage.acTurn=1}catch(e){document.documentElement.className='turn'}</script></head>
<body class="p-${id} ${cls}"><a class="skip" href="#main">Skip to the page</a>${strip}
<header class="top"><div class="wrap"><a class="brand" href="index.html" aria-label="Agro Connects home">${lockup()}</a>
<nav id="nav" aria-label="Main"><ul>${nav(id)}</ul><a class="btn small-only" href="join.html">Join free</a></nav>
<div class="tools"><button type="button" class="ib" data-open="search" aria-label="Search the website">${icon('search')}</button><a class="btn" href="join.html"${cur('join', id)}>Join free</a><button type="button" class="ib burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><i></i><i></i><i></i></button></div></div></header>
<main id="main" tabindex="-1">${body}</main>
<footer class="foot">${temple('up')}<div class="wrap"><div class="foot-a">${lockup()}<p class="tag">Farm <i>·</i> Value <i>·</i> Market <i>·</i> Reuse</p><p>Producers, processors and buyers connected, with nothing wasted.</p></div>
<div class="foot-l"><div><h2>Buy and sell</h2><ul>${MENU[0][1].map(x => `<li><a href="${x[0]}.html">${x[1]}</a></li>`).join('')}</ul></div><div><h2>Farm services</h2><ul>${MENU[1][1].map(x => `<li><a href="${x[0]}.html">${x[1]}</a></li>`).join('')}</ul></div><div><h2>Agro Connects</h2><ul>${MENU.slice(2).map(x => `<li><a href="${x[1]}.html">${x[0]}</a></li>`).join('')}<li><a href="support.html">Help and support</a></li><li><a href="join.html">Join free</a></li></ul></div>
<div><h2>Reach us</h2><ul class="reach">${contact('Help line', SITE.phone, 'tel:')}${contact('Email', SITE.email, 'mailto:')}<li><span>Kisan Call Centre</span><a href="tel:18001801551">1800-180-1551</a></li><li><span>Animal ambulance</span><a href="tel:1962">1962</a></li></ul></div></div>
<div class="foot-b"><p>Prices, lots and rates on this website are samples until the first hub opens. Agro Connects is not a government website.</p><p><a href="support.html#policies">Policies</a><a href="credits.html">Photo credits</a></p></div></div></footer>
<dialog id="search" aria-label="Search the website"><form method="dialog"><label for="q">What are you looking for?</label><div class="q"><input id="q" type="search" autocomplete="off" placeholder="Try tomato, tractor or loan"><button class="ib" value="close" aria-label="Close search">${icon('x')}</button></div></form><div id="hits" aria-live="polite"></div></dialog>
<script src="assets/site.js"></script></body></html>`;
export const data = (id, v) => `<script type="application/json" id="${id}">${JSON.stringify(v).replace(/</g, '\\u003c')}</script>`;
export const steps = (a, cls = '') => `<ol class="steps ${cls}">${a.map(([t, d]) => `<li><h3>${t}</h3>${d ? `<p>${d}</p>` : ''}</li>`).join('')}</ol>`;
export const sample = t => `<p class="sample">${icon('help')}<span>${t}</span></p>`;
export { lockup, symbol };
