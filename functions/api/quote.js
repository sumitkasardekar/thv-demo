// Cloudflare Pages Function: POST /api/quote
// Receives the "Build your quote" form from the sample-websites page and emails it through Resend.
// The Resend key never reaches the browser. Set these in Cloudflare Pages > Settings > Variables and Secrets:
//   RESEND_API_KEY  (secret)  your Resend API key
//   QUOTE_TO        (text)    where requests go, e.g. support@theharsmitventures.com (comma-separate for several)
//   QUOTE_FROM      (text)    a sender on your Resend-verified domain, e.g. THV Website <quotes@theharsmitventures.com>
//   SEND_COPY       (text)    "yes" to email the visitor a copy of their request (default yes)
//   ALLOWED_ORIGIN  (text)    optional, e.g. https://demo.theharsmitventures.com

const LIMITS = { name: 80, business: 120, phone: 20, email: 120, city: 60, current: 60, domainOwned: 60, callTime: 80, notes: 1500, industry: 80, style: 40, level: 100, estimate: 700, page: 300, ref: 30, intent: 10, quoteLink: 600 };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const siteOrigin = u => { try { const o = new URL(u).origin; return /^https:\/\/([a-z0-9-]+\.)*theharsmitventures\.com$/.test(o) ? o : 'https://demo.theharsmitventures.com'; } catch (e) { return 'https://demo.theharsmitventures.com'; } };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (env.ALLOWED_ORIGIN) {
    // The form now lives on www.theharsmitventures.com/websites (sent here through a rewrite) as well as the demo site.
    const origin = request.headers.get('Origin') || '';
    const ok = env.ALLOWED_ORIGIN.split(',').map(s => s.trim()).includes(origin) || /^https:\/\/(www\.|demo\.)?theharsmitventures\.com$/.test(origin);
    if (!ok) return json({ ok: false, error: 'Not allowed.' }, 403);
  }
  const missing = ['RESEND_API_KEY', 'QUOTE_TO', 'QUOTE_FROM'].filter(k => !env[k]);
  if (missing.length) { console.error('Quote form is not set up. Missing settings: ' + missing.join(', ')); return json({ ok: false }, 500); }
  if ((request.headers.get('Content-Type') || '').indexOf('application/json') !== 0) return json({ ok: false }, 415);
  const raw = await request.text();
  if (raw.length > 8000) return json({ ok: false }, 413);
  let d;
  try { d = JSON.parse(raw); } catch (e) { return json({ ok: false }, 400); }

  // Spam traps: hidden field filled, or the form sent in under 3 seconds. Pretend success so bots learn nothing.
  if (d.company_site || Number(d.elapsed) < 3000) return json({ ok: true });

  const f = {};
  for (const [k, max] of Object.entries(LIMITS)) f[k] = String(d[k] ?? '').trim().slice(0, max);
  const addons = (Array.isArray(d.addons) ? d.addons : []).slice(0, 20).map(a => String(a).trim().slice(0, 90)).filter(Boolean);

  if (d.consent !== true) return json({ ok: false, error: 'Please tick the box to agree to how we use your details.' }, 400);
  const marketing = d.marketing === true;
  const consentAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST';
  const notice = String(d.noticeVersion || '').slice(0, 40);
  for (const k of ['name', 'business', 'phone', 'email', 'city']) if (!f[k]) return json({ ok: false, error: 'Please fill in all the required fields.' }, 400);
  const digits = f.phone.replace(/\D/g, '').replace(/^(91|0)/, '');
  if (digits.length !== 10) return json({ ok: false, error: 'Please enter a 10-digit mobile number.' }, 400);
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

  if ((env.SEND_COPY || 'yes').toLowerCase() === 'yes') {
    // A failed copy should not fail the request: THV already has it.
    await send({
      from: env.QUOTE_FROM,
      to: [f.email],
      reply_to: env.QUOTE_TO.split(',')[0].trim(),
      subject: 'We have your website quote request · The Harsmit Ventures',
      html: shell(`Thank you, ${esc(f.name)}`, 'We have received your request for a website. Someone from our team will call you within 2 working hours on working days. Here is what you sent us:'),
      text: `Thank you, ${f.name}. We have received your request and will call you within 2 working hours on working days.\n\n${text}\n\nTo access, correct or delete your details, or withdraw consent, reply to this email. Privacy Notice: ${siteOrigin(f.page)}/privacy.html`,
    }).catch(() => {});
  }
  return json({ ok: true });
}

export const onRequest = () => json({ ok: false }, 405);
