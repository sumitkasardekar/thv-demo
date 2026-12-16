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
// SEND_COPY is no longer read: the automatic copy to the visitor was removed (anyone could type any address).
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
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
export function _resetForTests() { hits.clear(); used.clear(); }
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
  if (raw.length > 8000) return json({ ok: false }, 413);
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
  const digits = normPhone(f.phone);
  if (!digits) return json({ ok: false, error: 'Please enter a 10-digit mobile number.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) return json({ ok: false, error: 'Please check your email address.' }, 400);
  if (/[\r\n]/.test(f.name + f.email + f.business)) return json({ ok: false }, 400);

  const accept = f.intent === 'accept';
  const link = /^https:\/\/([a-z0-9-]+\.)*theharsmitventures\.com\//.test(f.quoteLink) ? f.quoteLink : '';
  const rows = [
    ['Request', accept ? 'ACCEPTED the proposal: call to confirm, then send the 70% advance request' : 'Call to discuss'],
    ['Name', f.name], ['Business', f.business], ['Mobile', '+91 ' + digits], ['Email', f.email], ['City', f.city],
    ['Industry', f.industry], ['Design style', f.style], ['Plan', f.level], ['Proposal no.', f.ref || '-'],  ['Add-ons', addons.join('\n') || 'None'], ['Estimate shown', f.estimate || '-'], ['Quote link', link || '-'],
    ['Current website', f.current], ['Domain', f.domainOwned], ['Call slot asked for', f.callTime], ['Notes', f.notes || '-'],
    ['Consent to be contacted', 'Yes, given ' + consentAt + (notice ? ' (Privacy Notice of ' + notice + ')' : '')],
    ['Offers and updates', marketing ? 'Yes, opted in' : 'No, do not send offers'],
  ];
  const table = rows.map(([k, v]) => `<tr><td style="padding:8px 12px;color:#5b6577;border-bottom:1px solid #e3e6ec;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:8px 12px;color:#0B1F3A;border-bottom:1px solid #e3e6ec;white-space:pre-wrap">${esc(v)}</td></tr>`).join('');
  const shell = (title, intro) => `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto"><h2 style="color:#0B1F3A;margin:0 0 8px">${title}</h2><p style="color:#5b6577;margin:0 0 16px">${intro}</p><table style="border-collapse:collapse;width:100%;font-size:14px">${table}</table></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');

  const send = body => fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const r = await send({
    from: env.QUOTE_FROM,
    to: env.QUOTE_TO.split(',').map(s => s.trim()).filter(Boolean),
    reply_to: f.email,
    subject: `${accept ? 'Proposal accepted' : 'Website quote request'}: ${f.business} (${f.industry || 'industry not chosen'}, ${f.level || 'plan not chosen'})`,
    html: shell(accept ? 'Proposal accepted' : 'New website quote request', `Sent from ${esc(f.page || 'the sample websites page')}. Reply to this email to answer ${esc(f.name)} directly.`),
    text,
  });
  if (!r.ok) { console.error('Resend refused the email: ' + r.status + ' ' + (await r.text()).slice(0, 300)); return json({ ok: false }, 502); }

  return json({ ok: true });
}

export const onRequest = () => json({ ok: false }, 405);
