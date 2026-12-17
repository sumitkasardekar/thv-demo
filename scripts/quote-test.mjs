// Offline test for the quote API handler (functions/api/quote.js, used by api/quote.js on Vercel).
// No network: Resend is replaced by a stub that records what would be sent. Run: node scripts/quote-test.mjs
import { onRequestGet, onRequestPost, makeToken, checkToken, normPhone, MIN_AGE_MS, MAX_AGE_MS, _resetForTests } from '../functions/api/quote.js';

const env = { RESEND_API_KEY: 're_test_dummy', QUOTE_TO: 'inbox@example.test', QUOTE_FROM: 'THV <quotes@example.test>', SEND_COPY: 'yes', ALLOWED_ORIGIN: 'https://demo.theharsmitventures.com' };
const sent = [];
globalThis.fetch = async (url, init) => { sent.push({ url, body: JSON.parse(init.body) }); return new Response('{}', { status: 200 }); };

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
ok(r.status === 200 && r.j.ok && sent.length === 1, `valid request: 200 ok, emails sent = ${sent.length}`);
ok(sent.length === 1 && sent[0].body.to.join() === 'inbox@example.test' && !JSON.stringify(sent[0].body.to).includes('victim'), 'the only email goes to QUOTE_TO, never to the visitor address (even with SEND_COPY=yes)');
ok(sent[0] && /\+91 9123456789/.test(sent[0].body.text), 'mobile 9123456789 kept whole in the email');

sent.length = 0; _resetForTests();
r = await post(good(old));
r = await post(good(old));
ok(r.j.ok === true && sent.length === 1, `same token sent twice: second is dropped silently (emails sent = ${sent.length})`);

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
ok(codes.slice(0, 5).every(c => c === 200) && codes.slice(5).every(c => c === 429) && sent.length === 5, `7 requests from one IP: ${codes.join(',')} (emails sent = ${sent.length})`);
r = await post(good(await makeToken(env, Date.now() - 20000)), { ip: '198.51.100.8' });
ok(r.status === 200, 'another IP is not blocked');

// Vercel wrapper: GET works cross-origin from www with CORS
Object.assign(process.env, env); _resetForTests();
const V = await import('../api/quote.js');
const vg = await V.GET(req('GET'));
ok(vg.status === 200 && vg.headers.get('Access-Control-Allow-Origin') === 'https://www.theharsmitventures.com', 'Vercel GET returns a token with CORS for www');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
