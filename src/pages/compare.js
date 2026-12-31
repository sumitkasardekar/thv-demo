// /compare: a respectful, sourced comparison of a traditional developer or agency, AI app builders and THV.
// Market ranges are approximate and cited on the page. THV prices always come from D.plans.
module.exports = ctx => {
  const { D, esc, waLink, shell, ready = {} } = ctx;
  const M = require('../websites-seo.js').MARKET;
  const SITE = D.site.replace(/\/+$/, '');
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const P = k => D.plans.find(p => p.key === k);
  const low = Math.min(...D.plans.map(p => p.price)), high = Math.max(...D.plans.map(p => p.price));
  const host = P('starter').host;
  // ₹ / $ switch (src/usd.js): THV prices switch to US dollars; market ranges stay in rupees (they are typical costs in India).
  const U = require('../usd.js'), lowP = D.plans.find(p => p.price === low), highP = D.plans.find(p => p.price === high);
  const mLow = U.mk(low, 'plan.' + lowP.key), mHigh = U.mk(high, 'plan.' + highP.key);
  const lakh = n => n >= 100000 ? '₹' + (n / 100000).toLocaleString('en-IN') + ' lakh' : inr(n);

  const STATEMENTS = [
    ['bi-brush', 'Hand-crafted, no AI-template feel', 'Real designers and writers shape every page around your business.'],
    ['bi-shield-check', 'Secure by default', 'HTTPS, spam-protected forms and a privacy notice as standard.'],
    ['bi-phone', 'Easy on every phone', 'Big buttons, fast pages and one-tap call and WhatsApp.'],
    ['bi-tag', 'One fixed price', 'The same published price for every customer, GST shown upfront.'],
    ['bi-calendar-check', 'Live in days, not months', 'Starter plans in 7 to 10 working days, Essential and Growth in 15.'],
    ['bi-key', 'You own it', 'Your domain is bought in your name.']
  ];

  const WHO = [
    { k: 'dev', icon: 'bi-person-workspace', name: 'Traditional developer or agency', cost: `${lakh(M.freelancer.min)} to ${lakh(M.freelancer.max)} with a freelancer, ${lakh(M.agency.min)} to ${lakh(M.agency.max)} with an agency`, time: 'Depends on their schedule and the scope', best: 'Custom projects with a clear brief and a bigger budget.', watch: 'Prices vary widely. Ask for scope, revisions and yearly costs in writing.' },
    { k: 'ai', icon: 'bi-magic', name: 'AI app builders (vibe coding)', cost: 'About US$18 to $25 a month on entry plans, roughly ₹1,500 to ₹2,200, plus usage credits, a domain and your own time', time: 'A first draft in hours. Finishing, testing and launching is up to you', best: 'People who enjoy building and have time to learn and fix things.', watch: 'Results can look generic. Content, security, Google setup and fixes are your job.' },
    { k: 'thv', icon: 'bi-stars', name: 'The Harsmit Ventures', cost: `${mLow} to ${mHigh} + GST, one fixed price for your plan. Hosting from ${U.mk(host, 'plan.starter.host')} a year`, time: '7 to 15 working days for most plans', best: 'Business owners who want it done properly, at a known price, without learning tech.', watch: 'Enterprise timelines are agreed in writing. Apps, CRM and other add-ons are priced separately.' }
  ];

  // Range chart, linear scale up to 2.5 lakh. [label, min, max, class, note]
  const MAX = 250000;
  const BARS = [
    [M.agency.name, M.agency.min, M.agency.max, 'dev', M.agency.note],
    [M.freelancer.name, M.freelancer.min, M.freelancer.max, 'dev', M.freelancer.note],
    ['AI app builder', 18000, 26400, 'ai', 'Subscription for a year, before credits and your time'],
    ['THV', low, high, 'thv', `Starter ${mLow} to Enterprise ${mHigh}, plus GST`]
  ];
  const pct = n => (n / MAX * 100).toFixed(2) + '%';
  const ticks = [0, 50000, 100000, 150000, 200000, 250000];
  const chart = `<div class="cmc" data-anim><div class="cmc-row cmc-ax"><span></span><div class="cmc-axis" aria-hidden="true">${ticks.map(t => `<span style="left:${pct(t)}">${t ? lakh(t).replace('₹', '₹ ') : '₹0'}</span>`).join('')}</div></div>
${BARS.map(([l, a, b, c, n], i) => `<div class="cmc-row ${c}"><p class="cmc-l"><b>${esc(l)}</b><span class="cmc-r">${c === 'thv' ? `${mLow} to ${mHigh}` : `${lakh(a)} to ${lakh(b)}`}</span><small>${U.tx(esc, n)}</small></p><div class="cmc-track" aria-hidden="true"><span class="cmc-bar" style="--a:${pct(a)};--w:${((b - a) / MAX * 100).toFixed(2)}%;--d:${i * 160}ms"></span></div></div>`).join('')}
<p class="cmc-n">First-year cost of the website itself. Approximate ranges; see the sources below.</p><p class="cmc-n" data-cur="usd" hidden>The bars compare typical costs in India, in rupees. The THV row shows our prices in US dollars, for clients outside India.</p></div>`;

  // Feature matrix: 2 yes, 1 depends, 0 usually not / you do it
  const ROWS = [
    ['One fixed price, written upfront', 1, 1, 2, 'Depends on the quote', 'Plan is fixed, usage credits vary', 'Published price, same for everyone'],
    ['Design shaped by people for your business', 2, 1, 2, '', 'Generated from your prompts', ''],
    ['Text written for you', 1, 1, 2, 'Sometimes extra', 'AI drafts, you check it', 'From Starter Plus'],
    ['Works well on every phone', 2, 2, 2, '', '', ''],
    ['Security basics: HTTPS, safe forms, privacy notice', 1, 1, 2, 'Ask for it', 'You set it up', 'As standard'],
    ['Google Search and Maps setup', 1, 0, 2, 'Sometimes extra', 'You do it', 'Basic setup from Starter Plus'],
    ['Indian languages, UPI and WhatsApp built in', 1, 1, 2, 'Depends', 'Depends on your prompts', 'Fixed-price add-ons'],
    ['WhatsApp, CRM and apps from the same team', 1, 0, 2, 'Some do', 'Separate tools', 'One team'],
    ['Someone to call when you need a change', 1, 0, 2, 'Depends', 'Tool support only', 'Yearly care plan'],
    ['Your domain in your name', 1, 1, 2, 'Ask', 'Depends on setup', 'Always']
  ];
  const ICON = { 2: ['bi-check-circle-fill', 'Yes'], 1: ['bi-dash-circle', 'Depends'], 0: ['bi-x-circle', 'Usually not'] };
  const cell = (v, note, h) => `<td data-v="${v}" data-h="${h}"><span class="cmm-i"><i class="bi ${ICON[v][0]}" aria-hidden="true"></i><span class="vh">${ICON[v][1]}.</span></span>${note ? `<small>${esc(note)}</small>` : ''}</td>`;
  const matrix = `<div class="cmm-wrap" data-anim><table class="cmm"><caption class="vh">What you usually get with each option</caption><thead><tr><th scope="col">What you get</th><th scope="col">Developer or agency</th><th scope="col">AI app builder</th><th scope="col" class="cmm-thv">THV</th></tr></thead><tbody>
${ROWS.map(([t, a, b, c, na, nb, nc], i) => `<tr style="--d:${i * 70}ms"><th scope="row">${esc(t)}</th>${cell(a, na, 'Developer or agency')}${cell(b, nb, 'AI app builder')}${cell(c, nc, 'THV')}</tr>`).join('')}
<tr class="cmm-time" style="--d:${ROWS.length * 70}ms"><th scope="row">Your time needed</th><td data-h="Developer or agency"><span class="cmm-meter" style="--m:55%"></span><small>Some: briefs, reviews, follow-ups</small></td><td data-h="AI app builder"><span class="cmm-meter" style="--m:95%"></span><small>A lot: you build, test and fix</small></td><td data-h="THV"><span class="cmm-meter thv" style="--m:20%"></span><small>A little: share details, approve</small></td></tr>
</tbody></table></div><p class="cmm-key"><span><i class="bi bi-check-circle-fill"></i> Yes</span><span><i class="bi bi-dash-circle"></i> Depends on who or how</span><span><i class="bi bi-x-circle"></i> Usually not, or you do it yourself</span></p>`;

  const COUNTS = [[Object.keys(ready).length || D.industries.length, '', 'industries with live samples'], [D.styles.length, '', 'design styles to choose from'], [11, '', 'languages on this site'], [7, ' days', 'to go live on Starter plans'], [1, '', 'fixed price for everyone']];
  const counters = `<div class="cmk" data-anim>${COUNTS.map(([n, u, l]) => `<div><b data-count="${n}">${n}</b><span>${esc(u)}</span><p>${esc(l)}</p></div>`).join('')}</div>`;

  const CAN = [
    ['bi-people', 'People, not templates', 'A designer and a writer work on your website. Nothing is pasted from a generic template.'],
    ['bi-shield-lock', 'Safe and private', 'HTTPS everywhere, spam-protected forms, security headers and a clear privacy notice under India\'s DPDP Act.'],
    ['bi-geo-alt', 'Made for Indian customers', 'WhatsApp and call buttons, UPI-ready payments, GST invoices and Indian languages.'],
    ['bi-diagram-3', 'Grows with you', 'Add Google profile, bookings, an online shop, a CRM or a mobile app later, at published prices.'],
    ['bi-speedometer', 'Fast and easy to use', 'Light pages that load quickly on mobile data, with big buttons and clear text.'],
    ['bi-hand-thumbs-up', 'Honest about results', 'We show examples, not promises. Rankings and enquiries depend on your market and how you use the website.']
  ];

  // Sources are cited as plain text with no links and no names: THV never sends readers to, or names, other providers.
  const SOURCES = [
    'Four published 2026 guides to website costs in India, written by hosting companies, web agencies and developers',
    'Three published 2026 pricing reviews of popular AI app builders, on their entry plans'
  ];

  const body = `<script>document.documentElement.classList.add('cm-js')</script><section class="cm-hero"><div class="w"><div class="hsplit"><div><p class="kick">How we compare</p><h1>Three ways to get a website. <em>Here is the honest picture.</em></h1>
<p class="lead">A traditional developer, an AI app builder or THV. Each can be the right choice for someone. Here is what each usually costs, how long it takes and what you get, so you can choose with confidence.</p>
</div>
<aside class="hx" aria-label="In short"><p class="hxh">In short: a small business website in India</p>
<div class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-person-workspace"></i></span><span><small>Freelancer</small><b>${esc(lakh(M.freelancer.min))} to ${esc(lakh(M.freelancer.max))}</b><em>Typical price; scope and timing vary</em></span><span></span></div>
<div class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-buildings"></i></span><span><small>Agency</small><b>${esc(lakh(M.agency.min))} to ${esc(lakh(M.agency.max))}</b><em>Typical price; more people and process</em></span><span></span></div>
<div class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-people"></i></span><span><small>The Harsmit Ventures</small><b>${mLow} to ${mHigh}</b><em>One fixed published price for making the website</em></span><span></span></div>
<p class="hxn"><i class="bi bi-info-circle" aria-hidden="true"></i> <span>${U.tx(esc, 'THV prices are plus 18% GST.')} Domain and hosting are extra. <a href="/websites/website-cost">What a website costs</a></span></p>
</aside></div>
<ul class="cm-st">${STATEMENTS.map(([ic, t, d], i) => `<li style="--d:${i * 90}ms"><i class="bi ${ic}" aria-hidden="true"></i><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('')}</ul></div></section>

<section class="cm-sec"><div class="w"><div class="cursw-row cm-swr"><h2>Three options at a glance</h2>${U.sw()}</div><p class="cm-p" data-cur="usd" hidden>Developer and AI app builder costs are typical costs in India, in rupees. THV prices are in US dollars for clients outside India.</p><div class="cm-who" data-anim>${WHO.map((w, i) => `<article class="cm-c ${w.k}" style="--d:${i * 140}ms">${w.k === 'thv' ? '<span class="cm-tag">Our way</span>' : ''}<i class="bi ${w.icon}" aria-hidden="true"></i><h3>${esc(w.name)}</h3>
<dl><dt>Typical cost</dt><dd>${U.tx(esc, w.cost)}</dd><dt>Time to go live</dt><dd>${esc(w.time)}</dd><dt>Good for</dt><dd>${esc(w.best)}</dd><dt>Worth knowing</dt><dd>${esc(w.watch)}</dd></dl></article>`).join('')}</div></div></section>

<section class="cm-sec alt"><div class="w"><h2>What a website usually costs in the first year</h2><p class="cm-p">Each bar runs from the lowest to the highest typical price. Further right means more expensive.</p>${chart}</div></section>

<section class="cm-sec"><div class="w"><h2>What you usually get</h2><p class="cm-p">A good developer can do everything on this list. The difference is what is included as standard, and how much of it you have to ask for or do yourself.</p>${matrix}</div></section>

<section class="cm-sec dark"><div class="w"><h2>What THV is great at</h2>${counters}<div class="cm-can">${CAN.map(([ic, t, d], i) => `<div class="cm-cc" style="--d:${i * 80}ms"><i class="bi ${ic}" aria-hidden="true"></i><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
<div class="cm-cta"><a class="hb gold" href="/pricing#help"><i class="bi bi-signpost-split" aria-hidden="true"></i> Find my plan in 4 questions</a><a class="hb line" href="/#samples">See live samples</a><a class="hb line" href="${waLink('Hi THV, I compared the options and want to talk about my website.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div></div></section>

<section class="cm-sec"><div class="w cm-src"><h2>Where these numbers come from</h2><p>Market ranges are approximate and compiled from published 2026 pricing guides and reviews of popular AI app builders. US dollar prices are converted at about ₹85 to ₹88. Every provider is different, so always ask for a written quote. THV prices are our published prices, plus 18% GST. We have no connection with the authors of these guides and mean no disrespect to any developer, agency or tool.</p>
<ol>${SOURCES.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div></section>`;

  const script = `<script>(()=>{const els=document.querySelectorAll('[data-anim]');const go=el=>{el.classList.add('on');el.querySelectorAll('[data-count]').forEach(b=>{const n=+b.dataset.count;if(matchMedia('(prefers-reduced-motion: reduce)').matches||n<2){b.textContent=n;return}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100);b.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};b.textContent=0;requestAnimationFrame(f)})};
if(!('IntersectionObserver' in window)){els.forEach(go);return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){go(e.target);io.unobserve(e.target)}}),{threshold:.2});els.forEach(e=>io.observe(e));})()</script>`;

  return [{ path: 'compare.html', html: shell.page({ title: 'Developer vs AI app builder vs THV: website costs compared · The Harsmit Ventures', desc: 'An honest comparison of a traditional developer or agency, AI app builders and THV: typical first-year costs in India, time to go live and what you get.', body, css: ['compare.css'], canonical: SITE + '/compare', active: '/compare', script: U.script + script }) }];
};
