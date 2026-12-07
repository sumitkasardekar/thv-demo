// THV sample-website engine: node build.js  ->  ../dist
const fs = require('fs'), path = require('path');
const D = require('./data.js');
const OUT = path.join(__dirname, '..', 'dist');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wr = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const LEGAL = require('./legal.js')(D, s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
const waLink = t => `https://wa.me/${D.wa}?text=${encodeURIComponent(t)}`;

const LV = ['basic', 'mid', 'enterprise'];
const STY = [['classic', 'Classic'], ['modern', 'Modern'], ['bold', 'Bold']];
const PAGES = {
  basic: ['home', 'about', 'services', 'contact'],
  mid: ['home', 'about', 'services', 'segments', 'extra', 'faq', 'blog', 'contact'],
  enterprise: ['home', 'about', 'services', 'segments', 'cases', 'extra', 'locations', 'blog', 'faq', 'contact']
};
const file = (I, k) => k === 'home' ? 'index.html' : k === 'segments' ? I.segPage + '.html' : k === 'extra' ? I.extraPage + '.html' : k + '.html';
const label = (I, k) => ({ home: 'Home', about: 'About', services: 'Services', segments: I.segTitle.replace(/^Shop by /, '').replace(/^\w/, c => c.toUpperCase()), extra: I.extraTitle, faq: 'FAQ', blog: 'Blog', cases: 'Case studies', locations: 'Locations', contact: 'Contact' }[k]);

// ---------- hero panel: a working quick-quote form, the main visual of every sample ----------
function scene(I, lv) {
  const trust = lv === 'basic' ? I.services.slice(0, 3).map(x => x[0]) : I.stats.slice(0, 3).map(([n, l]) => n + ' ' + l.toLowerCase());
  return `<div class="qpanel"><div class="qh"><span class="qi"><i class="bi ${I.icon}"></i></span><div><h2>${esc(I.cta)}</h2><p>Takes a minute. We reply within 2 working hours.</p></div></div>
<form class="qf" data-form novalidate><label>Service<select name="s">${I.services.map(x => `<option>${esc(x[0])}</option>`).join('')}</select></label>
<div class="qrow"><label>Area in ${esc(I.city)}<input name="a" autocomplete="address-level2"></label><label>Phone<input name="p" type="tel" required autocomplete="tel"></label></div>
<button class="btn pri wide" type="submit">${esc(I.cta)}</button><p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp.</p></form>
<ul class="trust">${trust.map(t => `<li><i class="bi bi-check-circle-fill"></i>${esc(t)}</li>`).join('')}</ul></div>`;
}

// ---------- page sections ----------
const sec = (cls, inner) => `<section class="band ${cls}"><div class="wrap">${inner}</div></section>`;
const head2 = (t, p) => `<div class="sh rv"><h2>${esc(t)}</h2>${p ? `<p>${esc(p)}</p>` : ''}</div>`;
const cards = (arr, ic, cls = '') => `<div class="grid ${cls}">${arr.map(([t, d], i) => `<div class="card rv" style="--d:${i * 60}ms">${ic ? `<i class="bi ${ic}"></i>` : ''}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`;

function hero(I, lv) {
  const p = PAGES[lv];
  return `<section class="hero"><div class="wrap hgrid">
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p>
<div class="btns"><a class="btn pri" href="contact.html">${esc(I.cta)}</a><a class="btn sec" href="${waLink(`Hi ${I.short}, I saw your website`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp us</a></div>
${lv !== 'basic' ? `<div class="stats">${I.stats.map(([n, l]) => `<div><b class="num" data-n="${esc(n)}">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}</div>
${scene(I, lv)}</div></section>`;
}
const steps = I => sec('alt', head2('How it works') + `<ol class="steps">${I.steps.map(([t, d], i) => `<li class="rv" style="--d:${i * 80}ms"><b>${i + 1}</b><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`);
const reviews = (I, lv) => sec('', head2('What customers say') + `<div class="${lv === 'enterprise' ? 'carousel' : 'grid'}" ${lv === 'enterprise' ? 'data-car' : ''}>${I.reviews.map(([q, w], i) => `<figure class="card quote rv" style="--d:${i * 60}ms"><blockquote>“${esc(q)}”</blockquote><figcaption>${esc(w)}</figcaption></figure>`).join('')}</div>${lv === 'enterprise' ? '<div class="carbtn"><button type="button" data-prev aria-label="Previous review"><i class="bi bi-arrow-left"></i></button><button type="button" data-next aria-label="Next review"><i class="bi bi-arrow-right"></i></button></div>' : ''}<p class="note">Sample reviews for this demo website.</p>`);
const faq = (I, n) => `<div class="faq">${I.faqs.slice(0, n).map(([q, a]) => `<details class="rv"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
const ctaBand = I => `<section class="band cta"><div class="wrap ctaw"><div><h2>${esc(I.cta)} today</h2><p>Call or WhatsApp ${esc(D.thvPhone)} and we reply within working hours.</p></div><div class="btns"><a class="btn light" href="contact.html">${esc(I.cta)}</a><a class="btn ghost" href="tel:+919712188122"><i class="bi bi-telephone"></i> ${esc(D.thvPhone)}</a></div></div></section>`;
const marquee = I => `<div class="marq" aria-label="Sample clients"><div>${[...I.clients, ...I.clients].map(c => `<span>${esc(c)}</span>`).join('')}</div></div>`;
const pageHead = (t, p) => `<section class="phead"><div class="wrap"><h1>${esc(t)}</h1>${p ? `<p class="lead">${esc(p)}</p>` : ''}</div></section>`;
const form = I => `<form class="form" data-form novalidate><label>Your name<input name="n" required autocomplete="name"></label><label>Phone number<input name="p" type="tel" required autocomplete="tel"></label><label>What do you need?<select name="s">${I.services.map(s => `<option>${esc(s[0])}</option>`).join('')}</select></label><label>Message<textarea name="m" rows="3"></textarea></label><button class="btn pri" type="submit">${esc(I.cta)}</button><p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp.</p></form>`;

function body(I, lv, k) {
  const svc = lv === 'basic' ? I.services.slice(0, 4) : I.services;
  switch (k) {
    case 'home':
      if (lv === 'basic') return hero(I, lv) + sec('', head2('Our services', I.tagline) + cards(svc, 'bi-check2-circle', svc.length > 4 ? 'three' : '')) + sec('alt', head2('Why choose us') + cards(I.stats.slice(0, 3).map(([n, l]) => [n, l]), null, 'three')) + ctaBand(I);
      return hero(I, lv) + (lv === 'enterprise' ? marquee(I) : '') + sec('', head2('Our services', I.tagline) + cards(svc, 'bi-check2-circle', svc.length > 4 ? 'three' : '')) +
        sec('alt', head2(I.segTitle) + cards(I.segments, 'bi-arrow-right-circle', 'three')) + steps(I) +
        (lv === 'enterprise' ? sec('', head2('Case studies') + `<div class="grid three">${I.cases.map(([t, w, r], i) => `<div class="card case rv" style="--d:${i * 60}ms"><h3>${esc(t)}</h3><p>${esc(w)}</p><p class="res"><i class="bi bi-graph-up-arrow"></i> ${esc(r)}</p></div>`).join('')}</div><p class="note">Sample case studies for this demo website.</p>`) : '') +
        reviews(I, lv) + sec('alt', head2('Common questions') + faq(I, 3)) + ctaBand(I);
    case 'about':
      return pageHead('About ' + I.short, I.intro) + sec('', `<div class="two"><div class="rv"><h2>Who we are</h2><p>${esc(I.brand)} started with one promise: ${esc(I.tagline.toLowerCase())}. Today our team serves homes and businesses across ${esc(I.city)} with honest prices, trained people and quick replies.</p><p>Every customer gets one point of contact, clear pricing and work that is checked before we leave.</p></div><div class="stats big rv">${I.stats.map(([n, l]) => `<div><b class="num">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div></div>`) + (lv === 'basic' ? '' : steps(I)) + ctaBand(I);
    case 'services':
      return pageHead('Services', I.tagline) + sec('', cards(svc, 'bi-check2-circle')) + (lv === 'basic' ? '' : sec('alt', head2('Common questions') + faq(I, 4))) + ctaBand(I);
    case 'segments':
      return pageHead(I.segTitle) + sec('', cards(I.segments, 'bi-arrow-right-circle', 'three')) + ctaBand(I);
    case 'extra':
      return pageHead(I.extraTitle) + sec('', `<div class="list">${I.jobs.map(([t, w, x], i) => `<div class="row rv" style="--d:${i * 50}ms"><div><h3>${esc(t)}</h3><p>${esc(w)}</p></div><span class="tag">${esc(x)}</span><a class="btn sm" href="${waLink(`Hi ${I.short}, I am interested in: ${t}`)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`).join('')}</div>`) + ctaBand(I);
    case 'faq':
      return pageHead('Frequently asked questions') + sec('', faq(I, 9)) + ctaBand(I);
    case 'blog':
      return pageHead('Blog', 'Helpful guides from our team.') + sec('', `<div class="grid three">${I.posts.map(([t, d], i) => `<article class="card post rv" style="--d:${i * 60}ms"><span class="thumb"><i class="bi ${I.icon}"></i></span><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Read article <i class="bi bi-arrow-right"></i></span></article>`).join('')}</div>`) + ctaBand(I);
    case 'cases':
      return pageHead('Case studies', 'Sample results for this demo website.') + sec('', `<div class="grid three">${I.cases.map(([t, w, r], i) => `<div class="card case rv" style="--d:${i * 60}ms"><h3>${esc(t)}</h3><p>${esc(w)}</p><p class="res"><i class="bi bi-graph-up-arrow"></i> ${esc(r)}</p></div>`).join('')}</div>`) + ctaBand(I);
    case 'locations':
      return pageHead('Our locations') + sec('', `<div class="grid three">${I.locations.map(([t, a], i) => `<div class="card rv" style="--d:${i * 60}ms"><i class="bi bi-geo-alt-fill"></i><h3>${esc(t)}</h3><p>${esc(a)}</p><p class="small">Open Monday to Saturday, 9:30 am to 7:30 pm</p></div>`).join('')}</div><div class="map rv" aria-label="Map placeholder"><i class="bi bi-map"></i><span>Google Map of every branch appears here on the real website</span></div>`) + ctaBand(I);
    case 'contact':
      return pageHead('Contact us', 'Call, WhatsApp or send the form. We reply within working hours.') + sec('', `<div class="two"><div class="rv"><h2>Reach us</h2><ul class="clist"><li><i class="bi bi-telephone-fill"></i><a href="tel:+919712188122">${esc(D.thvPhone)}</a></li><li><i class="bi bi-whatsapp"></i><a href="${waLink(`Hi ${I.short}`)}" target="_blank" rel="noopener">WhatsApp ${esc(D.thvPhone)}</a></li><li><i class="bi bi-envelope-fill"></i>${esc(D.thvEmail)}</li><li><i class="bi bi-geo-alt-fill"></i>${esc(I.locations[0][1])}</li></ul><p class="note">Contact details on this sample reach The Harsmit Ventures.</p></div><div class="rv">${form(I)}</div></div>`);
  }
}

function demoPage(I, lv, k) {
  const L = D.levels[lv], pages = PAGES[lv];
  const nav = pages.map(p => `<a href="${file(I, p)}"${p === k ? ' aria-current="page"' : ''}>${esc(label(I, p))}</a>`).join('');
  const sw = LV.map(l => { const target = PAGES[l].includes(k) ? file(I, k) : 'index.html'; return `<a href="../${l}/${target}"${l === lv ? ' aria-current="true"' : ''}>${D.levels[l].name}</a>`; }).join('');
  const title = k === 'home' ? `${I.brand} · ${I.tagline}` : `${label(I, k)} · ${I.brand}`;
  const want = waLink(`Hi THV, I saw the ${I.name} ${L.name} sample website and want a website like this for my business.`);
  return `<!DOCTYPE html><html lang="en" data-style="classic"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><script>try{const v=localStorage.getItem("thvStyle");if(v)document.documentElement.dataset.style=v}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(I.font)}:wght@500;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="../../assets/demo.css">
<style>:root{--p:${I.p};--s:${I.s};--a:${I.a};--ink:${I.ink};--hf:'${I.font}'}</style></head>
<body class="lv-${lv}">
<div class="thvbar"><div class="wrap tb"><a class="tback" href="../../index.html#${I.slug}"><i class="bi bi-arrow-left"></i> All samples</a><span class="tnote">Sample website by The Harsmit Ventures · ${esc(I.short)} is a fictional brand</span><nav class="lvsw" aria-label="Website level">${sw}</nav><div class="stsw" role="group" aria-label="Design style">${STY.map(([k, n]) => `<button type="button" data-style="${k}">${n}</button>`).join('')}</div><a class="twant" href="${want}" target="_blank" rel="noopener">I want this website</a></div></div>
<header class="top"><div class="wrap hd"><a class="logo" href="index.html"><span><i class="bi ${I.icon}"></i></span>${esc(I.short)}</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false" data-burger><i class="bi bi-list"></i></button><nav class="nav" data-nav>${nav}</nav><a class="btn pri sm hcta" href="contact.html">${esc(I.cta)}</a></div></header>
<main>${body(I, lv, k)}</main>
<footer class="foot"><div class="wrap fg"><div><a class="logo" href="index.html"><span><i class="bi ${I.icon}"></i></span>${esc(I.short)}</a><p>${esc(I.tagline)}</p></div><div><h3>Pages</h3>${nav}</div><div><h3>Contact</h3><p>${esc(D.thvPhone)}<br>${esc(D.thvEmail)}<br>${esc(I.locations[0][1])}</p></div></div><div class="wrap fb">© 2026 ${esc(I.brand)} (sample) · Website by The Harsmit Ventures<br><span class="legalnote">Fictional sample. Reviews, figures and names are examples, and forms on this page do not send or store anything. <a href="../../disclaimer.html">Disclaimer</a> · <a href="../../privacy.html">Privacy</a> · <a href="../../terms.html">Terms</a></span></div></footer>
<a class="wafloat" href="${waLink(`Hi ${I.short}, I saw your website`)}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
<script src="../../assets/demo.js"></script></body></html>`;
}

// ---------- hub ----------
function thumb(I, lv) {
  if (!I) return `<div class="thumbx soon"><i class="bi bi-hourglass-split"></i></div>`;
  const dark = lv === 'enterprise';
  return `<div class="thumbx ${lv}" style="--p:${I.p};--s:${I.s};--a:${I.a}"><div class="tb3"><i></i><i></i><i></i></div><div class="tv"><div class="th ${dark ? 'd' : ''}"><b></b><b></b>${lv !== 'basic' ? '<em></em>' : ''}<span class="tbi"><i class="bi ${I.icon}"></i></span></div><div class="tg">${Array.from({ length: lv === 'basic' ? 3 : 6 }, () => '<u></u>').join('')}</div></div></div>`;
}
const ADDONS = [
  ['pay', 'bi-credit-card', 'Payment gateway', 'Take UPI, card and net banking payments on your website.'],
  ['domain', 'bi-globe', 'Domain name', 'Your own .com, .in, .info or other address, or renewal of the one you have.'],
  ['host', 'bi-hdd-network', 'Hosting and SSL', 'Fast, secure hosting with the padlock (https) included.'],
  ['email', 'bi-envelope-at', 'Business email', 'Professional addresses like you@yourbrand.com.'],
  ['gbp', 'bi-geo-alt', 'Google Business Profile', 'Set up or improve your listing on Google Search and Maps.'],
  ['wa', 'bi-whatsapp', 'WhatsApp catalogue', 'Your products or services on WhatsApp Business, linked to the site.'],
  ['book', 'bi-calendar-check', 'Online booking', 'Appointments, table or service slots booked from the website.'],
  ['shop', 'bi-bag', 'Online shop', 'Product listings with cart, checkout and order alerts.'],
  ['lang', 'bi-translate', 'Second language', 'Hindi or a regional language version of your website.'],
  ['seo', 'bi-search', 'SEO setup', 'Page titles, sitemap and Google Search Console set up properly.'],
  ['crm', 'bi-table', 'Leads to a sheet or CRM', 'Every enquiry saved to Google Sheets or your CRM automatically.'],
  ['logo', 'bi-palette', 'Logo and brand kit', 'A new logo, colours and fonts if you do not have them yet.'],
  ['pages', 'bi-file-earmark-plus', 'Extra pages', 'More pages than your level includes.'],
  ['amc', 'bi-tools', 'Yearly maintenance', 'Updates, backups and small changes through the year.'],
];
function hub(ready) {
  const groups = [...new Set(D.industries.map(i => i.group))];
  const list = D.industries.filter(x => ready[x.slug]);
  const first = ready.appliances ? 'appliances' : list[0].slug;
  const styleNote = { classic: 'Light and simple', modern: 'Clean with colour bands', bold: 'Dark and premium' };
  const panels = list.map(x => {
    const I = ready[x.slug];
    return `<section class="panel" id="${x.slug}" data-name="${esc(x.name)}" data-group="${esc(x.group)}"${x.slug === first ? '' : ' hidden'}>
<div class="ph"><div><p class="eyb"><i class="bi ${I.icon}"></i>${esc(x.group)}</p><h2>${esc(x.name)}</h2><p>Sample brand: <b>${esc(I.brand)}</b>, ${esc(I.city)}. Open any level and click around like a real website.</p></div></div>
<div class="lvgrid">${LV.map(l => { const L = D.levels[l]; return `<article class="lv" data-lv="${l}">${thumb(I, l)}<div class="lvb"><p class="tag">Your pick</p><h3>${L.name}</h3><p class="pg">${L.pages}</p><p>${L.blurb}</p><ul>${L.features.map(f => `<li><i class="bi bi-check2"></i>${f}</li>`).join('')}</ul>
<div class="lvbtn"><a class="hb pri" data-open="${l}" href="${x.slug}/${l}/index.html">Open live sample <i class="bi bi-box-arrow-up-right"></i></a><button type="button" class="hb ghost" data-use="${l}">Choose ${L.name}</button></div></div></article>`; }).join('')}</div></section>`;
  }).join('');
  const opts = groups.map(g => `<optgroup label="${esc(g)}">${list.filter(i => i.group === g).map(i => `<option value="${i.slug}"${i.slug === first ? ' selected' : ''}>${esc(i.name)}</option>`).join('')}</optgroup>`).join('');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sample Websites · The Harsmit Ventures</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="assets/hub.css"></head><body>
<header class="hh"><div class="w hhr"><img src="assets/thv-logo.webp" alt="The Harsmit Ventures: One Hub, Finance. Tech. AI." width="115" height="60"><nav class="hnav" aria-label="Page sections"><a href="#samples">Samples</a><a href="#quote">Get a quote</a><a href="#compare">Compare levels</a></nav><a class="hb pri" href="${waLink('Hi THV, I want a website for my business.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Talk to us</a></div></header>
<section class="intro"><div class="w ig"><div><p class="kick">${list.length} industries · 3 design styles · 3 levels</p><h1>See the website your business could have</h1><p>Choose your industry, a design style and a level. Then open the sample and click around like a real website. When you like one, ask us for a quote.</p></div>
<form class="finder" data-finder aria-label="Find a sample website">
<label class="fd"><span>Category</span><select data-cat><option value="">All categories</option>${groups.map(g => `<option>${esc(g)}</option>`).join('')}</select></label>
<label class="fd"><span>Industry</span><select data-ind>${opts}</select></label>
<label class="fd"><span>Design style</span><select data-sty>${STY.map(([k, n]) => `<option value="${k}">${n} (${styleNote[k]})</option>`).join('')}</select></label>
<label class="fd"><span>Level</span><select data-lvl>${LV.map(l => `<option value="${l}"${l === 'mid' ? ' selected' : ''}>${D.levels[l].name} (${D.levels[l].pages.toLowerCase()})</option>`).join('')}</select></label>
<div class="fbtn"><a class="hb gold" data-go href="#">Open live sample <i class="bi bi-arrow-right"></i></a><a class="hb line" href="#samples">Compare all three</a></div>
</form></div></section>
<div class="w" id="samples">${panels}</div>
<section class="quote" id="quote"><div class="w qg">
<div><h2>Build your quote</h2><p class="lead">We price each website on what you need, not a fixed list. Pick your level and anything you want added, and we will send you a clear written quote within 2 working hours.</p>
<fieldset class="qlv"><legend>Website level</legend>${LV.map(l => `<label><input type="radio" name="qlv" value="${l}"${l === 'mid' ? ' checked' : ''}><span><b>${D.levels[l].name}</b><small>${D.levels[l].pages}</small></span></label>`).join('')}</fieldset>
<fieldset class="adds"><legend>Add-ons we can set up for you</legend>${ADDONS.map(([k, ic, n, d]) => `<label class="ad"><input type="checkbox" value="${k}" data-add="${esc(n)}"><i class="bi ${ic}" aria-hidden="true"></i><span><b>${n}</b><small>${d}</small></span></label>`).join('')}</fieldset>
<form class="qf" id="details" data-qform novalidate><fieldset><legend>Your details</legend><div class="qfg">
<label class="fd"><span>Your name *</span><input name="name" autocomplete="name" required maxlength="80"></label>
<label class="fd"><span>Business name *</span><input name="business" autocomplete="organization" required maxlength="120"></label>
<label class="fd"><span>Mobile number *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="10-digit mobile"></label>
<label class="fd"><span>Email *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
<label class="fd"><span>City *</span><input name="city" autocomplete="address-level2" required maxlength="60"></label>
<label class="fd"><span>Do you have a website now?</span><select name="current"><option>No, this will be our first</option><option>Yes, we want a new one</option><option>Yes, we want to improve it</option></select></label>
<label class="fd"><span>Do you own a domain name?</span><select name="domainOwned"><option>Not sure</option><option>Yes, we already have one</option><option>No, we need one</option></select></label>
<label class="fd"><span>Best time to call</span><select name="callTime"><option>Any time</option><option>Morning (10 am to 1 pm)</option><option>Afternoon (1 pm to 5 pm)</option><option>Evening (5 pm to 8 pm)</option></select></label>
<label class="fd full"><span>Anything else we should know?</span><textarea name="notes" rows="4" maxlength="1500" placeholder="Pages you need, websites you like, a deadline..."></textarea></label>
<label class="hp" aria-hidden="true">Leave this empty<input name="company_site" tabindex="-1" autocomplete="off"></label>
</div></fieldset>
<div class="consent"><p class="cnote"><b>How we use your details:</b> ${esc(D.legal.entity)} will use your name, business name, mobile number, email, city and the choices above only to contact you and prepare your quote. They are emailed to our team through our service providers (Cloudflare and Resend). We keep them for up to 12 months from our last contact unless you become a client. You can access, correct or delete them, or withdraw consent, at any time by writing to <a href="mailto:${esc(D.legal.grievanceEmail)}">${esc(D.legal.grievanceEmail)}</a>. You can also complain to the Data Protection Board of India. Read the full <a href="privacy.html" target="_blank" rel="noopener">Privacy Notice</a>.</p>
<label class="ck"><input type="checkbox" name="consent" value="yes" required><span>I agree that THV may use my details to contact me about this quote, as explained above. *</span></label>
<label class="ck"><input type="checkbox" name="marketing" value="yes"><span>Also send me occasional offers and updates from THV by email or WhatsApp. (Optional)</span></label>
<p class="small">By sending this form you also accept our <a href="terms.html" target="_blank" rel="noopener">Terms of Use</a>.</p></div>
<p class="qerr" data-qerr role="alert" hidden></p>
<button class="hb pri qbtn" type="submit" data-qsubmit>Send my quote request <i class="bi bi-send"></i></button>
<p class="small">We reply within 2 working hours on working days. No payment or commitment at this stage.</p>
<div class="qok" data-qok tabindex="-1" hidden><i class="bi bi-check-circle-fill" aria-hidden="true"></i><div><h3>Thank you, we have your request</h3><p>We have sent a copy to your email. Someone from The Harsmit Ventures will call you within 2 working hours on working days.</p></div></div>
</form></div>
<aside class="sum" aria-live="polite"><h3>Your website</h3><dl><dt>Industry</dt><dd data-s-ind></dd><dt>Design style</dt><dd data-s-sty></dd><dt>Level</dt><dd data-s-lvl></dd><dt>Add-ons</dt><dd data-s-add>None yet</dd></dl>
<a class="hb pri" href="#details" style="width:100%">Add your details <i class="bi bi-arrow-down"></i></a><p class="small">Your choices are sent with the form below.</p></aside>
</div></section>
<section class="cmp" id="compare"><div class="w"><h2>What each level includes</h2><div class="scroll"><table><thead><tr><th></th>${LV.map(l => `<th>${D.levels[l].name}</th>`).join('')}</tr></thead><tbody>
<tr><td>Pages</td>${LV.map(l => `<td>${D.levels[l].pages}</td>`).join('')}</tr>
${[['Text written by THV', 1, 1, 1], ['WhatsApp, call and enquiry form', 1, 1, 1], ['Google setup and analytics', 1, 1, 1], ['Animation', 'Simple', 'Scroll animation', 'Premium'], ['Industry or product pages', 0, 1, 1], ['Blog, FAQ and reviews', 0, 1, 1], ['Careers or offers page', 0, 1, 1], ['Case studies and locations', 0, 0, 1], ['Ready in', '15 working days', '15 working days', 'Agreed in the quote']].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td>${v === 1 ? '<i class="bi bi-check-lg ok" aria-label="Yes"></i>' : v === 0 ? '<span class="no" aria-label="No">–</span>' : v}</td>`).join('')}</tr>`).join('')}
</tbody></table></div><p class="small">Every quote is written and fixed before work starts. All quotes are plus 18% GST.</p></div></section>
${LEGAL.footer()}
<script>{
const API='/api/quote',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cat=$('[data-cat]'),ind=$('[data-ind]'),sty=$('[data-sty]'),lvl=$('[data-lvl]'),go=$('[data-go]');
const all=$$('[data-ind] option').map(o=>({v:o.value,t:o.textContent,g:o.parentNode.label}));
const LN={${LV.map(l => `${l}:'${D.levels[l].name}'`).join(',')}};
let cur=ind.value;
function fill(){const g=cat.value,keep=cur;ind.innerHTML='';const gs=[...new Set(all.map(a=>a.g))].filter(x=>!g||x===g);gs.forEach(x=>{const og=document.createElement('optgroup');og.label=x;all.filter(a=>a.g===x).forEach(a=>og.append(new Option(a.t,a.v)));ind.append(og)});if([...ind.options].some(o=>o.value===keep))ind.value=keep;else{ind.selectedIndex=0;show(ind.value)}}
function show(s,scroll){cur=s;ind.value=s;$$('.panel').forEach(p=>p.hidden=p.id!==s);sync();if(scroll)$('#samples').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function sync(){const p=document.getElementById(cur),l=lvl.value;
 p.querySelectorAll('.lv').forEach(c=>c.classList.toggle('on',c.dataset.lv===l));
 go.href=p.querySelector('[data-open="'+l+'"]').getAttribute('href');
 $$('input[name=qlv]').forEach(r=>r.checked=r.value===l);
 const adds=$$('[data-add]:checked').map(c=>c.dataset.add);
 $('[data-s-ind]').textContent=p.dataset.name;$('[data-s-sty]').textContent=sty.options[sty.selectedIndex].text.replace(/ \\(.*/,'');$('[data-s-lvl]').textContent=LN[l];$('[data-s-add]').textContent=adds.length?adds.join(', '):'None yet';
}
function setSty(v){sty.value=v;try{localStorage.setItem('thvStyle',v)}catch(e){}$$('.thumbx').forEach(t=>t.dataset.style=v);sync()}
cat.addEventListener('change',fill);
ind.addEventListener('change',()=>{history.replaceState(null,'','#'+ind.value);show(ind.value)});
sty.addEventListener('change',()=>setSty(sty.value));
lvl.addEventListener('change',sync);
$$('input[name=qlv]').forEach(r=>r.addEventListener('change',()=>{lvl.value=r.value;sync()}));
$$('[data-add]').forEach(c=>c.addEventListener('change',sync));
document.addEventListener('click',e=>{const b=e.target.closest('[data-use]');if(b){lvl.value=b.dataset.use;sync();$('#quote').scrollIntoView({behavior:'smooth'})}});
$('[data-finder]').addEventListener('submit',e=>e.preventDefault());
const qf=$('[data-qform]'),qerr=$('[data-qerr]'),qbtn=$('[data-qsubmit]'),qok=$('[data-qok]'),t0=Date.now();
function bad(msg,el){qerr.textContent=msg;qerr.hidden=false;if(el){el.setAttribute('aria-invalid','true');el.focus()}}
qf.addEventListener('submit',async e=>{e.preventDefault();qerr.hidden=true;qf.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 const f=Object.fromEntries(new FormData(qf));for(const k in f)f[k]=String(f[k]).trim();
 for(const [k,m] of [['name','Please enter your name.'],['business','Please enter your business name.'],['phone','Please enter your mobile number.'],['email','Please enter your email.'],['city','Please enter your city.']])if(!f[k])return bad(m,qf.elements[k]);
 if(f.phone.replace(/\\D/g,'').replace(/^(91|0)/,'').length!==10)return bad('Please enter a 10-digit mobile number.',qf.elements.phone);
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(f.email))return bad('Please check your email address.',qf.elements.email);
 if(!f.consent)return bad('Please tick the box to agree to how we use your details.',qf.elements.consent);
 const p=document.getElementById(cur);
 Object.assign(f,{industry:p.dataset.name,style:$('[data-s-sty]').textContent,level:LN[lvl.value],addons:$$('[data-add]:checked').map(c=>c.dataset.add),page:location.href.split('#')[0],elapsed:Date.now()-t0,consent:f.consent==='yes',marketing:f.marketing==='yes',noticeVersion:'${D.legal.updated}'});
 qbtn.disabled=true;qbtn.textContent='Sending...';
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.ok)throw new Error(j.error||'send');
  qf.querySelectorAll('fieldset,.small,[data-qsubmit]').forEach(x=>x.hidden=true);qok.hidden=false;qok.focus()}
 catch(err){bad(err.message&&err.message!=='send'&&!/fetch|network|load/i.test(err.message)?err.message:'Sorry, we could not send your request just now. Please email ${D.thvEmail} or call ${D.thvPhone}.');qbtn.disabled=false;qbtn.innerHTML='Send my quote request <i class="bi bi-send"></i>'}
});
let st='classic';try{st=localStorage.getItem('thvStyle')||'classic'}catch(e){}
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).classList.contains('panel'))show(h,true);
setSty(['classic','modern','bold'].includes(st)?st:'classic');
}</script></body></html>`;
}

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
const ready = {};
for (const x of D.industries) {
  const f = path.join(__dirname, 'industries', x.slug + '.js');
  if (fs.existsSync(f)) { delete require.cache[f]; ready[x.slug] = Object.assign({ slug: x.slug, name: x.name }, require(f)); }
}
let n = 0;
for (const I of Object.values(ready)) for (const lv of LV) for (const k of PAGES[lv]) { wr(path.join(OUT, I.slug, lv, file(I, k)), demoPage(I, lv, k)); n++; }
wr(path.join(OUT, 'index.html'), hub(ready));
for (const k of ['privacy', 'terms', 'disclaimer']) wr(path.join(OUT, k + '.html'), LEGAL[k]);
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const a of ['demo.css', 'demo.js', 'hub.css']) fs.copyFileSync(path.join(__dirname, 'assets', a), path.join(OUT, 'assets', a));
fs.copyFileSync(path.join(__dirname, 'assets', 'thv-logo.webp'), path.join(OUT, 'assets', 'thv-logo.webp'));
console.log(`built ${Object.keys(ready).length} industries, ${n} pages`);

// ---------- preview bundle: one file per industry and level, pages switched by #name ----------
function spa(I, lv) {
  const pages = PAGES[lv], key = {};
  pages.forEach(p => { key[file(I, p).replace('.html', '')] = p; });
  const mains = pages.map(p => `<div data-page="${p}" data-title="${esc(p === 'home' ? I.brand + ' · ' + I.tagline : label(I, p) + ' · ' + I.brand)}"${p === 'home' ? '' : ' hidden'}>${body(I, lv, p)}</div>`).join('');
  let h = demoPage(I, lv, 'home').replace(/<main>[\s\S]*<\/main>/, () => `<main>${mains}</main>`);
  h = h.replace(/href="\.\.\/(basic|mid|enterprise)\/[a-z-]+\.html"/g, (m, l) => `href="${l}.html" data-lvl`)
       .replace(/href="\.\.\/\.\.\/index\.html#/g, 'href="../index.html#').replace(/href="\.\.\/\.\.\/(privacy|terms|disclaimer)\.html"/g, 'href="../$1.html"').replace(/\.\.\/\.\.\/assets\//g, '../assets/')
       .replace(/href="([a-z-]+)\.html"/g, (m, f) => key[f] ? `href="#${key[f]}"` : m)
       .replace(/ aria-current="page"/g, '');
  return h;
}
const PRE = path.join(__dirname, '..', 'preview');
fs.rmSync(PRE, { recursive: true, force: true });
for (const I of Object.values(ready)) for (const lv of LV) wr(path.join(PRE, I.slug, lv + '.html'), spa(I, lv));
for (const k of ['privacy', 'terms', 'disclaimer']) wr(path.join(PRE, k + '.html'), LEGAL[k]);
wr(path.join(PRE, 'index.html'), hub(ready).replace(/href="([a-z]+)\/(basic|mid|enterprise)\/index\.html"/g, 'href="$1/$2.html"'));
fs.cpSync(path.join(OUT, 'assets'), path.join(PRE, 'assets'), { recursive: true });
console.log('preview bundle ready');
