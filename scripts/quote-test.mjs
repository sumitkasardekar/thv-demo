// Offline test for the quote API handler (functions/api/quote.js, used by api/quote.js on Vercel).
// No network: Resend is replaced by a stub that records what would be sent. Run: node scripts/quote-test.mjs
import { onRequestGet, onRequestPost, checkStyle, checkAddons, checkPlan, liveConfig, makeToken, checkToken, normPhone, normIntlPhone, cleanCurrency, MIN_AGE_MS, MAX_AGE_MS, _resetForTests, CUSTOMER_PER_DAY } from '../functions/api/quote.js';
import { plain } from '../functions/api/quote-mail.js';
import { USD, STYLES, ADDONS } from '../functions/api/usd-config.js';
import { livePrices, _resetPriceCache, PRICE_DEFAULTS, PRICE_URLS, PRICE_KEY } from '../functions/api/price-rule.js';
const toInbox = () => sent.filter(e => e.body.to.join() === 'inbox@example.test');
const toVisitor = () => sent.filter(e => e.body.to.join() !== 'inbox@example.test');

const env = { RESEND_API_KEY: 're_test_dummy', QUOTE_TO: 'inbox@example.test', QUOTE_FROM: 'THV <quotes@example.test>', SEND_COPY: 'yes', ALLOWED_ORIGIN: 'https://demo.theharsmitventures.com' };
const sent = [];
// The owner's saved prices (Supabase) are never read for real: priceMock answers them, null = the read fails.
let priceMock = null; const priceCalls = [];
const supa = async (url, init) => { priceCalls.push([String(url), init && init.headers && init.headers.apikey]); if (!priceMock) throw new Error('offline'); return new Response(JSON.stringify(/website_prices\?/.test(url) ? priceMock.rows : priceMock.set), { status: priceMock.status || 200 }); };
const isSupa = url => String(url).includes('.supabase.co/');
globalThis.fetch = async (url, init) => { if (isSupa(url)) return supa(url, init); sent.push({ url, body: JSON.parse(init.body) }); return new Response('{}', { status: 200 }); };

let pass = 0, fail = 0;
const ok = (cond, name) => { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };
const req = (method, body, headers = {}) => new Request('https://demo.theharsmitventures.com/api/quote', {
  method, headers: { 'Content-Type': 'application/json', Origin: 'https://www.theharsmitventures.com', 'x-real-ip': headers.ip || '203.0.113.1', ...headers },
  body: body === undefined ? undefined : JSON.stringify(body),
});
const good = token => ({ token, name: 'Test Person', business: 'Test Shop', phone: '9123456789', email: 'victim@example.test', city: 'Ahmedabad', consent: true, notes: 'hello', elapsed: 99999 });
const post = async (body, h) => { const r = await onRequestPost({ request: req('POST', body, h), env }); return { status: r.status, j: await r.json() }; };

// Phone rules (#30)
for (const [p, want] of [['9123456789', '9123456789'], ['9198765432', '9198765432'], ['9876543210', '9876543210'], ['+91 91234 56789', '9123456789'], ['919123456789', '9123456789'], ['09123456789', '9123456789'], ['0091 9123456789', '9123456789'], ['6000000000', '6000000000'], ['5123456789', ''], ['912345678', ''], ['91234567890', ''], ['', '']])
  ok(normPhone(p) === want, `normPhone(${JSON.stringify(p)}) = ${JSON.stringify(normPhone(p))}`);

// Tokens
const now = Date.now();
const t = await makeToken(env, now);
ok(await checkToken(env, t, now + MIN_AGE_MS + 1) === 'ok', 'token older than 3 s is accepted');
ok(await checkToken(env, t, now + 1000) === 'fast', 'token used after 1 s counts as too fast');
ok(await checkToken(env, t, now + MAX_AGE_MS + 1) === 'bad', 'token older than 3 h is refused');
ok(await checkToken(env, (now - 60000) + t.slice(13), now) === 'bad', 'edited timestamp (signature no longer matches) is refused');
ok(await checkToken(env, '', now) === 'bad', 'missing token is refused');
ok(await checkToken({ ...env, RESEND_API_KEY: 'other' }, t, now + 5000) === 'bad', 'token signed with another key is refused');

// GET hands out a token
_resetForTests();
const g = await onRequestGet({ request: req('GET'), env });
const gj = await g.json();
ok(g.status === 200 && /^\d{13}\./.test(gj.token), 'GET /api/quote returns a signed token');

// POST flows
const old = await makeToken(env, Date.now() - 10000);
sent.length = 0; _resetForTests();
let r = await post(good(old));
ok(r.status === 200 && r.j.ok && r.j.copied === true && sent.length === 2, `valid request: 200 ok, THV email + customer copy (emails sent = ${sent.length})`);
ok(sent[0].body.to.join() === 'inbox@example.test' && sent[0].body.reply_to === 'victim@example.test', 'first email goes to THV, reply-to the customer');
ok(sent[1] && sent[1].body.to.join() === 'victim@example.test' && sent[1].body.reply_to === 'inbox@example.test', 'second email is the customer copy, reply-to THV');
ok(sent[1] && !sent[1].body.html.includes('hello') && !sent[1].body.text.includes('hello'), 'customer copy never contains the visitor notes');
ok(sent[0] && /\+91 9123456789/.test(sent[0].body.text), 'mobile 9123456789 kept whole in the email');

sent.length = 0; _resetForTests();
r = await post(good(old));
r = await post(good(old));
ok(r.j.ok === true && toInbox().length === 1, `same token sent twice: second is dropped silently (THV emails = ${toInbox().length})`);

sent.length = 0; _resetForTests();
r = await post({ ...good(await makeToken(env)), elapsed: 999999 });
ok(r.status === 200 && sent.length === 0, 'fresh token with a faked elapsed: 999999 is still treated as a bot (no email)');

sent.length = 0; _resetForTests();
r = await post({ ...good(old), token: undefined });
ok(r.status === 400 && sent.length === 0, `no token: ${r.status} "${r.j.error}", no email`);

sent.length = 0; _resetForTests();
r = await post({ ...good(old), company_site: 'x' });
ok(r.j.ok === true && sent.length === 0, 'honeypot filled: pretend ok, no email');

sent.length = 0; _resetForTests();
r = await post({ ...good(old), phone: '5123456789' });
ok(r.status === 400 && sent.length === 0, `bad mobile 5123456789: ${r.status} "${r.j.error}"`);

sent.length = 0; _resetForTests();
r = await post(good(old), { Origin: 'https://evil.example' });
ok(r.status === 403 && sent.length === 0, 'foreign Origin refused (403)');

// Rate limit: 5 per IP per 10 minutes, per instance
sent.length = 0; _resetForTests();
const codes = [];
for (let i = 0; i < 7; i++) codes.push((await post(good(await makeToken(env, Date.now() - 10000 - i * 1000)), { ip: '198.51.100.7' })).status);
ok(codes.slice(0, 5).every(c => c === 200) && codes.slice(5).every(c => c === 429) && toInbox().length === 5 && toVisitor().length === CUSTOMER_PER_DAY, `7 requests from one IP: ${codes.join(',')} (THV emails = ${toInbox().length}, customer copies = ${toVisitor().length}, capped at ${CUSTOMER_PER_DAY} a day)`);
r = await post(good(await makeToken(env, Date.now() - 20000)), { ip: '198.51.100.8' });
ok(r.status === 200, 'another IP is not blocked');

// Vercel wrapper: GET works cross-origin from www with CORS
Object.assign(process.env, env); _resetForTests();
const V = await import('../api/quote.js');
const vg = await V.GET(req('GET'));
ok(vg.status === 200 && vg.headers.get('Access-Control-Allow-Origin') === 'https://www.theharsmitventures.com', 'Vercel GET returns a token with CORS for www');

// Customer copy: no links or web addresses from the form reach a stranger's inbox.
sent.length = 0; _resetForTests();
r = await post({ ...good(await makeToken(env, Date.now() - 10000)), name: 'Visit www.spam-site.com now', business: 'Cheap loans http://x.co' });
ok(r.status === 200 && toVisitor().length === 1 && !/spam-site|x\.co|Cheap loans/.test(toVisitor()[0].body.html), 'links typed into name or business never reach the customer copy');
ok(toInbox()[0] && toInbox()[0].body.html.includes('spam-site'), 'THV still sees exactly what was typed');
ok(plain('Shree Ganesh Sweets & Co.') === 'Shree Ganesh Sweets & Co.' && plain('शुभ स्वीट्स') === 'शुभ स्वीट्स' && plain('go to abc.in') === '', 'plain() keeps names in any script and drops web addresses');
sent.length = 0; _resetForTests();
globalThis.fetch = async (url, init) => { if (isSupa(url)) return supa(url, init); const b = JSON.parse(init.body); sent.push({ url, body: b }); return new Response('{}', { status: b.to.join() === 'inbox@example.test' ? 200 : 500 }); };
r = await post(good(await makeToken(env, Date.now() - 10000)));
ok(r.status === 200 && r.j.ok && r.j.copied === false, 'customer copy failing still tells the visitor their request was sent');
// US dollar quotes (clients outside India, 21 Dec 2026)
globalThis.fetch = async (url, init) => { if (isSupa(url)) return supa(url, init); sent.push({ url, body: JSON.parse(init.body) }); return new Response('{}', { status: 200 }); };
for (const [p, want] of [['+44 20 7946 0958', '442079460958'], ['+1 415 555 0100', '14155550100'], ['0044 7700 900123', '447700900123'], ['+91 9123456789', ''], ['4155550100', ''], ['+1 23', ''], ['', '']])
  ok(normIntlPhone(p) === want, `normIntlPhone(${JSON.stringify(p)}) = ${JSON.stringify(normIntlPhone(p))}`);
ok(cleanCurrency('USD') === 'USD' && cleanCurrency('usd') === 'INR' && cleanCurrency(undefined) === 'INR' && cleanCurrency('EUR') === 'INR', 'currency is USD only when the form says USD, else INR');
const usdBody = async () => ({ ...good(await makeToken(env, Date.now() - 10000)), phone: '+1 415 555 0100', currency: 'USD', level: 'Growth ($1,099)',
  items: [['Growth plan', 1099, ''], ['SEO setup', 99, ''], ['Hosting and SSL', 129, 'yearly']], totals: { sub: 1327, gst: 0, total: 1327, year: 129 } });
sent.length = 0; _resetForTests();
r = await post(await usdBody());
const ua = toInbox()[0], uc = toVisitor()[0];
ok(r.status === 200 && r.j.ok && ua && uc, `USD request with a +1 number: 200 ok, THV email + customer copy (emails sent = ${sent.length})`);
ok(ua && /\(USD\)/.test(ua.body.subject) && /Currency: US dollars/.test(ua.body.text) && /Mobile: \+14155550100/.test(ua.body.text), 'THV email: subject says USD, text has the currency and the international number');
ok(ua && ua.body.html.includes('$1,099') && ua.body.html.includes('$1,327') && !ua.body.html.includes('₹') && !/GST 18%/.test(ua.body.html), 'THV email: dollar amounts, no rupee sign, no GST line');
ok(ua && ua.body.html.includes(USD.taxNote) && ua.body.html.includes('Client outside India'), `THV email: shows "${USD.taxNote}" and marks the client as outside India`);
ok(ua && ua.body.html.includes('$929') && ua.body.html.includes('Advance to start (70%)'), 'THV email: 70% advance in dollars ($1,327 x 0.7 = $929)');
ok(ua && ua.body.html.includes('Renews each year from year 2') && /\$129<\/td>/.test(ua.body.html), 'THV email: yearly renewal in dollars with no GST added ($129)');
ok(ua && ua.body.html.includes('tel:+14155550100') && ua.body.html.includes('https://wa.me/14155550100'), 'THV email: call and WhatsApp buttons use the international number');
ok(uc && uc.body.html.includes('$1,327') && uc.body.html.includes('Total (USD)') && uc.body.html.includes(USD.taxNote) && !uc.body.html.includes('₹') && !/GST 18%/.test(uc.body.html), 'customer copy: dollar total, tax line, no rupee sign or GST line');
ok(uc && uc.body.html.includes('Tax note.') && uc.body.html.includes('zero-rated') && uc.body.html.includes(USD.taxDisclaimerLine) && uc.body.text.includes(USD.taxDisclaimerLine), 'customer copy: the full tax note and the not-tax-advice line in the footer');
ok(uc && /USD 1,327/.test(uc.body.text) && uc.body.text.includes(USD.taxNote) && !/Rs /.test(uc.body.text), 'customer copy (plain text): USD amounts and the tax note');
sent.length = 0; _resetForTests();
r = await post({ ...(await usdBody()), phone: '415 555 0100' });
ok(r.status === 400 && sent.length === 0 && /country code/.test(r.j.error), `USD request without a country code: ${r.status} "${r.j.error}"`);
sent.length = 0; _resetForTests();
r = await post(good(await makeToken(env, Date.now() - 10000)));
ok(r.status === 200 && toInbox()[0] && !/\(USD\)/.test(toInbox()[0].body.subject) && /Currency: Indian rupees/.test(toInbox()[0].body.text) && /\+91 9123456789/.test(toInbox()[0].body.text), 'rupee request unchanged: no USD in the subject, +91 number kept');
sent.length = 0; _resetForTests();
r = await post({ ...good(await makeToken(env, Date.now() - 10000)), items: [['Starter Plus plan', 7499, '']], totals: { sub: 7499, gst: 1350, total: 8849, year: 0 } });
ok(toInbox()[0] && toInbox()[0].body.html.includes('GST 18%') && toInbox()[0].body.html.includes('₹8,849') && !toInbox()[0].body.html.includes(USD.taxNote), 'rupee email keeps the GST line and rupee amounts');
// Design styles and their charge (data.js styles / styleTiers, 31 Dec 2026). Works in both states of styleTiers.approved.
const ON = { ...STYLES, approved: true }, OFF = { ...STYLES, approved: false };
const gi = (name, amt) => [[name, amt, '']];
ok(checkStyle({ styleKey: 'nope' }, 'INR', [], ON) === null && checkStyle({}, 'INR', [], ON) === null, 'unknown or missing style key is ignored');
let cs = checkStyle({ styleKey: 'classic', styleTier: 'standard', planKey: 'growth' }, 'INR', [], ON);
ok(cs && cs.tier === 'standard' && !cs.paid && cs.expected === 0 && cs.ok, 'standard style: no design charge, nothing to check');
const gP = STYLES.tiers.premium.inr.growth, gPu = STYLES.tiers.premium.usd.growth, eA = STYLES.tiers.signature.inr.essential;
cs = checkStyle({ styleKey: 'elegant', styleTier: 'premium', planKey: 'growth' }, 'INR', gi('Premium design (Elegant)', gP), ON);
ok(cs && cs.tier === 'premium' && cs.expected === gP && cs.ok, `approved: Elegant on Growth expects ₹${gP} and the form line matches`);
cs = checkStyle({ styleKey: 'elegant', styleTier: 'premium', planKey: 'growth' }, 'USD', gi('Premium design (Elegant)', gPu), ON);
ok(cs && cs.expected === gPu && cs.ok, `approved: the same in dollars expects $${gPu}`);
cs = checkStyle({ styleKey: 'elegant', styleTier: 'premium', planKey: 'growth' }, 'INR', gi('Premium design (Elegant)', 1), ON);
ok(cs && !cs.ok && /showed 1, the price list says/.test(cs.issues.join()), 'approved: a changed design charge is flagged');
cs = checkStyle({ styleKey: 'motion', styleTier: 'standard', planKey: 'starter', kitKey: 'schoolkit' }, 'INR', gi('Animated design (Animated)', eA), ON);
ok(cs && cs.tier === 'signature' && cs.plan === 'essential' && cs.expected === eA && cs.issues.length === 1 && /tier "standard"/.test(cs.issues[0]), 'tier comes from the list, not the form; a bundle uses its own plan (School Kit = Essential)');
cs = checkStyle({ styleKey: 'tech', planKey: 'growth' }, 'INR', [], OFF);
ok(cs && cs.paid && cs.expected === 0 && cs.ok, 'not approved: a premium or animated style expects no charge');
cs = checkStyle({ styleKey: 'tech', planKey: 'growth' }, 'INR', gi('Animated design (Tech)', 20000), OFF);
ok(cs && !cs.ok, 'not approved: a design charge sent anyway is flagged');
const styleBody = async (extra = {}) => ({ ...good(await makeToken(env, Date.now() - 10000)), style: 'Elegant (Premium design)', styleKey: 'elegant', styleTier: 'premium', planKey: 'growth', level: 'Growth (₹34,999)',
  items: STYLES.approved ? [['Growth plan', 34999, ''], ['Premium design (Elegant)', gP, '']] : [['Growth plan', 34999, '']], ...extra });
sent.length = 0; _resetForTests();
r = await post(await styleBody());
let sa = toInbox()[0], sc = toVisitor()[0];
ok(r.status === 200 && sa && /Design style: Elegant \(Premium design\)/.test(sa.body.text) && !/Design charge check/.test(sa.body.text), `style request (approved = ${STYLES.approved}): THV email names the style and tier, no check warning`);
ok(STYLES.approved ? sa.body.text.includes('Design charge Rs ' + gP.toLocaleString('en-IN')) && sa.body.html.includes('₹' + gP.toLocaleString('en-IN')) : /confirm it in the quotation/.test(sa.body.text), STYLES.approved ? 'approved: THV email shows the design charge from the price list' : 'not approved: THV email says to confirm the charge in the quotation');
ok(sc && sc.body.html.includes('Elegant (Premium design)') && (STYLES.approved ? sc.body.html.includes('Premium design (Elegant)') : sc.body.html.includes('confirmed in your written quotation') && /confirmed in your written quotation/.test(sc.body.text)), 'customer copy names the style' + (STYLES.approved ? ' and has the design line' : ' and says the charge is confirmed in the quotation'));
sent.length = 0; _resetForTests();
r = await post(await styleBody({ items: [['Growth plan', 34999, ''], ['Premium design (Elegant)', 5, '']] }));
sa = toInbox()[0]; sc = toVisitor()[0];
ok(r.status === 200 && sa && /Design charge check: CHECK/.test(sa.body.text) && sa.body.html.includes('Design charge check.') && !sc.body.html.includes('CHECK'), 'a wrong design charge is flagged to THV only, the visitor still gets their copy');
sent.length = 0; _resetForTests();
r = await post(await styleBody({ styleKey: '<script>', style: 'Hacked' }));
ok(r.status === 200 && toInbox()[0] && !toVisitor()[0].body.html.includes('Hacked') && !toVisitor()[0].body.html.includes('<script>'), 'a style key not on the list is ignored and never reaches the customer copy');
// Add-ons with a proposed price not yet approved (data.js proposed: 1): listed, no amount, price confirmed in the quotation.
// All six were approved on 31 Dec 2026, so the built list is empty; the owner can un-approve one in the admin (approved: false).
ok(Object.keys(ADDONS.proposed).length === 0, 'built list: no add-on is waiting for price approval');
const FK = 'Festival and offer banner kit'; const PCFG = { proposed: { festival: FK, langpack: 'Language pack (whole website)' } };
let ca = checkAddons({ pendingKeys: ['festival', 'nope', '<b>', 'festival'] }, [['Growth plan', 34999, '']], PCFG);
ok(FK && ca.keys.join() === 'festival' && ca.names.join() === FK && ca.ok, 'only proposed add-on keys from the list are kept, once, with the name from the list');
ca = checkAddons({ pendingKeys: 'festival' }, [], PCFG);
ok(ca.keys.length === 0 && ca.ok, 'pendingKeys that is not a list is ignored');
ca = checkAddons({ pendingKeys: ['festival'] }, [[FK, 2499, '']], PCFG);
ok(!ca.ok && /no approved price yet/.test(ca.issues[0]), 'an amount shown for a proposed add-on is flagged');
_resetPriceCache(); priceMock = { rows: [{ key: 'addon.festival', inr: null, usd: null, approved: false }, { key: 'addon.langpack', inr: null, usd: null, approved: false }], set: [] };
sent.length = 0; _resetForTests();
r = await post({ ...good(await makeToken(env, Date.now() - 10000)), pendingKeys: ['festival', 'langpack'], addons: [FK + ': price confirmed in your quotation'] });
let pa = toInbox()[0], pc = toVisitor()[0];
ok(r.status === 200 && pa && /Price to confirm: Festival and offer banner kit, Language pack/.test(pa.body.text) && pa.body.html.includes('confirm it in the quotation') && !/Add-on price check/.test(pa.body.text), 'THV email lists the add-ons whose price is confirmed in the quotation');
ok(pc && pc.body.html.includes('is confirmed in your written quotation') && pc.body.text.includes('The price for Festival and offer banner kit, Language pack (whole website) is confirmed in your written quotation.'), 'customer copy says the price is confirmed in the written quotation');
sent.length = 0; _resetForTests();
r = await post({ ...good(await makeToken(env, Date.now() - 10000)), pendingKeys: ['festival'], items: [['Starter plan', 4999, ''], [FK, 2499, '']] });
ok(r.status === 200 && /Add-on price check: CHECK/.test(toInbox()[0].body.text) && !toVisitor()[0].body.html.includes('CHECK'), 'an amount for a proposed add-on is flagged to THV only');
priceMock = null; _resetPriceCache();

// ---------------------------------------------------------------------------------------------------------------------
// The owner's saved price changes (functions/api/price-rule.js livePrices, quote.js liveConfig and checkPlan).
const nice = x => { const up = v => Math.floor(v + 0.5 + 1e-9); if (x < 20) return Math.max(1, up(x)); if (x < 1000) return up((x - 9) / 10) * 10 + 9; return up((x - 99) / 100) * 100 + 99; };
_resetPriceCache(); priceCalls.length = 0;
priceMock = { rows: [{ key: 'plan.growth', inr: 39999, usd: null, approved: null }, { key: 'kit.godigital', inr: 10999, usd: 349, approved: null }, { key: 'addon.festival', inr: null, usd: null, approved: true }, { key: 'addon.care', inr: null, usd: null, approved: false }, { key: 'style.premium.growth', inr: 8999, usd: null, approved: null }, { key: 'style.signature.growth', inr: null, usd: null, approved: false }], set: [{ rate: 90, multiplier: null }] };
let lp = await livePrices();
ok(lp.live && priceCalls.length === 2 && priceCalls.every(c => c[1] === PRICE_KEY) && priceCalls.map(c => c[0]).sort().join() === [PRICE_URLS.prices, PRICE_URLS.settings].sort().join(), 'livePrices reads the two tables with the publishable key');
ok(lp.items['plan.growth'].inr === 39999 && lp.items['plan.growth'].usd === nice(39999 / 90 * 3), 'livePrices: changed rupee price with the changed rate');
ok(lp.items['kit.godigital'].usd === 349, 'livePrices: exact dollar price');
ok(lp.items['plan.starter'].usd === nice(4999 / 90 * 3), 'livePrices: changed rate works out the other dollar prices');
ok(lp.items['crm.growth.extra'].usd === 13 && lp.items['addon.domain'].usd === 25, 'livePrices: usdFixed dollar prices stay');
ok(lp.items['addon.festival'].approved === true, 'livePrices: newly approved add-on');
await livePrices();
ok(priceCalls.length === 2, 'livePrices: kept for a minute (no second read)');
const LC = liveConfig(lp);
ok(!('festival' in LC.addons.proposed) && 'care' in LC.addons.proposed, 'liveConfig: approved add-on is not pending, one the owner un-approved is');
ok(checkAddons({ pendingKeys: ['festival'] }, [['Festival and offer banner kit', 2499, '']], LC.addons).ok, 'checkAddons: an amount for a newly approved add-on is accepted');
ok(!checkAddons({}, [['Festival and offer banner kit', 2499, '']], PCFG).ok && checkAddons({}, [['Festival and offer banner kit', 2499, '']]).ok, 'checkAddons: the amount is flagged only while the add-on is pending');
let st2 = checkStyle({ styleKey: 'elegant', planKey: 'growth' }, 'INR', [['Growth plan', 39999, ''], ['Premium design (Elegant)', 8999, '']], LC.styles);
ok(st2.ok && st2.expected === 8999, 'checkStyle: changed design charge accepted');
st2 = checkStyle({ styleKey: 'elegant', planKey: 'growth' }, 'USD', [['Growth plan', 1, ''], ['Premium design (Elegant)', nice(8999 / 90 * 3), '']], LC.styles);
ok(st2.ok, 'checkStyle: changed design charge in dollars accepted');
st2 = checkStyle({ styleKey: 'tech', planKey: 'growth' }, 'INR', [['Growth plan', 39999, '']], LC.styles);
ok(st2.ok && st2.approved === false && st2.expected === 0, 'checkStyle: an un-approved design charge expects no amount');
ok(checkPlan({ planKey: 'growth' }, 'INR', [['Growth plan', 39999, '']], lp).ok && !checkPlan({ planKey: 'growth' }, 'INR', [['Growth plan', 34999, '']], lp).ok, 'checkPlan: the changed plan price is accepted, the old one flagged');
ok(checkPlan({ planKey: 'starter', kitKey: 'godigital' }, 'USD', [['Go Digital Kit', 349, '']], lp).ok, 'checkPlan: bundle at the exact dollar price accepted');

// A whole request made at the changed prices: no checks in the team email.
sent.length = 0; _resetForTests(); _resetPriceCache();
r = await post({ ...good(await makeToken(env, Date.now() - 10000)), planKey: 'growth', styleKey: 'elegant', styleTier: 'premium', level: 'Growth (₹39,999)', items: [['Growth plan', 39999, ''], ['Premium design (Elegant)', 8999, ''], ['Festival and offer banner kit', 2499, '']], totals: { sub: 51497, gst: 9269, total: 60766, year: 0 } });
ok(r.status === 200 && !/CHECK/.test(toInbox()[0].body.text), 'quote at the changed prices: accepted with no price check');
// The read fails: the built prices are used, so the same quote is flagged to the team (never refused).
sent.length = 0; _resetForTests(); _resetPriceCache(); priceMock = null;
lp = await livePrices();
ok(!lp.live && !lp.changed && lp.items['plan.growth'].inr === PRICE_DEFAULTS.items['plan.growth'][0], 'livePrices: read fails, built prices');
_resetPriceCache();
r = await post({ ...good(await makeToken(env, Date.now() - 10000)), planKey: 'growth', styleKey: 'elegant', styleTier: 'premium', items: [['Growth plan', 39999, ''], ['Premium design (Elegant)', 8999, '']], totals: { sub: 48998, gst: 8820, total: 57818, year: 0 } });
ok(r.status === 200 && r.j.ok && /Plan price check: CHECK/.test(toInbox()[0].body.text) && /Design charge check: CHECK/.test(toInbox()[0].body.text) && !toVisitor()[0].body.html.includes('CHECK'), 'read fails: quote still sent, differences flagged to THV only');
// A read that hangs is cut off (timeout) and the built prices are used.
_resetPriceCache();
const t0 = Date.now();
lp = await livePrices({ fetcher: (u, init) => new Promise((res, rej) => init.signal.addEventListener('abort', () => rej(new Error('aborted')))), timeoutMs: 60 });
ok(!lp.live && Date.now() - t0 < 1000, 'livePrices: a read that hangs is stopped by the timeout');
// Table not there yet (migration not applied): 404 = built prices.
_resetPriceCache(); priceMock = { status: 404, rows: { message: 'not found' }, set: { message: 'not found' } };
lp = await livePrices();
ok(!lp.live && !lp.changed, 'livePrices: tables missing (404), built prices');
priceMock = null; _resetPriceCache();
// Rendered emails for a visual check (written only when asked): QUOTE_MAIL_OUT=/path node scripts/quote-test.mjs
if (process.env.QUOTE_MAIL_OUT && ua && uc) { const fs = await import('node:fs'); fs.writeFileSync(process.env.QUOTE_MAIL_OUT + '/usd-mail-admin.html', ua.body.html); fs.writeFileSync(process.env.QUOTE_MAIL_OUT + '/usd-mail-customer.html', uc.body.html); }
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
