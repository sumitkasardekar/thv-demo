// Prices the owner changes in the main website's admin (Admin > Website > Website prices, in the theharsmitventures
// repo: src/lib/websitePrices.ts, docs/website-prices.md).
//
// How it fits together:
//   1. The build writes the default prices (from data.js and src/pages/crmplans.js, the same list `node src/usd.js`
//      prints) to dist-www/websites/prices.json. The admin screen reads that file.
//   2. The owner's changes are saved in Supabase (website_prices: one row per changed price, null = keep the default;
//      website_price_settings: the dollar rate and multiplier).
//   3. Every page that shows prices loads assets/prices.js (written here): it reads the two tables once (short timeout,
//      cached in sessionStorage for 5 minutes) and replaces the prices marked data-pk in the HTML. If the read fails,
//      the prices written in the HTML stay. The quote check (functions/api/quote.js) applies the same rule on the server.
//   4. Optional: THV_PRICE_OVERRIDES_URL bakes the saved prices into the next build (search engines then see them too).
// The rule (RULE below) is one piece of source text, used by the build (Node), the pages (browser) and the quote check
// (functions/api/price-rule.js, written by build.js), so the three can never disagree. It matches effectivePrice() in
// the admin's websitePrices.ts.
const D = require('./data.js');
const U = require('./usd.js');

// Where the saved prices live. The key is the main website's publishable (anon) key: public, meant for browsers, and
// it can only read the price columns (see the migration 20261231120000_website_prices.sql in the main website repo).
const SOURCE = D.priceSource;

// Groups, in the order the admin shows them.
const GROUP = { Plan: 'Plans', Yearly: 'Yearly running costs', Design: 'Design charges', 'Add-on': 'Add-ons', Bundle: 'Bundles', CMS: 'CMS', CRM: 'CRM', 'CRM add-on': 'CRM', 'CRM work': 'CRM' };
const ORDER = ['Plans', 'Yearly running costs', 'Design charges', 'Add-ons', 'Bundles', 'CMS', 'CRM'];

// Every price with its key, as the admin lists it: { key, group, label, inr, unit, usd, approved, usdFixed? }.
// Built from U.table() so the keys, rupee and dollar amounts are exactly the ones `node src/usd.js` prints.
function items(cfg = U.cfg) {
  const fixed = fixedKeys(cfg);
  const proposed = U.proposedAddons();
  const rows = U.table(cfg).map(r => {
    const cms = /^addon\.cms\d/.test(r.key);
    const group = cms ? 'CMS' : GROUP[r.group];
    const label = r.group === 'CRM add-on' ? 'CRM add-on: ' + r.name : r.group === 'CRM work' ? 'CRM work: ' + r.name : r.name;
    const addonKey = (r.key.match(/^addon\.([a-z0-9]+)$/) || [])[1];
    const approved = r.group === 'Design' ? !!D.styleTiers.approved : !(addonKey && proposed[addonKey]);
    const it = { key: r.key, group, label, inr: r.inr, unit: String(r.unit).replace(/, not yet approved$/, ''), usd: r.usd, approved };
    if (fixed.has(r.key)) it.usdFixed = true;
    return it;
  });
  return ORDER.flatMap(g => rows.filter(r => r.group === g));
}
// Dollar prices set by hand (data.js usd.overrides) and the ones worked out from them (THV CRM as an add-on is 12 months
// of the CRM Essential plan, see usd.js price()).
function fixedKeys(cfg = U.cfg) {
  const s = new Set(Object.keys(cfg.overrides || {}));
  s.add('addon.thvcrm');
  return s;
}
// The defaults file: dist-www/websites/prices.json.
const file = (cfg = U.cfg) => ({ version: 1, usd: { rate: cfg.rate, multiplier: cfg.multiplier, round: cfg.round }, items: items(cfg) });
// The same defaults, small, for the page script and the quote check: { usd, items: { key: [inr, usd, approved, usdFixed] } }.
const compact = (cfg = U.cfg) => { const f = file(cfg); return { usd: f.usd, items: Object.fromEntries(f.items.map(i => [i.key, [i.inr, i.usd, i.approved ? 1 : 0, i.usdFixed ? 1 : 0]])) }; };

// ---------------------------------------------------------------------------------------------------------------- rule
// Plain ES5 so it runs in every browser as it is. def = compact() above; rows = website_prices rows; set = the
// website_price_settings row (or null). Returns { settings, items: { key: { inr, usd, approved } }, changed }.
// Bad values in a row (not a number, below 0) are ignored, so a typo in the database can never show a broken price.
const RULE = `function thvNice(x){x=Number(x);if(!(x>0))return 0;var up=function(v){return Math.floor(v+0.5+1e-9)};
if(x<20)return Math.max(1,up(x));if(x<1000)return up((x-9)/10)*10+9;return up((x-99)/100)*100+99}
function thvWorked(inr,s){var v=Number(inr)/s.rate*s.multiplier;return s.round==='nice'?thvNice(v):Math.round(v)}
function thvNum(v,min,max){if(v===null||v===undefined||v==='')return null;var n=Number(v);return isFinite(n)&&n>=min&&n<=max?n:null}
function thvEffective(def,rows,set){
var d=def.usd,s={rate:d.rate,multiplier:d.multiplier,round:d.round},r,k,out={},by={},changed=false,i;
if(set){r=thvNum(set.rate,1,10000);if(r!==null)s.rate=r;r=thvNum(set.multiplier,0.01,100);if(r!==null)s.multiplier=r}
var same=s.rate===d.rate&&s.multiplier===d.multiplier;
if(rows&&rows.length)for(i=0;i<rows.length;i++){r=rows[i];if(r&&typeof r.key==='string'&&def.items.hasOwnProperty(r.key))by[r.key]=r}
for(k in def.items){if(!def.items.hasOwnProperty(k))continue;var it=def.items[k],row=by[k]||null,
 inr=row?thvNum(row.inr,0,1e9):null,usdO=row?thvNum(row.usd,0,1e8):null,ap=row&&typeof row.approved==='boolean'?row.approved:!!it[2];
 if(inr===null)inr=it[0];
 var fixed=it[3]?true:it[1]!==thvWorked(it[0],d),usd=usdO!==null?Math.round(usdO):(inr===it[0]&&(fixed||same)?it[1]:thvWorked(inr,s));
 out[k]={inr:inr,usd:usd,approved:ap};if(inr!==it[0]||usd!==it[1]||ap!==!!it[2])changed=true}
return {settings:s,items:out,changed:changed}}`;
// eslint-disable-next-line no-new-func
const rule = new Function(RULE + '\nreturn { nice: thvNice, worked: thvWorked, effective: thvEffective };')();

// The URLs and headers for the two tables (the same for the pages, the quote check and the build).
const urls = (base = SOURCE.url) => ({
  prices: base.replace(/\/$/, '') + '/rest/v1/website_prices?select=key,inr,usd,approved,updated_at',
  settings: base.replace(/\/$/, '') + '/rest/v1/website_price_settings?select=rate,multiplier,updated_at&id=eq.1'
});

// ---------------------------------------------------------------------------------------------------------- the pages
// assets/prices.js. Marks it reads in the HTML (written by usd.js m() and mk(), and by the pages):
//   data-pk="<price>"                on a switching price span (data-inr / data-usd): both amounts are replaced
//   data-pk="<price>" data-pk-cur    "inr" or "usd": plain text in that currency only; data-pk-x multiplies (1.18 = with GST)
//   data-pk-ok="<key>"               shown only while the price is approved; data-pk-no="<key>" only while it is not
// <price> is a key ("plan.growth"), a sum ("plan.growth+addon.domain+plan.essential.host", "12*crm.essential.flat",
// "plan.starterplus+addon.gbp+-kit.godigital" for a saving),
// or the lowest of several ("min:plan.starter,plan.starterplus").
// It also sets window.THVPRICES = { get(key) -> { inr, usd, approved }, eff, changed, done } and sends a thv:prices event
// before it re-applies the currency (assets/cur.js sends thv:cur), so page scripts can update their own numbers.
function clientJs(cfg = U.cfg) {
  const u = urls();
  return `// Written by src/build.js from src/prices.js. Do not edit here.
(function(){var DEF=${JSON.stringify(compact(cfg))},URLS=${JSON.stringify(u)},KEY=${JSON.stringify(SOURCE.key)},CK='thvPrices1',TTL=${SOURCE.cacheMs},TO=${SOURCE.timeoutMs};
${RULE}
var P={def:DEF,eff:null,changed:false,done:false,get:function(k){var e=P.eff&&P.eff[k],d=DEF.items[k];if(e)return e;return d?{inr:d[0],usd:d[1],approved:!!d[2]}:null},
 val:function(expr,cur){return val(expr,cur)},effective:thvEffective};
window.THVPRICES=P;
function val(expr,cur){expr=String(expr||'');var mn=expr.indexOf('min:')===0,parts=(mn?expr.slice(4).split(','):expr.split('+')),t=mn?Infinity:0,i,m,e;
 for(i=0;i<parts.length;i++){m=/^\\s*(-?)(?:(\\d+(?:\\.\\d+)?)\\*)?([a-z0-9.]+)\\s*$/.exec(parts[i]);if(!m)return null;e=P.get(m[3]);if(!e)return null;var v=(m[1]?-1:1)*(m[2]?+m[2]:1)*e[cur];t=mn?Math.min(t,v):t+v}
 return t}
function fi(n){return '\\u20b9'+Math.round(+n||0).toLocaleString('en-IN')}
function fu(n){return '$'+Math.round(+n||0).toLocaleString('en-US')}
function paint(){var d=document;
 d.querySelectorAll('[data-pk]').forEach(function(el){var x=el.getAttribute('data-pk'),c=el.getAttribute('data-pk-cur'),i=val(x,'inr'),u=val(x,'usd');if(i===null||u===null)return;
  if(c==='inr'){el.textContent=fi(i*(+el.getAttribute('data-pk-x')||1));return}
  if(c==='usd'){el.textContent=fu(u);return}
  if(el.hasAttribute('data-inr')){el.setAttribute('data-inr',Math.round(i));el.setAttribute('data-usd',Math.round(u));el.dataset.inrText=fi(i);el.textContent=window.THVCUR&&THVCUR.cur==='usd'?fu(u):fi(i)}});
 d.querySelectorAll('[data-pk-ok],[data-pk-no]').forEach(function(el){var ok=el.hasAttribute('data-pk-ok'),e=P.get(el.getAttribute(ok?'data-pk-ok':'data-pk-no'));if(e)el.hidden=ok?!e.approved:e.approved})}
function use(rows,set){var r;try{r=thvEffective(DEF,rows,set)}catch(e){return}P.eff=r.items;P.changed=r.changed;P.settings=r.settings;P.done=true;
 if(r.changed){var go=function(){paint();try{document.dispatchEvent(new CustomEvent('thv:prices',{detail:P}))}catch(e){}if(window.THVCUR)THVCUR.set(THVCUR.cur)};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()}}
function get(url){var c=window.AbortController?new AbortController():null,t=setTimeout(function(){if(c)c.abort()},TO);
 return fetch(url,{headers:{apikey:KEY,Accept:'application/json'},signal:c?c.signal:undefined,credentials:'omit'}).then(function(r){clearTimeout(t);if(!r.ok)throw new Error(r.status);return r.json()})}
var cached=null;try{cached=JSON.parse(sessionStorage.getItem(CK)||'null')}catch(e){}
if(cached&&cached.t&&Date.now()-cached.t<TTL&&Array.isArray(cached.rows)){use(cached.rows,cached.set);return}
if(!window.fetch)return;
Promise.all([get(URLS.prices),get(URLS.settings)]).then(function(a){var rows=Array.isArray(a[0])?a[0]:[],set=Array.isArray(a[1])?a[1][0]||null:null;
 try{sessionStorage.setItem(CK,JSON.stringify({t:Date.now(),rows:rows,set:set}))}catch(e){}use(rows,set)},function(){});
})();
`;
}

// ------------------------------------------------------------------------------------------------- the quote check
// functions/api/price-rule.js: the defaults, the rule and a small fetch with a timeout and a cache (written by build.js).
function serverJs(cfg = U.cfg) {
  return `// Written by src/build.js from src/prices.js. Change prices in src/data.js or in the main website's admin.
// The quote check (quote.js) uses livePrices(): the prices the pages show, with the owner's saved changes applied.
export const PRICE_DEFAULTS = ${JSON.stringify(compact(cfg))};
export const PRICE_URLS = ${JSON.stringify(urls())};
export const PRICE_KEY = ${JSON.stringify(SOURCE.key)};
// Names of every add-on (data.js addons), so an add-on the owner marks as not approved can be named in the emails.
export const ADDON_NAMES = ${JSON.stringify(Object.fromEntries(D.addons.map(a => [a[0], a[2]])))};
${RULE}
export const nice = thvNice, worked = thvWorked, effective = thvEffective;
let cache = null;
export function _resetPriceCache() { cache = null; }
// The saved changes, read with a timeout of about 2 seconds and kept for a minute. On any error: the built prices.
export async function livePrices({ fetcher = globalThis.fetch, now = Date.now(), timeoutMs = 2000, ttlMs = 60000 } = {}) {
  if (cache && now - cache.t < ttlMs) return cache.r;
  let r;
  try {
    const get = async url => {
      const c = typeof AbortController === 'function' ? new AbortController() : null;
      const t = setTimeout(() => c && c.abort(), timeoutMs);
      try {
        const res = await fetcher(url, { headers: { apikey: PRICE_KEY, Accept: 'application/json' }, signal: c ? c.signal : undefined });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } finally { clearTimeout(t); }
    };
    const [rows, set] = await Promise.all([get(PRICE_URLS.prices), get(PRICE_URLS.settings)]);
    r = Object.assign(thvEffective(PRICE_DEFAULTS, Array.isArray(rows) ? rows : [], Array.isArray(set) ? set[0] || null : null), { live: true });
  } catch (e) {
    r = Object.assign(thvEffective(PRICE_DEFAULTS, [], null), { live: false });
    cache = { t: now - ttlMs + 10000, r };   // try again in 10 seconds
    return r;
  }
  cache = { t: now, r };
  return r;
}
`;
}

// ------------------------------------------------------------------------------------------------ the build (optional)
// THV_PRICE_OVERRIDES_URL=<Supabase project URL> bakes the saved prices into the build: data.js values (and the CRM
// price lists) are changed in memory before the pages are made. Reads with node's fetch in a child process, so the
// synchronous build can wait for it. Returns null when the variable is not set; stops the build if the read fails, so
// a build never bakes in half the changes silently.
function readOverridesSync(base) {
  const { execFileSync } = require('child_process');
  const u = urls(base);
  const code = `const H={apikey:${JSON.stringify(SOURCE.key)},Accept:'application/json'};
Promise.all([${JSON.stringify(u.prices)},${JSON.stringify(u.settings)}].map(x=>fetch(x,{headers:H,signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw new Error(x+' HTTP '+r.status);return r.json()})))
.then(a=>process.stdout.write(JSON.stringify({rows:a[0],set:Array.isArray(a[1])?a[1][0]||null:null})),e=>{console.error(String(e&&e.message||e));process.exit(1)})`;
  return JSON.parse(execFileSync(process.execPath, ['-e', code], { encoding: 'utf8', timeout: 30000 }));
}
// Applies saved changes to data.js (in memory) so the build writes them into the HTML. Returns a list of what changed.
function bake({ rows, set }, cfg = U.cfg) {
  const def = compact(cfg);
  const r = rule.effective(def, rows, set);
  const CP = require('./pages/crmplans.js');
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
  const log = [];
  const setInr = (key, v) => {
    let m;
    if ((m = key.match(/^plan\.([a-z]+)$/))) P[m[1]].price = v;
    else if ((m = key.match(/^plan\.([a-z]+)\.(host|amc)$/))) { const g = P[m[1]].group; D.plans.filter(p => p.group === g).forEach(p => { p[m[2]] = v; }); }
    else if ((m = key.match(/^addon\.([a-z0-9]+)\.yr$/))) (AD[m[1]][6] = AD[m[1]][6] || {}).yr = v;
    else if ((m = key.match(/^addon\.([a-z0-9]+)$/))) AD[m[1]][4] = v;
    else if ((m = key.match(/^kit\.([a-z]+)$/))) D.kits.find(k => k.key === m[1]).price = v;
    else if ((m = key.match(/^style\.([a-z]+)\.([a-z]+)$/))) D.styleTiers[m[1]].extra[m[2]] = v;
    else if ((m = key.match(/^crm\.([a-z]+)\.(flat|extra|setup)$/))) CP.PLANS.find(p => p.key === m[1])[m[2]] = v;
    else if ((m = key.match(/^crmaddon\.(\d+)$/))) CP.ADDONS[+m[1]][3] = v;
    else if ((m = key.match(/^crmwork\.(\d+)$/))) CP.WORK[+m[1]][3] = v;
  };
  for (const [k, e] of Object.entries(r.items)) {
    const d = def.items[k];
    if (e.inr !== d[0]) { setInr(k, e.inr); log.push(`${k}: rupees ${d[0]} -> ${e.inr}`); }
    if (e.approved !== !!d[2]) {
      const am = k.match(/^addon\.([a-z0-9]+)$/);
      if (am) { const o = (AD[am[1]][6] = AD[am[1]][6] || {}); if (e.approved) delete o.proposed; else o.proposed = 1; log.push(`${k}: approved ${!!d[2]} -> ${e.approved}`); }
      else if (/^style\./.test(k)) log.push(`${k}: approved ${!!d[2]} -> ${e.approved} (design charges are approved together in data.js styleTiers.approved; not baked)`);
    }
  }
  // dollars: the new rate and multiplier, plus an exact price for every item whose effective dollar price differs from
  // what the build would now work out.
  cfg.rate = r.settings.rate; cfg.multiplier = r.settings.multiplier;
  cfg.overrides = Object.assign({}, cfg.overrides);
  for (const it of items(cfg)) {
    const e = r.items[it.key];
    if (e && e.usd !== it.usd) { cfg.overrides[it.key] = e.usd; log.push(`${it.key}: dollars ${it.usd} -> ${e.usd}`); }
  }
  return log;
}

module.exports = { SOURCE, RULE, rule, items, file, compact, fixedKeys, urls, clientJs, serverJs, readOverridesSync, bake, script: '<script src="/assets/prices.js"></script>' };

if (require.main === module) console.log(JSON.stringify(file(), null, 1));
