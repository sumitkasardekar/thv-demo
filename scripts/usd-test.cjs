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
ok(/data-inr="34999" data-usd="1099">₹34,999</.test(U.m(34999, 'plan.growth')), 'm() writes the rupee price with its USD value');

// Every table row is a whole number of dollars above 0.
const T = U.table();
ok(T.length > 60 && T.every(r => Number.isInteger(r.usd) && r.usd > 0), `all ${T.length} USD prices are whole dollars above 0`);
// Bundles still save money in dollars.
const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
const au = (k, pl) => AD[k][4] === 'plan' ? U.price(P[pl][k], `plan.${pl}.${k}`) : U.price(AD[k][4], 'addon.' + k);
for (const k of D.kits) { const worth = plan(k.plan) + k.adds.reduce((t, a) => t + au(a, k.plan), 0), price = U.price(k.price, 'kit.' + k.key); ok(price < worth, `${k.name}: $${price} is less than $${worth} bought separately`); }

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
ok(/<a href="'\+u\+'">tax note<\/a>/.test(U.clientJs()), 'the short line links "tax note" to the box');
new Function(js);   // parses
ok(true, 'cur.js parses');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
