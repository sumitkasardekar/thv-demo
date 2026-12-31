// crm-plans.html: THV CRM plans (Essential, Growth, Enterprise), modules, add-ons, setup and an honest price comparison.
// Served on www at /websites/crm-plans (see split.js). All prices are in rupees, before 18% GST.
// To change a price, edit PLANS, ADDONS or WORK below; the page, the team size calculator and the comparison all read from here.
const { fmt } = require('./services.js');

// Yearly billing, per month. Flat price covers the first 10 users; each user after that is charged per user per month.
const PLANS = [
  { key: 'essential', name: 'Essential', tag: 'Track every enquiry', flat: 1999, extra: 199, setup: 7999, store: '5 GB',
    for: 'Shops, clinics, salons and service businesses starting with a CRM.',
    has: ['Leads and customers in one list', 'One sales pipeline with your own stages', 'Follow-up reminders and a My day list', 'One-tap call and WhatsApp from every lead', 'Website enquiries saved on their own', 'Phone app for your team', 'Simple reports', 'Export to Excel any time'] },
  { key: 'growth', name: 'Growth', tag: 'Follow up on time, as a team', flat: 3999, extra: 399, setup: 19999, store: '25 GB', pop: 1,
    for: 'Teams of 3 to 25 with sales, service and a front desk.',
    has: ['Everything in Essential', 'Up to 5 pipelines, for example sales and service', 'Team roles and lead assignment rules', 'Reply-time targets with alerts', 'Email from the CRM with templates', 'Quotes, invoices and payment tracking', 'Documents and upload links for customers', 'Dashboards and saved views'] },
  { key: 'enterprise', name: 'Enterprise', tag: 'Run the whole business in one place', flat: 7999, extra: 799, setup: 39999, setupFrom: 1, store: '100 GB',
    for: 'Growing companies with branches, dealers or many products.',
    has: ['Everything in Growth', 'Unlimited pipelines and custom fields', 'Customer portal and online booking', 'Approvals and stage rules', 'Partner and referral tracking', 'Expenses and revenue forecast', 'Audit log, two-step login and staff security', 'Consent, do-not-contact and data request tools', 'Priority support and a quarterly review'] }
];
const MONTHLY_UP = 0.2;   // monthly billing costs 20% more than yearly

// Modules by plan: 1 included, 0 not included, 'a' available as an add-on.
const MODULES = [
  ['Leads, customers and companies', 1, 1, 1],
  ['Pipelines', 'One', 'Up to 5', 'Unlimited'],
  ['Follow-up reminders and My day', 1, 1, 1],
  ['Call and WhatsApp in one tap', 1, 1, 1],
  ['Website enquiry capture', 1, 1, 1],
  ['Phone app for your team', 1, 1, 1],
  ['Excel import and export', 1, 1, 1],
  ['Reports', 'Simple', 'Dashboards', 'Full, with forecast'],
  ['Team roles and lead assignment', 0, 1, 1],
  ['Reply-time targets and alerts', 0, 1, 1],
  ['Email with templates', 0, 1, 1],
  ['Quotes, invoices and payments', 0, 1, 1],
  ['Documents and upload links', 0, 1, 1],
  ['WhatsApp Business API', 'a', 'a', 'a'],
  ['Customer portal', 0, 'a', 1],
  ['Online booking page', 0, 'a', 1],
  ['Custom fields', 'Up to 10', 'Up to 50', 'Unlimited'],
  ['Approvals and stage rules', 0, 0, 1],
  ['Partner and referral tracking', 0, 0, 1],
  ['Expenses', 0, 0, 1],
  ['Audit log and two-step login', 0, 0, 1],
  ['Consent and data request tools', 0, 0, 1],
  ['Storage', '5 GB', '25 GB', '100 GB'],
  ['Support', 'Email', 'Email and WhatsApp', 'Priority, with a quarterly review']
];

const ADDONS = [
  ['bi-whatsapp', 'WhatsApp Business API', 'Send and receive WhatsApp messages inside the CRM, with templates. Meta charges its message fees to you directly.', 1999, 'one-time setup'],
  ['bi-person-badge', 'Customer portal', 'Your customers log in to see their quotes, invoices and documents. Included in Enterprise.', 999, 'per month'],
  ['bi-calendar-check', 'Online booking page', 'Customers pick a slot and it lands in the CRM with a reminder. Included in Enterprise.', 499, 'per month'],
  ['bi-hdd', 'Extra storage', 'More room for documents and photos.', 249, 'per 25 GB a month'],
  ['bi-headset', 'Priority support', 'Faster answers on WhatsApp and a named person. Included in Enterprise.', 1999, 'per month'],
  ['bi-telephone', 'Calling integration', 'Connect your calling provider so calls and recordings show on each lead. Call charges are billed by the provider.', 14999, 'one-time, from'],
  ['bi-arrow-left-right', 'Move from another CRM', 'We bring your contacts, deals and notes across from your old CRM or many Excel files.', 9999, 'one-time, from'],
  ['bi-mortarboard', 'Extra training', 'A live online session for new staff or a new module.', 1499, 'per hour']
];

const WORK = [
  ['bi-sliders', 'Hourly rate', 'Small changes, new reports or help with your data.', 1499, 'per hour'],
  ['bi-diagram-2', 'Automatic follow-up rule', 'For example: no reply in 2 days, remind the owner and send a WhatsApp template.', 1499, 'per rule'],
  ['bi-bar-chart-line', 'Custom report or dashboard', 'Built around the numbers you check every week.', 4999, 'each'],
  ['bi-grid-1x2', 'Custom module', 'A new section for your own records, such as site visits, samples or service tickets.', 9999, 'from'],
  ['bi-plug', 'Connect another system', 'Tally, a payment gateway, a calling provider or your own software.', 14999, 'from']
];

// Industry packs: ready stages and fields, free with every plan.
const PACKS = [
  ['bi-heart-pulse', 'Clinics and hospitals', ['Enquiry', 'Appointment booked', 'Visited', 'Treatment plan', 'Follow-up due']],
  ['bi-buildings', 'Real estate', ['Enquiry', 'Site visit', 'Shortlisted', 'Booking amount', 'Agreement']],
  ['bi-mortarboard', 'Coaching and schools', ['Enquiry', 'Counselling', 'Demo class', 'Fees paid', 'Enrolled']],
  ['bi-gear-wide-connected', 'Manufacturers and dealers', ['Enquiry', 'Sample sent', 'Quotation', 'Purchase order', 'Dispatched']],
  ['bi-shop', 'Shops and showrooms', ['Walk-in or call', 'Product shown', 'Price shared', 'Bought', 'Service reminder']],
  ['bi-scissors', 'Salons and spas', ['Enquiry', 'Booked', 'Visited', 'Package sold', 'Rebook due']],
  ['bi-shield-check', 'Insurance and loan advisors', ['Lead', 'Needs understood', 'Options shared', 'Documents', 'Renewal due']],
  ['bi-briefcase', 'CA and legal firms', ['Enquiry', 'Meeting', 'Proposal', 'Engaged', 'Filing due']],
  ['bi-airplane', 'Travel agents', ['Enquiry', 'Itinerary sent', 'Advance paid', 'Booked', 'Feedback']],
  ['bi-house-gear', 'Interiors and construction', ['Enquiry', 'Site measure', 'Design and quote', 'Work started', 'Handover']],
  ['bi-cup-hot', 'Hotels, cafés and caterers', ['Enquiry', 'Menu or rooms sent', 'Advance paid', 'Event done', 'Review asked']],
  ['bi-truck', 'Logistics and packers', ['Enquiry', 'Survey', 'Quote', 'Booked', 'Delivered']]
];

// Comparison for a 10-person team, per month on yearly billing, before GST.
// Owner's decision (19 Dec 2026): no company names on the page. Sources, for our own records only (official Indian pricing pages, seen 19 Dec 2026):
//   A Zoho Bigin Express ₹400/user, B Zoho Bigin Premier ₹720/user (bigin.com/articles/bigin-india-pricing-clarification.html),
//   C TeleCRM ₹799/user (telecrm.in/pricing), D HubSpot Sales Hub Starter ₹585/seat offer (hubspot.com/pricing/sales?currencyCode=INR),
//   E Bitrix24 Standard ₹4,790 flat for 50 users (bitrix24.in/prices), F LeadSquared Sales Pro ₹2,500/user (leadsquared.com/sales-crm-plans).
// Recheck these every 3 months and update SEEN.
const SEEN = '19 December 2026';
const RIVALS = [
  { name: 'Well-known Indian CRM, starter plan', note: '₹400 per user', total: 4000, vs: 'essential' },
  { name: 'Same Indian CRM, middle plan', note: '₹720 per user', total: 7200, vs: 'growth' },
  { name: 'Indian calling CRM', note: '₹799 per user', total: 7990, vs: 'growth' },
  { name: 'Global CRM brand, starter plan', note: '₹585 per user, new customer offer', total: 5850, vs: 'growth' },
  { name: 'All-in-one business suite', note: 'flat price, up to 50 users', total: 4790, vs: 'growth' },
  { name: 'Indian sales CRM, pro plan', note: '₹2,500 per user', total: 25000, vs: 'enterprise' }
];

const STEPS = [
  ['bi-inbox', 'An enquiry comes in', 'From your website, WhatsApp, a call, Google Maps or a walk-in. It is saved with where it came from.'],
  ['bi-person-check', 'The right person gets it', 'Assignment rules send it to the right salesperson, with a target time to reply.'],
  ['bi-bell', 'Nobody is forgotten', 'Follow-ups appear on each person\'s My day list. One tap calls or opens WhatsApp.'],
  ['bi-file-earmark-text', 'Quote, then invoice', 'Send a quote from the CRM. When it is won, raise the invoice and track the payment.'],
  ['bi-graph-up-arrow', 'See what is working', 'Reports show which source, person and product brings in the business.']
];

const monthTotal = (p, users, monthly) => Math.round((p.flat + Math.max(0, users - 10) * p.extra) * (monthly ? 1 + MONTHLY_UP : 1));

module.exports = ctx => {
  const { D, esc, waLink, shell } = ctx;
  // US dollar prices (src/usd.js). USD is billed yearly only, so the monthly option is hidden in dollars.
  const U = require('../usd.js'), ux = U.price;
  const uf = p => ux(p.flat, 'crm.' + p.key + '.flat'), ue = p => ux(p.extra, 'crm.' + p.key + '.extra');
  const mf = (n, key) => `<span data-inr="${Math.round(n)}" data-usd="${ux(n, key)}" data-pk="${key}">${fmt(n)}</span>`;
  const byKey = Object.fromEntries(PLANS.map(p => [p.key, p]));
  const cell = v => v === 1 ? '<i class="bi bi-check-circle-fill cp-y" aria-hidden="true"></i><span class="vh">Included</span>'
    : v === 0 ? '<i class="bi bi-dash-circle cp-n" aria-hidden="true"></i><span class="vh">Not included</span>'
    : v === 'a' ? '<span class="cp-a">Add-on</span>' : esc(v);
  const save = r => Math.round((1 - byKey[r.vs].flat / r.total) * 100);
  const saves = RIVALS.map(save).filter(n => n > 0);
  const lo = Math.min(...saves), hi = Math.max(...saves);

  const card = p => `<article class="cp-plan${p.pop ? ' pop' : ''}" data-plan="${p.key}" aria-labelledby="cp-${p.key}">
${p.pop ? '<p class="cp-badge"><i class="bi bi-star-fill" aria-hidden="true"></i> Most teams pick this</p>' : ''}
<h3 id="cp-${p.key}">${esc(p.name)}</h3><p class="cp-tag">${esc(p.tag)}</p>
<p class="cp-price"><b data-total>${fmt(p.flat)}</b><span>a month, <span data-bill>billed yearly</span></span></p>
<p class="cp-users" data-users>Up to 10 users. Then ${fmt(p.extra)} a user a month.</p>
<p class="cp-setup">One-time setup ${p.setupFrom ? 'from ' : ''}${mf(p.setup, 'crm.' + p.key + '.setup')}.${U.tax(' Plus GST.', 'sp')}</p>
<p class="cp-for">${esc(p.for)}</p>
<ul class="cp-has">${p.has.map(h => `<li><i class="bi bi-check2" aria-hidden="true"></i>${esc(h)}</li>`).join('')}</ul>
<a class="hb ${p.pop ? 'gold' : 'line'} cp-go" href="${waLink(`Hi THV, I want a free demo of THV CRM ${p.name} for my business.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Book a free demo</a>
<a class="cp-try" href="crm.html?plan=${p.key}"><i class="bi bi-play-circle" aria-hidden="true"></i> See ${esc(p.name)} in the clickable demo</a>
</article>`;

  const priceRow = kind => ([icon, name, desc, price, unit], i) => `<li class="cp-ad"><span class="cp-adi" aria-hidden="true"><i class="bi ${icon}"></i></span><div><b>${esc(name)}</b><span>${esc(desc)}</span></div><p><b>${unit.includes('from') ? 'From ' : ''}${mf(price, kind + '.' + i)}</b><small>${esc(unit.replace(/,? ?from$/, ''))}${/month/.test(unit) ? U.only('usd', ', billed yearly') : ''}</small></p></li>`;

  const faqs = [
    // clients outside India and GST (owner, 21 Dec 2026): the same words as the prices page, from websites-seo.js
    ...require('../websites-seo.js').EN_FAQ.items.slice(-4),
    ['What if I pay monthly instead of yearly?', `You can. Monthly billing costs ${Math.round(MONTHLY_UP * 100)}% more than the yearly price shown. You can move to yearly billing at any time. Monthly billing is for prices in rupees only.`, 'inr'],
    ['How does the 10 user price work?', 'One flat price covers your first 10 users, whether you have 2 or 10. From the 11th user, each user is charged per month at the rate shown on your plan.'],
    ['Who owns my data?', 'You do. Export your leads, customers and deals to Excel whenever you like. If you leave, we hand over a full export.'],
    ['Do I need to buy CRM software from anyone else?', 'No. THV CRM is our own software, set up and supported by our team. Only WhatsApp message fees (charged by Meta) and call charges (charged by your calling provider) are billed by others, and only if you use those add-ons.'],
    ['Can I change plans later?', 'Yes. Move up at any time and pay only the difference for the rest of your billing year. Your data and settings stay as they are.'],
    ['What does the setup fee cover?', 'We set up your stages and fields from your industry pack, bring in your contacts from Excel, connect your website form and train your team online. Bigger setups are quoted in writing before any work starts.'],
    ['Is there a free CRM option?', 'If your team is very small and a free CRM is enough, we will tell you honestly. We can also set up a free CRM for you with our one-time CRM Lite service.']
  ];

  const users0 = 10;
  const body = `
<section class="intro cp-hero"><div class="w hsplit"><div>
<p class="kick">THV CRM</p>
<h1>A CRM built for Indian small businesses, <em>at a small business price.</em></h1>
<p class="cp-lead">One flat monthly price for up to 10 users, set up for your industry in days, with your own team trained. Pick the modules you need today and add more as you grow.</p>
<ul class="cp-chips"><li><i class="bi bi-people" aria-hidden="true"></i> One price up to 10 users</li><li><i class="bi bi-puzzle" aria-hidden="true"></i> Ready packs for 12 industries</li><li data-cur="inr"><i class="bi bi-percent" aria-hidden="true"></i> ${lo}% to ${hi}% less than similar plans</li></ul>
<div class="cp-hbtn"><a class="hb gold" href="#plans"><i class="bi bi-grid-3x3-gap" aria-hidden="true"></i> See the plans</a><a class="hb sv-ghost" href="crm.html"><i class="bi bi-play-circle" aria-hidden="true"></i> Try the clickable demo</a></div>
</div>
<aside class="hx" aria-labelledby="cp-every-h"><h2 class="hxh" id="cp-every-h">In every plan</h2><ul class="hxl"><li class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-person-lines-fill"></i></span><span><b class="hxt">Leads, customers and companies</b><p>One list for everyone, with Excel import and export</p></span><span></span></li><li class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-alarm"></i></span><span><b class="hxt">Follow-up reminders and My day</b><p>Each person sees who to call today</p></span><span></span></li><li class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-whatsapp"></i></span><span><b class="hxt">One-tap call and WhatsApp</b><p>From every lead, on the phone app too</p></span><span></span></li><li class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-globe2"></i></span><span><b class="hxt">Website enquiries saved</b><p>Straight into the CRM, nobody types them in</p></span><span></span></li></ul>
<p class="hxn"><i class="bi bi-info-circle" aria-hidden="true"></i> <span>Every plan starts with a one-time setup: your industry pack, your contacts brought in from Excel and a training session for your team.</span></p></aside>
</div></section>

<section class="cp-sec" id="plans" aria-labelledby="plans-h"><div class="w">
<p class="kick2">Plans</p><h2 id="plans-h">Three plans. One flat price up to 10 users.</h2>
<div class="cp-ctl">${U.sw()}
<fieldset class="cp-bill" data-cur="inr"><legend class="vh">Billing</legend>
<label><input type="radio" name="cpbill" value="y" checked><span>Yearly</span></label>
<label><input type="radio" name="cpbill" value="m"><span>Monthly <small>+${Math.round(MONTHLY_UP * 100)}%</small></span></label></fieldset>
<label class="cp-team"><span>Your team size: <output id="cp-uo">${users0}</output> users</span><input type="range" id="cp-u" min="1" max="100" value="${users0}" aria-describedby="cp-uh"><small id="cp-uh">Move the slider to see your monthly price.</small></label>
</div>
<div class="cp-grid">${PLANS.map(card).join('')}</div>
<p class="cp-fine">${U.alt('All prices in rupees, before 18% GST. Yearly plans are paid once a year; the monthly figure is shown to make comparing easy.', 'All prices in US dollars, billed yearly; the monthly figure is shown to make comparing easy.')}</p>
${U.taxBox(esc)}
</div></section>

<section class="cp-sec alt" aria-labelledby="how-h"><div class="w">
<p class="kick2">How it works</p><h2 id="how-h">From first enquiry to payment, in one place</h2>
<ol class="cp-steps">${STEPS.map(([i, t, d], n) => `<li><span class="cp-sn" aria-hidden="true"><i class="bi ${i}"></i></span><b>${n + 1}. ${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
</div></section>

<section class="cp-sec" id="modules" aria-labelledby="mod-h"><div class="w">
<p class="kick2">Modules</p><h2 id="mod-h">What each plan switches on</h2>
<div class="cp-tw" tabindex="0" role="region" aria-label="Modules by plan, scrolls sideways on small screens"><table class="cp-t">
<thead><tr><th scope="col">Module</th>${PLANS.map(p => `<th scope="col">${esc(p.name)}</th>`).join('')}</tr></thead>
<tbody>${MODULES.map(([m, ...v]) => `<tr><th scope="row">${esc(m)}</th>${v.map(x => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
</div></section>

<section class="cp-sec alt" id="industries" aria-labelledby="ind-h"><div class="w">
<p class="kick2">Plug and play</p><h2 id="ind-h">Ready for your industry from day one</h2>
<p class="cp-sub">Every plan comes with a ready pack for your business: stages, fields and message templates that match how you sell. We adjust it in the setup call.</p>
<ul class="cp-packs">${PACKS.map(([i, t, st]) => `<li><span class="cp-pi" aria-hidden="true"><i class="bi ${i}"></i></span><b>${esc(t)}</b><span class="cp-st">${st.map(s => `<span>${esc(s)}</span>`).join('<i class="bi bi-chevron-right" aria-hidden="true"></i>')}</span></li>`).join('')}</ul>
</div></section>

<section class="cp-sec" id="addons" aria-labelledby="add-h"><div class="w">
<p class="kick2">Add-ons</p><h2 id="add-h">Add only what you need</h2>
<ul class="cp-ads">${ADDONS.map(priceRow('crmaddon')).join('')}</ul>
</div></section>

<section class="cp-sec alt" id="setup" aria-labelledby="set-h"><div class="w">
<p class="kick2">Setup and changes</p><h2 id="set-h">Setup and customisation, priced upfront</h2>
<div class="cp-setg">${PLANS.map(p => `<div class="cp-sc"><b>${esc(p.name)} setup</b><p class="cp-scp">${p.setupFrom ? 'From ' : ''}${mf(p.setup, 'crm.' + p.key + '.setup')}</p><span>${esc({ essential: 'Your industry pack, up to 2,000 contacts from Excel, website form connected, one online training.', growth: 'Everything in Essential setup, plus pipelines for sales and service, team roles, templates, up to 10 follow-up rules and two trainings.', enterprise: 'Everything in Growth setup, plus custom fields, portal and booking, approvals, data from your old CRM and three trainings.' }[p.key])}</span></div>`).join('')}</div>
<ul class="cp-ads">${WORK.map(priceRow('crmwork')).join('')}</ul>
<p class="cp-fine">You get the cost, the timeline and what changes in writing before any work starts.</p>
</div></section>

<section class="cp-sec" id="compare" aria-labelledby="cmp-h" data-cur="inr"><div class="w">
<p class="kick2">Compare</p><h2 id="cmp-h">What a 10 person team pays each month</h2>
<p class="cp-sub">Yearly billing, before GST, from the public Indian pricing pages of well-known CRMs on ${SEEN}. Their prices and offers can change. Each has its own strengths; this table only compares price.</p>
<div class="cp-tw" tabindex="0" role="region" aria-label="Price comparison, scrolls sideways on small screens"><table class="cp-t cp-cmp">
<thead><tr><th scope="col">Other CRMs in India</th><th scope="col">10 users a month</th><th scope="col">Compared with</th><th scope="col">THV CRM costs</th></tr></thead>
<tbody>${RIVALS.map(r => { const p = byKey[r.vs], s = save(r); return `<tr><th scope="row">${esc(r.name)}<small>${esc(r.note)}</small></th><td>${fmt(r.total)}</td><td>THV ${esc(p.name)} ${U.pin(p.flat, 'crm.' + p.key + '.flat')}</td><td>${s > 0 ? `<b class="cp-save">${s}% less</b>` : `${-s}% more`}</td></tr>`; }).join('')}</tbody></table></div>
<p class="cp-fine">Setup fees are separate for every provider. Some companies above also offer free plans with limits.</p>
</div></section>

<section class="cp-sec alt" id="faq" aria-labelledby="faq-h"><div class="w cp-faqw"><div class="cp-faqh">
<p class="kick2">Questions</p><h2 id="faq-h">Common questions</h2><p class="cp-sub">Your question is not here? Ask us on WhatsApp and we reply within working hours.</p><a class="hb line" href="${waLink('Hi THV, I have a question about THV CRM.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div><div>
${faqs.map(([q, a, c]) => `<details class="cp-q"${c ? ` data-cur="${c}"${c === 'usd' ? ' hidden' : ''}` : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
</div></div></section>

<section class="sv-cta"><div class="w sv-ctab">
<div><h2>See THV CRM set up for your business</h2><p>A free 30 minute demo on video call, using your own industry pack. No payment details needed.</p></div>
<div class="sv-ctabtn"><a class="hb gold" href="${waLink('Hi THV, I want a free demo of THV CRM for my business.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Book a free demo</a><a class="hb sv-ghost" href="crm.html"><i class="bi bi-play-circle" aria-hidden="true"></i> Try the clickable demo</a></div>
</div></section>

${U.script}<script type="application/json" id="cp-data">${JSON.stringify({ plans: PLANS.map(p => ({ key: p.key, flat: p.flat, extra: p.extra, uflat: uf(p), uextra: ue(p) })), up: MONTHLY_UP }).replace(/</g, '\\u003c')}</script>
<script>(()=>{const d=JSON.parse(document.getElementById('cp-data').textContent),u=document.getElementById('cp-u'),uo=document.getElementById('cp-uo');
const f=n=>{const s=String(Math.round(n));if(s.length<=3)return'₹'+s;return'₹'+s.slice(0,-3).replace(/\\B(?=(\\d{2})+(?!\\d))/g,',')+','+s.slice(-3)};
const T=window.THVCUR,usd=()=>!!T&&T.cur==='usd',fu=n=>'$'+Math.round(n).toLocaleString('en-US');
// The owner's saved prices (assets/prices.js): thv:prices comes before thv:cur, which runs run() again.
const live=()=>{const P=window.THVPRICES;if(!P||!P.eff)return;d.plans.forEach(p=>{const f=P.eff['crm.'+p.key+'.flat'],x=P.eff['crm.'+p.key+'.extra'];if(f){p.flat=f.inr;p.uflat=f.usd}if(x){p.extra=x.inr;p.uextra=x.usd}})};live();document.addEventListener('thv:prices',live);
function run(){const n=+u.value,U=usd(),m=!U&&(document.querySelector('input[name=cpbill]:checked')||{}).value==='m',F=U?fu:f;uo.textContent=n;
d.plans.forEach(p=>{const c=document.querySelector('[data-plan='+p.key+']');if(!c)return;const fl=U?p.uflat:p.flat,ex=U?p.uextra:p.extra,k=m?1+d.up:1,t=(fl+Math.max(0,n-10)*ex)*k;
c.querySelector('[data-total]').textContent=F(t);c.querySelector('[data-bill]').textContent=m?'billed monthly':U?'billed yearly ('+F(t*12)+' a year)':'billed yearly';
c.querySelector('[data-users]').textContent=n<=10?'Up to 10 users. Then '+F(ex*k)+' a user a month.':'For '+n+' users: 10 included, plus '+(n-10)+' at '+F(ex*k)+' each.'})}
document.addEventListener('thv:cur',()=>{if(usd()){const y=document.querySelector('input[name=cpbill][value=y]');if(y)y.checked=true}run()});
u.addEventListener('input',run);document.querySelectorAll('input[name=cpbill]').forEach(i=>i.addEventListener('change',run));run()})()</script>`;

  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: 'THV CRM', brand: { '@type': 'Brand', name: 'The Harsmit Ventures' },
    description: 'CRM for Indian small businesses with Essential, Growth and Enterprise plans. One flat monthly price for up to 10 users.',
    offers: PLANS.map(p => ({ '@type': 'Offer', name: 'THV CRM ' + p.name, price: p.flat * 12, priceCurrency: 'INR', description: `Yearly, up to 10 users, before GST. ${fmt(p.extra)} per extra user a month.` })) };
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.filter(f => f[2] !== 'usd').map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return [{ path: 'crm-plans.html', html: shell.page({
    title: 'THV CRM plans and prices for small businesses in India | THV',
    desc: `THV CRM: Essential ${fmt(1999)}, Growth ${fmt(3999)} and Enterprise ${fmt(7999)} a month for up to 10 users, billed yearly, plus GST. Modules, add-ons, setup and a price comparison.`,
    body: body + `<script type="application/ld+json">${JSON.stringify(ld)}</script><script type="application/ld+json">${JSON.stringify(faqLd)}</script>`,
    css: ['svc.css', 'crmp.css'], canonical: D.site + '/crm-plans.html' }) }];
};
module.exports.PLANS = PLANS;
module.exports.monthTotal = monthTotal;
module.exports.ADDONS = ADDONS;
module.exports.WORK = WORK;
module.exports.MONTHLY_UP = MONTHLY_UP;
