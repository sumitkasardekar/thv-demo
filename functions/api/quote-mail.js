// Email templates for the quote form: one for THV's inbox, one confirmation for the customer.
// Email clients ignore most modern CSS, so everything is tables with inline styles, 600px wide, and every
// colour pair keeps readable contrast. No images: the brand is drawn with text, so nothing is blocked.

const NAVY = '#0B1F3A', GOLD = '#C89930', INK = '#14213a', MUT = '#5b6577', LINE = '#e3e6ec', SOFT = '#f5f6f9', GREEN = '#1a7f4b';
const FONT = "font-family:Arial,Helvetica,sans-serif";
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
import { USD } from './usd-config.js';
const inr = n => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
const usd = n => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
// Amounts in the currency the visitor saw: 'USD' for clients outside India (no GST lines, the tax note instead).
export const money = (n, cur) => (cur === 'USD' ? usd(n) : inr(n));

// Text a visitor typed that may appear in an email sent to the address they typed: letters, digits and simple
// punctuation only, nothing that reads as a web address, so the form cannot be used to send links to strangers.
export function plain(s, max = 60) {
  const t = String(s ?? '').replace(/[^\p{L}\p{M}\p{N} &.,'()\-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  return /(https?|www|\.[a-z]{2,}\b)/i.test(t) ? '' : t;
}

const btn = (href, label, bg = NAVY, fg = '#ffffff') =>
  `<a href="${esc(href)}" style="display:inline-block;${FONT};font-size:14px;font-weight:bold;color:${fg};background:${bg};text-decoration:none;padding:12px 18px;border-radius:999px;margin:4px 6px 4px 0">${label}</a>`;

function frame(preheader, body, foot) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>The Harsmit Ventures</title></head>
<body style="margin:0;padding:0;background:${SOFT}">
<span style="display:none!important;visibility:hidden;opacity:0;height:0;width:0;overflow:hidden">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${SOFT}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${LINE}">
<tr><td style="background:${NAVY};padding:20px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td style="${FONT};font-size:18px;font-weight:bold;color:#ffffff">The Harsmit Ventures</td>
<td align="right" style="${FONT};font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:${GOLD};font-weight:bold">Websites</td></tr></table></td></tr>
<tr><td style="height:4px;background:${GOLD};line-height:4px;font-size:0">&nbsp;</td></tr>
${body}
<tr><td style="background:${SOFT};padding:18px 28px;${FONT};font-size:12px;line-height:1.6;color:${MUT}">${foot}</td></tr>
</table></td></tr></table></body></html>`;
}

const section = (inner, pad = '24px 28px') => `<tr><td style="padding:${pad}">${inner}</td></tr>`;
const h = (t, size = 13) => `<p style="margin:0 0 10px;${FONT};font-size:${size}px;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;color:#8a6516">${t}</p>`;

function tiles(list) {
  const w = Math.floor(100 / list.length);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${list.map(([k, v], i) =>
    `<td width="${w}%" valign="top" style="padding:${i ? '0 0 0 8px' : '0'}"><div style="background:${SOFT};border-radius:12px;padding:14px 14px">
<p style="margin:0;${FONT};font-size:12px;color:${MUT}">${esc(k)}</p><p style="margin:4px 0 0;${FONT};font-size:16px;font-weight:bold;color:${INK}">${esc(v)}</p></div></td>`).join('')}</tr></table>`;
}

// The quote: one row per line, then subtotal, GST and total, then the yearly renewal when there is one.
function quoteTable(items, totals, cur) {
  if (!items.length) return '';
  const U = cur === 'USD', mo = n => money(n, cur);
  const row = (n, a, tag, strong) => `<tr><td style="padding:10px 0;border-bottom:1px solid ${LINE};${FONT};font-size:14px;color:${INK}${strong ? ';font-weight:bold' : ''}">${esc(n)}${tag ? ` <span style="font-size:12px;color:${MUT}">${esc(tag)}</span>` : ''}</td><td align="right" style="padding:10px 0;border-bottom:1px solid ${LINE};${FONT};font-size:14px;color:${INK};white-space:nowrap${strong ? ';font-weight:bold' : ''}">${mo(a)}</td></tr>`;
  let t = items.map(([n, a, tag]) => row(n, a, tag)).join('');
  if (totals) {
    t += row('Subtotal', totals.sub) + (U ? `<tr><td colspan="2" style="padding:10px 0;border-bottom:1px solid ${LINE};${FONT};font-size:13px;color:${MUT}">${esc(USD.taxNote)}</td></tr>` : row('GST 18%', totals.gst));
    t += `<tr><td style="padding:14px 0 6px;${FONT};font-size:16px;font-weight:bold;color:${NAVY}">${totals.year ? 'Total, first year' : 'Total'}</td><td align="right" style="padding:14px 0 6px;${FONT};font-size:20px;font-weight:bold;color:${NAVY};white-space:nowrap">${mo(totals.total)}${U ? ' <span style="font-size:12px;font-weight:normal;color:' + MUT + '">USD</span>' : ''}</td></tr>`;
    if (totals.year) t += `<tr><td style="padding:2px 0;${FONT};font-size:13px;color:${MUT}">Renews each year from year 2</td><td align="right" style="padding:2px 0;${FONT};font-size:13px;color:${MUT}">${mo(totals.year * (U ? 1 : 1.18))}</td></tr>`;
    t += `<tr><td style="padding:2px 0;${FONT};font-size:13px;color:${MUT}">Advance to start (70%)</td><td align="right" style="padding:2px 0;${FONT};font-size:13px;color:${MUT}">${mo(totals.total * 0.7)}</td></tr>`;
  }
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${t}</table>`;
}

const details = rows => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.filter(([, v]) => v).map(([k, v]) =>
  `<tr><td valign="top" style="padding:8px 12px 8px 0;border-bottom:1px solid ${LINE};${FONT};font-size:13px;color:${MUT};white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;border-bottom:1px solid ${LINE};${FONT};font-size:14px;color:${INK};white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>`;

// q: { accept, name, business, digits, email, city, industry, style, styleCheck, planCheck, styleName, styleNote, pending, pendingCheck, pendingNote, level, ref, items, totals, link, current,
//      domainOwned, callTime, notes, consentLine, marketing, page, when, thvPhone, thvWa, thvEmail }
export function adminMail(q) {
  const badge = q.accept
    ? `<span style="display:inline-block;background:#e7f6ee;color:${GREEN};${FONT};font-size:12px;font-weight:bold;padding:6px 12px;border-radius:999px">PROPOSAL ACCEPTED</span>`
    : `<span style="display:inline-block;background:#fbf3e0;color:#7a5410;${FONT};font-size:12px;font-weight:bold;padding:6px 12px;border-radius:999px">NEW QUOTE REQUEST</span>`;
  const dial = q.dial || '91' + q.digits, shown = q.phoneShown || '+91 ' + q.digits, U = q.currency === 'USD';
  const wa = `https://wa.me/${dial}?text=${encodeURIComponent(`Hello ${q.name}, this is The Harsmit Ventures about your website quote ${q.ref || ''}.`)}`;
  const body =
    section(`${badge}<p style="margin:14px 0 4px;${FONT};font-size:24px;font-weight:bold;color:${NAVY}">${esc(q.business)}</p>
<p style="margin:0;${FONT};font-size:14px;color:${MUT}">${esc(q.name)} · ${esc(q.city)} · Proposal ${esc(q.ref || '-')} · ${esc(q.when)}</p>
<p style="margin:16px 0 0">${btn('tel:+' + dial, 'Call ' + shown)}${btn(wa, 'WhatsApp', '#1f7a4a')}${btn('mailto:' + q.email, 'Reply by email', '#ffffff', NAVY).replace('border-radius', 'border:1px solid ' + NAVY + ';border-radius')}</p>
${q.accept ? `<p style="margin:14px 0 0;${FONT};font-size:14px;color:${GREEN};font-weight:bold">Next: call to confirm, then send the 70% advance request.</p>` : `<p style="margin:14px 0 0;${FONT};font-size:14px;color:${INK}">Next: call within 2 working hours on working days${q.callTime ? ', in the slot they asked for: ' + esc(q.callTime) : ''}.</p>`}`) +
    (U ? section(`<p style="margin:0;background:#eef3fb;border-radius:10px;padding:10px 14px;${FONT};font-size:14px;color:${NAVY}"><b>Client outside India.</b> Prices are in US dollars, billed yearly where a charge repeats. ${esc(USD.taxNote)}</p>`, '0 28px 12px') : '') +
    section(tiles([['Plan', q.level || 'Not chosen'], [U ? 'Total (USD)' : 'Total with GST', q.totals ? money(q.totals.total, q.currency) : '-'], ['Industry', q.industry || 'Not chosen']]), '0 28px 8px') +
    (q.styleCheck ? section(`<p style="margin:0;background:#fdecea;border-radius:10px;padding:10px 14px;${FONT};font-size:14px;color:#8a1c12"><b>Design charge check.</b> ${esc(q.styleCheck)}</p>`, '0 28px 12px') : '') +
    (q.planCheck ? section(`<p style="margin:0;background:#fdecea;border-radius:10px;padding:10px 14px;${FONT};font-size:14px;color:#8a1c12"><b>Plan price check.</b> ${esc(q.planCheck)}</p>`, '0 28px 12px') : '') +
    (q.pendingCheck ? section(`<p style="margin:0;background:#fdecea;border-radius:10px;padding:10px 14px;${FONT};font-size:14px;color:#8a1c12"><b>Add-on price check.</b> ${esc(q.pendingCheck)}</p>`, '0 28px 12px') : '') +
    (q.items.length ? section(h('Their quote') + quoteTable(q.items, q.totals, q.currency) + (q.link ? `<p style="margin:14px 0 0">${btn(q.link, 'Open their quote')}</p>` : '')) : '') +
    section(h('Contact and details') + details([['Name', q.name], ['Business', q.business], ['Mobile', shown], ['Email', q.email], ['City', q.city], ['Design style', q.style], ['Design charge check', q.styleCheck], ['Plan price check', q.planCheck], ['Price to confirm', q.pending], ['Current website', q.current], ['Domain', q.domainOwned], ['Call slot', q.callTime]])) +
    (q.notes ? section(h('Their notes') + `<div style="background:${SOFT};border-left:4px solid ${GOLD};border-radius:8px;padding:12px 14px;${FONT};font-size:14px;color:${INK};white-space:pre-wrap">${esc(q.notes)}</div>`) : '');
  const foot = `${esc(q.consentLine)}<br>Offers and updates: ${q.marketing ? 'yes, opted in' : 'no, do not send offers'}.<br>Sent from ${esc(q.page || 'the website prices page')}. Replying to this email answers ${esc(q.name)} directly.`;
  return frame(`${q.accept ? 'Proposal accepted' : 'New quote'}: ${q.business}, ${q.level || ''}`, body, foot);
}

export function customerMail(q) {
  const name = plain(q.name, 40) || 'there', biz = plain(q.business, 60), U = q.currency === 'USD';
  const steps = q.accept
    ? [['We call you', 'Within 2 working hours on working days, to confirm your choices.'], ['Advance request', 'We send the 70% advance request with your written quotation.'], ['We start', 'Work starts when we have your advance, text and photos.']]
    : [['We call you', 'Within 2 working hours on working days, to understand your business.'], ['Your quotation', 'We confirm the plan and send a written quotation.'], ['We start', '70% advance to start, 30% before your website goes live.']];
  const stepHtml = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps.map(([t, d], i) =>
    `<tr><td width="40" valign="top" style="padding:0 0 14px"><div style="width:30px;height:30px;line-height:30px;border-radius:15px;background:${NAVY};color:#ffffff;text-align:center;${FONT};font-size:14px;font-weight:bold">${i + 1}</div></td>
<td valign="top" style="padding:4px 0 14px;${FONT}"><p style="margin:0;font-size:15px;font-weight:bold;color:${INK}">${t}</p><p style="margin:2px 0 0;font-size:14px;color:${MUT}">${d}</p></td></tr>`).join('')}</table>`;
  const body =
    section(`<p style="margin:0;${FONT};font-size:24px;font-weight:bold;color:${NAVY}">${q.accept ? 'Thank you, your acceptance is with us' : 'Thank you, we have your quote request'}</p>
<p style="margin:10px 0 0;${FONT};font-size:15px;line-height:1.6;color:${INK}">Hello ${esc(name)}, thank you for choosing The Harsmit Ventures${biz ? ' for ' + esc(biz) : ''}. Here is a copy of the quote you built, for your records.</p>`) +
    section(tiles([['Proposal number', q.ref || '-'], ['Plan', q.level || 'Not chosen'], [U ? 'Total (USD)' : 'Total with GST', q.totals ? money(q.totals.total, q.currency) : '-']]), '0 28px 8px') +
    (q.items.length ? section(h('Your quote') + quoteTable(q.items, q.totals, q.currency) + `<p style="margin:12px 0 0;${FONT};font-size:12px;color:${MUT}">${U ? `Prices are in US dollars, fixed and the same for every international client. ${esc(USD.taxNote)}` : 'Prices are fixed and the same for every customer.'} Your written quotation confirms the final scope.</p>`) : '') +
    (q.styleName ? section(`<p style="margin:0;${FONT};font-size:14px;line-height:1.6;color:${INK}"><b>Design style:</b> ${esc(q.styleName)}.${q.styleNote ? ' ' + esc(q.styleNote) : ''}</p>`, '0 28px 16px') : '') +
    (q.pendingNote ? section(`<p style="margin:0;${FONT};font-size:14px;line-height:1.6;color:${INK}">${esc(q.pendingNote)}</p>`, '0 28px 16px') : '') +
    section(h('What happens next') + stepHtml) +
    section(`${q.link ? btn(q.link, 'Open your quote again') : ''}${btn(q.thvWa, 'WhatsApp us', '#1f7a4a')}`, '0 28px 24px');
  // Dollar quotes carry the full tax note (src/data.js usd.taxDisclaimer, copied into usd-config.js by build.js).
  const taxFoot = U ? `<b>Tax note.</b> ${esc(USD.taxDisclaimer)} ${esc(USD.taxDisclaimerLine)}<br><br>` : '';
  const foot = `${taxFoot}The Harsmit Ventures, Ahmedabad, Gujarat, India · ${esc(q.thvPhone)} · ${esc(q.thvEmail)}<br>You are getting this email because a quote was requested with this address on theharsmitventures.com. If that was not you, you can ignore this email; we will not email you again about it.`;
  return frame(`Your website quote ${q.ref || ''} from The Harsmit Ventures`, body, foot);
}
