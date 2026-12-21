// services.html: CRM, apps and automation overview. Prices come from D.addons.

// Indian grouping without relying on ICU: 1234567 -> 12,34,567
function fmt(n) {
  const s = String(Math.round(n));
  if (s.length <= 3) return '₹' + s;
  const last3 = s.slice(-3), rest = s.slice(0, -3);
  return '₹' + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}

// main is HTML: the price switches with the ₹ / $ buttons (src/usd.js).
function priceOf(a, D) {
  const [k, , , , price, unit, o = {}] = a;
  if (typeof price !== 'number') return { main: 'Priced with your plan', sub: unit };
  const U = require('../usd.js');
  const main = `${o.from ? 'From ' : ''}${U.m(price, 'addon.' + k).replace(/>₹[^<]*</, '>' + fmt(price) + '<')}${o.setup ? ' setup' : ''}${U.tax(' + GST', 'i')}`;
  const sub = unit === 'one-time' ? 'One-time' : unit.charAt(0).toUpperCase() + unit.slice(1);
  return { main, sub, free: o.free ? 'Free with Growth and Enterprise' : '' };
}

function demoHref(o) {
  if (!o.demo) return '';
  return o.demo === 'chat' ? 'clinic/enterprise/index.html#chat' : o.demo;
}

module.exports = ctx => {
  const { D, esc, waLink, shell } = ctx;
  const U = require('../usd.js');
  const byKey = Object.fromEntries(D.addons.map(a => [a[0], a]));
  const groups = D.addonGroups.filter(g => g[0] === 'Grow and manage' || g[0] === 'Mobile apps').map(g => [g[0], g[1]]);
  groups.push(['Also useful', ['reviews', 'bill']]);
  const blurbs = {
    'Grow and manage': 'Catch every enquiry, reply fast and follow up on time.',
    'Mobile apps': 'Put your business on your customers’ home screen.',
    'Also useful': 'Small tools that bring in reviews and get you paid faster.'
  };

  const card = k => {
    const a = byKey[k]; if (!a) return '';
    const [key, icon, name, desc, , , o = {}] = a;
    const p = priceOf(a, D), href = demoHref(o);
    return `<article class="sv-card" id="svc-${esc(key)}">
<div class="sv-top"><span class="sv-ic" aria-hidden="true"><i class="bi ${esc(icon)}"></i></span>${p.free ? `<span class="sv-free"><i class="bi bi-gift" aria-hidden="true"></i> ${esc(p.free)}</span>` : ''}</div>
<h3>${esc(name)}</h3>
<p class="sv-desc">${esc(desc)}</p>
<p class="sv-price"><b>${p.main}</b><span>${esc(p.sub)}</span></p>
${o.note ? `<p class="sv-note"><i class="bi bi-info-circle" aria-hidden="true"></i> ${/₹/.test(o.note) ? U.alt(esc(o.note), esc(U.note(key, o.note))) : esc(o.note)}</p>` : ''}
${href ? `<a class="hb line sv-demo" href="${esc(href)}" aria-label="Try the ${esc(name)} demo"><i class="bi bi-play-circle" aria-hidden="true"></i> Try the demo</a>` : ''}
</article>`;
  };

  const node = (cls, icon, title, sub, inner) => `<li class="fl-n ${cls}"><div class="fl-h"><span class="fl-i" aria-hidden="true"><i class="bi ${icon}"></i></span><span><b>${title}</b><small>${sub}</small></span></div><div class="fl-m" aria-hidden="true">${inner}</div></li>`;
  const flow = `<div class="flow" role="img" aria-label="How the pieces connect: a visitor enquires on your website, gets an instant WhatsApp reply, the lead is saved in your CRM, and you see everything on your dashboard.">
<svg class="fl-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M25 25 H75 V75 H25 Z" vector-effect="non-scaling-stroke"/></svg>
<ol class="fl-g">
${node('n1', 'bi-window', '1. Website', 'Visitor fills the form', '<span class="m-bar"></span><span class="m-in"></span><span class="m-in s"></span><span class="m-btn">Send enquiry</span>')}
${node('n2', 'bi-whatsapp', '2. WhatsApp', 'Instant reply', '<span class="m-b them">Hi! Do you have a slot today?</span><span class="m-b me">Yes, 6 pm is free. Shall I book it?</span>')}
${node('n4', 'bi-speedometer2', '4. Dashboard', 'You see the numbers', '<span class="m-bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:85%"></i><i style="height:70%"></i></span>')}
${node('n3', 'bi-kanban', '3. CRM', 'Lead saved, reminder set', '<span class="m-k"><i><u></u><u></u></i><i><u></u></i><i><u class="g"></u></i></span>')}
</ol></div>`;

  const steps = [
    ['bi-cursor', 'Someone enquires', 'From your website form, WhatsApp, Google Maps or a call.'],
    ['bi-lightning-charge', 'They get a reply in seconds', 'WhatsApp or the chat assistant answers at once, even at night.'],
    ['bi-kanban', 'The lead lands in your CRM', 'With name, number, what they want and where they came from.'],
    ['bi-bell', 'You get a follow-up reminder', 'Nobody is forgotten. One tap opens WhatsApp with the message ready.'],
    ['bi-graph-up-arrow', 'You see what is working', 'The dashboard shows enquiries, calls and WhatsApp clicks by source.']
  ];

  const body = `
<section class="intro sv-hero"><div class="w ig">
<div><p class="kick">CRM, apps and automation</p>
<h1>Turn your website into a lead machine <em>that follows up for you.</em></h1>
<p>Your website brings the enquiries. These add-ons reply on WhatsApp, save every lead, remind you to follow up and show you the numbers on one screen.</p>
<div class="sv-hbtn"><a class="hb gold" href="#addons"><i class="bi bi-grid" aria-hidden="true"></i> See the add-ons</a><a class="hb sv-ghost" href="crm-plans.html"><i class="bi bi-grid-3x3-gap" aria-hidden="true"></i> THV CRM plans</a><a class="hb sv-ghost" href="crm.html"><i class="bi bi-play-circle" aria-hidden="true"></i> Try the CRM demo</a></div></div>
<div>${flow}</div>
</div></section>

<section class="sv-how" aria-labelledby="how-h"><div class="w">
<p class="kick2">How it works together</p><h2 id="how-h">From first enquiry to a paying customer</h2>
<ol class="sv-steps">${steps.map(([i, t, d], n) => `<li><span class="sv-sn" aria-hidden="true"><i class="bi ${i}"></i></span><b><span class="sv-num">${n + 1}</span> ${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
</div></section>

<section class="sv-list" id="addons"><div class="w"><div class="cursw-row">${U.sw()}</div>
${groups.map(([g, keys]) => `<div class="sv-grp" aria-labelledby="g-${esc(g.replace(/\W+/g, '-'))}"><div class="sv-gh"><h2 id="g-${esc(g.replace(/\W+/g, '-'))}">${esc(g)}</h2><p>${esc(blurbs[g] || '')}</p></div><div class="sv-grid">${keys.map(card).join('')}</div></div>`).join('')}
<div class="sv-fine" role="note"><i class="bi bi-receipt-cutoff" aria-hidden="true"></i><p><b>About these prices.</b> ${U.alt('All prices are fixed, in Indian rupees, and plus 18% GST.', `All prices are fixed. Clients outside India see them in US dollars; anything that renews is billed yearly. ${U.tax('', '')}`)} Setup prices cover our work to set the tool up for you. Third-party fees are billed by those providers directly, not by THV: Meta for WhatsApp conversations, the CRM software subscription, Apple and Google developer accounts, chat assistant usage, and billing or payment tools.</p></div>
</div></section>

<section class="sv-big" id="custom" aria-labelledby="big-h"><div class="w">
<p class="kick2">Bigger builds</p><h2 id="big-h">Need something bigger? We build that too</h2>
<p class="sv-bigl">Online stores, customer portals and custom apps are designed around how your business works, so they are priced after a free scoping call. You get the cost, the timeline and what you will own in writing before any work starts.</p>
<ul class="sv-bigg">${[
  ['bi-bag-check', 'Online stores', 'Catalogue, cart, UPI and card payments, delivery charges and order emails, with consumer rules on returns and refunds built in.'],
  ['bi-person-badge', 'Customer portals and web apps', 'Logins for your customers or staff, dashboards, approvals and reports, connected to the tools you already use.'],
  ['bi-phone', 'Custom mobile apps', 'Android and iPhone apps built for your own workflow, beyond the ready app above, published under your developer account.'],
  ['bi-diagram-3', 'Connecting your systems', 'Your website, CRM, accounting software and payment gateway talking to each other, so nobody types the same thing twice.'],
].map(([i, t, d]) => `<li><span class="sv-sn" aria-hidden="true"><i class="bi ${i}"></i></span><b>${t}</b><span>${d}</span></li>`).join('')}</ul>
<div class="sv-bigb"><a class="hb gold" href="${waLink('Hi THV, I want a free scoping call for an online store, portal or custom app.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Book a free scoping call</a><a class="hb line" href="https://www.theharsmitventures.com/contact">Contact us</a></div>
</div></section>

<section class="sv-cta"><div class="w sv-ctab">
<div><h2>Not sure which ones you need?</h2><p>Tell us about your business. We will suggest only what will actually help, with a fixed price.</p></div>
<div class="sv-ctabtn"><a class="hb gold" href="index.html#quote"><i class="bi bi-calculator" aria-hidden="true"></i> Build your quote</a><a class="hb sv-ghost" href="${waLink('Hi THV, I want to know about CRM, WhatsApp automation or an app for my business.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div>
</div></section>`;

  return [{ path: 'services.html', html: shell.page({ title: 'CRM, WhatsApp automation and apps for your business | THV', desc: 'CRM, WhatsApp automation, a 24x7 chat assistant, an owner dashboard and Android and iOS apps for Indian small businesses. Fixed prices plus GST, with live demos.', body, css: ['svc.css'], canonical: D.site + '/services.html', script: U.script }) }];
};
module.exports.fmt = fmt;
