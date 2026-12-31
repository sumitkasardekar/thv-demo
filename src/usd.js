// US dollar prices for clients outside India. One source for every page, the proposal and the quote emails.
// Settings live in data.js (usd). The server-rendered HTML stays in rupees (good for search in India); each price is
// written as <span data-inr data-usd>, and assets/cur.js (written by build.js from clientJs below) switches the numbers,
// the tax wording and the ₹ / $ buttons in the browser.
// Run `node src/usd.js` to print every USD price.
const D = require('./data.js');
const C = D.usd;
// The short tax line shown next to USD prices: before the LUT is filed (gstExportReady false) and after.
const taxShort = (cfg = C) => String(cfg.gstExportReady ? cfg.taxNoteReady : cfg.taxNote);
// The full "Tax note" box: id tax-note is what the short line links to. In rupees it is a closed details item.
const TAXURL = 'https://www.theharsmitventures.com/websites/pricing#tax-note';
const taxBox = (esc, cfg = C, W) => {
  const w = words(W);
  const body = `<p>${esc(w.disclaimer || cfg.taxDisclaimer)}</p><p class="taxbox-l">${esc(w.disclaimer ? w.line : cfg.taxDisclaimerLine)}</p>`;
  return `<div class="taxbox" id="tax-note">${alt(`<details><summary>${esc(w.boxSum)}</summary>${body}</details>`, `<h3><i class="bi bi-receipt" aria-hidden="true"></i> ${esc(w.boxH)}</h3>${body}`, 'div')}</div>`;
};
// A translated page tells assets/cur.js its own short tax line and which words in it link to the tax note.
const metaNote = (esc, W, cfg = C) => { const w = words(W); const n = cfg.gstExportReady ? (w.noteReady || cfg.taxNoteReady) : (w.note || cfg.taxNote); return `<meta name="thv-taxnote" content="${esc(n)}" data-link="${esc(w.link)}">`; };

// The rounding rule (owner, 21 Dec 2026). Below $20: nearest whole dollar. Below $1,000: nearest whole number ending
// in 9. From $1,000: nearest number ending in 99. A tie rounds up.
function nice(x) {
  x = Number(x);
  if (!(x > 0)) return 0;
  const up = v => Math.floor(v + 0.5 + 1e-9);
  if (x < 20) return Math.max(1, up(x));
  if (x < 1000) return up((x - 9) / 10) * 10 + 9;
  return up((x - 99) / 100) * 100 + 99;
}
// Rupees to dollars with the config's rate and multiplier, before rounding.
const raw = (inr, cfg = C) => Number(inr) / cfg.rate * cfg.multiplier;
const round = (x, cfg = C) => cfg.round === 'nice' ? nice(x) : Math.round(x);

let crmCache;
const crmPlans = () => crmCache || (crmCache = require('./pages/crmplans.js'));

// The USD price for an item. `key` lets an override in data.js win; a few prices are derived from others so they agree.
function price(inr, key, cfg = C) {
  const o = cfg.overrides || {};
  if (key && o[key] != null) return Number(o[key]);
  // THV CRM as a quote-builder add-on is the CRM Essential plan for a year: 12 times its USD monthly price.
  if (key === 'addon.thvcrm') { const p = crmPlans().PLANS.find(x => x.key === 'essential'); return 12 * price(p.flat, 'crm.essential.flat', cfg); }
  return round(raw(inr, cfg), cfg);
}

// An add-on note that names a rupee price, in dollars (the price it names is looked up by key so the numbers agree).
const NOTE_KEY = { thvcrm: 'crm.essential.setup', appcustom: 'addon.appcustom' };
const note = (k, text) => text ? String(text).replace(/₹([\d,]+)/g, (all, n) => fmtUsd(price(+n.replace(/,/g, ''), NOTE_KEY[k]))) : '';
// The same note as HTML for both currencies, its amount marked for the owner's saved changes (src/prices.js).
function noteAlt(esc, k, text) {
  const key = NOTE_KEY[k];
  if (!key) return alt(esc(text), esc(note(k, text)));
  const i = esc(text).replace(/₹([\d,]+)/g, (all, n) => pin(+n.replace(/,/g, ''), key));
  const u = esc(String(text)).replace(/₹([\d,]+)/g, (all, n) => pus(price(+n.replace(/,/g, ''), key), key));
  return alt(i, u);
}
const fmtUsd = n => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
const fmtInr = n => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');

// A price that switches with the currency. `u` is a key (string) or the USD amount itself (number).
// `pk` names the price for the owner's saved changes (src/prices.js, assets/prices.js): a key, a sum such as
// "plan.growth+addon.domain" or "min:plan.starter,plan.essential". When `u` is a key it is used as `pk` too.
// Hosting and maintenance have one price per plan group (table() lists plan.<first plan of the group>.host): any plan's
// key is turned into that one, so plan.growth.host and plan.essential.host name the same price.
function canon(k) {
  const m = /^plan\.([a-z]+)\.(host|amc)$/.exec(k);
  if (!m) return k;
  const p = D.plans.find(x => x.key === m[1]);
  const f = p && D.plans.find(x => x.group === p.group && x[m[2]] === p[m[2]]);
  return f ? 'plan.' + f.key + '.' + m[2] : k;
}
const pkOf = (u, pk) => (pk || (typeof u === 'string' ? u : '')).split('+').map(t => t.replace(/[a-z][a-z0-9.]*$/, canon)).join('+');
const pkAttr = pk => pk ? ` data-pk="${pk}"` : '';
function m(inr, u, pk) {
  const usd = typeof u === 'number' ? u : price(inr, u);
  return `<span data-inr="${Math.round(inr)}" data-usd="${usd}"${pkAttr(pkOf(u, pk))}>${fmtInr(inr)}</span>`;
}
// A price in one currency only (plain text inside a rupee-only or dollar-only sentence), still marked for the saved
// changes. `x` multiplies the rupee amount, for example 1.18 for the price with GST.
const pin = (inr, pk, x) => `<span data-pk="${pk}" data-pk-cur="inr"${x && x !== 1 ? ` data-pk-x="${x}"` : ''}>${fmtInr(Math.round(inr * (x || 1)))}</span>`;
const pus = (usd, pk) => `<span data-pk="${pk}" data-pk-cur="usd">${fmtUsd(usd)}</span>`;
// Tax wording: shown as written for rupees; in dollars it becomes the taxNote.
//   mode '' or 's' -> the short tax line        mode 'sp' -> a space, then the short tax line
//   mode 'i' -> nothing (rupee wording in the middle of a sentence, such as " plus GST"; put its leading space inside)
// "tax note" in the short line becomes a link to the Tax note box (#tax-note on the page, else the prices page).
const tax = (text, mode = '') => `<span data-tax="${mode}">${text}</span>`;
// Two versions of the same words: one for rupees, one for dollars.
const alt = (inrHtml, usdHtml, tag = 'span') => `<${tag} data-cur="inr">${inrHtml}</${tag}><${tag} data-cur="usd" hidden>${usdHtml}</${tag}>`;
const only = (cur, html, tag = 'span') => `<${tag} data-cur="${cur}"${cur === 'usd' ? ' hidden' : ''}>${html}</${tag}>`;
// The ₹ / $ switch. Server-rendered so nothing moves when the script runs.
// Words for the switch and the tax note. Translated pages pass their own (src/i18n/<code>.js usd), English is the fallback.
const EN = { prices: 'Prices in', inr: 'Indian rupees', usd: 'US dollars', show: 'Show prices in', boxH: 'Tax note', boxSum: 'Clients outside India: taxes', link: 'tax note' };
const words = W => Object.assign({}, EN, W || {});
// Small inline SVG flags next to "₹ INR" and "$ USD" (emoji flags do not show on Windows). Decorative: the button label
// already says the currency, so the flags are aria-hidden.
const US_STRIPES = Array.from({ length: 7 }, (_, i) => `<rect y="${(i * 24 / 13).toFixed(2)}" width="18" height="0.92" fill="#b22234"/>`).join('');
const FLAG = {
  inr: '<svg class="flg" viewBox="0 0 18 12" width="18" height="12" aria-hidden="true" focusable="false"><rect width="18" height="4" fill="#f93"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#138808"/><circle cx="9" cy="6" r="1.5" fill="none" stroke="#000080" stroke-width=".5"/></svg>',
  usd: `<svg class="flg" viewBox="0 0 18 12" width="18" height="12" aria-hidden="true" focusable="false"><rect width="18" height="12" fill="#fff"/>${US_STRIPES}<rect width="7.6" height="6.46" fill="#3c3b6e"/></svg>`
};
const sw = (cls = '', W) => { const w = words(W); return `<div class="cursw${cls ? ' ' + cls : ''}" role="group" aria-label="${w.show}"><span class="cursw-l" aria-hidden="true">${w.prices}</span><button type="button" data-cursel="inr" aria-pressed="true" aria-label="${w.inr}">${FLAG.inr}₹ INR</button><button type="button" data-cursel="usd" aria-pressed="false" aria-label="${w.usd}">${FLAG.usd}$ USD</button></div>`; };
// cur.js, then prices.js (the owner's saved price changes, src/prices.js), which needs the currency switch first.
const script = '<script src="/assets/cur.js"></script><script src="/assets/prices.js"></script>';

// The browser side, written to assets/cur.js by build.js. Picks the currency (URL ?cur=, then the saved choice, then
// the time zone: Asia/Kolkata or Asia/Calcutta means rupees), applies it and tells page scripts with a thv:cur event.
function clientJs(cfg = C) {
  const note = taxShort(cfg);
  return `// Written by src/build.js from src/usd.js. Do not edit here.
(function(){var NOTE=${JSON.stringify(note)},TAXURL=${JSON.stringify(TAXURL)},KEY='thvCur';
function pick(){var q=null;try{q=new URLSearchParams(location.search).get('cur')}catch(e){}if(q==='usd'||q==='inr'){try{localStorage.setItem(KEY,q)}catch(e){}return q}
var s=null;try{s=localStorage.getItem(KEY)}catch(e){}if(s==='usd'||s==='inr')return s;
var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}return !tz||/^Asia\\/(Kolkata|Calcutta)$/.test(tz)?'inr':'usd'}
function usd(n){return '$'+Math.round(+n||0).toLocaleString('en-US')}
function inr(n){return '\\u20b9'+Math.round(+n||0).toLocaleString('en-IN')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function noteHtml(){var u=document.getElementById('tax-note')?'#tax-note':TAXURL,mt=document.querySelector('meta[name=thv-taxnote]'),n=mt?mt.content:NOTE,w=mt?mt.getAttribute('data-link')||'tax note':'tax note',e=esc(n),k=esc(w),i=e.indexOf(k);return i<0?e+' <a href="'+u+'">'+k+'</a>':e.slice(0,i)+'<a href="'+u+'">'+k+'</a>'+e.slice(i+k.length)}
var T={cur:pick(),note:NOTE,usd:usd,inr:inr,
 fmt:function(n){return T.cur==='usd'?usd(n):inr(n)},
 taxHtml:function(mode){return mode==='i'?'':(mode==='sp'?' ':'')+noteHtml()},noteHtml:noteHtml,
 set:function(c,save){if(c!=='usd'&&c!=='inr')return;T.cur=c;if(save){try{localStorage.setItem(KEY,c)}catch(e){}}apply();
  try{document.dispatchEvent(new CustomEvent('thv:cur',{detail:c}))}catch(e){}}};
function apply(){var u=T.cur==='usd',d=document;d.documentElement.classList.toggle('cur-usd',u);
 d.querySelectorAll('[data-usd]').forEach(function(e){if(e.dataset.inrText==null)e.dataset.inrText=e.textContent;e.textContent=u?usd(e.dataset.usd):e.dataset.inrText});
 d.querySelectorAll('[data-tax]').forEach(function(e){if(e.dataset.inrHtml==null)e.dataset.inrHtml=e.innerHTML;e.innerHTML=u?T.taxHtml(e.dataset.tax):e.dataset.inrHtml});
 d.querySelectorAll('[data-cur]').forEach(function(e){e.hidden=e.dataset.cur!==T.cur});
 d.querySelectorAll('[data-cursel]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.cursel===T.cur))})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-cursel]');if(b){T.set(b.dataset.cursel,true);try{window.va&&window.va('event',{name:'currency_switch',data:{to:b.dataset.cursel}})}catch(x){}}});
window.THVCUR=T;apply()})();
`;
}

// Prices inside plain text (FAQ answers, translated sentences) that is escaped later. mk() leaves a marker that
// build.js turns into a switching price span in page text, and into the plain rupee price inside tags, scripts
// and links (JSON-LD, WhatsApp messages, titles). tk() does the same for tax wording (mode as in tax()).
// A third part (after \uE006) carries the price key for the saved changes (see m()). In dollar-only text (usdText) the
// marker becomes \uE007<usd>\uE006<key>\uE002, a dollar amount that the saved changes can still replace.
const mk = (inr, u, pk) => { const k = pkOf(u, pk); return '\uE000' + Math.round(inr) + '\uE001' + (typeof u === 'number' ? u : price(inr, u)) + (k ? '\uE006' + k.replace(/\./g, '_') : '') + '\uE002'; };
const tk = (text, mode = 'i') => '\uE003' + mode + '\uE004' + text + '\uE005';
const MK = /\uE000(\d+)\uE001(\d+)(?:\uE006([^\uE002]*))?\uE002/g, TK = /\uE003([a-z]*)\uE004([^\uE005]*)\uE005/g;
const UK = /\uE007(\d+)\uE006([^\uE002]*)\uE002/g;
// Inside a marker the dots of a key are written as _ (sentences are split at dots in usdify()); dk() puts them back.
const dk = k => k ? k.replace(/_/g, '.') : k;
const plain = s => String(s).replace(MK, (a, i) => fmtInr(+i)).replace(UK, (a, u) => fmtUsd(+u)).replace(TK, (a, mo, t) => t);
const usdText = s => String(s).replace(MK, (a, i, u) => fmtUsd(+u)).replace(TK, '');
// The same for page text: a marked price stays marked (\uE007), so unmark() writes it as a dollar span the owner's
// saved changes can replace.
const usdTextK = s => String(s).replace(MK, (a, i, u, k) => k ? '\uE007' + u + '\uE006' + k + '\uE002' : fmtUsd(+u)).replace(TK, '');
// Encoded markers (inside a wa.me link) become the encoded rupee price.
const E = c => encodeURIComponent(c);
const MKE = new RegExp(E('\uE000') + '(\\d+)' + E('\uE001') + '(\\d+)' + '(?:' + E('\uE006') + '.*?)?' + E('\uE002'), 'g');
const UKE = new RegExp(E('\uE007') + '(\\d+)' + E('\uE006') + '.*?' + E('\uE002'), 'g');
const TKE = new RegExp(E('\uE003') + '([a-z]*)' + E('\uE004') + '(.*?)' + E('\uE005'), 'g');
function unmark(html) {
  if (!/[\uE000\uE003\uE007]|%EE%80%8[037]/.test(html)) return html;
  html = html.replace(MKE, (a, i) => E(fmtInr(+i))).replace(UKE, (a, u) => E(fmtUsd(+u))).replace(TKE, (a, mo, t) => t);
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<title>[\s\S]*?<\/title>|<textarea[\s\S]*?<\/textarea>|<[^>]+>|[^<]+/g, c => {
    if (c[0] === '<') return plain(c);
    return c.replace(MK, (a, i, u, k) => m(+i, +u, dk(k))).replace(UK, (a, u, k) => pus(+u, dk(k))).replace(TK, (a, mo, t) => tax(t, mo));
  });
}
// Translated or English sentences with prices and GST wording, for rupees and for dollars. In dollars a sentence that
// only states GST (such as "All prices are plus 18% GST.") is left out, "+ 18% GST" or "plus GST" next to a price is
// dropped, and the short tax line is added once. `skip` keeps the text as it is (the GST questions themselves).
const GSTRX = /\s*(?:\+|plus)\s*(?:18%\s*)?GST|\s*(?:\(\s*)?18%\s*GST(?:\s*\))?/gi;
const SENT = /[^.।۔!?]+[.।۔!?]*\s*/g;
function usdify(text) {
  const t = String(text);
  if (!/GST/.test(t)) return { usd: usdText(t), usdK: usdTextK(t), dropped: false };
  let dropped = false;
  const out = (t.match(SENT) || [t]).map(x => {
    const hasTax = /(?:\+|plus)\s*(?:18%\s*)?GST|18%\s*GST/i.test(x), hasPrice = /\uE000|₹/.test(x);
    if (hasTax && !hasPrice) { dropped = true; return ''; }
    if (hasTax) { dropped = true; return x.replace(GSTRX, ''); }
    return x;
  }).join('').trim().replace(/\s*[,،]\s*(?=[.।۔!?]|$)/g, '');
  return { usd: usdText(out), usdK: usdTextK(out), dropped };
}
// HTML for a sentence: prices switch; if it states GST, a dollar version follows it (with the short tax line).
function tx(esc, text, skip) {
  const t = String(text);
  if (skip || !/GST/.test(t)) return esc(t);
  const r = usdify(t);
  if (!r.dropped) return esc(t);
  const u = r.usdK && !/[.।۔!?:]$/.test(r.usd) ? r.usdK + '.' : r.usdK;
  return alt(esc(t), esc(u) + tax('', u ? 'sp' : ''));
}

// The price tiers of the design styles, without the `approved` switch.
const styleTiers = () => Object.entries(D.styleTiers || {}).filter(([k]) => k !== 'approved');
// The design charge for a style tier on a plan, in rupees and in dollars (0 for the standard tier).
const styleExtra = (tier, plan) => ((D.styleTiers[tier] || {}).extra || {})[plan] || 0;
const styleUsd = (tier, plan, cfg = C) => styleExtra(tier, plan) ? price(styleExtra(tier, plan), 'style.' + tier + '.' + plan, cfg) : 0;
// Every USD price, for the table in the report and `node src/usd.js`.
function table(cfg = C) {
  const out = [];
  const add = (group, name, inr, key, unit = '') => out.push({ group, name, inr, usd: price(inr, key, cfg), key, unit });
  for (const p of D.plans) add('Plan', p.name, p.price, 'plan.' + p.key, 'one-time');
  const seen = new Set();
  for (const p of D.plans) for (const f of ['host', 'amc']) { const id = f + p[f]; if (seen.has(id)) continue; seen.add(id); add('Yearly', (f === 'host' ? 'Hosting and SSL' : 'Yearly maintenance') + ' (' + p.group + ' plans)', p[f], 'plan.' + p.key + '.' + f, 'a year'); }
  for (const a of D.addons) { const [k, , n, , pr, unit, o = {}] = a; if (typeof pr !== 'number') continue; add('Add-on', n, pr, 'addon.' + k, (o.from ? 'from, ' : '') + (o.setup ? 'setup' : unit) + (o.proposed ? ', not yet approved' : '')); if (o.yr) add('Add-on', n + ' yearly charge', o.yr, 'addon.' + k + '.yr', 'a year'); }
  for (const k of D.kits) add('Bundle', k.name, k.price, 'kit.' + k.key, 'one-time');
  // Design charge per style tier and plan (data.js styleTiers): listed even while the amounts await approval, so the
  // dollar prices are ready the day styleTiers.approved is set to true.
  for (const [t, T] of styleTiers()) for (const p of D.plans) { const x = (T.extra || {})[p.key]; if (x) add('Design', T.name + ', ' + p.name, x, 'style.' + t + '.' + p.key, D.styleTiers.approved ? 'one-time' : 'one-time, not yet approved'); }
  const CP = crmPlans();
  for (const p of CP.PLANS) { add('CRM', 'CRM ' + p.name, p.flat, 'crm.' + p.key + '.flat', 'a month, billed yearly'); add('CRM', 'CRM ' + p.name + ' extra user', p.extra, 'crm.' + p.key + '.extra', 'a user a month, billed yearly'); add('CRM', 'CRM ' + p.name + ' setup', p.setup, 'crm.' + p.key + '.setup', p.setupFrom ? 'from, one-time' : 'one-time'); }
  CP.ADDONS.forEach((a, i) => add('CRM add-on', a[1], a[3], 'crmaddon.' + i, a[4]));
  CP.WORK.forEach((a, i) => add('CRM work', a[1], a[3], 'crmwork.' + i, a[4]));
  return out;
}

// The quote emails (functions/api/quote-mail.js) run on Vercel and Cloudflare without src/, so the wording they need
// is copied into functions/api/usd-config.js by build.js.
// STYLES lets the quote API check the design style and its charge: style key -> tier, and per tier and plan the charge
// in rupees (inr) and dollars (usd). `approved` mirrors data.js styleTiers.approved: while false no charge is expected.
const styleConfig = (cfg = C) => ({ approved: !!D.styleTiers.approved, styles: Object.fromEntries(D.styles.map(s => [s.key, { name: s.name, tier: s.tier }])),
  tiers: Object.fromEntries(styleTiers().map(([t, T]) => [t, { name: T.name, inr: Object.fromEntries(D.plans.map(p => [p.key, styleExtra(t, p.key)])), usd: Object.fromEntries(D.plans.map(p => [p.key, styleUsd(t, p.key, cfg)])) }])),
  kits: Object.fromEntries(D.kits.map(k => [k.key, k.plan])), plans: Object.fromEntries(D.plans.map(p => [p.key, p.name])) });
// Add-ons whose price the owner has not approved yet (data.js addons, `proposed: 1`): key -> name. The quote API accepts
// these keys, expects no amount for them and tells the team and the visitor the price is confirmed in the quotation.
const proposedAddons = () => Object.fromEntries(D.addons.filter(a => (a[6] || {}).proposed).map(a => [a[0], a[2]]));
const serverConfig = (cfg = C) => `// Written by src/build.js from the usd settings in src/data.js. Change it there, then run node src/build.js.
export const USD = ${JSON.stringify({ taxNote: taxShort(cfg), taxDisclaimer: cfg.taxDisclaimer, taxDisclaimerLine: cfg.taxDisclaimerLine, gstExportReady: !!cfg.gstExportReady })};
// Design styles and their charges (data.js styles and styleTiers), for the check in quote.js.
export const STYLES = ${JSON.stringify(styleConfig(cfg))};
// Add-ons with a proposed price that is not yet approved (data.js addons, proposed: 1), for the check in quote.js.
export const ADDONS = ${JSON.stringify({ proposed: proposedAddons() })};
`;

module.exports = { usdTextK, canon, noteAlt, pin, pus, pkOf, FLAG, proposedAddons, styleTiers, styleExtra, styleUsd, styleConfig, NOTE_KEY, cfg: C, EN, words, metaNote, mk, tk, plain, usdText, unmark, usdify, tx, taxShort, taxBox, TAXURL, note, nice, raw, round, price, fmtUsd, fmtInr, m, tax, alt, only, sw, script, clientJs, table, serverConfig };

if (require.main === module) {
  console.log(`USD at rate ${C.rate} x ${C.multiplier}`);
  for (const r of table()) console.log(`${r.group.padEnd(11)} ${r.name.padEnd(44)} ${fmtInr(r.inr).padStart(10)} -> ${fmtUsd(r.usd).padStart(8)}  ${r.unit}`);
}
