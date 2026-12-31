// THV sample-website engine: node build.js  ->  ../dist
const fs = require('fs'), path = require('path');
const D = require('./data.js');
// Optional: bake the owner's saved price changes (main website admin, Website prices) into this build. Off unless
// THV_PRICE_OVERRIDES_URL is set to the Supabase project URL (see README.md and src/prices.js).
if (process.env.THV_PRICE_OVERRIDES_URL) {
  const PR = require('./prices.js');
  const log = PR.bake(PR.readOverridesSync(process.env.THV_PRICE_OVERRIDES_URL));
  console.log(`saved price changes baked in: ${log.length ? '\n  ' + log.join('\n  ') : 'none'}`);
}
const OG = require('./og.js');
const OUT = process.env.THV_OUT || path.join(__dirname, '..', 'dist');
// Bold style is dark: its accent is lifted towards white until it reads at 4.5:1 or more as text on the darkest
// and lightest Bold surfaces (page #0c0f14 to tinted cards about #30303a). Text sitting on the accent turns dark.
const boldAccent = hex => {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = c => c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const ref = lum([48, 48, 58]), c0 = rgb(hex);
  for (let k = 0; k <= 100; k += 2) {
    const c = c0.map(v => Math.round(v + (255 - v) * k / 100));
    if ((lum(c) + .05) / (ref + .05) >= 4.6) return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  }
  return '#ffffff';
};
// Bold buttons, active tabs and chips keep the industry accent with white text when that pair reads at 4.5:1 or more;
// only where it does not do they use the lifted accent with dark text.
const boldButton = hex => {
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  return 1.05 / (lum(hex) + .05) >= 4.5 ? [hex, '#fff'] : [boldAccent(hex), '#0c0f14'];
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Price and tax markers from src/usd.js (mk, tk) become switching spans in page text and rupee prices elsewhere.
const wr = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); if (typeof s === 'string') { s = require('./usd.js').unmark(s); if (/[\uE000-\uE007]/.test(s)) throw new Error('price marker left in ' + f); } fs.writeFileSync(f, safeGuard(f, s)); };
// ---------- insurance safe mode (see D.safeMode in data.js) ----------
const SAFE = I => D.safeMode.industries.includes(I.slug);
const SAFE_NOTE = 'Enquiries are switched off on this sample. It is a made-up insurance office shown only for its design, and the phone number on it is not real.';
const THV_TEL = 'tel:+' + D.wa;
function safeMode(html) {
  return html
    // Every form becomes a short note (keeps the card's class so the layout holds).
    .replace(/<form class="([^"]*)"[^>]*>[\s\S]*?<\/form>/g, (m, c) => `<div class="${c} safeoff"><p>${SAFE_NOTE}</p></div>`)
    // No website chat (it offers a call-back form) and no free-audit card on these pages.
    .replace(/<script type="application\/json" id="chatdata">[\s\S]*?<\/script><script src="[^"]*chat\.js" defer><\/script>/g, '')
    .replace(/<link rel="stylesheet" href="[^"]*chat\.css">/g, '')
    .replace(/<script src="[^"]*audit-invite\.js" defer><\/script>/g, '')
    .split('https://wa.me/' + D.wa).join('https://wa.me/' + D.safeMode.tel.slice(1))
    .split(THV_TEL).join('tel:' + D.safeMode.tel)
    .split(D.thvPhone).join(D.safeMode.phone)
    .split(D.thvEmail).join(D.safeMode.email)
    .replace('Contact details on this sample reach The Harsmit Ventures.', 'Contact details on this sample are not real.')
    .replace('Contact details reach The Harsmit Ventures.', 'Contact details are not real.');
}
const SAFE_DIRS = D.safeMode.industries.map(s => s + '/');
function safeGuard(f, s) {
  const rel = path.relative(OUT, f).split(path.sep).join('/');
  if (!f.endsWith('.html') || !SAFE_DIRS.some(d => rel.startsWith(d))) return s;
  s = safeMode(s);
  const left = ['<form', D.wa, THV_TEL, D.thvPhone, 'free review'].filter(x => s.toLowerCase().includes(x.toLowerCase()));
  if (left.length) throw new Error(`Insurance safe mode: ${rel} still has ${left.join(', ')}`);
  return s;
}
const LEGAL = require('./legal.js')(D, s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
const waLink = t => `https://wa.me/${D.wa}?text=${encodeURIComponent(t)}`;

const LV = ['basic', 'mid', 'enterprise'];
// Sample addresses use the plan names customers see: /clinic/essential, /clinic/growth, /clinic/enterprise.
// The keys above stay as they are inside the code. Old /clinic/basic and /clinic/mid links 308 to the new ones (vercel.json).
const LVURL = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
// Design styles come from D.styles (data.js). STY keeps the [key, name] pairs the hub expects.
const STY = D.styles.map(st => [st.key, st.name]);
const STYKEYS = D.styles.map(st => st.key);
// Dark styles get every Bold dark-mode rule (accent lifted for 4.5:1 text, light text on dark surfaces): the sample
// stylesheets are written once for html[data-style=bold] and widened to these keys when copied to dist (see below).
const DARK = ['bold', 'tech'];
// Extra Google fonts per style, loaded by the head script only when that style is in use (styles.css uses them).
const STYFONT = { minimal: 'Inter:wght@300;400;500', corporate: 'IBM+Plex+Sans:wght@500;600;700', warm: 'Nunito:wght@700;800;900', elegant: 'Cormorant+Garamond:wght@500;600;700', editorial: 'Playfair+Display:ital,wght@0,700;0,900;1,400;1,700', motion: 'Sora:wght@600;700;800', tech: 'Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500' };
// Head script: ?style= or the saved style (any D.styles key) is applied before the page paints, and its font loaded.
const STYHEAD = `<script>try{const r=document.documentElement,K=${JSON.stringify(STYKEYS)},F=${JSON.stringify(STYFONT)},q=new URLSearchParams(location.search).get("style");if(K.includes(q))localStorage.setItem("thvStyle",q);const v=localStorage.getItem("thvStyle");if(K.includes(v))r.dataset.style=v;window.thvStyleFont=function(s){if(!F[s]||document.getElementById("stf-"+s))return;const l=document.createElement("link");l.rel="stylesheet";l.id="stf-"+s;l.href="https://fonts.googleapis.com/css2?family="+F[s]+"&display=swap";document.head.appendChild(l)};thvStyleFont(r.dataset.style);if(self!==top)r.classList.add("framed")}catch(e){}</script>`;
// THV bar style picker: one button that opens the styles grouped by tier (D.styleTiers). Each style stays a
// <button data-style="key">Name</button> so existing code (and the Hindi page swap) keeps working.
const stylePicker = () => {
  const cur = D.styles[0];
  const groups = ['standard', 'premium', 'signature'].map(t => [t, D.styles.filter(st => st.tier === t)]).filter(([, l]) => l.length);
  return `<div class="stsw" role="group" aria-label="Design style"><button type="button" class="stcur" data-stcur aria-expanded="false" aria-controls="stpop"><i class="bi bi-palette" aria-hidden="true"></i><span class="vh">Design style: </span><span data-stname>${esc(cur.name)}</span><i class="bi bi-chevron-down" aria-hidden="true"></i></button><div class="stpop" id="stpop" data-stpop hidden>${groups.map(([t, l]) => `<p class="stg">${esc(D.styleTiers[t].name)}</p><div class="stgb">${l.map(st => `<button type="button" data-note="${esc(st.note)}" data-style="${st.key}">${esc(st.name)}</button>`).join('')}</div>`).join('')}<p class="stq">Same pages and features in every style.${D.styleTiers.approved ? '' : ' Premium and Animated design charge confirmed in your quotation.'}</p></div></div>`;
};
const PAGES = {
  basic: ['home', 'about', 'services', 'contact'],
  mid: ['home', 'about', 'services', 'segments', 'extra', 'faq', 'blog', 'contact'],
  enterprise: ['home', 'about', 'services', 'catalogue', 'segments', 'cases', 'extra', 'locations', 'careers', 'blog', 'faq', 'contact']
};
// An industry whose own extra page is already Careers does not get a second one.
// Online shops (content file has `shop: true`) use the shop page set from src/shop.js.
const SHOP_PAGES = require('./shop.js').PAGES;
const pagesOf = (I, lv) => (I.shop ? SHOP_PAGES : PAGES)[lv].filter(p => p !== 'careers' || I.extraPage !== 'careers');
const file = (I, k) => k === 'home' ? 'index.html' : k === 'segments' ? I.segPage + '.html' : k === 'extra' ? I.extraPage + '.html' : k + '.html';
const label = (I, k) => ({ home: 'Home', about: 'About', services: 'Services', segments: I.segTitle.replace(/^Shop by /, '').replace(/^\w/, c => c.toUpperCase()), extra: I.extraTitle, faq: 'FAQ', blog: 'Blog', cases: 'Case studies', locations: 'Locations', catalogue: 'Catalogue', careers: 'Careers', contact: 'Contact', shop: 'Shop', checkout: 'Checkout' }[k]);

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

const A = require('./arch.js')({ D, esc, waLink, scene, sec, head2, cards });
const SG = require('./sig.js')({ esc });
const PR = require('./premium.js')({ esc, waLink, sec, head2 });
const LVL = require('./levels.js')({ D, esc, waLink, sec, head2, PR, pagesOf, file, label });
const SH = require('./shop.js')({ D, esc, waLink, sec, head2, PR, A, SG, LVL, faq: (I, n) => faq(I, n), faqSec: (...a) => faqSec(...a) });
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
const cases = (I, home) => sec('', (home ? head2('Case studies') : '') + `<div class="grid three">${I.cases.map(([t, w, r], i) => `<div class="card case rv" style="--d:${i * 60}ms"><h3>${esc(t)}</h3><p>${esc(w)}</p><p class="res"><i class="bi bi-graph-up-arrow"></i> ${esc(r)}</p></div>`).join('')}</div>${home ? '<p class="note">Sample case studies for this demo website.</p>' : ''}`);
const faq = (I, n) => `<div class="faq">${I.faqs.slice(0, n).map(([q, a]) => `<details class="rv"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
// Common questions in two columns on wide screens: heading and a short "ask us" note on the left, the questions on the right,
// so the section does not leave half the page empty. Stacks on phones and tablets.
const faqSec = (I, n, cls = '', title = 'Common questions') => `<section class="band ${cls}"><div class="wrap faqw"><div class="sh rv"><h2>${esc(title)}</h2><p>Your question is not here? Call or WhatsApp ${esc(D.thvPhone)} and we reply within working hours.</p><a class="btn sec" href="${waLink(`Hi ${I.short}, I have a question`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Ask on WhatsApp</a></div>${faq(I, n)}</div></section>`;
const ctaBand = I => `<section class="band cta"><div class="wrap ctaw"><div><h2>${esc(I.cta)} today</h2><p>Call or WhatsApp ${esc(D.thvPhone)} and we reply within working hours.</p></div><div class="btns"><a class="btn light" href="contact.html">${esc(I.cta)}</a><a class="btn ghost" href="tel:+919712188122"><i class="bi bi-telephone"></i> ${esc(D.thvPhone)}</a></div></div></section>`;
const pageHead = (t, p) => `<section class="phead"><div class="wrap"><h1>${esc(t)}</h1>${p ? `<p class="lead">${esc(p)}</p>` : ''}</div></section>`;
const form = I => `<form class="form" data-form novalidate><label>Your name<input name="n" required autocomplete="name"></label><label>Phone number<input name="p" type="tel" required autocomplete="tel"></label><label>What do you need?<select name="s">${I.services.map(s => `<option>${esc(s[0])}</option>`).join('')}</select></label><label>Message<textarea name="m" rows="3"></textarea></label><button class="btn pri" type="submit">${esc(I.cta)}</button><p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp.</p></form>`;

function body(I, lv, k) {
  if (I.shop) { const b = SH.body(I, lv, k); if (b !== undefined) return b; }
  const svc = lv === 'basic' ? I.services.slice(0, 4) : I.services;
  switch (k) {
    case 'home':
      if (lv === 'basic') return PR.hero(SG.decorate(A.hero(I, lv), I), I, lv) + SG.section(I) + A.services(I, lv, svc) + (PR.has(I) ? PR.about(I, lv) : sec('alt', head2('Why choose us') + cards(I.stats.slice(0, 3).map(([n, l]) => [n, l]), null, 'three'))) + ctaBand(I);
      if (lv === 'mid') return PR.hero(SG.decorate(A.hero(I, lv), I), I, lv) + SG.section(I) + PR.featured(I, lv) + A.services(I, lv, svc) +
        PR.about(I, lv) + LVL.gallery(I) + A.segments(I) + steps(I) + A.reviews(I, lv) + (SAFE(I) ? '' : LVL.enquiry(I)) + faqSec(I, 3) + LVL.blogTeaser(I) + ctaBand(I);
      // Enterprise: everything in Growth, with the catalogue in place of the plain service list, plus the premium pieces
      return PR.hero(SG.decorate(A.hero(I, lv), I), I, lv) + LVL.logos(I) + SG.section(I) + PR.featured(I, lv) + LVL.catalogue(I) + LVL.calculator(I) +
        PR.about(I, lv) + (PR.has(I) ? PR.gallery(I, lv) : LVL.gallery(I)) + A.segments(I) + steps(I) + cases(I, true) +
        PR.statement(I, lv) + A.reviews(I, lv) + (SAFE(I) ? '' : LVL.enquiry(I)) + faqSec(I, 3) + LVL.blogTeaser(I) + LVL.more(I) + ctaBand(I);
    case 'about':
      return pageHead('About ' + I.short, I.intro) + sec('', `<div class="two"><div class="rv"><h2>Who we are</h2><p>${esc(I.brand)} started with one promise: ${esc(I.tagline.toLowerCase())}. Today our team serves homes and businesses across ${esc(I.city)} with honest prices, trained people and quick replies.</p><p>Every customer gets one point of contact, clear pricing and work that is checked before we leave.</p></div><div class="stats big rv">${I.stats.map(([n, l]) => `<div><b class="num">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div></div>`) + (lv === 'basic' ? '' : steps(I)) + ctaBand(I);
    case 'services':
      return pageHead('Services', I.tagline) + A.services(I, lv, svc, true) + (lv === 'basic' ? '' : faqSec(I, 4, 'alt')) + ctaBand(I);
    case 'segments':
      return pageHead(I.segTitle) + A.segments(I, true) + ctaBand(I);
    case 'extra': // I.jobCta (optional): button text on each row, e.g. 'Book a seat' for event and community samples
      return pageHead(I.extraTitle) + sec('', `<div class="list">${I.jobs.map(([t, w, x], i) => `<div class="row rv" style="--d:${i * 50}ms"><div><h3>${esc(t)}</h3><p>${esc(w)}</p></div><span class="tag">${esc(x)}</span><a class="btn sm" href="${waLink(I.jobCta ? `Hi ${I.short}, I would like to book: ${t}` : `Hi ${I.short}, I am interested in: ${t}`)}" target="_blank" rel="noopener">${esc(I.jobCta || 'Ask on WhatsApp')}</a></div>`).join('')}</div>`) + ctaBand(I);
    case 'faq':
      return pageHead('Frequently asked questions') + sec('', faq(I, 9).replace('class="faq"', 'class="faq mid"')) + ctaBand(I);
    case 'blog':
      return pageHead('Blog', 'Helpful guides from our team.') + sec('', `<div class="grid three">${I.posts.map(([t, d], i) => `<article class="card post rv" style="--d:${i * 60}ms"><span class="thumb"><i class="bi ${I.icon}"></i></span><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Read article <i class="bi bi-arrow-right"></i></span></article>`).join('')}</div>`) + ctaBand(I);
    case 'cases':
      return pageHead('Case studies', 'Sample results for this demo website.') + cases(I) + ctaBand(I);
    case 'catalogue':
      return pageHead('Catalogue', `Services, ${I.segTitle.toLowerCase()} and more from ${I.short}.`) + LVL.catalogue(I) + LVL.calculator(I) + ctaBand(I);
    case 'careers':
      return pageHead('Careers', `Join the team at ${I.short} in ${I.city}.`) + LVL.careers(I) + ctaBand(I);
    case 'locations':
      return pageHead('Our locations') + sec('', `<div class="grid three">${I.locations.map(([t, a], i) => `<div class="card rv" style="--d:${i * 60}ms"><i class="bi bi-geo-alt-fill"></i><h3>${esc(t)}</h3><p>${esc(a)}</p><p class="small">Open Monday to Saturday, 9:30 am to 7:30 pm</p></div>`).join('')}</div><div class="map rv" aria-label="Map placeholder"><i class="bi bi-map"></i><span>Google Map of every branch appears here on the real website</span></div>`) + ctaBand(I);
    case 'contact':
      return pageHead('Contact us', 'Call, WhatsApp or send the form. We reply within working hours.') + sec('', `<div class="two"><div class="rv"><h2>Reach us</h2><ul class="clist"><li><i class="bi bi-telephone-fill"></i><a href="tel:+919712188122">${esc(D.thvPhone)}</a></li><li><i class="bi bi-whatsapp"></i><a href="${waLink(`Hi ${I.short}`)}" target="_blank" rel="noopener">WhatsApp ${esc(D.thvPhone)}</a></li><li><i class="bi bi-envelope-fill"></i>${esc(D.thvEmail)}</li><li><i class="bi bi-geo-alt-fill"></i>${lv === 'basic' ? `<a href="${LVL.mapsHref(I.locations[0][1])}" target="_blank" rel="noopener">${esc(I.locations[0][1])}</a>` : esc(I.locations[0][1])}</li></ul><p class="note">Contact details on this sample reach The Harsmit Ventures.</p></div><div class="rv">${form(I)}</div></div>`) + (lv === 'basic' ? '' : sec('alt', head2('Find us') + LVL.mapBlock(I)));
  }
}

function demoPage(I, lv, k) {
  const L = D.levels[lv], pages = pagesOf(I, lv);
  const link = p => `<a href="${file(I, p)}"${p === k ? ' aria-current="page"' : ''}${lv === 'enterprise' ? LVL.navHi(p, I, label(I, p)) : ''}>${esc(label(I, p))}</a>`;
  // Footer lists every page. The header leaves out Catalogue and Careers (linked from the home page and footer)
  // so the Enterprise menu still fits on one line on desktop screens.
  const FOOT = I.shop ? SH.FOOTONLY : LVL.FOOTONLY;
  const nav = pages.map(link).join(''), headNav = pages.filter(p => !FOOT.includes(p) || p === k).map(link).join('');
  const sw = LV.map(l => { const target = pagesOf(I, l).includes(k) ? file(I, k) : 'index.html'; return `<a href="../${l}/${target}"${l === lv ? ' aria-current="true"' : ''}>${D.levels[l].name}</a>`; }).join('');
  const title = k === 'home' ? `${I.brand} · ${I.tagline}` : `${label(I, k)} · ${I.brand}`;
  // In safe mode the THV 'I want this website' button opens the THV quote page instead of WhatsApp (so no wa.me link to THV's number sits on the page).
  const want = SAFE(I) ? `../../pricing.html?plan=${LVPLAN[lv]}&i=${I.slug}#quote` : waLink(`Hi THV, I saw the ${I.name} ${L.name} sample website and want a website like this for my business.`);
  const ent = lv === 'enterprise';
  const chat = ent ? `<script type="application/json" id="chatdata">${JSON.stringify({ brand: I.brand, short: I.short, city: I.city, icon: I.icon, phone: D.thvPhone, site: D.site, slug: I.slug, wa: waLink(`Hi ${I.short}, I have a question from your website chat`), faqs: I.faqs, services: I.services.slice(0, 6) }).replace(/</g, '\\u003c')}</script><script src="../../assets/chat.js" defer></script>` : '';
  return `<!DOCTYPE html><html lang="en" data-style="classic" data-brand="${esc(I.brand)}" data-short="${esc(I.short)}" data-city="${esc(I.city)}" data-phone="${esc(D.thvPhone)}" data-ind="${esc(I.name)}"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>${OG.ogTags(esc, { title: `Sample website for ${I.name} · The Harsmit Ventures`, desc: `A working ${L.name} sample website by The Harsmit Ventures. Click around like a real site, then get yours designed for your business.`, url: `${SITE}/${I.slug}/${lv}/${file(I, k)}`, image: OG.industryCard(I.slug), alt: `Website for ${I.name}: a live sample by The Harsmit Ventures` })}${STYHEAD}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(I.font)}:wght@500;700;800&family=Inter:wght@400;500;600&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Archivo:wght@700;800;900${ent ? '&family=Noto+Sans+Devanagari:wght@500;700' : ''}&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="../../assets/demo.css"><link rel="stylesheet" href="../../assets/arch.css"><link rel="stylesheet" href="../../assets/sig.css"><link rel="stylesheet" href="../../assets/prem.css"><link rel="stylesheet" href="../../assets/levels.css"><link rel="stylesheet" href="../../assets/mine.css">${I.shop ? '<link rel="stylesheet" href="../../assets/shop.css">' : ''}${ent ? '<link rel="stylesheet" href="../../assets/chat.css">' : ''}<link rel="stylesheet" href="../../assets/styles.css">
<style>:root{--p:${I.p};--s:${I.s};--a:${I.a};--ink:${I.ink};--hf:'${I.font}'}${DARK.map(k => `html[data-style=${k}]`).join(',')}{--a:${boldAccent(I.a)};--pt:${boldAccent(I.p)};--ab:${boldButton(I.a)[0]};--abt:${boldButton(I.a)[1]}}</style><script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script><script defer src="/_vercel/insights/script.js"></script></head>
<body class="lv-${lv} pg-${k}${PR.has(I) ? ' has-ph' : ''} arch-${A.famOf(I)} v${A.varOf(I)}${I.look && I.look.shape ? ' shape-' + I.look.shape : ''}${I.shop ? ' is-shop' : ''}">
<div class="thvbar"><div class="wrap tb"><a class="tback" href="../../index.html#${I.slug}"><i class="bi bi-arrow-left"></i> All samples</a><nav class="lvsw" aria-label="Website level">${sw}</nav><button type="button" class="tcmp" data-cmp aria-expanded="false" aria-controls="cmp"><i class="bi bi-layout-three-columns"></i><span class="tl"> Compare levels</span><span class="ts" aria-hidden="true"> Compare</span></button>${stylePicker()}${ent ? `<a class="tdash" data-dash href="../../dashboard.html?i=${I.slug}"><i class="bi bi-speedometer2"></i><span class="tl"> Owner dashboard</span><span class="ts" aria-hidden="true"> Dashboard</span></a>` : ''}<button type="button" class="tme" data-me aria-expanded="false"><i class="bi bi-stars"></i><span class="tl"> Make it mine</span><span class="ts" aria-hidden="true"> Make it mine</span></button><a class="twant" href="${want}" target="_blank" rel="noopener">I want this website</a></div></div>
<dialog class="tpop" data-pop aria-labelledby="tpoph"><div class="tpopb"><span class="tpopi"><i class="bi bi-info-circle" aria-hidden="true"></i></span><h2 id="tpoph">This is a demo website</h2><p>${esc(I.brand)} is a made-up business, shown only to give you ideas. Your own website will be designed for your business, so its look, pages, text, photos and features can be different from this demo.</p><p class="tpops">Reviews, numbers and names here are examples. Forms on this demo do not send or store anything.</p><div class="tpopa"><button type="button" class="tpopok" data-popok>Got it, show me the demo</button><a href="../../disclaimer.html">Read the disclaimer</a></div></div></dialog>
${levelPanel(I, lv, k)}<div class="tdisc" data-disc><div class="wrap"><i class="bi bi-info-circle" aria-hidden="true"></i><p><b>This is a sample.</b> <span class="dme">Preview with your details, only you can see it. </span><span class="dl">${esc(I.brand)} is a made-up business. Your website is designed for your business, so its pages, text, photos and features can differ from this sample.</span><span class="ds">Made-up business. Your website can differ.</span> <a href="../../disclaimer.html">Disclaimer</a></p><button type="button" data-discx aria-label="Hide this note"><i class="bi bi-x-lg"></i></button></div></div>
${I.shop ? SH.strip(I) : A.strip(I)}<div class="sbar" aria-hidden="true"><div class="wrap"><span class="sbc"><i class="bi bi-geo-alt"></i>${esc(I.city)}</span><span class="sbt"><i class="bi bi-stars"></i>${esc(I.tagline)}</span><span class="sbr"><i class="bi bi-telephone"></i>${esc(D.thvPhone)}</span></div></div><header class="top"><div class="wrap hd"><a class="logo" href="index.html"><span><i class="bi ${I.icon}"></i></span>${esc(I.short)}</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false" data-burger><i class="bi bi-list"></i></button><nav class="nav" data-nav>${headNav}</nav>${ent ? LVL.langSwitch : ''}${I.shop ? SH.headEnd(I, lv) : `<a class="btn pri sm hcta" href="contact.html">${esc(I.cta)}</a>`}</div></header>
<main>${(m => ent ? LVL.addHi(m, I) : m)(k === 'home' ? body(I, lv, k) : PR.pageHead(body(I, lv, k), I, lv))}</main>
${LVL.strip(I, lv, k)}
<footer class="foot"><div class="wrap fg"><div><a class="logo" href="index.html"><span><i class="bi ${I.icon}"></i></span>${esc(I.short)}</a><p>${esc(I.tagline)}</p></div><div><h3>Pages</h3>${nav}</div><div><h3>Contact</h3><p>${esc(D.thvPhone)}<br>${esc(D.thvEmail)}<br>${esc(I.locations[0][1])}</p></div></div><div class="wrap fb">© 2026 ${esc(I.brand)} (sample) · Website by The Harsmit Ventures<br><span class="legalnote">Fictional sample. Reviews, figures and names are examples, and forms on this page do not send or store anything. <a href="../../disclaimer.html">Disclaimer</a> · <a href="../../privacy.html">Privacy</a> · <a href="../../terms.html">Terms</a>${PR.has(I) ? ' · <a href="../../photo-credits.html">Photo credits</a>' : ''}${ent ? ' · <a href="brochure.html">Brochure</a>' : ''}</span></div></footer>
${(N => N ? `<aside class="tnudge" data-nudge hidden aria-label="Compare levels"><p><b>You are viewing ${L.name}.</b> ${esc(N.name)} adds: ${esc(N.text)}.</p><a href="../${N.key}/index.html">Open ${esc(N.name)} <i class="bi bi-arrow-right" aria-hidden="true"></i></a><button type="button" data-nudgex aria-label="Hide this tip"><i class="bi bi-x-lg"></i></button></aside>` : '')(LVL.nudge(lv, I))}<a class="wafloat" href="${waLink(`Hi ${I.short}, I saw your website`)}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
${I.shop ? SH.dialogs(I, lv) + SH.data(I, lv) : ''}<script src="../../assets/cur.js"></script><script src="../../assets/prices.js"></script><script src="../../assets/mine.js"></script><script src="../../assets/demo.js"></script>${I.shop && lv !== 'basic' ? '<script src="../../assets/shop.js"></script>' : ''}<script src="../../assets/audit-invite.js" defer></script>${chat}</body></html>`;
}

// ---------- level comparison panel (THV chrome, not part of the sample) ----------
const LVPLAN = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
// What each level includes lives in D.levels (data.js), shared with the level strip and the level cards.
function levelPanel(I, lv, k) {
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const U = require('./usd.js'), low = D.plans.reduce((a, p) => p.price < a.price ? p : a);   // ₹ / $ (assets/cur.js)
  const col = l => {
    const L = LVL.levelOf(I, l), P = D.plans.find(p => p.key === LVPLAN[l]), cur = l === lv;
    const target = pagesOf(I, l).includes(k) ? file(I, k) : 'index.html';
    return `<div class="cmpc${cur ? ' cur' : ''}">${cur ? '<span class="cmpnow">You are viewing</span>' : ''}<h3>${L.name}</h3><p class="cmpp"><b>${U.m(P.price, 'plan.' + P.key)}</b>${U.tax(' + GST', 'i')}</p><p class="cmpb">${esc(L.blurb)}</p><p class="cmpg">${esc(L.pages)} · ${esc(P.days)}</p>
<ul>${L.features.map(f => `<li><i class="bi bi-check2"></i>${esc(f)}</li>`).join('')}</ul><p class="cmpx">In this sample</p><ul class="cmpi">${LVL.sampleList(I, l).map(f => `<li><i class="bi bi-dot"></i>${esc(f)}</li>`).join('')}</ul>
${cur ? `<a class="cmpbtn pri" href="../../pricing.html?plan=${P.key}&i=${I.slug}#quote">Get a quote for ${L.name}</a>` : `<a class="cmpbtn" href="../${l}/${target}">Open the ${L.name} sample</a>`}</div>`;
  };
  return `<div class="cmppanel" id="cmp" data-cmppanel hidden><div class="wrap"><div class="cmph"><p><b>What each level gives you</b> Prices are fixed${U.tax(' and plus 18% GST', 'i')}. Starter plans from ${U.m(low.price, 'plan.' + low.key)} use the Essential design with fewer pages.</p><button type="button" data-cmpx aria-label="Close comparison"><i class="bi bi-x-lg"></i></button></div><div class="cmpg3">${LV.map(col).join('')}</div></div></div>`;
}

// ---------- hub ----------
function thumb(I, lv) {
  if (!I) return `<div class="thumbx soon"><i class="bi bi-hourglass-split"></i></div>`;
  const dark = lv === 'enterprise';
  return `<div class="thumbx ${lv}" style="--p:${I.p};--s:${I.s};--a:${I.a}"><div class="tb3"><i></i><i></i><i></i></div><div class="tv"><div class="th ${dark ? 'd' : ''}"><b></b><b></b>${lv !== 'basic' ? '<em></em>' : ''}<span class="tbi"><i class="bi ${I.icon}"></i></span></div><div class="tg">${Array.from({ length: lv === 'basic' ? 3 : 6 }, () => '<u></u>').join('')}</div></div></div>`;
}
const hub = ready => require('./hub.js')({ D, esc, waLink, LV, STY, LEGAL, thumb }, ready);
// ---------- clean URLs ----------
// Every link in the built site is rewritten to a root-absolute, extension-free path: contact.html -> /clinic/basic/contact,
// ../basic/index.html -> /clinic/basic, ../../index.html#quote -> /pricing#quote. vercel.json serves these with cleanUrls.
const SITE = D.site.replace(/\/$/, '');
const MOVED = { '#quote': '/pricing#quote', '#pricing': '/pricing', '#kits': '/pricing#bundles', '#details': '/pricing#details', '#roi': '/#why' };
const cleanPath = p => { p = p.replace(/\/index\.html$/, '/').replace(/\.html$/, ''); return p.length > 1 ? p.replace(/\/$/, '') : p; };
function cleanUrl(u, fileRel) {
  if (u.startsWith(SITE + '/') || u === SITE) { const r = cleanUrl(u.slice(SITE.length) || '/', ''); return SITE + (r === '/' ? '/' : r); }
  if (!u || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\?)/i.test(u)) return u;
  const m = u.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const abs = cleanPath(path.posix.resolve('/' + path.posix.dirname(fileRel), m[1]) + (m[1].endsWith('/') ? '/' : ''));
  const q = m[2] || '', h = m[3] || '';
  if (abs === '/' && !q && MOVED[h]) return MOVED[h];
  return abs.replace(/^(\/[a-z0-9-]+\/)(basic|mid)(?=\/|$)/, (x, a, l) => a + LVURL[l]) + q + h;
}
function cleanSite(dir) {
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  let n = 0;
  for (const f of walk(dir)) {
    const rel = path.relative(dir, f).split(path.sep).join('/');
    if (f.endsWith('.html')) {
      const s = fs.readFileSync(f, 'utf8');
      const t = s.replace(/\b(href|src|action|data-src|poster)="([^"]*)"/g, (all, a, u) => `${a}="${cleanUrl(u.replace(/&amp;/g, '&'), rel).replace(/&/g, '&amp;')}"`)
        .replace(/(<meta property="og:url" content=")([^"]*)"/g, (all, a, u) => a + cleanUrl(u, rel) + '"');
      if (t !== s) { fs.writeFileSync(f, t); n++; }
      // Skip link: the first thing a keyboard user reaches on every page, visible on focus, jumps to <main>.
      const mm = t.match(/<main\b[^>]*>/);
      if (mm && !t.includes('class="skip"')) {
        const id = (mm[0].match(/\bid="([^"]+)"/) || [])[1] || 'main';
        const lang = (t.match(/<html[^>]*\blang="([^"]+)"/) || [])[1] || 'en';
        const main = /\bid="/.test(mm[0]) ? mm[0] : mm[0].replace(/^<main/, '<main id="main"');
        const u = t.replace(/(<body\b[^>]*>)/, `$1<a class="skip" href="#${id}"${lang === 'en' ? '' : ' lang="en"'}>Skip to content</a>`)
          .replace(mm[0], /tabindex=/.test(main) ? main : main.replace(/^<main/, '<main tabindex="-1"'));
        fs.writeFileSync(f, u);
      }
    } else if (rel === 'sitemap.xml') {
      fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/<loc>([^<]+)<\/loc>/g, (all, u) => `<loc>${cleanUrl(u.replace(/&amp;/g, '&'), '').replace(/&/g, '&amp;')}</loc>`));
    }
  }
  return n;
}

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
const ready = {};
for (const x of D.industries) {
  const f = path.join(__dirname, 'industries', x.slug + '.js');
  if (fs.existsSync(f)) { delete require.cache[f]; ready[x.slug] = Object.assign({ slug: x.slug, name: x.name }, require(f)); }
  const g = path.join(__dirname, 'sig', x.slug + '.js');
  if (ready[x.slug] && fs.existsSync(g)) { delete require.cache[g]; const c = require(g); ready[x.slug].look = c.look || {}; ready[x.slug].sig = c.sig; }
}
let n = 0;
for (const I of Object.values(ready)) for (const lv of LV) for (const k of pagesOf(I, lv)) { wr(path.join(OUT, I.slug, LVURL[lv], file(I, k)), demoPage(I, lv, k)); n++; }
// Enterprise printable brochure, one per industry (a print view; no server, no PDF library)
const BROHEAD = I => `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(I.font)}:wght@500;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet"><link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet"><link rel="stylesheet" href="../../assets/levels.css">`;
for (const I of Object.values(ready)) { wr(path.join(OUT, I.slug, 'enterprise', 'brochure.html'), LVL.brochure(I, BROHEAD(I))); n++; }
const HP = hub(ready);
wr(path.join(OUT, 'index.html'), HP.home);
wr(path.join(OUT, 'pricing.html'), HP.pricing);
for (const k of ['privacy', 'terms', 'disclaimer']) wr(path.join(OUT, k + '.html'), LEGAL[k]);
// Standalone pages: every src/pages/*.js exports (ctx) => [{ path, html }]. Extra CSS/JS in src/assets is copied below.
const SHELL = require('./shell.js')({ D, esc, waLink, LEGAL });
const extra = [];
for (const f of fs.readdirSync(path.join(__dirname, 'pages')).filter(f => f.endsWith('.js')).sort()) {
  for (const o of require(path.join(__dirname, 'pages', f))({ D, esc, waLink, LEGAL, ready, shell: SHELL, A, SG, demoPage, body, PAGES, file, label })) { wr(path.join(OUT, o.path), o.html); extra.push(o); }
}
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const a of fs.readdirSync(path.join(__dirname, 'assets')).filter(a => /\.(css|js)$/.test(a))) fs.copyFileSync(path.join(__dirname, 'assets', a), path.join(OUT, 'assets', a));
// Sample stylesheets: every html[data-style=bold] rule also applies to the other dark styles in DARK (same specificity).
for (const a of ['demo.css', 'arch.css', 'sig.css', 'prem.css', 'levels.css', 'mine.css', 'shop.css', 'chat.css']) {
  const f = path.join(OUT, 'assets', a);
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/html\[data-style=bold\]/g, `html:is(${DARK.map(k => `[data-style=${k}]`).join(',')})`));
}
fs.copyFileSync(path.join(__dirname, 'assets', 'thv-logo.webp'), path.join(OUT, 'assets', 'thv-logo.webp'));
// Currency switch (₹ / $) for every page that shows THV prices, written from the USD settings in data.js (src/usd.js).
// The quote emails read the same tax wording from functions/api/usd-config.js, kept in step here (validate.js checks it).
{
  const U = require('./usd.js');
  fs.writeFileSync(path.join(OUT, 'assets', 'cur.js'), U.clientJs());
  const cfgFile = path.join(__dirname, '..', 'functions', 'api', 'usd-config.js'), cfgSrc = U.serverConfig();
  if (!fs.existsSync(cfgFile) || fs.readFileSync(cfgFile, 'utf8') !== cfgSrc) fs.writeFileSync(cfgFile, cfgSrc);
  // The owner's saved price changes (src/prices.js): the page script, and the same defaults and rule for the quote check.
  const PR = require('./prices.js');
  fs.writeFileSync(path.join(OUT, 'assets', 'prices.js'), PR.clientJs());
  const ruleFile = path.join(__dirname, '..', 'functions', 'api', 'price-rule.js'), ruleSrc = PR.serverJs();
  if (!fs.existsSync(ruleFile) || fs.readFileSync(ruleFile, 'utf8') !== ruleSrc) fs.writeFileSync(ruleFile, ruleSrc);
}
// link preview cards, one per industry (scripts/og-cards.cjs); kept outside assets so they are not copied to www
fs.cpSync(path.join(__dirname, 'assets', 'og'), path.join(OUT, 'og'), { recursive: true });
fs.cpSync(path.join(__dirname, 'assets', 'bi'), path.join(OUT, 'assets', 'bi'), { recursive: true });
// style clips for the finder's "Watch the styles" (scripts/style-videos.cjs); split.js takes them to www, the demo does not need them
if (fs.existsSync(path.join(__dirname, 'assets', 'sv'))) fs.cpSync(path.join(__dirname, 'assets', 'sv'), path.join(OUT, 'assets', 'sv'), { recursive: true });
if (fs.existsSync(path.join(__dirname, 'ph'))) fs.cpSync(path.join(__dirname, 'ph'), path.join(OUT, 'ph'), { recursive: true });
console.log(`built ${Object.keys(ready).length} industries, ${n} pages, ${extra.length} extra pages`);
console.log(`clean URLs: rewrote links in ${cleanSite(OUT)} pages`);
// Selling pages go to www.theharsmitventures.com/websites (dist-www); the demo site keeps the samples (dist).
const SP = require('./split.js')(OUT, path.join(__dirname, '..', 'dist-www'));
console.log(`split: ${SP.moved} pages for www, ${SP.kept} pages stay on the demo site`);
// The default prices for the main website's admin (Website prices): www.theharsmitventures.com/websites/prices.json.
fs.writeFileSync(path.join(__dirname, '..', 'dist-www', 'websites', 'prices.json'), JSON.stringify(require('./prices.js').file(), null, 1) + '\n');
fs.rmSync(path.join(OUT, 'assets', 'sv'), { recursive: true, force: true });
// Cache busting: add ?v=<content hash> to every local CSS and JS link, so browsers and the CDN never serve an old
// stylesheet with new HTML after a release (21 Dec 2026: an old hub.css made the price box overflow on www).
{
  const crypto = require('crypto'), hashes = new Map();
  const hashOf = f => { if (!hashes.has(f)) hashes.set(f, fs.existsSync(f) ? crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8) : ''); return hashes.get(f); };
  const roots = [OUT, path.join(__dirname, '..', 'dist-www')];
  let bumped = 0;
  const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.html')) bust(f); } };
  const bust = (file) => {
    const root = roots.find(r => file.startsWith(r + path.sep));
    const html = fs.readFileSync(file, 'utf8');
    const out = html.replace(/(href|src)="((?:\/|\.\.?\/)[^"?#]*?assets\/[^"?#]+\.(?:css|js))"/g, (m, attr, url) => {
      const f = url.startsWith('/') ? path.join(root, url) : path.resolve(path.dirname(file), url);
      const h = hashOf(f);
      return h ? `${attr}="${url}?v=${h}"` : m;
    });
    if (out !== html) { fs.writeFileSync(file, out); bumped++; }
  };
  roots.forEach(r => fs.existsSync(r) && walk(r));
  console.log(`cache busting: versioned asset links in ${bumped} pages`);
}
// llms.txt for answer engines, copied to the main website with the rest of dist-www (www.theharsmitventures.com/websites/llms.txt)
{
  const WS = require('./websites-seo.js'), rows = require('./pages/seo.js').summary;
  fs.writeFileSync(path.join(__dirname, '..', 'dist-www', 'websites', 'llms.txt'), WS.llms(D, require('./chrome.js').LANGS.filter(l => l.code !== 'en'), rows));
  // llms-full.txt: the website cost answer for every industry (www.theharsmitventures.com/websites/llms-full.txt)
  fs.writeFileSync(path.join(__dirname, '..', 'dist-www', 'websites', 'llms-full.txt'), WS.llmsFull(D, rows));
}
// llms.txt for answer engines: what the demo site is and how to browse it. Served at demo.theharsmitventures.com/llms.txt.
{
  const WWW = 'https://www.theharsmitventures.com', DEMO = D.site.replace(/\/$/, '');
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const from = Math.min(...D.plans.map(p => p.price)), groups = [...new Set(D.industries.map(x => x.group))];
  const lv = Object.entries(D.levels).map(([k, L]) => `- ${L.name} (${DEMO}/<industry>/${LVURL[k]}): ${L.pages.toLowerCase()}. ${L.blurb}`).join('\n');
  const inds = groups.map(g => `### ${g}\n` + D.industries.filter(x => x.group === g && ready[x.slug]).map(x => `- [${x.name}](${DEMO}/${x.slug}/${LVURL.basic}): sample brand ${ready[x.slug].brand}, ${ready[x.slug].city}`).join('\n')).join('\n\n');
  fs.writeFileSync(path.join(OUT, 'llms.txt'), `# THV sample websites (demo site)

> demo.theharsmitventures.com shows working sample websites built by The Harsmit Ventures (THV), Ahmedabad, Gujarat, India. Every business on this site is made up: names, addresses, reviews and prices on the samples are examples, not real businesses. Real plans, prices and quotes are on ${WWW}/websites.

## How to browse
- Each industry has three sample levels. Open ${DEMO}/<industry>/essential, /growth or /enterprise.
- Each sample can be switched between ${D.styles.length} design styles (${D.styles.map(x => x.name).join(', ')}) with the bar at the top. The pages and features stay the same in every style.
- "Make it mine" in that bar shows the sample with the visitor's own business name, logo, colours and one of ${require('./websites-seo.js').fonts().length} fonts. It is kept only in the visitor's browser and never uploaded.

## Sample levels
${lv}

## Other demos
- [CRM demo](${DEMO}/crm): an enquiry pipeline with stages and follow-ups.
- [Mobile app demo](${DEMO}/apps): a website as an Android and iOS app.
- [WhatsApp demo](${DEMO}/whatsapp): catalogue, auto-replies and order updates.
- [Owner dashboard demo](${DEMO}/dashboard): visitors, enquiries and calls on one screen.

## Prices and quotes (on the main website)
- [Plans and prices](${WWW}/websites/pricing): fixed prices from ${inr(from)} plus 18% GST.
- [Sample websites and how we build](${WWW}/websites)
- [Websites by industry](${WWW}/websites/industries)

## Industries with sample websites
${inds}

## Contact
- Phone and WhatsApp: ${D.thvPhone}
- Email: ${D.thvEmail}
- Website: ${WWW}
`);
}
