// Cloudflare Pages Function: GET and POST /api/quote
// Receives the "Build your quote" form from the sample-websites page and emails it through Resend,
// to THV's own inbox only. Nothing is ever emailed to the address typed into the form.
// The Resend key never reaches the browser. Set these in Cloudflare Pages > Settings > Variables and Secrets
// (or Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY     (secret)  your Resend API key
//   QUOTE_TO           (text)    where requests go, e.g. support@theharsmitventures.com (comma-separate for several)
//   QUOTE_FROM         (text)    a sender on your Resend-verified domain, e.g. THV Website <quotes@theharsmitventures.com>
//   ALLOWED_ORIGIN     (text)    optional, e.g. https://demo.theharsmitventures.com
//   QUOTE_SIGNING_KEY  (secret)  optional; signs the form timestamp. If unset, a key derived from RESEND_API_KEY is used,
//                                so no new setting is needed.
// Customer copy (owner, 20 Dec 2026): the visitor gets a confirmation of the quote they built. Because anyone can type
// any address, that email carries no links or free text from the form (name and business are cleaned by plain()),
// never the notes, and each address gets at most CUSTOMER_PER_DAY confirmations a day (best effort, per instance).
//
// Bot checks, all on the server:
//  1. Honeypot: the hidden company_site field must be empty.
//  2. Signed timestamp: the form first asks GET /api/quote for a token "<time>.<HMAC of time>". A POST needs a valid
//     token that is at least MIN_AGE_MS old and at most MAX_AGE_MS old. The client cannot fake the time without the key.
//  3. Rate limit per IP: best effort only. It is an in-memory counter per running instance (Vercel and Cloudflare may run
//     several instances and restart them at any time), so it slows a single script down but is not a hard limit.
// TODO(Sumit): add Cloudflare Turnstile once the site key and secret key are created. Verify the token server-side here
// (POST https://challenges.cloudflare.com/turnstile/v0/siteverify) before sending the email. Waiting for the key.

const LIMITS = { name: 80, business: 120, phone: 20, email: 120, city: 60, current: 60, domainOwned: 60, callTime: 80, notes: 1500, industry: 80, style: 40, level: 100, estimate: 700, page: 300, ref: 30, intent: 10, quoteLink: 600 };
export const MIN_AGE_MS = 3000;
export const MAX_AGE_MS = 3 * 60 * 60 * 1000;
const RATE = { post: { max: 5, windowMs: 10 * 60 * 1000 }, get: { max: 30, windowMs: 10 * 60 * 1000 } };
import { adminMail, customerMail } from './quote-mail.js';
import { USD, STYLES, ADDONS } from './usd-config.js';
import { livePrices, ADDON_NAMES } from './price-rule.js';
const THV = { phone: '+91 97121 88122', email: 'support@theharsmitventures.com', wa: 'https://wa.me/919712188122' };
export const CUSTOMER_PER_DAY = 2;
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// Indian mobile: 10 digits starting 6 to 9, typed with or without +91, 91, 0091 or a leading 0.
// A plain 10-digit number that happens to start with 91 (e.g. 9123456789) is kept as it is.
export function normPhone(s) {
  let d = String(s || '').replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('00')) d = d.slice(2);
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
  if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : '';
}
// A number outside India (clients who see US dollar prices): typed with + or 00 and a country code other than 91,
// 8 to 15 digits in all. Returns the digits with the country code, or ''.
export function normIntlPhone(s) {
  const t = String(s || '').trim();
  if (!/^(\+|00)/.test(t)) return '';
  const d = t.replace(/\D/g, '').replace(/^00/, '');
  return /^[1-9]\d{7,14}$/.test(d) && !d.startsWith('91') ? d : '';
}
// 'USD' for clients outside India, 'INR' otherwise (the form sends what the visitor saw).
export const cleanCurrency = v => (v === 'USD' ? 'USD' : 'INR');

// Best-effort, per-instance rate limiter (see note 3 above).
const hits = new Map();
export function rateLimited(kind, ip, now = Date.now()) {
  const { max, windowMs } = RATE[kind];
  const key = kind + ':' + ip;
  const list = (hits.get(key) || []).filter(t => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k);
  return list.length > max;
}
// Customer confirmations sent per address in the last day (best effort, per instance).
const sentTo = new Map();
export function customerAllowed(email, now = Date.now()) {
  const key = email.toLowerCase(), day = 24 * 60 * 60 * 1000;
  const list = (sentTo.get(key) || []).filter(t => now - t < day);
  if (list.length >= CUSTOMER_PER_DAY) return false;
  list.push(now); sentTo.set(key, list);
  if (sentTo.size > 5000) for (const [k, v] of sentTo) if (!v.length || now - v[v.length - 1] > day) sentTo.delete(k);
  return true;
}
// The quote lines as the form showed them: [name, amount, tag], numbers checked, text trimmed.
export function cleanItems(d) {
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 25).map(x => Array.isArray(x) ? [String(x[0] ?? '').trim().slice(0, 90), Number(x[1]), String(x[2] ?? '').trim().slice(0, 12)] : null)
    .filter(x => x && x[0] && Number.isFinite(x[1]) && x[1] >= 0 && x[1] < 1e8);
  const t = d.totals && typeof d.totals === 'object' ? d.totals : null;
  const num = v => (Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) < 1e9 ? Number(v) : null);
  const totals = t && num(t.sub) !== null && num(t.gst) !== null && num(t.total) !== null ? { sub: num(t.sub), gst: num(t.gst), total: num(t.total), year: num(t.year) || 0 } : null;
  return { items, totals };
}
// The design style (data.js styles, copied into usd-config.js by build.js). Only a style key from the list is accepted;
// its tier comes from the list, never from the form. The design charge is worked out here from the price list, for the
// plan (or the bundle's plan) and currency, and compared with the line the form showed, the same way the other amounts
// are passed through as shown: a difference is flagged to the team in their email, never shown to the visitor.
export function checkStyle(d, currency, items, cfg = STYLES) {
  const key = String(d.styleKey ?? '').trim(), s = cfg.styles[key];
  if (!s) return null;
  const tier = s.tier, T = cfg.tiers[tier] || { name: tier, inr: {}, usd: {} };
  const kitPlan = cfg.kits[String(d.kitKey ?? '')];
  const plan = kitPlan || (Object.prototype.hasOwnProperty.call(T.inr, String(d.planKey ?? '')) ? String(d.planKey) : '');
  const paid = tier !== 'standard';
  // Approved per plan when the owner's saved changes are applied (liveConfig, T.ok), else the one switch in data.js.
  const approved = T.ok && plan && T.ok[plan] != null ? !!T.ok[plan] : !!cfg.approved;
  const expected = paid && approved && plan ? (currency === 'USD' ? T.usd : T.inr)[plan] || 0 : 0;
  const line = paid ? items.find(x => x[0].startsWith(T.name + ' (')) : null;
  const shown = line ? line[1] : 0;
  const tierSent = String(d.styleTier ?? '').trim();
  const issues = [];
  if (tierSent && tierSent !== tier) issues.push('the form said tier "' + tierSent.slice(0, 20) + '"');
  if (paid && approved && !plan) issues.push('no plan was sent, so the charge could not be checked');
  if (shown !== expected && !(paid && approved && !plan)) issues.push('the form showed ' + shown + ', the price list says ' + expected);
  return { key, name: s.name, tier, tierName: T.name, plan, planName: (cfg.plans || {})[plan] || plan, paid, approved, expected, shown, ok: !issues.length, issues };
}
// How the style reads in the emails: name, tier and the charge (or that it is confirmed in the quotation).
export function styleText(st, money, currency = 'INR') {
  if (!st) return '';
  if (!st.paid) return st.name + ' (' + st.tierName + ', included in the plan price)';
  if (!st.approved) return st.name + ' (' + st.tierName + '). Design charge not yet on the price list: confirm it in the quotation';
  return st.name + ' (' + st.tierName + '). Design charge ' + money(st.expected) + (currency === 'USD' ? '' : ' plus GST') + (st.plan ? ' on the ' + st.planName + ' plan' : '');
}
// Add-ons with a proposed price that is not yet approved (data.js addons, proposed: 1, copied into usd-config.js). The form
// sends their keys in pendingKeys; only keys on the list are kept, names come from the list. The page adds nothing to
// the total for them, so a quote line for one with an amount above 0 is flagged to the team.
export function checkAddons(d, items, cfg = ADDONS) {
  const list = (cfg && cfg.proposed) || {};
  const keys = [...new Set((Array.isArray(d.pendingKeys) ? d.pendingKeys : []).slice(0, 20).map(k => String(k).trim()))].filter(k => Object.prototype.hasOwnProperty.call(list, k));
  const names = keys.map(k => list[k]);
  const issues = Object.values(list).filter(n => items.some(x => x[0].startsWith(n) && x[1] > 0)).map(n => 'the form showed an amount for ' + n + ', which has no approved price yet');
  return { keys, names, issues, ok: !issues.length };
}
// The owner's saved price changes (main website admin, Website prices; read by price-rule.js livePrices()) applied to
// the style and add-on lists above, so a quote made at the prices the page showed is accepted. lp: livePrices() result.
export function liveConfig(lp, styles = STYLES, addons = ADDONS, names = ADDON_NAMES) {
  if (!lp || !lp.changed) return { styles, addons, plans: lp || null };
  const st = JSON.parse(JSON.stringify(styles));
  for (const [t, T] of Object.entries(st.tiers)) {
    T.ok = {};
    for (const p of Object.keys(T.inr)) { const e = lp.items['style.' + t + '.' + p]; if (e) { T.inr[p] = e.inr; T.usd[p] = e.usd; T.ok[p] = e.approved; } else T.ok[p] = !!st.approved; }
  }
  const was = (addons && addons.proposed) || {}, proposed = {};
  for (const [k, n] of Object.entries(names)) { const e = lp.items['addon.' + k]; if (e ? !e.approved : Object.prototype.hasOwnProperty.call(was, k)) proposed[k] = n; }
  return { styles: st, addons: { proposed }, plans: lp };
}
// The plan or bundle line (the first quote line) against the price list in force (lp = livePrices(), with the owner's
// saved changes). Like the design charge, a difference is only flagged to the team, never shown to the visitor.
export function checkPlan(d, currency, items, lp) {
  const kit = String(d.kitKey ?? ''), plan = String(d.planKey ?? '');
  const key = kit ? 'kit.' + kit : plan ? 'plan.' + plan : '';
  const e = lp && key ? lp.items[key] : null;
  if (!e || !items.length) return { ok: true, issues: [] };
  const expected = currency === 'USD' ? e.usd : e.inr, shown = items[0][1];
  return shown === expected ? { ok: true, issues: [], expected } : { ok: false, expected, shown, issues: ['the form showed ' + shown + ' for the ' + (kit ? 'bundle' : 'plan') + ', the price list says ' + expected] };
}
export function _resetForTests() { hits.clear(); used.clear(); sentTo.clear(); }
const clientIp = request => request.headers.get('cf-connecting-ip') || request.headers.get('x-real-ip') || (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';

// Signed timestamp tokens (HMAC-SHA256 through Web Crypto: works on Cloudflare and Node 18+ with no packages).
const enc = new TextEncoder();
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const webCrypto = async () => (globalThis.crypto && globalThis.crypto.subtle) ? globalThis.crypto : (await import('node:crypto')).webcrypto;
async function sign(env, msg) {
  const crypto = await webCrypto();
  const secret = env.QUOTE_SIGNING_KEY || ('thv-quote-form:' + env.RESEND_API_KEY);
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode('quote-form-v1:' + msg)));
}
export async function makeToken(env, now = Date.now()) { return now + '.' + await sign(env, String(now)); }
// Returns 'ok', 'fast' (sent too soon after the form was opened) or 'bad' (missing, forged or expired).
export async function checkToken(env, token, now = Date.now()) {
  const m = /^(\d{13})\.([A-Za-z0-9_-]{43})$/.exec(String(token || ''));
  if (!m) return 'bad';
  const want = await sign(env, m[1]);
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ m[2].charCodeAt(i);
  if (diff) return 'bad';
  const age = now - Number(m[1]);
  if (age < MIN_AGE_MS) return 'fast';
  if (age > MAX_AGE_MS) return 'bad';
  return 'ok';
}
// A token can send one request (best effort, per instance), so one token cannot be replayed in a loop.
const used = new Map();
function useToken(token, now = Date.now()) {
  for (const [k, t] of used) if (now - t > MAX_AGE_MS) used.delete(k);
  if (used.has(token)) return false;
  used.set(token, now);
  return true;
}

function originOk(request, env) {
  if (!env.ALLOWED_ORIGIN) return true;
  // The form lives on www.theharsmitventures.com/websites as well as the demo site.
  const origin = request.headers.get('Origin') || '';
  return env.ALLOWED_ORIGIN.split(',').map(s => s.trim()).includes(origin) || /^https:\/\/(www\.|demo\.)?theharsmitventures\.com$/.test(origin);
}

// GET /api/quote: hands the form a fresh signed timestamp.
export async function onRequestGet({ request, env }) {
  if (!originOk(request, env)) return json({ ok: false, error: 'Not allowed.' }, 403);
  if (!env.RESEND_API_KEY && !env.QUOTE_SIGNING_KEY) return json({ ok: false }, 500);
  if (rateLimited('get', clientIp(request))) return json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, 429);
  return json({ ok: true, token: await makeToken(env) });
}

export async function onRequestPost({ request, env }) {
  if (!originOk(request, env)) return json({ ok: false, error: 'Not allowed.' }, 403);
  const missing = ['RESEND_API_KEY', 'QUOTE_TO', 'QUOTE_FROM'].filter(k => !env[k]);
  if (missing.length) { console.error('Quote form is not set up. Missing settings: ' + missing.join(', ')); return json({ ok: false }, 500); }
  if ((request.headers.get('Content-Type') || '').indexOf('application/json') !== 0) return json({ ok: false }, 415);
  const raw = await request.text();
  if (raw.length > 16000) return json({ ok: false }, 413);
  let d;
  try { d = JSON.parse(raw); } catch (e) { return json({ ok: false }, 400); }

  if (rateLimited('post', clientIp(request))) return json({ ok: false, error: 'Too many requests. Please try again in a few minutes, or call us.' }, 429);
  // Spam traps: hidden field filled, or sent under 3 seconds after the form got its signed timestamp.
  // Pretend success so bots learn nothing. The time comes from the signed token, never from the request body.
  const tok = await checkToken(env, d.token);
  if (d.company_site || tok === 'fast') return json({ ok: true });
  if (tok === 'bad') return json({ ok: false, error: 'This form has expired. Please reload the page and send it again.' }, 400);
  if (!useToken(String(d.token))) return json({ ok: true });

  const f = {};
  for (const [k, max] of Object.entries(LIMITS)) f[k] = String(d[k] ?? '').trim().slice(0, max);
  const addons = (Array.isArray(d.addons) ? d.addons : []).slice(0, 20).map(a => String(a).trim().slice(0, 90)).filter(Boolean);

  if (d.consent !== true) return json({ ok: false, error: 'Please tick the box to agree to how we use your details.' }, 400);
  const marketing = d.marketing === true;
  const consentAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST';
  const notice = String(d.noticeVersion || '').slice(0, 40);
  for (const k of ['name', 'business', 'phone', 'email', 'city']) if (!f[k]) return json({ ok: false, error: 'Please fill in all the required fields.' }, 400);
  const currency = cleanCurrency(d.currency);
  const digits = normPhone(f.phone), intl = digits ? '' : normIntlPhone(f.phone);
  if (!digits && !intl) return json({ ok: false, error: currency === 'USD' ? 'Please enter your phone number with the country code, starting with +.' : 'Please enter a 10-digit mobile number.' }, 400);
  // dial: the full number with country code, for tel: and WhatsApp links; phoneShown: how the emails print it.
  const dial = digits ? '91' + digits : intl, phoneShown = digits ? '+91 ' + digits : '+' + intl;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) return json({ ok: false, error: 'Please check your email address.' }, 400);
  if (/[\r\n]/.test(f.name + f.email + f.business)) return json({ ok: false }, 400);

  const accept = f.intent === 'accept';
  const link = /^https:\/\/([a-z0-9-]+\.)*theharsmitventures\.com\//.test(f.quoteLink) ? f.quoteLink : '';
  const { items, totals } = cleanItems(d);
  const mny = n => currency === 'USD' ? '$' + Math.round(n).toLocaleString('en-US') : 'Rs ' + Math.round(n).toLocaleString('en-IN');
  // The prices in force: the built list with the owner's saved changes (falls back to the built list in about 2 s).
  const lp = await livePrices();
  const LC = liveConfig(lp);
  const st = checkStyle(d, currency, items, LC.styles);
  const styleLine = st ? styleText(st, mny, currency) : f.style;
  const styleCheck = st && !st.ok ? 'CHECK: ' + st.issues.join('; ') + '. Quote from the price list.' : '';
  const pc = checkPlan(d, currency, items, lp);
  const planCheck = pc.ok ? '' : 'CHECK: ' + pc.issues.join('; ') + '. Quote from the price list.';
  const pa = checkAddons(d, items, LC.addons);
  const pendingLine = pa.names.length ? pa.names.join(', ') + ': price not yet on the price list, confirm it in the quotation' : '';
  const pendingCheck = pa.ok ? '' : 'CHECK: ' + pa.issues.join('; ') + '. Quote from the price list.';
  const rows = [
    ['Request', accept ? 'ACCEPTED the proposal: call to confirm, then send the 70% advance request' : 'Call to discuss'],
    ['Currency', currency === 'USD' ? 'US dollars (client outside India)' : 'Indian rupees'],
    ['Name', f.name], ['Business', f.business], ['Mobile', phoneShown], ['Email', f.email], ['City', f.city],
    ['Industry', f.industry], ['Design style', styleLine || '-'], ...(styleCheck ? [['Design charge check', styleCheck]] : []), ['Plan', f.level], ...(planCheck ? [['Plan price check', planCheck]] : []), ...(pendingLine ? [['Price to confirm', pendingLine]] : []), ...(pendingCheck ? [['Add-on price check', pendingCheck]] : []), ['Proposal no.', f.ref || '-'], ['Add-ons', addons.join('\n') || 'None'], ['Estimate shown', f.estimate || '-'], ['Quote link', link || '-'],
    ['Current website', f.current], ['Domain', f.domainOwned], ['Call slot asked for', f.callTime], ['Notes', f.notes || '-'],
    ['Consent to be contacted', 'Yes, given ' + consentAt + (notice ? ' (Privacy Notice of ' + notice + ')' : '')],
    ['Offers and updates', marketing ? 'Yes, opted in' : 'No, do not send offers'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const q = {
    accept, currency, name: f.name, business: f.business, digits, dial, phoneShown, email: f.email, city: f.city, industry: f.industry, style: styleLine, styleCheck, planCheck, styleName: st ? st.name + ' (' + st.tierName + ')' : '', styleNote: st && st.paid && !st.approved ? 'The design charge for ' + st.tierName + ' is confirmed in your written quotation.' : '', pending: pendingLine, pendingCheck, pendingNote: pa.names.length ? 'The price for ' + pa.names.join(', ') + ' is confirmed in your written quotation.' : '',
    level: f.level, ref: f.ref, items, totals, link, current: f.current, domainOwned: f.domainOwned, callTime: f.callTime,
    notes: f.notes, marketing, page: f.page, when: consentAt,
    consentLine: 'Consent to be contacted: yes, given ' + consentAt + (notice ? ' (Privacy Notice of ' + notice + ')' : '') + '.',
    thvPhone: THV.phone, thvEmail: THV.email, thvWa: THV.wa,
  };

  const send = body => fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const inbox = env.QUOTE_TO.split(',').map(s => s.trim()).filter(Boolean);

  const r = await send({
    from: env.QUOTE_FROM,
    to: inbox,
    reply_to: f.email,
    subject: `${accept ? 'Proposal accepted' : 'Website quote request'}${currency === 'USD' ? ' (USD)' : ''}: ${f.business} (${f.industry || 'industry not chosen'}, ${f.level || 'plan not chosen'})`,
    html: adminMail(q),
    text,
  });
  if (!r.ok) { console.error('Resend refused the email: ' + r.status + ' ' + (await r.text()).slice(0, 300)); return json({ ok: false }, 502); }

  // The customer's copy. THV already has the request, so a failure here is logged, not shown as an error.
  let copied = false;
  if (customerAllowed(f.email)) {
    const money = n => currency === 'USD' ? 'USD ' + Math.round(n).toLocaleString('en-US') : 'Rs ' + Math.round(n).toLocaleString('en-IN');
    const plainText = [`Thank you, we have your ${accept ? 'acceptance' : 'quote request'}.`, `Proposal number: ${f.ref || '-'}`, `Plan: ${f.level || '-'}`, ...(q.styleName ? [`Design style: ${q.styleName}`] : []), ...(q.styleNote ? [q.styleNote] : []), ...(q.pendingNote ? [q.pendingNote] : []),
      ...items.map(([n, a, t]) => `${n}${t ? ' (' + t + ')' : ''}: ${money(a)}`),
      totals ? (currency === 'USD' ? `Total: ${money(totals.total)}. ${USD.taxNote}` : `Total with GST: ${money(totals.total)}`) : '', '',
      'What happens next: we call you within 2 working hours on working days.', currency === 'USD' ? `Tax note: ${USD.taxDisclaimer} ${USD.taxDisclaimerLine}` : '', `The Harsmit Ventures, ${THV.phone}, ${THV.email}`].filter(x => x !== '').join('\n');
    const c = await send({
      from: env.QUOTE_FROM,
      to: [f.email],
      reply_to: inbox[0],
      subject: `${accept ? 'Your acceptance is with us' : 'Your website quote'} ${f.ref || ''} · The Harsmit Ventures`.replace(/\s+/g, ' ').trim(),
      html: customerMail(q),
      text: plainText,
    }).catch(e => ({ ok: false, status: 0, text: async () => String(e) }));
    if (c.ok) copied = true; else console.error('Customer copy not sent: ' + c.status + ' ' + (await c.text()).slice(0, 300));
  }
  return json({ ok: true, copied });
}

export const onRequest = () => json({ ok: false }, 405);
