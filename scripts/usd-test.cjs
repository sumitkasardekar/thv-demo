// Unit test for US dollar prices (src/usd.js). Run: node scripts/usd-test.cjs
const U = require('../src/usd.js');
const D = require('../src/data.js');
let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };
const eq = (got, want, name) => ok(got === want, `${name}: ${got}${got === want ? '' : ' (want ' + want + ')'}`);

// The owner's rounding examples (21 Dec 2026).
for (const [x, want] of [[162.3, 159], [243.5, 239], [487.1, 489], [64.9, 69], [1136.6, 1099], [2435.6, 2399],
  [164, 169], [1149, 1199], [999.4, 999], [12.96, 13], [6.46, 6], [19.4, 19], [20, 19], [25.95, 29]])
  eq(U.nice(x), want, `nice(${x})`);
ok(String(U.nice(512.3)).endsWith('9') && String(U.nice(3456)).endsWith('99'), 'below $1,000 ends in 9, from $1,000 ends in 99');

// The settings in data.js and the expected prices at 92.38 x 3.
eq(D.usd.rate, 92.38, 'rate in data.js');
eq(D.usd.multiplier, 3, 'multiplier in data.js');
const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
const plan = k => U.price(P[k].price, 'plan.' + k);
for (const [k, want] of [['starter', 159], ['starterplus', 239], ['starterpro', 329], ['essential', 489], ['growth', 1099], ['enterprise', 2399]]) eq(plan(k), want, `${P[k].name} USD`);
const app = D.addons.find(a => a[0] === 'app');
eq(U.price(app[4], 'addon.app'), 809, 'Android app USD');
const CRM = Object.fromEntries(require('../src/pages/crmplans.js').PLANS.map(p => [p.key, p]));
for (const [k, want] of [['essential', 69], ['growth', 129], ['enterprise', 259]]) eq(U.price(CRM[k].flat, `crm.${k}.flat`), want, `CRM ${k} USD a month`);
eq(U.price(23988, 'addon.thvcrm'), 12 * 69, 'THV CRM add-on is 12 x the CRM Essential USD month');
eq(U.price(1999, 'addon.domain'), 25, 'domain override: from $25 a year');

// Changing the multiplier changes every price; an override still wins.
const cfg5 = Object.assign({}, D.usd, { multiplier: 5 });
eq(U.price(P.starter.price, 'plan.starter', cfg5), 269, 'Starter at multiplier 5 (270.6 -> 269)');
eq(U.price(1999, 'addon.domain', cfg5), 25, 'override wins at any multiplier');
const cfgO = Object.assign({}, D.usd, { overrides: { 'plan.growth': 1000 } });
eq(U.price(P.growth.price, 'plan.growth', cfgO), 1000, 'a hand-set override is used as it is');

// Formats.
eq(U.fmtUsd(1199), '$1,199', 'USD format uses en-US grouping');
eq(U.fmtInr(123456), '₹1,23,456', 'rupee format keeps Indian grouping');
ok(/data-inr="34999" data-usd="1099" data-pk="plan.growth">₹34,999</.test(U.m(34999, 'plan.growth')), 'm() writes the rupee price with its USD value and its price key');

// Every table row is a whole number of dollars above 0.
const T = U.table();
ok(T.length > 60 && T.every(r => Number.isInteger(r.usd) && r.usd > 0), `all ${T.length} USD prices are whole dollars above 0`);
// Bundles still save money in dollars.
const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
const au = (k, pl) => AD[k][4] === 'plan' ? U.price(P[pl][k], `plan.${pl}.${k}`) : U.price(AD[k][4], 'addon.' + k);
for (const k of D.kits) { const worth = plan(k.plan) + k.adds.reduce((t, a) => t + au(a, k.plan), 0), price = U.price(k.price, 'kit.' + k.key); ok(price < worth, `${k.name}: $${price} is less than $${worth} bought separately`); }

// Design charges per style tier and plan (data.js styleTiers): keys style.<tier>.<plan>, in the table and the email config.
const tiers = U.styleTiers().map(([t]) => t);
ok(tiers.includes('standard') && tiers.includes('premium') && tiers.includes('signature') && !tiers.includes('approved'), 'style tiers: standard, premium, signature');
ok(D.styles.every(s => tiers.includes(s.tier)), 'every design style points to a tier');
const sRows = T.filter(r => r.group === 'Design');
eq(sRows.length, tiers.reduce((n, t) => n + D.plans.filter(p => U.styleExtra(t, p.key)).length, 0), 'one Design row per tier and plan with a charge');
ok(sRows.every(r => /^style\.(premium|signature)\.[a-z]+$/.test(r.key) && r.usd === U.price(r.inr, r.key)), 'design rows use style.<tier>.<plan> keys and the normal rounding');
eq(U.styleExtra('standard', 'growth'), 0, 'standard design adds nothing');
eq(U.styleUsd('premium', 'growth'), U.price(D.styleTiers.premium.extra.growth, 'style.premium.growth'), 'styleUsd matches the table');
ok(U.styleUsd('premium', 'growth', Object.assign({}, D.usd, { overrides: { 'style.premium.growth': 300 } })) === 300, 'a style override in data.js wins');
for (const p of D.plans) ok(U.styleExtra('premium', p.key) < U.styleExtra('signature', p.key), `${p.name}: animated design costs more than premium`);
const SC = U.styleConfig();
ok(SC.approved === !!D.styleTiers.approved && SC.styles.elegant.tier === 'premium' && SC.tiers.signature.usd.growth === U.styleUsd('signature', 'growth') && SC.kits.schoolkit === 'essential', 'email config: styles, tiers in both currencies, bundle plans');
ok(U.serverConfig().includes('export const STYLES = ') && U.serverConfig().includes('"approved":' + !!D.styleTiers.approved), 'usd-config.js carries the styles and the approved switch');

// New add-ons with a proposed price (data.js `proposed: 1`, 31 Dec 2026): in the USD table marked not yet approved,
// and listed for the quote API in usd-config.js.
const PA = U.proposedAddons();
ok(['festival', 'greviews', 'catalogue', 'waorder', 'care', 'langpack'].every(k => PA[k]), 'proposed add-ons: festival, Google reviews, catalogue, WhatsApp order, care plan, language pack');
ok(Object.keys(PA).every(k => T.some(r => r.key === 'addon.' + k && /not yet approved/.test(r.unit))), 'proposed add-ons are in the USD table, marked not yet approved');
ok(U.serverConfig().includes('export const ADDONS = ') && U.serverConfig().includes('"festival":"Festival and offer banner kit"'), 'usd-config.js lists the proposed add-ons');
ok(D.addonGroups.flatMap(g => g[1]).filter(k => PA[k]).length === Object.keys(PA).length, 'every proposed add-on is in an add-on group');
// The switch shows an India flag and a US flag (inline SVG, hidden from screen readers) next to the labels.
const swH = U.sw();
ok((swH.match(/<svg class="flg"[^>]*aria-hidden="true"/g) || []).length === 2 && swH.includes('</svg>₹ INR') && swH.includes('</svg>$ USD'), 'switch: two decorative SVG flags before ₹ INR and $ USD');

// The browser script and the email settings.
const js = U.clientJs();
ok(/Asia\\\/\(Kolkata\|Calcutta\)/.test(js) && js.includes("get('cur')") && js.includes('thvCur') && js.includes(JSON.stringify(D.usd.taxNote)), 'cur.js: ?cur=, saved choice, India time zone and the tax note');
ok(U.serverConfig().includes(JSON.stringify(D.usd.taxNote)), 'usd-config.js carries the tax note');

// Tax wording: before and after the LUT is filed (usd.gstExportReady).
eq(D.usd.gstExportReady, false, 'gstExportReady is off until Sumit files the LUT');
eq(U.taxShort(), 'Indian GST rules for exports apply. See tax note.', 'short tax line before the LUT');
const ready = Object.assign({}, D.usd, { gstExportReady: true });
eq(U.taxShort(ready), 'No Indian GST for clients outside India (export under LUT).', 'short tax line after the LUT');
ok(U.clientJs(ready).includes('export under LUT') && !U.clientJs(ready).includes('rules for exports apply'), 'cur.js uses the LUT line when gstExportReady is true');
ok(U.clientJs().includes('rules for exports apply') && !U.clientJs().includes('export under LUT'), 'cur.js uses the export-rules line when gstExportReady is false');
ok(U.serverConfig(ready).includes('export under LUT') && U.serverConfig(ready).includes('"gstExportReady":true'), 'emails get the LUT line when gstExportReady is true');
ok(/9% CGST and 9% SGST within Gujarat, 18% IGST/.test(D.usd.taxDisclaimer) && /zero-rated/.test(D.usd.taxDisclaimer) && /18% GST is added/.test(D.usd.taxDisclaimer) && !/LUT/.test(D.usd.taxDisclaimer), 'tax note covers India (CGST, SGST, IGST) and exports, and never says the LUT is filed');
eq(D.usd.taxDisclaimerLine, 'This is general information, not tax advice.', 'not-tax-advice line');
const box = U.taxBox(s => s);
ok(box.includes('id="tax-note"') && box.includes('<details><summary>Clients outside India: taxes</summary>') && box.includes('Tax note</h3>') && box.includes(D.usd.taxDisclaimerLine), 'tax note box: open in dollars, a closed item in rupees, with the not-tax-advice line');
// The short line in the browser: "tax note" (or the page's own words, from <meta name="thv-taxnote">) links to the box.
function noteIn(meta, box) {
  const doc = { documentElement: { classList: { toggle() {} } }, querySelectorAll: () => [], addEventListener() {},
    getElementById: id => (box && id === 'tax-note' ? {} : null), querySelector: q => (q.includes('thv-taxnote') && meta ? { content: meta[0], getAttribute: () => meta[1] } : null) };
  const win = {};
  new Function('window', 'document', 'location', 'localStorage', U.clientJs())(win, doc, { search: '?cur=usd' }, undefined);
  return win.THVCUR.noteHtml();
}
eq(noteIn(null, true), 'Indian GST rules for exports apply. See <a href="#tax-note">tax note</a>.', 'the short line links "tax note" to the box on the page');
eq(noteIn(null, false), 'Indian GST rules for exports apply. See <a href="' + U.TAXURL + '">tax note</a>.', 'without a box, it links to the prices page');
const hiW = require('../src/i18n/hi.js').usd;
eq(noteIn([hiW.note, hiW.link], true), hiW.note.replace(hiW.link, '<a href="#tax-note">' + hiW.link + '</a>'), 'a translated page links its own words (Hindi)');

// Translated words, with English as the fallback.
const swHi = U.sw('', hiW);
ok(swHi.includes('aria-label="' + hiW.inr + '"') && swHi.includes('>' + hiW.prices + '<') && swHi.includes('aria-pressed="true"'), 'switch label in Hindi');
ok(U.sw().includes('aria-label="Indian rupees"') && U.sw('', {}).includes('>Prices in<'), 'switch falls back to English');
ok(U.taxBox(s => s, undefined, hiW).includes(hiW.boxH + '</h3>') && U.taxBox(s => s, undefined, hiW).includes(D.usd.taxDisclaimer), 'tax box: Hindi heading, English note text');
ok(U.metaNote(s => s, hiW).includes(hiW.note) && U.metaNote(s => s, hiW, ready).includes(hiW.noteReady), 'meta tax line in Hindi, before and after the LUT');
for (const l of ['bn', 'gu', 'hi', 'kn', 'ml', 'mr', 'or', 'ta', 'te', 'ur']) { const w = require('../src/i18n/' + l + '.js').usd; ok(w && w.note.includes(w.link) && w.noteReady && w.boxH && w.prices && w.inr && w.usd, l + ': switch and tax words present, link words inside the note'); }

// Price markers in text (FAQ answers, translated sentences).
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const t1 = 'Plans start at ' + U.mk(4999, 'plan.starter') + ' plus 18% GST for Starter. All prices are plus 18% GST.';
eq(U.plain(t1), 'Plans start at ₹4,999 plus 18% GST for Starter. All prices are plus 18% GST.', 'marker: plain text keeps rupees');
eq(U.usdify(t1).usd, 'Plans start at $159 for Starter.', 'usdify: price in dollars, GST wording dropped');
const h1 = U.unmark('<p>' + U.tx(esc, t1) + '</p><script>' + t1 + '</script><a href="https://wa.me/1?text=' + encodeURIComponent(t1) + '">x</a>');
ok(h1.includes('<span data-inr="4999" data-usd="159" data-pk="plan.starter">₹4,999</span>') && h1.includes('<span data-cur="usd" hidden>Plans start at <span data-pk="plan.starter" data-pk-cur="usd">$159</span> for Starter.<span data-tax="sp"></span></span>'), 'unmark: switching span and a dollar sentence (price marked for saved changes) with the tax line');
ok(h1.includes('<script>Plans start at ₹4,999 plus 18% GST') && h1.includes(encodeURIComponent('₹4,999')) && !/[\uE000-\uE005]|%EE%80%8/.test(h1), 'unmark: scripts and links keep rupees, no marker left');
eq(U.usdify('सभी दाम + 18% GST। Kit ' + U.mk(9999, 'kit.godigital') + ' + GST।').usd, 'Kit $329।', 'usdify: Hindi sentence with only GST is dropped');
eq(U.usdify('Starter ' + U.mk(4999, 'plan.starter') + ' to Enterprise ' + U.mk(74999, 'plan.enterprise') + ', plus GST').usd, 'Starter $159 to Enterprise $2,399', 'usdify: no comma left behind');
eq(U.tx(esc, 'GST invoices and payment links'), 'GST invoices and payment links', 'tx: a product name with GST is left alone');
eq(U.tx(esc, 'Every price is plus 18% GST.', true), 'Every price is plus 18% GST.', 'tx: skip keeps the GST answers as written');

// CRM extra users (owner): $7, $13, $26 a user a month, billed yearly.
eq([U.price(199, 'crm.essential.extra'), U.price(399, 'crm.growth.extra'), U.price(799, 'crm.enterprise.extra')].join(' '), '7 13 26', 'CRM extra users $7 / $13 / $26');
new Function(js);   // parses
ok(true, 'cur.js parses');

// ---------------------------------------------------------------------------------------------------------------------
// The owner's saved price changes (src/prices.js): defaults file, the rule, the page script and the optional build bake.
// No network: every read of the saved prices is a mocked fetch.
(async () => {
const PR = require('../src/prices.js');
const F = PR.file(), C = PR.compact();
const keys = F.items.map(i => i.key);
ok(F.version === 1 && F.usd.rate === D.usd.rate && F.usd.multiplier === D.usd.multiplier && F.usd.round === 'nice', 'prices.json: version 1 and the usd settings');
ok(new Set(keys).size === keys.length && keys.length === U.table().length, `prices.json: one item per price in node src/usd.js (${keys.length})`);
ok(JSON.stringify([...new Set(F.items.map(i => i.group))]) === JSON.stringify(['Plans', 'Yearly running costs', 'Design charges', 'Add-ons', 'Bundles', 'CMS', 'CRM']), 'prices.json: the seven groups, in the admin order');
ok(F.items.every(i => typeof i.inr === 'number' && typeof i.usd === 'number' && typeof i.label === 'string' && typeof i.unit === 'string' && typeof i.approved === 'boolean'), 'prices.json: every item has key, group, label, inr, unit, usd, approved');
const byK = Object.fromEntries(F.items.map(i => [i.key, i]));
ok(Object.keys(U.proposedAddons()).every(k => byK['addon.' + k].approved === false), 'prices.json: proposed add-ons are not approved');
ok(F.items.filter(i => i.group === 'Design charges').every(i => i.approved === !!D.styleTiers.approved), 'prices.json: design charges follow styleTiers.approved');
ok(['addon.domain', 'addon.thvcrm', 'crm.essential.extra', 'crm.growth.extra', 'crm.enterprise.extra'].every(k => byK[k].usdFixed === true) && F.items.filter(i => i.usdFixed).length === 5, 'prices.json: usdFixed on the hand-set dollar prices only');
ok(byK['crmaddon.0'].label === 'CRM add-on: WhatsApp Business API' && byK['addon.cms1'].group === 'CMS' && !/not yet approved/.test(byK['addon.festival'].unit), 'prices.json: labels and units as the admin lists them');

const E = (rows, set) => PR.rule.effective(C, rows, set);
let r = E([], null);
ok(!r.changed && r.items['plan.growth'].inr === 34999 && r.items['plan.growth'].usd === 1099, 'rule: no saved changes = the built prices');
r = E([{ key: 'plan.growth', inr: 39999, usd: null, approved: null }], null);
eq(r.items['plan.growth'].inr + ' ' + r.items['plan.growth'].usd, '39999 1299', 'rule: changed rupee price, dollars worked out again');
ok(r.changed && r.items['plan.starter'].usd === 159, 'rule: other prices stay');
r = E([{ key: 'plan.growth', inr: 39999, usd: 1250, approved: null }], null);
eq(r.items['plan.growth'].usd, 1250, 'rule: exact dollar price wins');
r = E([], { rate: 90, multiplier: null });
eq(r.items['plan.starter'].usd + ' ' + r.items['plan.growth'].usd, '169 1199', 'rule: changed rate 90, dollars worked out with it');
eq(r.items['crm.growth.extra'].usd + ' ' + r.items['addon.domain'].usd + ' ' + r.items['addon.thvcrm'].usd, '13 25 828', 'rule: usdFixed prices keep their dollars when the rate changes');
r = E([{ key: 'addon.domain', inr: 2499 }], null);
eq(r.items['addon.domain'].usd, U.nice(2499 / D.usd.rate * D.usd.multiplier), 'rule: usdFixed price with a changed rupee price is worked out');
r = E([{ key: 'addon.festival', approved: true }, { key: 'addon.pay', approved: false }], null);
ok(r.items['addon.festival'].approved === true && r.items['addon.pay'].approved === false && r.items['addon.festival'].inr === 2499, 'rule: newly approved add-on, and an un-approved one');
r = E([{ key: 'plan.growth', inr: 'abc', usd: -5 }, { key: 'nope', inr: 1 }, null, { key: 'plan.starter', inr: '5999' }], { rate: 'x', multiplier: 0 });
ok(r.items['plan.growth'].inr === 34999 && r.items['plan.growth'].usd === 1099 && r.items['plan.starter'].inr === 5999 && !r.items.nope && r.settings.rate === D.usd.rate, 'rule: bad values and unknown keys are ignored');

// The page script (assets/prices.js) in a sandbox with a mocked fetch.
const vm = require('vm');
const js2 = PR.clientJs();
const page = async (fetchImpl, store = {}) => {
  const els = [];
  const mk = (attrs, text) => { const e = { attrs: Object.assign({}, attrs), textContent: text, hidden: false, dataset: {}, getAttribute(k) { return this.attrs[k] ?? null; }, setAttribute(k, v) { this.attrs[k] = String(v); }, hasAttribute(k) { return k in this.attrs; } }; els.push(e); return e; };
  const span = mk({ 'data-pk': 'plan.growth', 'data-inr': '34999', 'data-usd': '1099' }, '₹34,999');
  const gst = mk({ 'data-pk': 'plan.growth', 'data-pk-cur': 'inr', 'data-pk-x': '1.18' }, '₹41,299');
  const sum = mk({ 'data-pk': 'plan.growth+addon.domain+plan.essential.host', 'data-pk-cur': 'usd' }, '$1,253');
  const ok1 = mk({ 'data-pk-ok': 'addon.festival' }, ''); ok1.hidden = true;
  const events = [];
  const sel = q => q === '[data-pk]' ? els.filter(e => 'data-pk' in e.attrs) : els.filter(e => 'data-pk-ok' in e.attrs || 'data-pk-no' in e.attrs);
  const sb = { window: {}, document: { readyState: 'complete', querySelectorAll: q => sel(q), dispatchEvent: e => events.push(e.type), addEventListener() {} },
    sessionStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } }, fetch: fetchImpl, AbortController, setTimeout, clearTimeout, Promise, JSON, Date, Math, Number, String, Array, Error, isFinite, Infinity,
    CustomEvent: function (type) { this.type = type; } };
  sb.window = sb; sb.window.THVCUR = { cur: 'inr', set() { events.push('cur'); } };
  vm.runInNewContext(js2, sb);
  await new Promise(res => setTimeout(res, 20));
  return { P: sb.THVPRICES, span, gst, sum, ok1, events, store };
};
const resp = body => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });
const calls = [];
let pg = await page((url, init) => { calls.push([url, init.headers.apikey]); return /website_prices\?/.test(url) ? resp([{ key: 'plan.growth', inr: 39999, usd: null, approved: null, updated_at: 'x' }, { key: 'addon.festival', inr: null, usd: null, approved: true }]) : resp([{ rate: 90, multiplier: null }]); });
ok(calls.length === 2 && calls.every(c => c[1] === D.priceSource.key) && calls.some(c => c[0] === 'https://kcghqyjaeoetyxoeiccu.supabase.co/rest/v1/website_prices?select=key,inr,usd,approved,updated_at') && calls.some(c => c[0] === 'https://kcghqyjaeoetyxoeiccu.supabase.co/rest/v1/website_price_settings?select=rate,multiplier,updated_at&id=eq.1'), 'page script: reads the two tables with the publishable key');
ok(pg.P.changed && pg.P.get('plan.growth').inr === 39999 && pg.P.get('plan.growth').usd === U.nice(39999 / 90 * 3), 'page script: Growth ₹39,999 at rate 90');
ok(pg.span.attrs['data-inr'] === '39999' && pg.span.textContent === '₹39,999' && pg.span.attrs['data-usd'] === String(U.nice(39999 / 90 * 3)), 'page script: switching price span replaced');
eq(pg.gst.textContent, '₹47,199', 'page script: price with GST replaced');
eq(pg.sum.textContent, '$' + (U.nice(39999 / 90 * 3) + 25 + U.nice(3999 / 90 * 3)).toLocaleString('en-US'), 'page script: first-year sum in dollars replaced');
ok(pg.ok1.hidden === false, 'page script: newly approved add-on amount shown');
ok(pg.events.join() === 'thv:prices,cur', 'page script: thv:prices, then the currency is applied again');
ok(JSON.parse(pg.store.thvPrices1).rows.length === 2, 'page script: kept in sessionStorage');
const cachedStore = pg.store; calls.length = 0;
pg = await page(() => { calls.push(1); return Promise.reject(new Error('no')); }, cachedStore);
ok(calls.length === 0 && pg.P.get('plan.growth').inr === 39999, 'page script: a second page within 5 minutes uses the cache, no request');
pg = await page(() => Promise.reject(new Error('offline')));
ok(!pg.P.done && pg.span.textContent === '₹34,999' && pg.gst.textContent === '₹41,299' && pg.ok1.hidden === true && !pg.events.length, 'page script: fetch failure changes nothing');
pg = await page(() => Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({ message: 'relation does not exist' }) }));
ok(!pg.P.done && pg.span.textContent === '₹34,999' && !pg.events.length, 'page script: table missing (404) changes nothing');
pg = await page(() => resp([]));
ok(pg.P.done && !pg.P.changed && pg.span.textContent === '₹34,999' && !pg.events.length, 'page script: no saved changes, nothing touched');

// THV_PRICE_OVERRIDES_URL: bake the saved changes into a build (child process, so this test's data.js stays as it is).
const { execFileSync } = require('child_process');
const out = JSON.parse(execFileSync(process.execPath, ['-e', `const PR=require(${JSON.stringify(require.resolve('../src/prices.js'))}),U=require(${JSON.stringify(require.resolve('../src/usd.js'))});
const log=PR.bake({rows:[{key:'plan.growth',inr:39999},{key:'addon.festival',approved:true},{key:'crm.growth.flat',inr:4499},{key:'plan.essential.host',usd:150}],set:{rate:90}});
const f=PR.file(),g=k=>f.items.find(i=>i.key===k);process.stdout.write(JSON.stringify({log,growth:g('plan.growth'),fest:g('addon.festival'),crm:g('crm.growth.flat'),host:g('plan.essential.host'),starter:g('plan.starter'),xtra:g('crm.growth.extra'),prop:U.proposedAddons()}))`], { encoding: 'utf8' }));
ok(out.growth.inr === 39999 && out.growth.usd === U.nice(39999 / 90 * 3), 'bake: changed rupee price and rate go into the build');
ok(out.fest.approved === true && !out.prop.festival, 'bake: newly approved add-on is no longer proposed');
ok(out.crm.inr === 4499 && out.host.usd === 150 && out.starter.usd === U.nice(4999 / 90 * 3) && out.xtra.usd === 13, 'bake: CRM price, exact dollar price, rate and usdFixed prices');
ok(out.log.length >= 4, 'bake: lists what changed');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
})();

