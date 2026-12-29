// JAYDEN shop index (runs in GitHub Actions, called by tools/build.py after product URLs are set).
// Reads <site>/data/<slug>.json and writes the files behind the menu, the shop lists, search and set suggestions:
//   assets/nav.js        menu numbers and brands (window.JNAV)
//   data/x/t-<type>.json every product of one type, all brands
//   data/x/home.json     home page rails
//   data/x/sets.json     pool used for "complete the set"
// It also adds type (t) and department (dg) to every category or item in data/<slug>.json.
// Usage: node tools/gen_index.mjs <site folder>
import fs from 'fs';
const S = process.argv[2] || '_site';
globalThis.window = {}; (0, eval)(fs.readFileSync(S + '/assets/config.js', 'utf8').split('\nwindow.JU=')[0]);
const J = window.JAYDEN, CF = window.JCF, NOW = Date.now();
const U = JSON.parse(fs.readFileSync(S + '/data/seo-urls.json', 'utf8'));
const read = f => JSON.parse(fs.readFileSync(S + '/' + f, 'utf8')), write = (f, d) => fs.writeFileSync(S + '/' + f, typeof d === 'string' ? d : JSON.stringify(d));
const NK = 'https://www.nike.ae/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/', NQ = '?sw=600&sh=600&sm=fit&q=80';
const hue = c => { c = (c || '').toLowerCase(); const x = CF.find(x => x[3].test(c)); return x && x[0]; };

/* ---- what is it? Persian category words first, then the English product name when a category is mixed ---- */
const FA = [['watch', /ساعت/], ['glasses', /عینک/], ['frag', /عطر|بادی‌اسپلش/], ['swim', /مایو|شنا/], ['sleep', /خواب|زیر|راحتی/], ['acc', /اکسسوری|کلاه|شال|جوراب|کمربند|جواهر|زیور/], ['shoe', /کفش|اسنیکر|کتونی|بوت|صندل|دمپایی|گلف/], ['bag', /کیف|کوله|کلاچ|جاکارتی|ساک|چمدان/],
  ['coat', /کاپشن|پالتو|جکت|پافر|ترنچ|جلیقه|(^|[\s،])کت([\s،‌]|$)/], ['knit', /هودی|سویشرت|بافت|ژاکت/], ['dress', /پیراهن زنانه|دامن|پیراهن و دامن|سرهمی|لباس مجلسی/], ['pants', /شلوار|جین|لگ|شورتک|جاگر/], ['top', /تاپ|تی‌شرت|تیشرت|بلوز|پولو|پیراهن|رکابی|سوتین|نیم‌تنه|بالاتنه/], ['skin', /پوست/]];
const EN = [['acc', /\b(belts?|caps?|hats?|beanie|gloves?|scar(f|ves)|socks?|earrings?|bracelet|necklace|key ?(ring|chain|fob)|bag charm|charm|headband|wrap|mat|bottle)\b/i], ['sleep', /pajama|sleep|robe\b|briefs?|boxer|underwear|trunks? \d|lounge/i], ['swim', /swim|bikini/i], ['shoe', /shoe|sneaker|boot|loafer|sandal|slide|pump|mule|slipper|clog/i], ['bag', /\bbag|tote|satchel|crossbody|backpack|clutch|wallet|pouch|duffle|card (case|holder)|wristlet/i],
  ['coat', /jacket|coat|puffer|parka|vest|blazer|trench|bomber|gilet|anorak/i], ['knit', /hoodie|sweatshirt|sweater|cardigan|fleece|half[- ]zip|quarter[- ]zip|pullover|crew ?neck sweat|define/i], ['dress', /dress|skirt|jumpsuit|romper|onesie|gown/i], ['pants', /pants?\b|jeans?\b|legging|tights|short|jogger|trouser|chino|sweatpants|skort/i], ['top', /shirt|tee\b|top\b|tank|polo|blouse|bra\b|cami|bodysuit|henley/i]];
const guess = b => (EN.find(x => x[1].test(b)) || [])[0];
const FIX = { dyson: 'hair', shavers: 'shave', strollers: 'gear', avent: 'gear', momcozy: 'gear', jwpei: 'bag', moonswatch: 'watch', blancpain: 'watch', flikflak: 'watch', luxwatch: 'watch', brandwatch: 'watch', rayban: 'glasses', eyewear: 'glasses', sunglasses: 'glasses', karllagerfeld: 'bag' };
const SEPH = { makeup: 'makeup', skin: 'skin', frag: 'frag', hair: 'hair', body: 'skin', tools: 'makeup', face: 'skin', sets: 'skin', men: 'skin' };
const WOMEN = { jwpei: 1, karllagerfeld: 1, toryburch: 1, guess: 1, chiaraferragni: 1 };
function sort(s, c, i) {
  const x = (i.x || '').split(' · ')[0], g0 = c.g, id = c.id;
  if (s === 'sephora' || s === 'clarins') return ['b', SEPH[id] || 'skin'];
  if (s === 'dyson' || s === 'shavers') return ['b', FIX[s]];
  if (s === 'strollers' || s === 'avent' || s === 'momcozy') return ['k', 'gear'];
  if (s === 'flikflak') return ['k', 'watch'];
  if (s === 'next' || (s === 'gap' && 'gkb'.includes(g0))) return ['k', { g: 'girl', k: 'boy', b: 'baby' }[g0]];
  if (s === 'chiaraferragni' && id === 'kid') return ['k', 'girl'];
  if (s === 'stock') {
    if (id === 'kid') return ['k', /عطر/.test(x) ? 'gear' : 'girl']; if (id === 'home') return ['', ''];
    if (id === 'dyson') return ['b', 'hair']; if (id === 'moonswatch') return ['u', 'watch']; if (id === 'bty') return ['b', /عطر|اسپلش/.test(x) ? 'frag' : 'makeup'];
    const t = (FA.find(r => r[1].test(x)) || [])[0] || { bag: 'bag', sho: 'shoe', wcl: 'top', mcl: 'top' }[id] || 'acc'; return [/مردانه/.test(x) || id === 'mcl' ? 'm' : id === 'acc' ? 'u' : 'w', t];
  }
  let g = g0 === 'w' || g0 === 'm' ? g0 : WOMEN[s] ? 'w' : 'u';
  if (FIX[s] === 'glasses' || /عینک/.test(c.fa)) g = /زنانه/.test(x) ? 'w' : /مردانه/.test(x) ? 'm' : 'u';
  if (s === 'brandwatch') g = /-w$/.test(id) ? 'w' : 'm';
  if (s === 'michaelkors') return [g, i.t === 'shoes' ? 'shoe' : i.t === 'cloth' ? (FA.find(r => r[1].test(x)) || [])[0] || guess(i.b) || 'top' : i.t || 'bag'];
  if (s === 'jwpei' && id === 'shoes') return [g, 'shoe'];
  if (s === 'karllagerfeld') return [g, { bags: 'bag', shoes: 'shoe', jackets: 'coat' }[id] || 'bag'];
  if (FIX[s]) return [g, FIX[s]];
  const ok = FA.filter(r => r[1].test(c.fa)).map(r => r[0]), e = guess(i.b);
  if (ok.includes('acc') && e && ['bag', 'shoe'].includes(e) && ok.includes(e)) return [g, e];
  if (ok.length > 1 && ok.includes(e)) return [g, e];
  if (!ok.length) return [g, e || 'acc'];
  if (ok.length > 1) return [g, ok.map(t => [t, c.fa.search(FA.find(r => r[0] === t)[1])]).sort((a, b) => a[1] - b[1])[0][0]];
  return [g, ok[0]];
}

/* ---- read every live brand ---- */
const AGG = ['luxbrands', 'luxwatch', 'eyewear', 'sunglasses', 'stock'];
const BR = J.brands.filter(b => !b.agg && !b.deal && !b.soon && U[b.slug]).sort((a, b) => AGG.indexOf(a.slug) - AGG.indexOf(b.slug));
const HOT = ['ralphlauren', 'michaelkors', 'moonswatch', 'dyson'];
const P = [], byK = new Set, M = new Map; let mid = 0; const nav = { n: {}, b: {} };
const NICE = { nike: 'Nike', ecco: 'ECCO', guess: 'Guess', jwpei: 'JW PEI', chiaraferragni: 'Chiara Ferragni', toryburch: 'Tory Burch', karllagerfeld: 'Karl Lagerfeld', calvinklein: 'Calvin Klein', ralphlauren: 'Ralph Lauren', gymshark: 'Gymshark', michaelkors: 'Michael Kors', coach: 'Coach', lululemon: 'lululemon', on: 'On', veja: 'Veja', sephora: 'Sephora', dyson: 'Dyson', gap: 'GAP', next: 'NEXT', flikflak: 'Swatch Flik Flak', versace: 'Versace', fendi: 'Fendi', offwhite: 'Off-White', moonswatch: 'OMEGA × Swatch', blancpain: 'Blancpain × Swatch', clarins: 'Clarins', rayban: 'Ray-Ban', momcozy: 'Momcozy' };
const FAN = { strollers: 'کالسکه و کریر', avent: 'شیشه شیر و تغذیهٔ نوزاد', shavers: 'ریش‌تراش و شیور', brandwatch: 'ساعت Michael Kors و Coach', luxwatch: 'ساعت‌های لوکس', eyewear: 'عینک برندهای معتبر', sunglasses: 'عینک‌های لوکس', luxbrands: 'برندهای لوکس', stock: 'موجود در ایران' };
for (const b of BR) {
  const s = b.slug; let d; try { d = read(`data/${s}.json`); } catch { continue; }
  const cnt = {}, ix = [];
  for (const c of d.cats) {
    const seen = {};
    for (const i of c.items) { const [g, t] = sort(s, c, i); i._ = [g, t]; seen[g + t] = (seen[g + t] || 0) + 1; }
    const top = Object.keys(seen).sort((a, b) => seen[b] - seen[a])[0]; const one = c.items.find(i => i._.join('') === top); if (!one) continue;
    [c.dg, c.ty] = one._;
    for (const i of c.items) {
      const [g, t] = i._; delete i._; if (g !== c.dg) i.dg = g; if (t !== c.ty) i.ty = t;
      if (i.oos || !t || !i.i?.length || (i.xp && +new Date(i.xp) < NOW) || byK.has(i.k)) continue; byK.add(i.k);
      const br = i.br || NICE[s] || d.brand, mk = i.pid ? s + '|' + i.pid + '|' + i.b : s + '|' + br + '|' + i.b;
      if (!M.has(mk)) M.set(mk, ++mid);
      const o = { k: i.k, s, br, b: i.b, g, t, m: M.get(mk), f: i.f, i: i.i.slice(0, 2).map(x => x.startsWith(NK) && x.endsWith(NQ) ? '~' + x.slice(NK.length, -NQ.length) : x) };
      if (i.u) o.u = i.u; if (i.c) o.c = i.c; if (i.o > i.f) { o.o = i.o; o.d = i.d || Math.round((1 - i.f / i.o) * 100); }
      if (i.zp) o.zf = 1; else if (i.z?.length) o.z = i.z; if (i.ask) o.ask = 1; if (i.xp) o.xp = i.xp;
      const h = hue(i.c); if (h) o.h = h; if (x1(i)) o.x = x1(i);
      P.push(o); ix.push(o); cnt[t] = (cnt[t] || 0) + 1;
    }
  }
  write(`data/${s}.json`, d);
  if (ix.length) nav.b[s] = { n: NICE[s] || (FAN[s] ? '' : b.name), fa: FAN[s] || '', u: U[s], x: b.secs && b.group ? Object.fromEntries(Object.entries(b.group).map(([k, v]) => [v, k])) : undefined, c: ix.length, d: Math.max(0, ...ix.map(p => p.d || 0)), i: ix[0].i[0] };
}
function x1(i) { return (i.x || '').split(' · ')[0].replace(/\s*\(.*$/, '').slice(0, 44); }

/* ---- lists per type ---- */
fs.mkdirSync(S + '/data/x', { recursive: true });
const TY = [...new Set(P.map(p => p.t))];
const mix = (L, n) => { const by = {}; L.forEach(p => (by[p.s] ??= []).push(p)); const o = [], ks = Object.keys(by).sort((a, b) => (HOT.indexOf(b) >= 0) - (HOT.indexOf(a) >= 0)); for (let i = 0; o.length < n && i < 400; i++) for (const k of ks) if (by[k][i] && o.length < n) o.push(by[k][i]); return o; };
const uniq = L => { const s = new Set; return L.filter(p => !s.has(p.m) && s.add(p.m)); };
let bytes = 0;
for (const t of TY) { const j = JSON.stringify(P.filter(p => p.t === t).map(({ t, ...p }) => p)); bytes += j.length; write(`data/x/t-${t}.json`, j); }

/* ---- menu numbers: n[department][type] = [models, max discount, min price, sale, half, under 30m, 30-50m, over 50m] ---- */
const M6 = 1e6, num = L => { const u = uniq(L), f = u.filter(p => !p.ask).map(p => p.f), c = fn => u.filter(fn).length; return [u.length, Math.max(0, ...L.map(p => p.d || 0)), Math.min(...f), c(p => p.d), c(p => p.d >= 50), c(p => p.f < 30 * M6), c(p => p.f >= 30 * M6 && p.f < 50 * M6), c(p => p.f >= 50 * M6)]; };
const inG = (p, g) => g === 'x' || p.g === g || (p.g === 'u' && (g === 'w' || g === 'm'));
const local = p => p.i[0].startsWith('img/'), good = L => { const a = uniq(L).filter(p => local(p) && !p.ask && p.s !== 'stock'); return a.filter(p => p.d >= 20).concat(a.filter(p => !(p.d >= 20))); };
nav.t = {}; nav.p = {}; nav.w = {};
for (const g of ['w', 'm', 'k', 'b', 'x']) {
  const G = P.filter(p => inG(p, g)); if (!G.length) continue; nav.n[g] = { all: num(G) }; nav.t[g] = {}; nav.w[g] = {};
  for (const t of TY) { const L = G.filter(p => p.t === t); if (!L.length) continue; nav.n[g][t] = num(L); nav.t[g][t] = (mix(good(L), 3)[1] || good(L)[0] || L[0]).i[0];
    const c = {}; L.forEach(p => c[p.s] = (c[p.s] || 0) + 1); nav.w[g][t] = Object.keys(c).sort((a, b) => c[b] - c[a]).slice(0, 12); }
  const c = {}; G.forEach(p => c[p.s] = (c[p.s] || 0) + 1); nav.w[g].all = Object.keys(c).sort((a, b) => c[b] - c[a]);
}
for (const g in nav.n) { const L = P.filter(p => inG(p, g)); write(`data/x/g-${g}.json`, mix(good(L).filter(p => p.t !== 'sleep'), 160)); write(`data/x/s-${g}.json`, mix(good(L.filter(p => p.d >= 20 && p.t !== 'sleep')), 160)); }
write('assets/nav.js', 'window.JNAV=' + JSON.stringify(nav) + ';');

/* ---- home rails ---- */
const q = (g, t, fn) => P.filter(p => inG(p, g) && (!t || t.includes(p.t)) && (!fn || fn(p)));
const deals = [['w', 'coat'], ['w', 'bag'], ['x', 'shoe'], ['m', 'knit'], ['x', 'watch'], ['w', 'dress'], ['x', 'glasses'], ['b', 'hair']].filter(([g, t]) => nav.n[g]?.[t]).map(([g, t], n) => { const L = good(q(g, [t])), a = mix(L, 6); return { g, t, i: (a[n % 3] || L[0]).i[0] }; });
write('data/x/home.json', { deals, tabs: { coat: mix(good(q('x', ['coat'])), 14), bag: mix(good(q('w', ['bag'])), 14), shoe: mix(good(q('x', ['shoe'])), 14), watch: mix(good(q('x', ['watch', 'glasses'])).filter(p => p.g !== 'k'), 14), k: mix(good(q('k')), 14) }, half: mix(good(P.filter(p => p.d >= 50 && p.g !== 'k')).sort((a, b) => b.d - a.d).filter(p => p.d <= 85), 18) });

/* ---- best sellers in Iran, chosen by the owner: Ralph Lauren (jackets first), Michael Kors bags and shoes, OMEGA x Swatch, Dyson ---- */
const best = (s, g, t, n) => mix(good(P.filter(p => p.s === s && (!g || p.g === g) && (!t || p.t === t))), n);
const POP = [best('ralphlauren', 'w', 'coat', 4), best('michaelkors', 'w', 'bag', 4), best('moonswatch', '', 'watch', 4).filter(p => !/strap|band/i.test(p.b)), best('dyson', '', 'hair', 3), best('ralphlauren', 'm', 'coat', 3), best('michaelkors', 'w', 'shoe', 3), best('ralphlauren', 'w', 'bag', 2), best('ralphlauren', 'w', 'shoe', 2)], pop = [];
for (let i = 0; i < 4; i++) for (const L of POP) if (L[i]) pop.push(L[i]);
write('data/x/pop.json', pop);

/* ---- pool for "complete the set" ---- */
const calm = p => !p.h || ['black', 'white', 'brown'].includes(p.h), pool = [];
for (const g of ['w', 'm']) for (const t of ['coat', 'knit', 'top', 'pants', 'dress', 'shoe', 'bag', 'acc', 'watch', 'glasses']) { const L = good(q(g, [t], p => p.f < 95 * M6 && !/kids?\b|golf|football|cleat/i.test(p.b))); pool.push(...mix(L.filter(calm), 30), ...mix(L.filter(p => !calm(p)), 10)); }
pool.push(...['skin', 'makeup', 'frag', 'hair'].flatMap(t => mix(good(q('b', [t])), 16)), ...['girl', 'boy', 'baby', 'gear'].flatMap(t => mix(good(q('k', [t])), 16)));
write('data/x/sets.json', [...new Map(pool.map(p => [p.k, p])).values()]);
console.log(`index: products=${P.length} models=${mid} types=${TY.length} lists=${(bytes / 1e6).toFixed(1)}MB nav=${(JSON.stringify(nav).length / 1e3).toFixed(0)}KB`);
