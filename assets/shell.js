/* JAYDEN shell: header, menu, search, footer, favourites, bag, product cards and suggestions, shared by every page.
   Needs config.js (window.JAYDEN) and nav.js (window.JNAV, made by tools/gen_index.mjs). Exposes window.JD. */
(function () {
const C = window.JAYDEN, N = window.JNAV || { n: {}, b: {}, t: {}, w: {} };
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fn = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]), fa = n => fn(String(n).replace(/\B(?=(\d{3})+$)/g, '٬'));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const ev = (n, v) => { try { clarity('event', n); } catch (e) {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, M = 1e6;
const I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ic = { menu: I('<path d="M4 6h16M4 12h16M4 18h16"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), s: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
  h: I('<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z"/>'), bag: I('<path d="M5 8h14l1 13H4zM8.500 8V6.500a3.500 3.500 0 0 1 7 0V8"/>'),
  wa: I('<path d="M4 20l1.300-4A8 8 0 1 1 8.500 19z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.5-2-2.200-.8-1 1a6 6 0 0 1-2.200-2.300l1-1L11 8z"/>'), ig: I('<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><path d="M16.800 7.200v0"/>'),
  l: I('<path d="M15 5l-7 7 7 7"/>'), r: I('<path d="M9 5l7 7-7 7"/>'), d: I('<path d="M6 9l6 6 6-6"/>'), u: I('<path d="M6 15l6-6 6 6"/>'), home: I('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'),
  f: I('<path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2"/><circle cx="8" cy="16" r="2"/>'), tag: I('<path d="M12 4h8v8l-8.500 8.500-8-8z"/><path d="M16 8v0"/>'), zm: I('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),
  set: I('<rect x="4" y="6" width="9" height="13" rx="1" transform="rotate(-8 8 12)"/><rect x="11" y="6" width="9" height="13" rx="1" transform="rotate(8 15 12)"/>'), air: I('<path d="M3 13l18-8-6 15-4-6z"/>'), box: I('<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>'), bolt: I('<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'),
  ok: I('<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>'), link: I('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'), ps: I('<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>'), pl: I('<path d="M7 4l12 8-12 8z"/>'),
  g4: I('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'), g6: I('<path d="M3 3h5v5H3zM9.500 3h5v5h-5zM16 3h5v5h-5zM3 9.500h5v5H3zM9.500 9.500h5v5h-5zM16 9.500h5v5h-5zM3 16h5v5H3zM9.500 16h5v5h-5zM16 16h5v5h-5z"/>') };

/* ---------- departments, types, links ---------- */
const T = { coat: 'کاپشن، پالتو و کت', knit: 'بافت، هودی و سویشرت', top: 'بلوز، پیراهن و تی‌شرت', dress: 'پیراهن زنانه و دامن', pants: 'شلوار، جین و لگ', shoe: 'کفش و بوت', bag: 'کیف و کوله', acc: 'کمربند، کلاه و اکسسوری', glasses: 'عینک', watch: 'ساعت', sleep: 'لباس خواب و راحتی', swim: 'مایو', makeup: 'آرایشی', skin: 'مراقبت پوست و بدن', frag: 'عطر', hair: 'مو و ابزار مو', shave: 'اصلاح و شیور', girl: 'لباس دخترانه', boy: 'لباس پسرانه', baby: 'لباس نوزاد', gear: 'کالسکه و لوازم نوزاد' };
const T1 = { coat: 'کاپشن و کت', knit: 'بافت و هودی', top: 'بالاتنه', dress: 'پیراهن و دامن', pants: 'شلوار', shoe: 'کفش', bag: 'کیف', acc: 'اکسسوری', glasses: 'عینک', watch: 'ساعت', sleep: 'لباس راحتی', swim: 'مایو', makeup: 'آرایشی', skin: 'مراقبت پوست', frag: 'عطر', hair: 'مو', shave: 'اصلاح', girl: 'دخترانه', boy: 'پسرانه', baby: 'نوزاد', gear: 'لوازم نوزاد' };
const G = { w: 'زنانه', m: 'مردانه', k: 'بچگانه', b: 'عطر و آرایشی', x: 'همهٔ محصولات', u: '' };
const DEP = [['w', 'all', 'زنانه', 'women'], ['m', 'all', 'مردانه', 'men'], ['k', 'all', 'بچگانه', 'kids'], ['b', 'all', 'آرایشی', 'beauty'], ['x', 'shoe', 'کفش'], ['x', 'bag', 'کیف'], ['x', 'watch', 'ساعت', 'watch'], ['x', 'glasses', 'عینک']].filter(d => N.n[d[0]] && N.n[d[0]][d[1]]);
const FL = { sale: ['حراج', p => p.d > 0, 3], half: ['۵۰٪ تخفیف و بیشتر', p => p.d >= 50, 4], u30: ['زیر ۳۰ میلیون', p => !p.ask && p.f < 30 * M, 5], m50: ['۳۰ تا ۵۰ میلیون', p => p.f >= 30 * M && p.f < 50 * M, 6], o50: ['بالای ۵۰ میلیون', p => p.f >= 50 * M, 7] };
const gOk = (p, g) => g === 'x' || p.g === g || (p.g === 'u' && (g === 'w' || g === 'm'));
const num = (g, t = 'all') => (N.n[g] || {})[t];
const url = (g, t = 'all', f) => `/shop/?g=${g}${t && t !== 'all' ? '&t=' + t : ''}${f ? '&f=' + f : ''}`;
const types = g => Object.keys(T).filter(t => num(g, t));
const live = s => (C.brands || []).some(b => b.slug === s);
const bn = s => { const b = N.b[s]; return b ? (b.n ? `<span class="j-en">${esc(b.n)}</span>` : esc(b.fa)) : ''; };
const burl = (s, g) => { const b = N.b[s]; return b ? '/' + b.u + '/' + (b.x && b.x[g] ? b.x[g] + '/' : '') : '/'; };
const purl = p => p.href || (N.b[p.s] && p.u ? '/' + N.b[p.s].u + '/' + p.u + '/' : 'brand.html?b=' + p.s + '#p=' + encodeURIComponent(p.k));
const typeName = p => p.t ? (/^(girl|boy|baby|gear)$/.test(p.t) ? T[p.t] : T1[p.t] + (p.g === 'w' || p.g === 'm' || p.g === 'k' ? ' ' + G[p.g] : '')) : '';
const WA = C.whatsapp, IG = C.instagram, IGM = C.instagramMen || C.instagram;

/* ---------- data ---------- */
const NK = 'https://www.nike.ae/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/', NQ = '?sw=600&sh=600&sm=fit&q=80';
const src = x => x[0] === '~' ? NK + x.slice(1) + NQ : /^https?:/.test(x) ? x : '/' + x.replace(/^\//, '');
const wait = {}, reg = {}, byM = {};
const ok = p => live(p.s) && (!p.xp || +new Date(p.xp) > Date.now());
const seeIt = L => { L.forEach(p => { reg[p.k] = p; if (p.m) { const v = byM[p.m] = byM[p.m] || []; if (!v.some(x => x.k === p.k)) v.push(p); } }); return L; };
const get = f => wait[f] = wait[f] || fetch('/data/x/' + f + '.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete wait[f]; throw e; });
const list = t => get('t-' + t).then(L => seeIt(L.map(p => { p.t = t; return p; }).filter(ok)));
const lists = ts => Promise.all(ts.map(list)).then(a => [].concat(...a));
const pool = f => get(f).then(L => seeIt(L.filter(ok)));
const uniq = L => { const s = new Set; return L.filter(p => !s.has(p.m || p.k) && s.add(p.m || p.k)); };
const mix = (L, n) => { const by = {}; L.forEach(p => (by[p.s] = by[p.s] || []).push(p)); const o = [], ks = Object.keys(by); for (let i = 0; o.length < n; i++) { let any = 0; for (const k of ks) if (by[k][i]) { any = 1; if (o.length < n) o.push(by[k][i]); } if (!any) break; } return o; };
const hue = c => { c = (c || '').toLowerCase(); const x = (window.JCF || []).find(x => x[3].test(c)); return x && x[0]; };
const hex = h => (((window.JCF || []).find(x => x[0] === h)) || [])[2];

/* ---------- pieces ---------- */
const img = (p, n = 0, x = 'loading="lazy" decoding="async"') => `<img src="${esc(src(p.i[n]))}" alt="${esc((p.br || '') + ' ' + p.b + ' ' + (p.c || ''))}" ${x}>`;
const price = p => p.ask ? '<div class="j-pr"><b>استعلام قیمت</b></div>' : `<div class="j-pr${p.d ? ' j-sale' : ''}"><b>${p.zf ? 'از ' : ''}${fa(p.f)}</b> تومان ${p.d && p.o ? `<em>(${fn(p.d)}٪ تخفیف)</em>${p.pm ? `<s class="j-pm">${fa(p.pm)}</s>` : ''}<s>${fa(p.o)}</s>` : ''}</div>`;
const tag = p => p.pm ? '<div class="j-tag">آفر ویژه</div>' : p.d >= 50 ? '<div class="j-tag">حراج</div>' : '';
let wish = load('jd-wish2', []), bag = load('jd-bag2', []), seen = load('jd-seen2', []);
const heart = (p, c = '') => `<button type="button" class="j-hrt ${c}" data-w="${esc(p.k)}" aria-pressed="${wish.some(x => x.k === p.k)}" aria-label="علاقه‌مندی">${ic.h}</button>`;
function card(p, vs) {
  reg[p.k] = p; vs = vs || (p.m && byM[p.m]) || [p]; const sh = [];
  vs.forEach(v => { const h = v.h || (v.h = hue(v.c)); if (h && !sh.some(x => x.h === h)) sh.push(v); });
  if (!sh.some(v => v.k === p.k)) { const i = sh.findIndex(v => v.h === p.h); if (i >= 0) sh[i] = p; }
  return `<article class="j-card${p.oos ? ' j-oos' : ''}" data-k="${esc(p.k)}"><a class="j-ph" href="${esc(purl(p))}">${img(p)}${p.i[1] ? `<img class="j-alt" data-src="${esc(src(p.i[1]))}" alt="">` : ''}${p.oos ? '<span class="j-na">ناموجود</span>' : ''}${p.s === 'stock' ? '<span class="j-fast">موجود در ایران</span>' : ''}${p.pz ? '<span class="j-fast">حک اسم روی بند</span>' : ''}</a>${heart(p)}
  <a href="${esc(purl(p))}" class="j-tx" tabindex="-1"><div class="j-br">${esc(p.br)}</div><div class="j-nm">${esc(p.b)}</div><div class="j-ty">${typeName(p) || esc(p.x || '')}</div>${tag(p)}${price(p)}${p.note ? `<div class="j-note">${p.note}</div>` : ''}</a>
  ${sh.length > 1 ? `<div class="j-sw">${sh.slice(0, 5).map(v => `<button type="button" data-sw="${esc(v.k)}" class="${v.k === p.k ? 'on' : ''}" aria-label="${esc(v.c)}" title="${esc(v.c)}"><i style="background:${hex(v.h)}"></i></button>`).join('')}${vs.length > sh.length ? `<span>${fn(vs.length)} رنگ</span>` : ''}</div>` : vs.length > 1 ? `<div class="j-sw"><span>${fn(vs.length)} رنگ</span></div>` : ''}</article>`;
}
const rail = (items, c = '') => `<div class="j-rw"><button type="button" class="j-ar j-p" data-ar="1" aria-label="قبلی" disabled>${ic.r}</button><div class="j-rail ${c}">${items.join('')}</div><button type="button" class="j-ar j-n" data-ar="-1" aria-label="بعدی">${ic.l}</button></div>`;
const sec = (h, body, more = '', id = '') => `<section class="j-sec"${id ? ` id="${id}"` : ''}><div class="j-sh"><h2>${h}</h2>${more}</div>${body}</section>`;
const more = (h, t = 'مشاهدهٔ همه') => `<a class="j-ln" href="${h}">${t}</a>`;
const mini = p => { const o = {}; ['k', 's', 'u', 'href', 'br', 'b', 'c', 'g', 't', 'm', 'f', 'o', 'd', 'z', 'zf', 'ask', 'pm', 'x'].forEach(x => { if (p[x] != null && p[x] !== '') o[x] = p[x]; }); o.i = p.i.slice(0, 2); return o; };
const seenRail = not => { const L = seen.filter(p => p.k !== not && live(p.s)); return L.length ? sec('بازدیدهای اخیر تو', rail(L.slice(0, 12).map(p => card(p)))) : ''; };
const addSeen = p => { seen = [mini(p)].concat(seen.filter(x => x.k !== p.k)).slice(0, 14); save('jd-seen2', seen); };
const edge = r => { const a = r.parentNode.querySelectorAll('.j-ar'), x = Math.abs(r.scrollLeft), m = r.scrollWidth - r.clientWidth; if (a.length > 1) { a[0].disabled = x < 8; a[1].disabled = x > m - 8; } };
function arrows() { $$('.j-rw>.j-rail,.j-rw>.j-looks').forEach(r => { edge(r); r.onscroll = () => edge(r); }); }

/* ---------- suggestions ---------- */
const SLOT = { coat: ['knit', 'pants', 'shoe', 'bag'], knit: ['coat', 'pants', 'shoe', 'bag'], top: ['coat', 'pants', 'shoe', 'acc'], pants: ['knit', 'coat', 'shoe', 'acc'], dress: ['shoe', 'bag', 'coat', 'watch'], shoe: ['pants', 'bag', 'coat', 'acc'], bag: ['shoe', 'coat', 'watch', 'glasses'], acc: ['pants', 'shoe', 'knit', 'bag'], glasses: ['bag', 'watch', 'coat', 'shoe'], watch: ['glasses', 'bag', 'acc', 'shoe'], swim: ['glasses', 'bag', 'shoe', 'acc'], sleep: ['sleep', 'knit', 'shoe', 'bag'], frag: ['makeup', 'skin', 'hair', 'makeup'], makeup: ['frag', 'skin', 'makeup', 'hair'], skin: ['makeup', 'frag', 'skin', 'hair'], hair: ['skin', 'makeup', 'frag', 'hair'], shave: ['frag', 'skin', 'frag', 'skin'] };
const calmC = p => { const h = p.h || (p.h = hue(p.c)); return !h || h === 'black' || h === 'white' || h === 'brown'; };
/* three looks of four pieces: same brand first, calm or matching colours, on sale first */
function looks(p, own) {
  return SLOT[p.t] ? pool('sets').then(Q => {
    const g = p.g === 'u' ? 'w' : p.g, used = new Set([p.k]), names = new Set([p.s + p.b]), out = [], by = {};
    const all = (own || []).filter(x => !x.oos && x.i && x.f && !x.ask && x.f < 120 * M).concat(Q.filter(x => x.s !== p.s || !own)); all.forEach(x => { if (gOk(x, g)) (by[x.t] = by[x.t] || []).push(x); });
    const sameHue = x => p.h && x.h === p.h;
    for (let r = 0; r < 3; r++) {
      const it = [];
      for (const t of SLOT[p.t]) {
        let best = null, bs = -99;
        for (const x of by[t] || []) { if (used.has(x.k) || names.has(x.s + x.b)) continue; const s = (x.s === p.s ? 4 : 0) + (calmC(x) ? 2 : sameHue(x) ? 2 : calmC(p) ? 1 : -3) + (x.d ? 1 : 0) + (x.i.length > 1 ? .5 : 0) - Math.abs(Math.log(x.f / p.f)) * .8; if (s > bs) { bs = s; best = x; } }
        if (best) { used.add(best.k); names.add(best.s + best.b); it.push(best); }
      }
      if (it.length === 4) out.push(it);
    }
    return out;
  }) : Promise.resolve([]);
}
const words = p => new Set((p.b + ' ' + (p.x || '')).toLowerCase().split(/[^a-z؀-ۿ]+/).filter(w => w.length > 3));
function similar(p, L) { const w = words(p); return uniq(L.filter(x => x.k !== p.k && !(x.s === p.s && x.b === p.b) && !x.ask && (x.g === p.g || x.g === 'u' || p.g === 'u')).map(x => { let s = 0; words(x).forEach(k => { if (w.has(k)) s += 3; }); if (x.s === p.s) s += 2; s -= Math.abs(Math.log(x.f / (p.f || x.f))) * 3; return [x, s]; }).sort((a, b) => b[1] - a[1]).slice(0, 80).map(x => x[0])); }

/* ---------- order text ---------- */
const line = x => { const p = x.p; return ['برند: ' + p.br, 'محصول: ' + p.b, p.c && 'رنگ / مدل: ' + p.c, x.z ? 'سایز: ' + x.z : p.z || p.zf ? 'سایز: (هنوز انتخاب نشده)' : '', p.ask ? 'قیمت: لطفاً استعلام بفرمایید' : `قیمت: ${p.zf && !x.z ? 'از ' : ''}${fa(p.f)} تومان`, 'کد محصول: ' + p.k].filter(Boolean).join('\n'); };
const sum = L => L.reduce((s, x) => s + (x.p.f || 0), 0);
const msg = L => `سلام، وقتتون بخیر 🌸\nمی‌خواستم ${L.length > 1 ? 'این محصولات' : 'این محصول'} رو سفارش بدم:\n\n${L.map((x, i) => (L.length > 1 ? fn(i + 1) + ') ' : '') + line(x)).join('\n\n')}${L.length > 1 ? `\n\nجمع: ${fa(sum(L))} تومان` : ''}`;
const count = (path, title) => { try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path, title, event: true }); } catch (e) {} };
function copy(t, m) { try { navigator.clipboard.writeText(t).then(() => toast(m), () => toast('کپی نشد؛ متن را دستی انتخاب کن')); } catch (e) { toast('کپی نشد؛ متن را دستی انتخاب کن'); } }
function order(L, w) {
  const to = w === 'wa' ? WA : L.every(x => x.p.g === 'm') ? IGM : IG, m = msg(L); copy(m, 'متن سفارش کپی شد'); count('order-bag/' + w + '/' + L.map(x => x.p.k).join('+'), 'سفارش سبد');
  dlg('متن سفارش آماده‌ست', `<p>این متن رو توی ${w === 'wa' ? 'واتساپ' : 'دایرکت'} جایدن بچسبون و بفرست.</p><pre class="j-om" id="om">${esc(m)}</pre><div class="j-buy"><button type="button" class="j-btn" data-cm>کپی متن</button><a class="j-btn j-${w}" href="${to}" target="_blank" rel="noopener">${ic[w]} باز کردن ${w === 'wa' ? 'واتساپ' : 'دایرکت'}</a></div>`);
}
function add(L) { L.forEach(({ p, z }) => { const s = z || (p.z && p.z.length === 1 ? p.z[0] : null), same = bag.find(b => b.p.k === p.k && (!s || !b.z || b.z === s)); if (same) { if (s && !same.z) same.z = s; } else bag.push({ p: mini(p), z: s }); }); save('jd-bag2', bag); acts(); ev('add_to_cart'); }
const row = p => `<div class="j-bi j-mini"><span class="j-im">${img(p)}</span><div class="j-card"><div class="j-br">${esc(p.br)}</div><div class="j-nm">${esc(p.b)}</div>${price(p)}</div></div>`;
function added(ps, withs) {
  dlg('به سبد اضافه شد', `${ps.map(row).join('')}${withs && withs.length ? `<h3 class="j-h3">باهاش ست می‌شه</h3><div class="j-g3">${withs.slice(0, 3).map(x => `<a class="j-card" href="${esc(purl(x))}"><span class="j-ph">${img(x)}</span><span class="j-br">${esc(x.br)}</span>${price(x).replace(/<s.*<\/s>/, '')}</a>`).join('')}</div>` : ''}`, 'j-side', `<div class="j-df"><button type="button" class="j-btn" data-cl>ادامهٔ خرید</button><a class="j-btn j-dk" href="/shop/?v=bag">سبد خرید (${fn(bag.length)})</a></div>`);
}

/* ---------- header, menu, footer ---------- */
const li = (h, t, c = '') => `<li><a href="${h}" class="${c}"${/^http/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`;
const NOTE = ['🎁 سفارش‌های نوروزی را از همین حالا ثبت کنید · سفارش‌های آمریکا ۴۰ تا ۶۰ روز کاری زمان می‌برد', 'با توجه به نوسان ارز، قیمت‌ها هنگام ثبت سفارش ممکن است کمی تغییر کنند', 'همهٔ محصولات سفارشی هستند، به‌جز بخش <a href="/in-stock/">«موجود در ایران»</a> که تحویل فوری دارد', 'تحویل امارات و ترکیه: ۲۵ روز کاری', 'همهٔ محصولات اورجینال · قیمت نهایی به تومان'];
const here = new URLSearchParams(location.search), dOn = i => { const d = DEP[i]; return /^\/shop\//.test(location.pathname) && here.get('g') === d[0] && (d[1] === 'all' ? d[0] !== 'x' : here.get('t') === d[1]); };
document.body.classList.add('jd');
document.currentScript.insertAdjacentHTML('afterend', `<div class="j" id="jtop0"><a class="j-skip" href="${location.pathname + location.search}#main">رفتن به محتوا</a>
<div class="j-ann" id="tb" aria-live="off">${NOTE.map((t, i) => `<span class="${i ? '' : 'on'}">${t}</span>`).join('')}</div>
<div class="j-strip"><div class="j-in"><span>تخفیف‌های امروز</span>${[['w', 'coat'], ['w', 'bag'], ['x', 'shoe'], ['x', 'watch']].filter(x => num(x[0], x[1]) && num(x[0], x[1])[1]).map(([g, t]) => `<a href="${url(g, t, 'sale')}"><b>تا ${fn(num(g, t)[1])}٪</b> ${T1[t]}${g === 'w' ? ' زنانه' : ''}</a>`).join('')}<a href="${url('x', 'all', 'sale')}"><b>همه</b></a></div></div></div>
<header class="j j-top"><div class="j-bar j-in">
  <button type="button" class="j-ic j-burger" id="mbtn" aria-label="منو">${ic.menu}</button>
  <a class="logo j-logo" href="/" aria-label="JAYDEN، صفحهٔ اصلی">JAYDEN</a>
  <form class="j-find" id="find" role="search" action="/shop/"><label for="gq" class="j-sr">جستجو</label><input id="gq" name="q" type="search" placeholder="دنبال چی می‌گردی؟ کاپشن، کیف، Coach…" autocomplete="off"><button aria-label="جستجو">${ic.s}</button><div class="j-sug" id="sug" hidden></div></form>
  <nav class="j-acts" id="acts" aria-label="علاقه‌مندی و سبد"></nav></div></header>
<nav class="j j-nav" id="nav" aria-label="دسته‌بندی‌ها"><div class="j-in" id="navin"><button type="button" id="allb">${ic.menu} همهٔ دسته‌ها</button>${DEP.map((d, i) => `<a href="${url(d[0], d[1])}" data-dep="${i}"${dOn(i) ? ' aria-current="page"' : ''}>${d[2]}</a>`).join('')}<a href="/#lux" data-dep="l">لوکس</a><a href="/#brandsaz" data-dep="b">برندها</a>${N.b.stock ? '<a href="/in-stock/">موجود در ایران</a>' : ''}<a class="j-red" href="${url('x', 'all', 'sale')}">حراج</a></div><div class="j-mega" id="mega" hidden></div></nav>
<div class="j j-veil" id="veil" hidden></div><aside class="j j-drawer" id="drawer" aria-label="همهٔ دسته‌ها" hidden></aside>`);
(function () { const S = $$('#tb span'); let i = 0; if (calm) return; setInterval(() => { S[i].classList.remove('on'); i = (i + 1) % S.length; S[i].classList.add('on'); }, 4500); })();
function acts() { $('#acts').innerHTML = [['/shop/?v=wish', ic.h, 'علاقه‌مندی', wish.length], ['/shop/?v=bag', ic.bag, 'سبد خرید', bag.length]].map(a => `<a href="${a[0]}" aria-label="${a[2]}">${a[1]}<span>${a[2]}</span>${a[3] ? `<i>${fn(a[3])}</i>` : ''}</a>`).join(''); }
acts();
const LUXB = ['versace', 'fendi', 'offwhite', 'luxwatch', 'sunglasses', 'rayban', 'eyewear'];
function megaHTML(i) {
  const bl = (L, g) => `<ul>${L.filter(s => N.b[s] && live(s)).map(s => li(burl(s, g), bn(s))).join('')}</ul>`;
  if (i === 'b') { const A = Object.keys(N.b).filter(s => N.b[s].n && live(s)).sort((a, b) => N.b[a].n.localeCompare(N.b[b].n, 'en')), c = Math.ceil(A.length / 4); return `<div class="j-in">${[0, 1, 2, 3].map(k => `<div><b>${['برندها', '&nbsp;', '&nbsp;', '&nbsp;'][k]}</b>${bl(A.slice(k * c, k * c + c))}</div>`).join('')}<figure><a href="/#lux"><img src="/img/ui/sec-lux.webp" alt="" loading="lazy"><b>برندهای لوکس</b></a></figure></div>`; }
  if (i === 'l') return `<div class="j-in"><div><b>برندهای لوکس</b>${bl(LUXB.slice(0, 3))}</div><div><b>ساعت و عینک</b>${bl(LUXB.slice(3))}</div><div><b>دسته‌ها</b><ul>${li('/#lux-fashion', 'کیف و کفش لوکس')}${li('/#lux-watch', 'ساعت لوکس')}${li('/#lux-glasses', 'عینک لوکس')}</ul></div><div></div><figure><a href="/#lux"><img src="/img/ui/sec-lux.webp" alt="" loading="lazy"><b>برندهای لوکس</b></a></figure></div>`;
  const [g, t, name, im] = DEP[i], one = t !== 'all', ul = (a, c) => `<ul>${a.map(x => li(x[0], x[1], c)).join('')}</ul>`, fl = (k) => k.filter(f => num(g, t)[FL[f][2]]).map(f => [url(g, t, f), f === 'sale' ? 'همهٔ حراج‌ها' : FL[f][0]]);
  const c1 = one ? [['w', 'زنانه'], ['m', 'مردانه'], ['k', 'بچگانه']].filter(x => num(x[0], t)).map(x => [url(x[0], t), T1[t] + ' ' + x[1]]) : types(g).map(x => [url(g, x), T[x]]);
  const comp = one ? ['shoe', 'bag', 'watch', 'glasses', 'acc'].filter(x => x !== t && num('x', x)).map(x => [url('x', x), T[x]]) : g === 'k' ? [['/#kids-baby', 'سیسمونی و نوزاد'], ['/#kids-girl', 'برندهای دخترانه'], ['/#kids-boy', 'برندهای پسرانه']] : g === 'b' ? [[url('w'), 'زنانه'], [url('m'), 'مردانه']] : ['shoe', 'bag', 'watch', 'glasses'].filter(x => num(g, x)).map(x => [url(g, x), T1[x] + ' ' + G[g]]);
  const pic = im ? `/img/ui/sec-${im}.webp` : src(N.t[g][t]), sale = fl(['sale', 'half']);
  return `<div class="j-in"><div><b><a href="${url(g, t)}">${one ? name : 'همهٔ ' + (g === 'b' ? 'آرایشی و عطر' : 'محصولات ' + name)}</a></b>${ul(c1)}</div><div><b>خرید بر اساس قیمت</b>${ul(fl(['u30', 'm50', 'o50']))}${sale.length ? '<b>حراج</b>' + ul(sale, 'j-red') : ''}</div><div><b>برندهای منتخب</b>${bl((N.w[g][t] || []).filter(s => N.b[s] && N.b[s].n).slice(0, 10), g)}</div><div><b>${one || g === 'w' || g === 'm' ? 'استایلت رو کامل کن' : 'بیشتر ببین'}</b>${ul(comp)}</div><figure><a href="${url(g, t)}">${im ? `<img src="${pic}" alt="" loading="lazy">` : `<span class="j-ph" style="aspect-ratio:1"><img src="${esc(pic)}" alt="" loading="lazy"></span>`}<b>${num(g, t)[1] >= 30 ? 'تا ' + fn(num(g, t)[1]) + '٪ تخفیف' : 'خرید ' + name}</b></a></figure></div>`;
}
let mt; const mega = i => { clearTimeout(mt); const m = $('#mega'); $$('#navin a').forEach(a => a.classList.toggle('on', i != null && a.dataset.dep === i)); if (i == null) { m.hidden = true; if ($('#drawer').hidden) $('#veil').hidden = true; return; } m.innerHTML = megaHTML(i); m.hidden = false; $('#veil').hidden = false; };
if (matchMedia('(hover:hover)').matches) { $('#nav').addEventListener('mouseover', e => { const a = e.target.closest('#navin>*'); if (a) { clearTimeout(mt); mt = setTimeout(() => mega(a.dataset.dep), 110); } else if (e.target.closest('#mega')) clearTimeout(mt); }); $('#nav').addEventListener('mouseleave', () => { clearTimeout(mt); mt = setTimeout(() => mega(null), 180); }); }
$('#nav').addEventListener('focusin', e => { const a = e.target.closest('#navin>a'); if (a && a.matches(':focus-visible')) mega(a.dataset.dep); });
function drawer(i) {
  const d = $('#drawer'), row = (t, x) => `<li><button type="button" data-dr="${x}">${t}${ic.l}</button></li>`;
  if (i === undefined) d.innerHTML = `<div class="j-hd">همهٔ دسته‌ها<button type="button" class="j-ic" data-dc aria-label="بستن">${ic.x}</button></div><h3>همین حالا</h3><ul>${li(url('x', 'all', 'sale'), 'حراج', 'j-red')}${li(url('x', 'all', 'half'), FL.half[0])}${N.b.stock ? li('/in-stock/', 'موجود در ایران · تحویل ۴۸ ساعته') : ''}</ul><hr><h3>خرید بر اساس دسته</h3><ul>${DEP.map((x, k) => row(x[2], k)).join('')}${row('لوکس', 'l')}${row('برندها', 'b')}</ul><hr><ul>${li('/shop/?v=wish', 'علاقه‌مندی‌ها')}${li('/shop/?v=bag', 'سبد خرید')}${li('/contact/', 'تماس با ما')}${li(WA, 'سفارش در واتساپ')}${li(IG, 'دایرکت اینستاگرام')}</ul>`;
  else { const t = document.createElement('div'); t.innerHTML = megaHTML(i); const D = DEP[i];
    d.innerHTML = `<div class="j-hd"><button type="button" class="j-ic" data-dr="">${ic.r} ${D ? D[2] : i === 'l' ? 'لوکس' : 'برندها'}</button><button type="button" class="j-ic" data-dc aria-label="بستن">${ic.x}</button></div>${D ? `<ul>${li(url(D[0], D[1]), '<strong>همهٔ ' + D[2] + '</strong>')}</ul>` : ''}` + $$('.j-in>div', t).filter(x => x.children.length).map(x => x.innerHTML.replace(/<b>&nbsp;<\/b>/g, '').replace(/<b>/g, '<h3>').replace(/<\/b>/g, '</h3>')).join(''); }
  d.hidden = false; d.scrollTop = 0; $('#veil').hidden = false; $('#veil').classList.add('j-hi'); document.body.style.overflow = 'hidden'; $('button,a', d).focus({ preventScroll: true });
}
const closeD = () => { if ($('#drawer').hidden) return; $('#drawer').hidden = true; $('#veil').hidden = true; $('#veil').classList.remove('j-hi'); document.body.style.overflow = ''; };
$('#veil').onclick = () => { closeD(); mega(null); }; $('#mbtn').onclick = () => drawer();
function foot() {
  const A = Object.keys(N.b).filter(s => live(s)), top = ['michaelkors', 'ralphlauren', 'coach', 'jwpei', 'rayban', 'nike', 'dyson', 'moonswatch', 'on'];
  const cols = [['خرید', DEP.map(d => [url(d[0], d[1]), d[2]]).concat([['/#lux', 'لوکس'], ['/in-stock/', 'موجود در ایران']])], ['برندهای پرطرفدار', top.filter(s => N.b[s]).map(s => [burl(s), bn(s)])], ['پیشنهادها', [[url('x', 'all', 'sale'), 'همهٔ حراج‌ها'], [url('x', 'all', 'half'), FL.half[0]], [url('x', 'all', 'u30'), FL.u30[0]], ['/shop/?v=wish', 'علاقه‌مندی‌ها'], ['/shop/?v=bag', 'سبد خرید']]], ['سفارش', [[WA, 'واتساپ'], [IG, 'دایرکت اینستاگرام'], [IGM, 'دایرکت آقایان'], ['/contact/', 'تماس با ما']]]];
  document.body.insertAdjacentHTML('beforeend', `<footer class="j j-foot"><div class="j-fcta"><div class="j-in"><b>سؤال داری یا محصولی رو پیدا نکردی؟ پیام بده.</b><div class="j-g"><a class="j-btn j-wa" id="fwa" href="${WA}" target="_blank" rel="noopener">${ic.wa} واتساپ</a><a class="j-btn j-ig" id="fig" href="${IG}" target="_blank" rel="noopener">${ic.ig} دایرکت اینستاگرام</a></div></div></div>
  <div class="j-in j-fcol">${cols.map(c => `<details ${innerWidth > 700 ? 'open' : ''}><summary>${c[0]}${ic.d}</summary><ul>${c[1].map(x => li(x[0], x[1])).join('')}</ul></details>`).join('')}<div class="j-ab"><div class="j-logo">JAYDEN</div><p>پوشاک، کیف، کفش، ساعت، آرایشی و سیسمونی اورجینال از برندهای جهانی، با قیمت نهایی به تومان.</p></div></div>
  <nav class="j-in j-fbr" aria-label="همهٔ برندها">${A.map(s => `<a href="${burl(s)}">${bn(s)}</a>`).join('')}</nav><div class="j-in j-dm">© JAYDEN</div></footer>
  <button type="button" class="j j-up" id="totop" aria-label="برگشت به بالا" hidden>${ic.u}</button><div class="j j-toast" id="toast" role="status"></div><dialog class="j j-dlg" id="dlg" aria-label="پنجره"></dialog>`);
}
let tt; function toast(t) { const e = $('#toast'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); }
function dlg(h, b, c = '', f = '') { const d = $('#dlg'); d.className = 'j j-dlg ' + c; d.innerHTML = `<div class="j-dh"><span>${h}</span><button type="button" data-cl aria-label="بستن">${ic.x}</button></div><div class="j-db">${b}</div>${f}`; if (!d.open) d.showModal(); d.scrollTop = 0; }

/* ---------- search ---------- */
const SYN = { 'مشکی': 'black noir', 'سیاه': 'black', 'سفید': 'white optic', 'کرم': 'cream vanilla bone ivory', 'قهوه‌ای': 'brown chocolate luggage camel cognac', 'قهوه': 'brown chocolate', 'قرمز': 'red', 'زرشکی': 'maroon burgundy bordeaux wine', 'صورتی': 'pink rose blush', 'آبی': 'blue navy', 'سرمه': 'navy midnight', 'سرمه‌ای': 'navy midnight', 'سبز': 'green olive', 'طوسی': 'grey gray', 'خاکستری': 'grey gray charcoal', 'طلایی': 'gold', 'نقره‌ای': 'silver', 'بژ': 'beige camel tan', 'کوله': 'backpack', 'کیف پول': 'wallet card', 'کتونی': 'sneaker sneakers trainer running shoes cloud', 'کتانی': 'sneaker sneakers trainer running', 'اسنیکر': 'sneaker sneakers trainer', 'بوت': 'boot boots bootie', 'نیم بوت': 'boot boots bootie', 'صندل': 'sandal sandals slide', 'دمپایی': 'slide slides slipper slippers', 'لوفر': 'loafer loafers', 'کالج': 'loafer loafers', 'کاپشن': 'jacket puffer down parka', 'پافر': 'puffer down', 'پالتو': 'coat', 'بارانی': 'trench rain', 'جلیقه': 'vest gilet', 'هودی': 'hoodie hooded', 'سویشرت': 'sweatshirt', 'بافت': 'sweater knit cardigan', 'ژاکت': 'cardigan sweater', 'تیشرت': 't-shirt tee t', 'تی‌شرت': 't-shirt tee t', 'پولو': 'polo', 'پیراهن': 'shirt dress', 'شلوار': 'pant pants jeans trouser jogger', 'جین': 'jean jeans denim', 'لگ': 'legging leggings tight tights', 'شورتک': 'short shorts', 'دامن': 'skirt', 'کمربند': 'belt', 'کلاه': 'cap hat beanie', 'شال': 'scarf', 'ریش': 'shaver razor', 'شیور': 'shaver', 'سشوار': 'dryer airwrap', 'اتو': 'airstrait straightener', 'دوشی': 'shoulder', 'کراس': 'crossbody', 'توت': 'tote', 'چرم': 'leather' };
const AL = { versace: 'ورساچه ورساچ', fendi: 'فندی', offwhite: 'آف وایت آف‌وایت افوایت off white', rayban: 'ری بن ریبن ری‌بن rayban ray ban عینک هوشمند متا meta', michaelkors: 'مایکل کورس mk', coach: 'کوچ', ralphlauren: 'رالف لورن رالف لارن پولو polo', nike: 'نایک نایکی جردن jordan', veja: 'وجا وژا', karllagerfeld: 'کارل لاگرفلد', jwpei: 'جی دبلیو پی jwpei', chiaraferragni: 'کیارا فرانی فراگنی', dyson: 'دایسون', moonswatch: 'مون سواچ مونسواچ اومگا امگا سواچ moonswatch omega', blancpain: 'بلانپین بلنپین سواچ', gymshark: 'جیم شارک جیمشارک جیم‌شارک', lululemon: 'لولولمون لولو لمون', sephora: 'سفورا', ecco: 'اکو', gap: 'گپ', clarins: 'کلارنس', guess: 'گس', toryburch: 'توری برچ', calvinklein: 'کلوین کلاین ck', on: 'آن رانینگ آنرانینگ cloud cloudtilt on running', sunglasses: 'عینک لوکس', eyewear: 'عینک اوکلی oakley carrera', luxwatch: 'ساعت لوکس گوچی gucci tissot', brandwatch: 'ساعت مایکل کورس کوچ', strollers: 'کالسکه کریر', avent: 'اونت شیشه شیر', momcozy: 'مام کوزی شیردوش', next: 'نکست لباس بچه', flikflak: 'فلیک فلک ساعت بچه سواچ', shavers: 'ریش تراش شیور', stock: 'موجود تحویل فوری ایران' };
const norm = s => String(s).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim();
const hay = p => p.y || (p.y = ' ' + norm([p.br, N.b[p.s] ? N.b[p.s].n : '', AL[p.s], p.b, p.c, p.x, T[p.t], typeName(p), p.k].join(' ')) + ' ');
const SY = Object.keys(SYN).map(k => [norm(k), SYN[k].split(' ')]).sort((a, b) => b[0].length - a[0].length);
function find(v, L) {
  let q = ' ' + norm(v) + ' '; const tk = [];
  SY.forEach(([k, w]) => { if (k.includes(' ') && q.includes(' ' + k + ' ')) { tk.push([k].concat(w)); q = q.replace(' ' + k + ' ', ' '); } });
  q.split(' ').filter(Boolean).forEach(t => { const s = SY.find(x => x[0] === t); tk.push([t].concat(s ? s[1] : [])); });
  if (!tk.length) return []; const full = p => tk.reduce((n, a) => n + (a.some(t => hay(p).includes(' ' + t + ' ')) ? 1 : 0) + (norm(typeName(p)).startsWith(a[0]) ? 1 : 0), 0);
  return uniq(L.filter(p => tk.every(a => a.some((t, i) => i ? hay(p).includes(' ' + t + ' ') : hay(p).includes(' ' + t)))).map(p => [p, full(p)]).sort((a, b) => b[1] - a[1]).map(x => x[0]));
}
const brandHits = v => { v = norm(v); return Object.keys(N.b).filter(s => live(s) && (' ' + norm([N.b[s].n, N.b[s].fa, AL[s] || ''].join(' '))).includes(' ' + v)).slice(0, 4); };
const all = () => lists(Object.keys(T).filter(t => num('x', t)));
let qt; function suggest() {
  const v = $('#gq').value, s = $('#sug'); if (norm(v).length < 2) { s.hidden = true; return; }
  const b = brandHits(v), B = b.map(k => `<a href="${burl(k)}">${ic.s}<b>${bn(k)}</b><small>${fn(N.b[k].c)} محصول</small></a>`).join('');
  s.hidden = false; s.innerHTML = B + '<p>در حال جستجو…</p>';
  all().then(L => { if ($('#gq').value !== v) return; const R = find(v, L); s.innerHTML = B + R.slice(0, 7).map(p => `<a href="${esc(purl(p))}">${img(p)}<span><span class="j-en">${esc(p.br)} ${esc(p.b)}</span><small>${typeName(p)} · ${p.ask ? 'استعلام قیمت' : fa(p.f) + ' تومان'}</small></span></a>`).join('') + (R.length ? `<a href="/shop/?q=${encodeURIComponent(v)}"><b>دیدن همهٔ ${fa(R.length)} نتیجه</b></a>` : b.length ? '' : '<p>چیزی پیدا نشد. اسم برند یا دسته رو امتحان کن.</p>'); }).catch(() => { s.innerHTML = B + '<p>اینترنت ضعیف است. دوباره امتحان کن.</p>'; });
}
$('#gq').value = here.get('q') || '';
$('#gq').addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(suggest, 220); });
$('#gq').addEventListener('focus', () => { if ($('#sug').innerHTML && norm($('#gq').value).length > 1) $('#sug').hidden = false; });
$('#find').addEventListener('submit', e => { const v = norm($('#gq').value); if (!v) e.preventDefault(); });

/* ---------- events ---------- */
addEventListener('click', e => {
  const c = s => e.target.closest && e.target.closest(s); let b; if (!c('.j,.j-card')) return;
  if (!c('#find')) $('#sug').hidden = true;
  if (c('#allb')) { mega(null); return drawer(); }
  if (b = c('[data-dr]')) return drawer(b.dataset.dr === '' ? undefined : b.dataset.dr);
  if (c('[data-dc]')) return closeD();
  if (c('#drawer a') || c('#mega a')) { closeD(); mega(null); }
  if (c('[data-cl]') || e.target.id === 'dlg') $('#dlg').close();
  if (b = c('[data-w]')) { e.preventDefault(); const k = b.dataset.w, on = !wish.some(x => x.k === k), p = reg[k] || wish.find(x => x.k === k); if (!p) return; wish = on ? [mini(p)].concat(wish).slice(0, 80) : wish.filter(x => x.k !== k); save('jd-wish2', wish); $$('[data-w]').forEach(x => { if (x.dataset.w === k) x.setAttribute('aria-pressed', on); }); acts(); toast(on ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد'); if (on) ev('wishlist'); return; }
  if (b = c('[data-sw]')) { const k = b.closest('.j-card'), p = reg[b.dataset.sw]; if (!p) return; const t = document.createElement('div'); t.innerHTML = card(p, k._v); t.firstElementChild._v = k._v; k.replaceWith(t.firstElementChild); return; }
  if (b = c('[data-ar]')) { const r = b.parentNode.querySelector('.j-rail,.j-looks'); r.scrollBy({ left: +b.dataset.ar * r.clientWidth * .85, behavior: calm ? 'auto' : 'smooth' }); return; }
  if (c('[data-cm]')) return copy($('#om').textContent, 'کپی شد');
  if (b = c('[data-to]')) return $('#' + b.dataset.to).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  if (c('#totop')) scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
});
document.addEventListener('click', e => { if (!e.target.closest('#find')) $('#sug').hidden = true; });
addEventListener('keydown', e => { if (e.key === 'Escape') { mega(null); closeD(); $('#sug').hidden = true; } });
addEventListener('scroll', () => { const t = $('#totop'); if (t) t.hidden = scrollY < 900; }, { passive: true });
addEventListener('resize', arrows);
/* portrait photos fill the card; the second photo is fetched on first hover */
addEventListener('load', e => { const i = e.target; if (i.tagName === 'IMG' && i.closest('.j-ph') && i.naturalHeight > i.naturalWidth * 1.12) i.classList.add('j-cov'); }, true);
addEventListener('mouseover', e => { const a = e.target.closest && e.target.closest('.j-ph'), i = a && a.querySelector('.j-alt[data-src]'); if (i) { i.src = i.dataset.src; i.removeAttribute('data-src'); } });
/* a photo that cannot load leaves an empty tile, not a broken icon */
addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && i.closest && i.closest('.j-ph,.j-im')) i.style.visibility = 'hidden'; }, true);
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => { foot(); arrows(); }) : (foot(), arrows());

window.JD = { $, $$, esc, fn, fa, ic, T, T1, G, DEP, FL, N, num, url, types, bn, burl, purl, typeName, src, img, price, tag, heart, card, rail, sec, more, seenRail, addSeen, arrows, list, lists, pool, all, get, uniq, mix, hue, hex, gOk, looks, similar, line, msg, sum, order, add, added, copy, toast, dlg, find, live, ok, load, save, calm, count, ev, reg, seeIt, byM, WA, IG, IGM, M, acts,
  get wish() { return wish; }, set wish(v) { wish = v; save('jd-wish2', v); acts(); }, get bag() { return bag; }, set bag(v) { bag = v; save('jd-bag2', v); acts(); } };
})();
