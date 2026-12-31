// The two main pages of the site:
//   home    (/)        finder with live preview, the three sample levels per industry, why a website, a short price summary
//   pricing (/pricing) plans, bundles, yearly costs, quote builder, instant proposal PDF, timeline, payment terms, FAQ
// Every price comes from data.js. Links are written root-absolute; build.js turns them into clean URLs.
module.exports = function hubPages(ctx, ready) {
  const { D, esc, waLink, LV, STY, LEGAL } = ctx;
  const C = require('./chrome.js');
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  // US dollar prices (src/usd.js): m() writes a price that the ₹ / $ switch can change; keys match data.js overrides.
  const U = require('./usd.js'), m = U.m, ux = U.price;
  const site = D.site.replace(/\/$/, '');
  const groups = [...new Set(D.industries.map(i => i.group))];
  const list = D.industries.filter(x => ready[x.slug]);
  const first = ready.appliances ? 'appliances' : list[0].slug;
  // style quiz, before and after slider, style clips (src/finder-appeal.js)
  const AP = require('./finder-appeal.js')({ D, esc, list, ready });
  // Design styles and their price tiers (data.js). While D.styleTiers.approved is false no style amount is shown anywhere.
  const STYS = D.styles, TIERS = D.styleTiers, tierKeys = [...new Set(STYS.map(x => x.tier))];
  const readyGroups = groups.filter(g => list.some(i => i.group === g));
  const styleNote = Object.fromEntries(STYS.map(x => [x.key, x.note]));   // still used by the prices page below
  const planFor = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
  const defaultPlan = 'starterplus';
  const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
  const dom = AD.domain[4];
  const fromSmall = Math.min(...small.map(p => p.price)), fromBig = Math.min(...big.map(p => p.price)), fromKit = Math.min(...D.kits.map(k => k.price));
  // the same "from" prices in dollars, from each item's own USD price
  const uSmall = Math.min(...small.map(p => ux(p.price, 'plan.' + p.key))), uBig = Math.min(...big.map(p => ux(p.price, 'plan.' + p.key))), uKit = Math.min(...D.kits.map(k => ux(k.price, 'kit.' + k.key)));
  // pk: the price names for the owner's saved changes (src/prices.js); "min:" = the lowest of them.
  const minPk = (arr, pre) => 'min:' + arr.map(x => pre + x.key).join(',');
  const mSmall = m(fromSmall, uSmall, minPk(small, 'plan.')), mBig = m(fromBig, uBig, minPk(big, 'plan.')), mKit = m(fromKit, uKit, minPk(D.kits, 'kit.'));
  const addonPk = (k, plan) => AD[k][4] === 'plan' ? 'plan.' + plan + '.' + k : 'addon.' + k;
  const kitWorthPk = k => ['plan.' + k.plan, ...k.adds.map(a => addonPk(a, k.plan))].join('+');
  const addonAmt = (k, plan) => { const a = AD[k]; return a[4] === 'plan' ? P[plan][k] : a[4]; };
  const addonUsd = (k, plan) => { const a = AD[k]; return a[4] === 'plan' ? ux(P[plan][k], 'plan.' + plan + '.' + k) : ux(a[4], 'addon.' + k); };
  const kitWorthUsd = k => ux(P[k.plan].price, 'plan.' + k.plan) + k.adds.reduce((t, a) => t + addonUsd(a, k.plan), 0);
  const kitWorth = k => P[k.plan].price + k.adds.reduce((t, a) => t + addonAmt(a, k.plan), 0);
  const demoHref = d => d === 'chat' ? '/clinic/enterprise/index.html#chat' : '/' + d;
  const ext = 'target="_blank" rel="noopener"';

  const head = (title, desc, canonical, extra = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${canonical}">${C.alternates(site)}
${require('./og.js').ogTags(esc, { title, desc, url: canonical })}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="/assets/hub.css">${extra}<script>(function(){try{var t=localStorage.getItem("thvTheme");document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){}})()</script><script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script><script defer src="/_vercel/insights/script.js"></script></head>`;
  const header = active => C.header({ active, talkHref: waLink('Hi THV, I want a website for my business.') });

  // ================= HOME =================
  const opts = sel => readyGroups.map(g => `<optgroup label="${esc(g)}">${list.filter(i => i.group === g).map(i => `<option value="${i.slug}" data-sub="${esc(i.sub || 'Other')}"${i.slug === sel ? ' selected' : ''}>${esc(i.name)}</option>`).join('')}</optgroup>`).join('');

  const LU0 = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  const panels = list.map(x => {
    const I = ready[x.slug];
    return `<section class="panel" id="${x.slug}" data-name="${esc(x.name)}" data-group="${esc(x.group)}"${x.slug === first ? '' : ' hidden'}>
<div class="ph"><div><p class="eyb"><i class="bi ${I.icon}"></i>${esc(x.group)}</p><h2>${esc(x.name)}</h2><p>Sample brand: <b>${esc(I.brand)}</b>, ${esc(I.city)}. Open any level and click around like a real website.</p><p class="phl"><a href="/websites/${x.slug}">Pages, features and prices for a ${esc(x.name)} website <i class="bi bi-arrow-right" aria-hidden="true"></i></a><a href="/websites">All ${list.length} industries</a></p></div></div>
<div class="lvgrid">${LV.map(l => { const L = D.levels[l], pl = P[planFor[l]]; return `<article class="lv" data-lv="${l}"><div class="shot"><div class="tb3"><i></i><i></i><i></i><span>${esc(I.short.toLowerCase().replace(/[^a-z]/g, ''))}.in</span></div><div class="vp" data-w="1280" data-h="800" data-src="/${x.slug}/${l}"></div></div><div class="lvb"><p class="tag">Your pick</p><h3>${L.name}</h3><p class="pr">${m(pl.price, 'plan.' + pl.key)} <small>${U.tax('+ GST', 'i')}</small></p><p class="pg">${L.pages}</p><p>${L.blurb}</p><ul>${L.features.map(f => `<li><i class="bi bi-check2"></i>${f}</li>`).join('')}</ul>${l === 'basic' ? `<p class="mini"><i class="bi bi-info-circle"></i> Starter plans from ${mSmall} use this design with fewer pages.</p>` : ''}
<div class="lvbtn"><a class="hb pri" data-mine data-mi="${x.slug}" data-ml="${l}" href="/make-it-mine?i=${x.slug}&amp;l=${LU0[l]}"><i class="bi bi-stars"></i> Make it mine</a><a class="hb ghost" href="/pricing?plan=${planFor[l]}&amp;i=${x.slug}#quote">Choose ${L.name}</a><a class="lvas" data-open="${l}" href="/${x.slug}/${l}">Open the sample as it is <i class="bi bi-box-arrow-up-right"></i></a></div></div></article>`; }).join('')}</div></section>`;
  }).join('');

  const realWork = (D.realWork || []).length ? `<section class="real" id="work"><div class="w"><h2>Websites we have built</h2><div class="rwg">${D.realWork.map(r => `<a class="rw" href="${esc(r.url)}" ${ext}>${r.image ? `<img src="${esc(r.image)}" alt="${esc(r.name)} website" loading="lazy">` : ''}<b>${esc(r.name)}</b><span>${esc(r.industry)}${r.city ? ', ' + esc(r.city) : ''}</span>${r.quote ? `<q>${esc(r.quote)}</q>` : ''}</a>`).join('')}</div></div></section>` : '';
  const videos = (D.videos || []).length ? `<section class="vids" id="videos"><div class="w"><h2>Watch in 60 seconds</h2><div class="vg">${D.videos.map(v => /youtube|youtu\.be/.test(v.src) ? `<figure><iframe src="${esc(v.src)}" title="${esc(v.title)}" loading="lazy" allowfullscreen></iframe><figcaption>${esc(v.title)}</figcaption></figure>` : `<figure><video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ''} controls preload="none" playsinline></video><figcaption>${esc(v.title)}</figcaption></figure>`).join('')}</div></div></section>` : '';

  // Why a website: the case for being online, then a growth path. Words only, no figures that could read as promises.
  const benefits = [
    ['bi-search', 'Found on Google and Maps', 'Show up when people near you search for what you sell, with your number, timings and directions.'],
    ['bi-clock-history', 'Open 24 hours, every day', 'Your website answers questions, shows your work and takes enquiries even after you close.'],
    ['bi-patch-check', 'Trust before the first call', 'Real photos, reviews, certificates and a proper address tell customers you are genuine.'],
    ['bi-whatsapp', 'Enquiries straight to WhatsApp', 'One tap to call or message you, with the service they want already typed in.'],
    ['bi-shop', 'Your own space, not a directory', 'On listing sites you sit next to every competitor. On your website, customers see only you.'],
    ['bi-tags', 'Fewer time-wasting calls', 'Prices, menus, timings and answers to common questions, before the phone rings.'],
    ['bi-geo-alt', 'Reach beyond your street', 'Get noticed in new areas and cities, and take bookings or orders online when you are ready.'],
    ['bi-briefcase', 'Ready for bigger clients', 'Companies, banks, tenders and partners look at your website before they do business with you.']
  ];
  const journey = [
    ['bi-phone', 'They search', 'On Google or Maps: "AC repair near me", "clinic open now", "best cake shop in my area".'],
    ['bi-layout-text-window', 'They compare', 'Photos, prices, reviews and how professional each business looks. One without a website is easy to skip.'],
    ['bi-chat-dots', 'They contact one', 'A tap to call or WhatsApp. The business that made it easiest usually gets the enquiry.']
  ];
  const grow = [
    ['bi-window', 'Website', 'Your home online: services, photos, prices and contact.', '/pricing', 'See plans'],
    ['bi-google', 'Google profile and reviews', 'Appear on Maps and collect reviews from happy customers.', '/pricing#addons', 'See add-ons'],
    ['bi-whatsapp', 'WhatsApp catalogue and replies', 'Share products in WhatsApp and send updates automatically.', '/whatsapp', 'See the demo'],
    ['bi-calendar-check', 'Bookings and online shop', 'Take appointments, table bookings or orders with payment.', '/pricing#addons', 'See add-ons'],
    ['bi-kanban', 'CRM and owner dashboard', 'Track every enquiry to a sale and see your numbers on one screen.', '/crm', 'See the demo'],
    ['bi-phone-vibrate', 'Your own mobile app', 'Your website as an Android and iOS app with notifications.', '/apps', 'See the demo']
  ];
  const why = `<section class="why" id="why"><div class="w">
<div class="whyh"><p class="kick2">Why a website</p><h2>Your customers are already online. Your business should be too.</h2><p class="lead">Before they call anyone, most customers search on their phone, look at a few businesses and pick the one that looks trustworthy. A good website makes sure that one is you, even when your shop is closed.</p></div>
<ol class="journey">${journey.map(([ic, t, d], i) => `<li><span class="jn">${i + 1}</span><i class="bi ${ic}" aria-hidden="true"></i><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
<p class="jnote"><i class="bi bi-lightbulb" aria-hidden="true"></i> If you are not there when they compare, you are not part of the choice.</p>
<div class="bgrid">${benefits.map(([ic, t, d]) => `<article class="ben"><i class="bi ${ic}" aria-hidden="true"></i><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
<div class="gmock"><div><h3>How customers find you on Google</h3><p>An illustration of a search like <b>ac repair near me</b>, before and after you have a website and a Google Business Profile.</p></div>
<div class="gg"><div class="gcard before"><p class="gtag">Before</p><div class="gbar"><i class="bi bi-search"></i><span>ac repair near me</span></div><div class="gres"><p class="gurl">local-business-directory.example</p><p class="gt">Top 10 AC repair services near you</p><p class="gd">A list page where you share space with every competitor.</p></div><div class="gres"><p class="gurl">competitor-one.example</p><p class="gt">A competitor's website</p><p class="gd">Their prices, photos and WhatsApp button. The customer calls them.</p></div><p class="gmiss"><i class="bi bi-eye-slash"></i> Your business is not on the page</p></div>
<div class="gcard after"><p class="gtag">After</p><div class="gbar"><i class="bi bi-search"></i><span>ac repair near me</span></div><div class="gmap"><span class="pin"><i class="bi bi-geo-alt-fill"></i></span><div><b>Your business name</b><span>Open now · Directions · Call · Website</span></div></div><div class="gres you"><p class="gurl">yourbusiness.in</p><p class="gt">Your business · AC repair and service</p><p class="gd">Your services, prices, photos and a WhatsApp button, on every phone.</p><p class="gsl"><span>Services</span><span>Prices</span><span>Contact</span><span>Book now</span></p></div></div></div>
<p class="rnote">Illustration only. Search positions depend on many things, including competition and your Google reviews, and are not guaranteed.</p></div>
<div class="growh"><h3>Start with a website. Add more as you grow.</h3><p>Most businesses begin with a website, then add one step at a time when they are ready. We can do every step for you.</p></div>
<ol class="grow">${grow.map(([ic, t, d, h, l], i) => `<li><span class="gs">Step ${i + 1}</span><i class="bi ${ic}" aria-hidden="true"></i><h4>${t}</h4><p>${d}</p><a href="${h}">${l} <i class="bi bi-arrow-right"></i></a></li>`).join('')}</ol>
<p class="rnote">Benefits are examples of what a website makes possible. Results depend on your market, competition and how quickly you reply to enquiries.</p>
<div class="whycta"><a class="hb pri" href="#samples">Find a sample for your business <i class="bi bi-arrow-up"></i></a><a class="hb line" href="/pricing">See prices</a></div>
</div></section>`;

  // Not generated: what every website gets, the difference from a typical generated page, and how we build.
  // Say only what is true of the result and the people. No promises about results or rankings.
  const proof = [
    ['bi-file-earmark-text', 'No filler text', 'Every line is about your business, your services and your city.'],
    ['bi-camera', 'No fake photos', 'Your own photos or real licensed photography. Never AI-made faces or products.'],
    ['bi-tools', 'Built by hand', 'Not a drag-and-drop template, so it is fast and clean.'],
    ['bi-phone', 'Checked by a person', 'On every screen, from a small phone to a TV, before it goes live.'],
    ['bi-people', 'A real team you can call', 'You talk to THV, not a chatbot.']
  ];
  const made = `<section class="made" id="not-generated" aria-labelledby="made-h"><div class="w"><div class="madeh"><p class="kick2">What you will never get from us: filler, fake photos or a chatbot</p><h2 id="made-h">What you get</h2></div>
<ul class="mgrid">${proof.map(([ic, t, d]) => `<li><i class="bi ${ic}" aria-hidden="true"></i><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></div></section>`;
  const S = ready.lifts || ready.clinic || ready[first];
  const sJob = (S.jobs || []).find(j => /Rs\s?[\d,]+/.test(j[2] || ''));
  const sPhoto = require('fs').existsSync(require('path').join(__dirname, 'ph', S.slug, '1.webp'));
  const versus = `<section class="vs" id="difference" aria-labelledby="vs-h"><div class="w"><div class="madeh"><p class="kick2">See the difference</p><h2 id="vs-h">A typical generated website, next to a THV website</h2><p class="lead">Two home pages, side by side. One could belong to any business. The other could only belong to one.</p></div>
<div class="vsg">
<figure class="vsc gen"><figcaption class="vsl"><i class="bi bi-copy" aria-hidden="true"></i> A typical generated website</figcaption>
<div class="vsm" aria-hidden="true"><div class="tb3"><i></i><i></i><i></i><span>yourbusiness.example</span></div><div class="vsb"><p class="vsh">We are committed to excellence</p><p>We provide innovative solutions tailored to your unique needs. Our dedicated team delivers quality you can trust, every time.</p><div class="vsimg"><i class="bi bi-image"></i><span>Stock photo goes here</span></div><div class="vst"><span>Quality</span><span>Innovation</span><span>Excellence</span></div></div></div>
<ul class="vsn"><li><i class="bi bi-dash-circle" aria-hidden="true"></i>Could be any business, in any city</li><li><i class="bi bi-dash-circle" aria-hidden="true"></i>No real services, prices or address</li><li><i class="bi bi-dash-circle" aria-hidden="true"></i>A photo of people who are not you</li></ul></figure>
<figure class="vsc thv"><figcaption class="vsl"><i class="bi bi-person-check" aria-hidden="true"></i> A THV website <span class="vstag">Sample</span></figcaption>
<div class="vsm"><div class="tb3"><i></i><i></i><i></i><span>${esc(S.short.toLowerCase().replace(/[^a-z]/g, ''))}.in</span></div><div class="vsb">${sPhoto ? `<img src="/ph/${S.slug}/1-s.webp" alt="Photo on the ${esc(S.brand)} sample website" width="560" height="373" loading="lazy" decoding="async">` : ''}<p class="vsh">${esc(S.brand)}</p><p class="vscity"><i class="bi bi-geo-alt" aria-hidden="true"></i> ${esc(S.city)}</p><p>${esc(S.tagline)}.</p>
<ul class="vss">${S.services.slice(0, 3).map(x => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul>${sJob ? `<p class="vsp"><span>${esc(sJob[0])} <small>(sample price)</small></span><b>${esc(sJob[2].replace(/Rs\.?\s?/g, '₹'))}</b></p>` : ''}</div></div>
<ul class="vsn yes"><li><i class="bi bi-check2-circle" aria-hidden="true"></i>Its own services, named and explained</li><li><i class="bi bi-check2-circle" aria-hidden="true"></i>${sJob ? 'A clear price and the city it serves' : 'The city it serves and how to reach it'}</li><li><i class="bi bi-check2-circle" aria-hidden="true"></i>Photos that match the business</li></ul>
<a class="hb pri" href="/${S.slug}/growth">Open the ${esc(S.brand)} sample <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a></figure>
</div>
<p class="rnote">Illustration only. The left side is a made-up page, not any real website. ${esc(S.brand)} is a made-up business used for our sample websites; its prices are examples.</p></div></section>`;
  const how = [
    ['bi-ear', 'We listen to your business', 'A call about your services, customers, prices and city.'],
    ['bi-pencil', 'We write your words', 'Clear, simple text from what you tell us, checked with you.'],
    ['bi-brush', 'We design and build', 'By hand, around your own photos, colours and brand.'],
    ['bi-display', 'We check on every screen', 'Small phones, tablets, laptops and big TVs, one by one.'],
    ['bi-hand-thumbs-up', 'You approve before it goes live', 'You see the whole website first and ask for changes.']
  ];
  const build = `<section class="mhow" id="how-we-build" aria-labelledby="mhow-h"><div class="w"><div class="madeh"><p class="kick2">People, not a generator</p><h2 id="mhow-h">How we build your website</h2></div>
<ol class="mstep">${how.map(([ic, t, d], i) => `<li><span class="msn">${i + 1}</span><i class="bi ${ic}" aria-hidden="true"></i><h3>${t}.</h3><p>${d}</p></li>`).join('')}</ol></div></section>`;

  const teaser = `<section class="ptz" id="prices"><div class="w">
<div class="ptzh"><div><p class="kick">Fixed prices</p><h2>Clear prices, shown upfront</h2><p>Every customer pays the same.${U.only('inr', ' GST is shown on every price.')}${U.only('usd', ' Prices for clients outside India are in US dollars.')} Pick what you need and get your proposal instantly.</p></div><div class="ptzr">${U.sw()}<a class="hb gold" href="/pricing">See all prices <i class="bi bi-arrow-right"></i></a></div></div>
<div class="ptzc"><a class="ptzi" href="/pricing#plans"><small>Small business plans</small><b>from ${mSmall}</b><span>Up to 12 pages · live in 7 to 10 working days</span></a><a class="ptzi" href="/pricing?group=business#plans"><small>Business plans</small><b>from ${mBig}</b><span>20 to 80+ pages · custom design</span></a><a class="ptzi" href="/pricing#bundles"><small>Bundles</small><b>from ${mKit}</b><span>A website plus the add-ons you need, for one price</span></a></div>
<p class="ptzn">${U.tax('All prices plus 18% GST.', 's')} Hosting, domain and add-ons are priced separately on the prices page.</p>
</div></section>`;

  // ===== "What do I get at each level?": the same industry and style at Essential, Growth and Enterprise =====
  // Owner feedback (31 Dec 2026): visitors could not see the difference between the levels. Every row is taken from the
  // level lists in data.js (D.levels, D.shopLevels and the free owner dashboard add-on); a tick is a thing the level gives.
  const LOFP = { essential: 'basic', growth: 'mid', enterprise: 'enterprise' };
  const dashLv = LOFP[(AD.dash && AD.dash[6] && AD.dash[6].free) || 'growth'] || 'mid';
  const pagesRow = { t: 'Pages', v: LV.map(l => D.levels[l].pages.replace(/ pages$/i, '')) };
  const designRow = { t: 'Design', v: ['Clean and simple', 'Richer, illustrated', 'Premium, animated'] };
  const SVC = [
    { t: 'Home, about, services and contact pages', v: [1, 1, 1], s: 'home, about, services and contact pages' },
    { t: 'Enquiry form, WhatsApp and tap-to-call', v: [1, 1, 1], s: 'an enquiry form, WhatsApp and tap-to-call' },
    { t: 'Google Maps, Google setup and analytics', v: [1, 1, 1], s: 'Google Maps, Google setup and analytics' },
    { t: 'Works on every phone', v: [1, 1, 1], s: 'a design that works on every phone' },
    { t: 'Scroll animation and count-up numbers', v: [0, 1, 1], s: 'scroll animation' },
    { t: 'Photo gallery', v: [0, 1, 1], s: 'a photo gallery' },
    { t: 'Customer reviews', v: [0, 1, 1], s: 'customer reviews' },
    { t: 'Enquiry section with a map', v: [0, 1, 1], s: 'an enquiry section with a map' },
    { t: 'FAQ and blog', v: [0, 1, 1], s: 'FAQ and blog pages' },
    { t: 'Industry or product pages', v: [0, 1, 1], s: 'industry or product pages' },
    { t: 'Careers or offers page', v: [0, 1, 'With job openings'], s: 'a careers or offers page' },
    { t: 'Full-screen moving photo hero', v: [0, 0, 1], s: 'a full-screen moving photo hero' },
    { t: 'Catalogue with filters', v: [0, 0, 1], s: 'a catalogue with filters' },
    { t: 'Sample quote calculator', v: [0, 0, 1], s: 'a sample quote calculator', calc: 1 },
    { t: 'Printable brochure', v: [0, 0, 1], s: 'a printable brochure' },
    { t: 'Client logo strip and review carousel', v: [0, 0, 1], s: 'a client logo strip' },
    { t: 'Case studies', v: [0, 0, 1], s: 'case studies' },
    { t: 'Branch locations and area pages', v: [0, 0, 1], s: 'branch locations and a page for each area you serve' }
  ];
  const SHOPR = [
    { t: 'Home, about and contact pages', v: [1, 1, 1], s: 'home, about and contact pages' },
    { t: 'Featured categories and products with prices', v: [1, 1, 1], s: 'featured categories and products with prices' },
    { t: 'Order on WhatsApp on every product', v: [1, 1, 1], s: 'an Order on WhatsApp button on every product' },
    { t: 'Google Maps, Google setup and analytics', v: [1, 1, 1], s: 'Google Maps, Google setup and analytics' },
    { t: 'Works on every phone', v: [1, 1, 1], s: 'a design that works on every phone' },
    { t: 'Shop page with category filter and sort', v: [0, 1, 1], s: 'a shop page with filter and sort' },
    { t: 'Product quick view and demo cart', v: [0, 1, 1], s: 'product quick view and a demo cart' },
    { t: 'Offers banner, reviews and photo gallery', v: [0, 1, 1], s: 'an offers banner, reviews and a photo gallery' },
    { t: 'FAQ on shipping, returns and cash on delivery', v: [0, 1, 1], s: 'shipping and returns FAQ' },
    { t: 'Blog and scroll animation', v: [0, 1, 1], s: 'a blog and scroll animation' },
    { t: 'Product search, wishlist and recently viewed', v: [0, 0, 1], s: 'product search, wishlist and recently viewed' },
    { t: 'Checkout demo with coupon and delivery estimate', v: [0, 0, 1], s: 'a checkout demo' },
    { t: 'Bulk and gifting enquiry form', v: [0, 0, 1], s: 'a bulk and gifting enquiry form' },
    { t: 'Full-screen moving photo hero', v: [0, 0, 1], s: 'a full-screen moving photo hero' },
    { t: 'Case studies, locations and printable brochure', v: [0, 0, 1], s: 'case studies, locations and a printable brochure' }
  ];
  const EXTRA = [
    { t: 'Owner dashboard', v: LV.map(l => LV.indexOf(l) >= LV.indexOf(dashLv) ? 'Free' : 'Add-on') },
    { t: 'Chat assistant', v: ['Add-on', 'Add-on', 'Add-on, demo in sample'] },
    { t: 'Language switch', v: ['Add-on', 'Add-on', 'Add-on, demo in sample'] }
  ];
  const firstOn = r => r.v.findIndex(Boolean);
  const cell = (r, i) => {
    const x = r.v[i], isNew = i > 0 && i === firstOn(r) && r.v[0] === 0 ? '<span class="lvnew">New</span>' : '';
    if (x === 1) return `<td data-c="${LV[i]}"><i class="bi bi-check-circle-fill lvy" aria-hidden="true"></i><span class="vh">Included</span>${isNew}</td>`;
    if (!x) return `<td data-c="${LV[i]}"><i class="bi bi-dash lvn" aria-hidden="true"></i><span class="vh">Not included</span></td>`;
    return `<td data-c="${LV[i]}"><span class="lvtx">${esc(x)}</span>${isNew}</td>`;
  };
  const row = r => `<tr${r.calc ? ' data-calc' : ''}><th scope="row">${esc(r.t)}</th>${LV.map((l, i) => cell(r, i)).join('')}</tr>`;
  const grp = (t, rows) => rows.length ? `<tr class="lvg"><th colspan="4" scope="colgroup">${t}</th></tr>${rows.map(row).join('')}` : '';
  const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const lvTable = (rows, kind) => {
    const every = rows.filter(r => r.v[0]), inMid = rows.filter(r => !r.v[0] && r.v[1]), inEnt = rows.filter(r => !r.v[0] && !r.v[1] && r.v[2]);
    return `<table class="lvt" data-lvt="${kind}"${kind === 'shop' ? ' hidden' : ''}><caption class="vh">What each level includes</caption><thead><tr><th scope="col">What you get</th>${LV.map(l => `<th scope="col" data-c="${l}">${D.levels[l].name}</th>`).join('')}</tr></thead>
<tbody>${grp('The basics', [pagesRow, designRow])}${grp('In every level', every)}${grp('<span class="lvnew">New in Growth</span>', inMid)}${grp('<span class="lvnew e">New in Enterprise</span>', inEnt)}${grp('Extras', EXTRA)}</tbody></table>`;
  };
  const lvSum = (rows, kind) => {
    const S = r => r.s, every = rows.filter(r => r.v[0]).map(S), inMid = rows.filter(r => !r.v[0] && r.v[1]).map(S), inEnt = rows.filter(r => !r.v[0] && !r.v[1] && r.v[2]).map(S);
    const no = inMid.slice(0, 3);
    return `<div class="lvsum" data-lvsum="${kind}"${kind === 'svc' ? '' : ' hidden'}>
<p data-c="basic"><b>${D.levels.basic.name}:</b> you get a clean, fast website (${D.levels.basic.pages.toLowerCase()}) with ${join(every)} only. No ${join(no.map(x => x.replace(/^(a|an) /, ''))).replace(/ and ([^,]+)$/, ' or $1')}.</p>
<p data-c="mid"><b>${D.levels.mid.name}:</b> everything in ${D.levels.basic.name}, plus ${join(inMid)}. ${D.levels.mid.pages}.</p>
<p data-c="enterprise"><b>${D.levels.enterprise.name}:</b> everything in ${D.levels.mid.name}, plus ${join(inEnt)}. ${D.levels.enterprise.pages}.</p></div>`;
  };
  const SVCNC = SVC.filter(r => !r.calc);
  const lvCards = LV.map(l => {
    const L = D.levels[l], pl = P[planFor[l]], call = (x, kind) => `<ul class="lvcx" data-lvcx="${kind}"${kind === 'shop' ? ' hidden' : ''}>${x.sample.slice(0, 3).map(t => `<li><i class="bi bi-arrow-right-short" aria-hidden="true"></i>${esc(t)}</li>`).join('')}</ul>`;
    return `<article class="lvcc" data-lvc="${l}"><p class="tag">Your pick</p><div class="shot"><div class="tb3"><i></i><i></i><i></i><span data-lvcurl>${esc(L.name.toLowerCase())}</span></div><div class="vp" data-w="1280" data-h="800" data-lvthumb="${l}"></div></div>
<div class="lvcb"><h3>${L.name}</h3><p class="pr">${m(pl.price, 'plan.' + pl.key)} <small>${U.tax('+ GST', 'i')}</small></p><p class="pg">${L.pages}</p><p class="lvxs" data-lvx="${l}"></p>${call(L, 'svc')}${call(D.shopLevels[l] || L, 'shop')}
<div class="lvcbtn"><button type="button" class="hb ghost" data-lvpick="${l}" aria-pressed="false">Show ${L.name} in the preview</button><a class="lvas" data-lvcopen="${l}" href="/${first}/${LU0[l]}">Open this sample <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a></div></div></article>`;
  }).join('');
  const compare = `<section class="lvc" id="compare-levels" aria-labelledby="lvc-h"><div class="w">
<div class="lvch"><div><p class="kick2">What do I get at each level?</p><h2 id="lvc-h">Essential, Growth or Enterprise for a <span data-lvcind>${esc((list.find(x => x.slug === first) || list[0]).name)}</span> website</h2><p class="lead">The same industry in the same <b data-lvcsty>${esc(STYS[0].name)}</b> style, at three levels. Here is exactly what changes as you go up.</p></div>${U.sw()}</div>
<div class="lvcv" data-lvcards>${lvCards}</div>
${lvSum(SVC, 'svc')}${lvSum(SVCNC, 'svcnc')}${lvSum(SHOPR, 'shop')}
<div class="lvtw" data-lvon="mid">${lvTable(SVC, 'svc')}${lvTable(SHOPR, 'shop')}</div>
<p class="rnote">Prices are fixed${U.tax(' and plus 18% GST', 'i')}, for the website only (hosting, domain and add-ons are separate). The level sets the pages and features; the design style sets the look. Starter plans from ${mSmall} use the ${D.levels.basic.name} design with fewer pages. Samples use made-up businesses.</p>
</div></section>`;

  // Data the finder script needs, all from data.js and the ready industries.
  const HJ = o => JSON.stringify(o).replace(/</g, '\\u003c');
  const STJ = Object.fromEntries(STYS.map(x => [x.key, { name: x.name, note: x.note, tier: x.tier }]));
  const TJ = Object.fromEntries(tierKeys.map(t => [t, { name: (TIERS[t] || {}).name || t, blurb: (TIERS[t] || {}).blurb || '', x: (TIERS[t] || {}).extra || {}, u: Object.fromEntries(Object.entries((TIERS[t] || {}).extra || {}).map(([k, v]) => [k, ux(v, 'style.' + t + '.' + k)])) }]));
  const homeData = { br: Object.fromEntries(list.map(x => [x.slug, ready[x.slug].brand])), shop: list.filter(x => ready[x.slug].shop).map(x => x.slug), nocalc: D.noPriceEstimate || [], approved: !!TIERS.approved, tiers: TJ, lvn: Object.fromEntries(LV.map(l => [l, D.levels[l].name])) };
  const homeScript = `<script>window.THV_STYLES=${HJ(STJ)}</script><script src="/assets/mine.js"></script><script>{
document.querySelectorAll('.mqp').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.closest('.marq').classList.toggle('paused',on);b.setAttribute('aria-label',on?'Play the moving list':'Pause the moving list');b.innerHTML='<i class="bi bi-'+(on?'play':'pause')+'-fill" aria-hidden="true"></i>'}));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Old links to sections that moved to /pricing still land in the right place.
const MOVED={'#quote':'#quote','#pricing':'','#kits':'#bundles','#details':'#details'};if(location.hash in MOVED)location.replace('/pricing'+MOVED[location.hash]);if(location.hash==='#roi')history.replaceState(null,'','#why');
const HD=${HJ(homeData)},STY=window.THV_STYLES||{},M=window.THVMine;
// The owner's saved design charges (assets/prices.js): thv:prices comes before thv:cur, which redraws the notes.
function livePrices(){const T=window.THVPRICES;if(!T||!T.eff)return;for(const t in HD.tiers){const D=HD.tiers[t];D.ok=D.ok||{};for(const p in D.x){const e=T.eff['style.'+t+'.'+p];if(e){D.x[p]=e.inr;D.u[p]=e.usd;D.ok[p]=e.approved}}}}
livePrices();document.addEventListener('thv:prices',livePrices);
const cat=$('[data-cat]'),sub=$('[data-sub]'),ind=$('[data-ind]'),sty=$('[data-sty]'),lvl=$('[data-lvl]'),go=$('[data-go]'),LU={basic:'essential',mid:'growth',enterprise:'enterprise'};
const all=$$('[data-ind] option').map(o=>({v:o.value,t:o.textContent,g:o.parentNode.label,s:o.dataset.sub||'Other'}));
let cur=ind.value;
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const cnt=f=>all.filter(f).length;
// Category, then sub-category, then industry. The sub-category list comes from the industries in the chosen category.
function subs(){const g=cat.value,keep=sub.value;sub.innerHTML='';if(!g){sub.append(new Option('All sub-categories',''));sub.disabled=true;return}
 sub.disabled=false;sub.append(new Option('All sub-categories ('+cnt(a=>a.g===g)+')',''));[...new Set(all.filter(a=>a.g===g).map(a=>a.s))].forEach(x=>sub.append(new Option(x+' ('+cnt(a=>a.g===g&&a.s===x)+')',x)));if([...sub.options].some(o=>o.value===keep))sub.value=keep}
function fill(){const g=cat.value,sb=sub.value,keep=cur,pick=all.filter(a=>(!g||a.g===g)&&(!sb||a.s===sb));ind.innerHTML='';
 [...new Set(pick.map(a=>g?a.s:a.g))].forEach(x=>{const og=document.createElement('optgroup');og.label=x;pick.filter(a=>(g?a.s:a.g)===x).forEach(a=>{const o=new Option(a.t,a.v);o.dataset.sub=a.s;og.append(o)});ind.append(og)});
 if(pick.some(a=>a.v===keep))ind.value=keep;else if(pick.length){ind.selectedIndex=0;show(ind.value)}}
function show(s,scroll){cur=s;ind.value=s;$$('.panel').forEach(p=>p.hidden=p.id!==s);sync();baDraw();if(scroll)$('#samples').scrollIntoView({behavior:smooth()})}
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
function fit(b){b.style.setProperty('--k',b.clientWidth/+b.dataset.w)}
// Samples may live on another domain, so the preview is told the style, name, colours, font and logo by postMessage,
// and links carry the name, colours and font (never the logo). Everything stays in this browser (sessionStorage).
const SB='__SAMPLES__';
const raw=()=>{try{return JSON.parse(sessionStorage.getItem('thvMe')||'null')||{}}catch(e){return {}}};
function getMe(){const m=raw();return m.name?m:null}
let memLogo='';
const okL=v=>M?M.okLogo(v):/^data:image\\/(png|jpeg|svg\\+xml|webp);base64,[a-z0-9+/=]+$/i.test(v||'');
function getLogo(){let v='';try{v=sessionStorage.getItem('thvMeLogo')||''}catch(e){}v=v||memLogo;return okL(v)?v:''}
// No name typed but a logo, colour or font picked: the sample keeps its own brand name and shows the rest.
function meFor(slug){const m=raw(),L=getLogo();if(m.name)return m;if(m.color||m.font||L)return Object.assign({},m,{name:HD.br[slug]||'Your business'});return null}
const slugOf=f=>{try{return new URL(f.dataset.src||f.src,location.href).pathname.split('/')[1]}catch(e){return cur}};
function paint(f){try{f.contentWindow.postMessage({thv:1,style:sty.value,me:meFor(slugOf(f)),logo:getLogo()},new URL(f.src,location.href).origin)}catch(e){}}
const paintAll=()=>$$('iframe').forEach(paint);
const enc=o=>(o={name:o.name,color:o.color,color2:o.color2,font:o.font},btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,''));
// Make it mine studio: opens with the industry, level and style picked here, plus the name, colours and font (never a phone or logo)
function mineHref(a){const m=getMe(),i=a.dataset.mi||cur,l=LU[a.dataset.ml||lvl.value];a.href=a.href.split('?')[0]+'?i='+i+'&l='+l+'&s='+sty.value+(m?'&me='+enc(m):'')}
['click','auxclick','contextmenu'].forEach(t=>document.addEventListener(t,e=>{const a=e.target.closest&&e.target.closest('[data-mine]');if(a)mineHref(a)},true));
// The logo cannot go in a link. Two ways it reaches the studio, both inside this browser only:
//  1. the preview frame (the demo site, same site as the studio) keeps it for the new tab for 30 seconds at most;
//  2. the studio tab says "ready" to this page and this page answers once, only to the studio's own address.
function handOver(o){const m=Object.assign({},raw()),L=getLogo();if(!m.name&&!m.color&&!m.font&&!L)return null;return {thvHand:1,me:m,logo:L}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-mine]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const d=handOver();if(!d)return;let o;try{o=new URL(a.href,location.href).origin}catch(x){return}
 const hf=$$('[data-hero] iframe').find(f=>{try{return new URL(f.src,location.href).origin===o}catch(x){return false}});
 if(hf)try{hf.contentWindow.postMessage(Object.assign({path:'/make-it-mine'},d),o)}catch(x){}
 const href=a.href+(a.href.includes('?')?'&':'?')+'from=finder',w=window.open(href,'_blank');if(!w)return;e.preventDefault();
 const on=ev=>{if(ev.source!==w||ev.origin!==o||!ev.data||ev.data.thvReady!==1)return;removeEventListener('message',on);try{w.postMessage(handOver(),o)}catch(x){}};
 addEventListener('message',on);setTimeout(()=>removeEventListener('message',on),60000)});
function tag(a){try{const u=new URL(a.href,location.href);if(!/^\\/[a-z0-9-]+\\/(essential|growth|enterprise)(\\/|$)/.test(u.pathname))return;u.searchParams.set('style',sty.value);const m=getMe();if(m)u.searchParams.set('me',enc(m));else u.searchParams.delete('me');a.href=u.href}catch(e){}}
['click','auxclick','contextmenu'].forEach(t=>document.addEventListener(t,e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)tag(a)},true));
// Previews below the top are made only when scrolled near (each one is a whole website), and fade in once loaded.
const near='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);frame(e.target,e.target.dataset.want,1)}}),{rootMargin:'400px 0px'}):null;
function frame(b,src,now){let f=b.querySelector('iframe');if(!f&&!now&&near&&!b.hasAttribute('data-hero')){b.dataset.want=src;near.observe(b);fit(b);return}if(!f){f=document.createElement('iframe');f.tabIndex=-1;f.title='';f.setAttribute('aria-hidden','true');f.setAttribute('loading','lazy');f.style.width=b.dataset.w+'px';f.style.height=b.dataset.h+'px';f.style.opacity='0';f.style.transition='opacity .35s';f.addEventListener('load',()=>{f.style.opacity='1';paint(f)});b.append(f);ro.observe(b)}if(f.dataset.src!==src){f.dataset.src=src;f.style.opacity='0';f.src=src}fit(b)}
// "What do I get at each level?": same industry and style, three levels side by side, the current level highlighted.
const fmt=n=>window.THVCUR?window.THVCUR.fmt(n):'\\u20b9'+Math.round(n).toLocaleString('en-IN'),isU=()=>window.THVCUR&&window.THVCUR.cur==='usd',PK={basic:'essential',mid:'growth',enterprise:'enterprise'};
function styleNote(l){const S=STY[sty.value]||{},T=HD.tiers[S.tier]||{};if(S.tier==='standard'||!T.x)return {t:(T.name||'Standard design')+': '+(T.blurb||'Included in the plan price.'),x:''};
 const X=isU()?T.u[PK[l]]:T.x[PK[l]];if((T.ok&&T.ok[PK[l]]!=null?T.ok[PK[l]]:HD.approved)&&X)return {t:T.name+': + '+fmt(X)+' on '+HD.lvn[l]+'. '+T.blurb,x:'+ '+fmt(X)+' for '+T.name};
 return {t:T.name+': Premium and Animated designs have a design charge, confirmed in your quotation.',x:T.name+': design charge in your quotation'}}
function compare(){const box=$('#compare-levels');if(!box)return;const l=lvl.value,o=ind.options[ind.selectedIndex],sh=HD.shop.includes(cur),nc=HD.nocalc.includes(cur),S=STY[sty.value]||{};
 box.querySelector('[data-lvcind]').textContent=o?o.textContent:'';box.querySelector('[data-lvcsty]').textContent=S.name||sty.value;
 box.querySelectorAll('[data-lvt]').forEach(t=>t.hidden=t.dataset.lvt!==(sh?'shop':'svc'));box.querySelectorAll('[data-calc]').forEach(r=>r.hidden=nc);
 box.querySelectorAll('[data-lvsum]').forEach(t=>t.hidden=t.dataset.lvsum!==(sh?'shop':nc?'svcnc':'svc'));box.querySelectorAll('[data-lvcx]').forEach(t=>t.hidden=t.dataset.lvcx!==(sh?'shop':'svc'));
 box.querySelector('.lvtw').dataset.lvon=l;box.querySelectorAll('.lvsum p').forEach(p=>p.classList.toggle('on',p.dataset.c===l));
 const host=(document.getElementById(cur)||document).querySelector('.shot span');
 box.querySelectorAll('[data-lvc]').forEach(c=>{const k=c.dataset.lvc;c.classList.toggle('on',k===l);c.querySelector('[data-lvpick]').setAttribute('aria-pressed',String(k===l));c.querySelector('[data-lvcopen]').href=SB+'/'+cur+'/'+LU[k];if(host)c.querySelector('[data-lvcurl]').textContent=host.textContent;
  const x=styleNote(k).x,xs=c.querySelector('[data-lvx]');xs.textContent=x;xs.hidden=!x;frame(c.querySelector('[data-lvthumb]'),SB+'/'+cur+'/'+LU[k])})}
$$('[data-lvpick]').forEach(b=>b.addEventListener('click',()=>{lvl.value=b.dataset.lvpick;sync();const st=$('.stage');if(st&&st.getBoundingClientRect().bottom<0)$('.intro').scrollIntoView({behavior:smooth()})}));
document.addEventListener('thv:cur',()=>{noteSty();compare()});
function noteSty(){const n=$('[data-stynote] span');if(n)n.textContent=styleNote(lvl.value).t;if(window.thvQuizTier)thvQuizTier()}
function sync(){const p=document.getElementById(cur),l=lvl.value;$$('[data-hero]').forEach(b=>frame(b,SB+'/'+cur+'/'+LU[l]));const u=$('[data-url]');if(u)u.textContent=p.querySelector('.shot span').textContent;p.querySelectorAll('.vp[data-src]').forEach(b=>frame(b,b.dataset.src));
 p.querySelectorAll('.lv').forEach(c=>c.classList.toggle('on',c.dataset.lv===l));go.href=p.querySelector('[data-open="'+l+'"]').getAttribute('href');noteSty();compare()}
// Your name, logo, colours and font in the live preview: kept only in this browser, read by the sample pages.
function save(patch){const m=raw();Object.keys(patch).forEach(k=>{if(patch[k])m[k]=patch[k];else delete m[k]});try{if(Object.keys(m).length)sessionStorage.setItem('thvMe',JSON.stringify(m));else sessionStorage.removeItem('thvMe')}catch(e){}mySum();paintAll();baDraw()}
(function(){const mn=$('[data-myname]');if(!mn)return;const me=raw();if(me.name)mn.value=me.name;let t;
 mn.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>save({name:mn.value.replace(/[<>]/g,'').trim().slice(0,40)}),350)})})();
// Make it yours: logo, colours and font, before Make it mine. Reuses the studio's logo reader, fonts and colour checks (assets/mine.js).
const my=$('[data-my]');
function mySum(){const s=my&&my.querySelector('[data-mysum]');if(!s)return;const m=raw(),L=getLogo(),F=M&&M.FONTS[m.font];s.innerHTML='';
 if(L){const i=new Image();i.src=L;i.alt='';s.append(i)}[m.color,m.color2].filter(Boolean).forEach(c=>{const d=document.createElement('b');d.style.background=c;s.append(d)});if(F){const f=document.createElement('em');f.textContent=F[0];s.append(f)}}
if(my&&!M)my.hidden=true;
if(my&&M){const q=x=>my.querySelector(x),c1=q('[data-c1]'),c2=q('[data-c2]'),fs=q('[data-font]'),lm=q('[data-lmsg]'),cm=q('[data-cmsg]');
 Object.keys(M.FONTS).forEach(k=>fs.append(new Option(M.FONTS[k][0]+': '+M.FONTS[k][3],k)));
 const m0=raw();if(m0.color)c1.value=m0.color;if(m0.color2)c2.value=m0.color2;else if(m0.color)c2.value=m0.color;if(M.FONTS[m0.font])fs.value=m0.font;
 if(matchMedia('(min-width:601px)').matches||m0.color||m0.font||getLogo())my.open=true;
 const lp=()=>{const L=getLogo();const pv=q('[data-lprev]');pv.innerHTML='<i class="bi bi-image"></i>';if(L){const i=new Image();i.alt='';i.src=L;pv.replaceChildren(i)}q('[data-lrm]').hidden=!L;q('[data-lbl]').textContent=L?'Change logo':'Upload your logo'};
 const cmsg=()=>{const m=raw();if(!m.color){cm.textContent='The sample colours are on.';return}const P=M.palette(m.color,m.color2||'');cm.textContent=P.moved?'Your colours are on. We made them a little deeper so text stays easy to read.':'Your colours are on. Text stays easy to read.'};
 let t;const col=()=>{clearTimeout(t);t=setTimeout(()=>{const m=raw();save({color:c1.value,color2:m.color2||c2.dataset.set?c2.value:''});cmsg()},120)};
 c1.addEventListener('input',col);c2.addEventListener('input',()=>{c2.dataset.set=1;col()});
 q('[data-creset]').addEventListener('click',()=>{delete c2.dataset.set;save({color:'',color2:''});cmsg()});
 fs.addEventListener('change',()=>save({font:M.FONTS[fs.value]?fs.value:''}));
 q('[data-logo]').addEventListener('change',async e=>{const file=e.target.files&&e.target.files[0];if(!file)return;lm.textContent='Reading your logo in this browser...';
  try{const r=await M.readLogo(file);memLogo=r.src;let kept=true;try{sessionStorage.setItem('thvMeLogo',r.src)}catch(x){kept=false}
   const m=raw(),cs=r.colours;if(cs&&!m.color){c1.value=cs[0];c2.value=cs[1];c2.dataset.set=1;save({color:cs[0],color2:cs[1]});cmsg()}else save({});
   lm.textContent=(kept?'Logo added. It stays on your device until you close this page.':'Logo added for now. It goes when you close this page.')+(cs&&!m.color?' Colours taken from your logo.':'');lp()}
  catch(err){lm.textContent=typeof err==='string'&&err!=='none'?err:'This file could not be read. Please try another one.'}e.target.value=''});
 q('[data-lrm]').addEventListener('click',()=>{memLogo='';try{sessionStorage.removeItem('thvMeLogo')}catch(x){}lm.textContent='Logo removed.';lp();save({})});
 lp();cmsg();mySum()}
function setSty(v){sty.value=v;try{localStorage.setItem('thvStyle',v)}catch(e){}paintAll();noteSty();compare();styOn()}
cat.addEventListener('change',()=>{subs();fill()});
sub.addEventListener('change',fill);
ind.addEventListener('change',()=>{history.replaceState(null,'','#'+ind.value);show(ind.value)});
sty.addEventListener('change',()=>setSty(sty.value));
lvl.addEventListener('change',sync);
$('[data-finder]').addEventListener('submit',e=>e.preventDefault());
let st=Object.keys(STY)[0]||'classic';try{st=localStorage.getItem('thvStyle')||st}catch(e){}
const lv=new URLSearchParams(location.search).get('level'),LK={essential:'basic',growth:'mid'};if(['basic','mid','enterprise','essential','growth'].includes(lv))lvl.value=LK[lv]||lv;
sty.value=STY[st]?st:Object.keys(STY)[0];
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).classList.contains('panel'))show(h,true);else sync();
${AP.js()}}</script>`;

  const SEO = require('./websites-seo.js'), FAQ = SEO.faq(D, undefined, true);
  // FAQ answers switch with the currency; the last four (clients outside India, GST) stay as written.
  const faqA = (a, i) => U.tx(esc, a, i >= FAQ.length - 4);
  const home = head('Websites made for your business · The Harsmit Ventures', `Websites made for your business, not generated. Live samples for ${list.length} industries and fixed prices from ${inr(fromSmall)} plus GST, shown upfront.`, site + '/', SEO.jsonld(D, { url: SEO.WWW + '/websites', items: FAQ })) + `<body>
${header('')}
<main>
<section class="intro"><div class="w ig"><div><p class="kick">${list.length} industries · ${STYS.length} design styles · from ${mSmall}</p><h1>Made for your business. <em>Not generated.</em></h1><p class="hline">Your words, your photos, your business. Written, designed and checked by people.</p><p>The Harsmit Ventures (THV) builds websites for small and growing businesses across India, from shops and clinics to schools and factories. Fixed prices from ${mSmall}${U.tax(' plus GST', 'i')}. Pick your industry and open a live sample.</p>
<ol class="isteps" aria-label="How it works"><li><span class="hwn">1</span><span><b>Pick your business</b>Category, industry, design style and level, in the finder.</span></li><li><span class="hwn">2</span><span><b>See it live</b>Open a working sample, or add your name, logo and colours to see it as yours.</span></li><li><span class="hwn">3</span><span><b>Get a fixed price</b>Your proposal in minutes. People write, design and build your website.</span></li></ol></div>
<form class="finder" data-finder aria-label="Find a sample website">
<label class="fd"><span>Category</span><select data-cat><option value="">All categories (${list.length})</option>${readyGroups.map(g => `<option value="${esc(g)}">${esc(g)} (${list.filter(i => i.group === g).length})</option>`).join('')}</select></label>
<label class="fd"><span>Sub-category</span><select data-sub disabled><option value="">All sub-categories</option></select></label>
<label class="fd fwide"><span>Industry</span><select data-ind>${opts(first)}</select></label>
<label class="fd"><span>Design style</span><select data-sty>${tierKeys.map(t => `<optgroup label="${esc(TIERS[t] ? TIERS[t].name : t)}">${STYS.filter(x => x.tier === t).map(x => `<option value="${x.key}">${esc(x.name)} (${esc(x.note)})</option>`).join('')}</optgroup>`).join('')}</select></label>
<label class="fd"><span>Level</span><select data-lvl>${LV.map(l => `<option value="${l}"${l === 'mid' ? ' selected' : ''}>${D.levels[l].name} (${D.levels[l].pages.toLowerCase()})</option>`).join('')}</select></label>
<p class="fsty" data-stynote><i class="bi bi-palette" aria-hidden="true"></i><span>${esc(TIERS.standard.name)}: ${esc(TIERS.standard.blurb)}</span> <a class="fquiz" href="#style-quiz">Not sure? Take the 3 question style quiz</a></p>
<label class="fd fme"><span>Your business name <small>(optional, to see the sample with your name)</small></span><input data-myname maxlength="40" autocomplete="organization" placeholder="For example, Patil Dental Care"></label>
<details class="fmy" data-my><summary><span class="fmyh"><i class="bi bi-brush" aria-hidden="true"></i> Make it yours <small>Logo, colours and font</small></span><span class="fmys" data-mysum aria-hidden="true"></span><i class="bi bi-chevron-down fmyc" aria-hidden="true"></i></summary>
<div class="fmyb">
<div class="fmlogo"><span class="fmlp" data-lprev aria-hidden="true"><i class="bi bi-image"></i></span><div class="fmlr"><label class="fmb fmfile"><input type="file" data-logo accept="image/png,image/jpeg,image/svg+xml,image/webp,.png,.jpg,.jpeg,.svg,.webp"><i class="bi bi-upload" aria-hidden="true"></i> <span data-lbl>Upload your logo</span></label><button type="button" class="fmb fml" data-lrm hidden>Remove</button></div><p class="fmsg" data-lmsg role="status">PNG, JPG, SVG or WebP, up to 3 MB. It stays on your device.</p></div>
<label class="fd ffont"><span>Font</span><select data-font><option value="">Sample font</option></select></label>
<fieldset class="fmcol"><legend>Brand colours</legend><div class="fmcr"><label class="fcp"><input type="color" data-c1 value="#0b5394"><span>Main</span></label><label class="fcp"><input type="color" data-c2 value="#c89930"><span>Second <small>(optional)</small></span></label><button type="button" class="fmb fml" data-creset>Sample colours</button></div><p class="fmsg" data-cmsg role="status">The sample colours are on.</p></fieldset>
<a class="fmba" href="#before-after"><i class="bi bi-layout-split" aria-hidden="true"></i> See before and after</a>
</div></details>
<div class="fbtn"><a class="hb gold" data-mine href="/make-it-mine"><i class="bi bi-stars"></i> Make it mine</a><a class="hb line" href="/pricing">See prices</a></div>
<p class="fas">Make it mine opens the studio with your name, logo, colours and font, on a phone, tablet or laptop. Or <a data-go href="/${first}/mid">open the sample as it is <i class="bi bi-box-arrow-up-right"></i></a></p>
</form></div>
<div class="w stage" aria-hidden="true"><div class="laptop"><div class="lbar"><i></i><i></i><i></i><span data-url></span></div><div class="vp" data-w="1440" data-h="900" data-hero></div></div><div class="lbase"></div>
<div class="phone"><div class="vp" data-w="390" data-h="844" data-hero></div></div>
<p class="hfl f1"><i class="bi bi-tag-fill"></i> Fixed price from ${mSmall}</p><p class="hfl f2"><i class="bi bi-lightning-charge-fill"></i> Starter plans live in 7 days</p><p class="hfl f3"><i class="bi bi-phone-fill"></i> Works on every phone</p></div>
<p class="w stagecap">Live preview of the sample you picked above. Change the industry, style, level, name, logo, colours or font and it updates. All samples use made-up businesses; your website is designed for you and can differ.</p>
<section class="prom" aria-label="Our promise"><div class="w"><ul class="promu"><li><i class="bi bi-brush" aria-hidden="true"></i><b>Hand-crafted, no AI-template feel</b></li><li><i class="bi bi-shield-check" aria-hidden="true"></i><b>Secure by default</b></li><li><i class="bi bi-phone" aria-hidden="true"></i><b>Easy on every phone</b></li><li><i class="bi bi-tag" aria-hidden="true"></i><b>One fixed price${U.only('inr', ', GST upfront')}</b></li><li><i class="bi bi-key" aria-hidden="true"></i><b>Your domain, in your name</b></li></ul>
<p class="promc"><a href="/compare">Developer vs AI app builder vs THV: see how we compare <i class="bi bi-arrow-right" aria-hidden="true"></i></a><a href="/guides">Free guides: Google Maps, WhatsApp, reviews <i class="bi bi-arrow-right" aria-hidden="true"></i></a></p></div></section>
</section>
${AP.html()}
${compare}
${made}
<div class="marq" role="group" aria-label="Industries with sample websites"><div>${[...list, ...list].map((x, i) => `<span${i >= list.length ? ' aria-hidden="true"' : ''}><i class="bi ${ready[x.slug].icon}" aria-hidden="true"></i>${esc(x.name)}</span>`).join('')}</div><button type="button" class="mqp" aria-pressed="false" aria-label="Pause the moving list"><i class="bi bi-pause-fill" aria-hidden="true"></i></button></div>
<div class="w" id="samples">${panels}</div>
${versus}${build}${realWork}${videos}${why}${teaser}
${SEO.faqSection(esc, SEO.EN_FAQ.h, FAQ, faqA, `<p class="lead">Your question is not here? Ask us on WhatsApp or call ${esc(D.thvPhone)}. We reply within working hours.</p><a class="hb line" href="${waLink('Hi THV, I have a question about getting a website.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a>`)}
</main>
${LEGAL.footer()}
${U.script}${homeScript}</body></html>`;

  // ================= PRICING =================
  // The design charge for a plan, shown on the plan card (data.js styleTiers). Amounts only once styleTiers.approved is true.
  // Both versions are written; assets/prices.js swaps them if the owner approves or un-approves a charge (data-pk-ok/-no).
  const sk = (t, pk) => 'style.' + t + '.' + pk;
  const planDesign = p => `<dl class="pcdes" aria-label="Design look for ${p.name}, one-time"><div><dt>Standard design</dt><dd>Included</dd></div>${['premium', 'signature'].map(t => `<div data-pk-ok="${sk(t, p.key)}"${STON ? '' : ' hidden'}><dt>${esc(ST[t].name)}</dt><dd>+ ${m(styleX(t, p.key), styleU(t, p.key), sk(t, p.key))}</dd></div>`).join('')}<div data-pk-no="${sk('premium', p.key)}"${STON ? ' hidden' : ''}><dt>Premium or Animated</dt><dd>Confirmed in your quotation</dd></div></dl>`;
  const planCard = p => `<article class="pc${p.tag ? ' hot' : ''}" data-pc="${p.key}">${p.tag ? `<p class="pctag">${esc(p.tag)}</p>` : ''}<h3>${p.name}</h3><p class="pcbest">${esc(p.best)}</p>
<p class="pcamt"><b>${m(p.price, 'plan.' + p.key)}</b><span>${U.tax('+ GST', 'i')}</span></p><p class="pcgst">${U.alt(U.pin(p.price, 'plan.' + p.key, 1.18) + ' including 18% GST · one-time', 'One-time.' + U.tax('', 'sp'))}</p>
<ul class="pcmeta"><li><i class="bi bi-files" aria-hidden="true"></i>${p.pages}</li><li><i class="bi bi-calendar-check" aria-hidden="true"></i>${p.days}</li><li><i class="bi bi-arrow-repeat" aria-hidden="true"></i>${p.rounds} ${p.rounds > 1 ? 'rounds' : 'round'} of changes</li></ul>
${planDesign(p)}
<ul class="pcfeat">${p.features.filter(f => !/rounds? of changes/.test(f)).map(f => `<li><i class="bi bi-check2" aria-hidden="true"></i>${esc(f)}</li>`).join('')}</ul>
<div class="pcbtn"><button type="button" class="hb ${p.tag ? 'gold' : 'pri'}" data-plan="${p.key}">Choose ${p.name}</button><a class="pclink" href="/?level=${{ basic: 'essential', mid: 'growth' }[p.sample] || p.sample}#samples">See a sample design <i class="bi bi-arrow-right"></i></a></div></article>`;

  const bundle = k => {
    const w = kitWorth(k), pl = P[k.plan], wu = kitWorthUsd(k), ku = ux(k.price, 'kit.' + k.key);
    return `<article class="bd"><div class="bdh"><span class="bdi"><i class="bi ${k.icon}" aria-hidden="true"></i></span><div><h3>${esc(k.name)}</h3><p>${esc(k.best)}</p></div></div>
<p class="bdlab">What you get</p><ul class="bdlist"><li><span><b>${pl.name} website</b> · ${pl.pages.toLowerCase()}</span><em>${m(pl.price, 'plan.' + pl.key)}</em></li>${k.adds.map(a => `<li><span>${esc(AD[a][2])}</span><em>${m(addonAmt(a, k.plan), addonUsd(a, k.plan), addonPk(a, k.plan))}</em></li>`).join('')}</ul>
<div class="bdtot"><p><span>If bought separately</span><s>${m(w, wu, kitWorthPk(k))}</s></p><p class="bdp"><span>Bundle price</span><b>${m(k.price, ku, 'kit.' + k.key)} <small>${U.tax('+ GST', 'i')}</small></b></p><p class="bdsave"><i class="bi bi-piggy-bank" aria-hidden="true"></i> You save ${m(w - k.price, wu - ku, kitWorthPk(k) + '+-kit.' + k.key)}</p></div>
<button type="button" class="hb pri" data-kit="${k.key}">Choose this bundle</button></article>`;
  };

  const addonPrice = a => {
    const [k, , , , price, unit, o = {}] = a;
    if (price === 'plan') return `<span data-planprice="${k}">${inr(P[defaultPlan][k])}</span> ${unit}`;
    // A proposed price the owner has not approved yet (data.js `proposed: 1`): no amount, only the note.
    // Both versions are written; assets/prices.js shows the amount once the owner approves the price in the admin.
    const q = `<span class="adpq" data-pk-no="addon.${k}"${o.proposed ? '' : ' hidden'}>Price confirmed in your quotation${unit === 'per month' ? ' · billed monthly' : ''}</span>`;
    return q + `<span data-pk-ok="addon.${k}"${o.proposed ? ' hidden' : ''}>${o.from ? 'from ' : ''}${m(price, 'addon.' + k)} ${o.setup ? 'setup' : unit}${o.yr ? ` + ${m(o.yr, 'addon.' + k + '.yr')} per year` : ''}${o.free ? `<span class="free" data-free="${o.free}"> · free with ${P[o.free].name} and above</span>` : ''}</span>`;
  };
  const addonRow = a => {
    const [k, ic, n, d, , unit, o = {}] = a;
    return `<label class="ad" data-ad="${k}"${o.min ? ` data-min="${o.min}"` : ''}${o.one ? ` data-one="${o.one}"` : ''}><input type="checkbox" value="${k}" data-add="${esc(n)}"><i class="bi ${ic}" aria-hidden="true"></i><span><b>${n}</b><small>${esc(d)}</small><em class="ap">${addonPrice(a)}</em>${unit === 'per page' ? `<span class="qty">Pages <input type="number" min="1" max="60" value="1" inputmode="numeric" data-qty aria-label="Number of pages for ${esc(n)}"></span>` : ''}${o.min ? `<span class="need">From ${P[o.min].name} plan</span>` : ''}<span class="inkit">Included in your bundle</span>${o.demo ? `<a class="seedemo" href="${demoHref(o.demo)}" ${ext}>See demo <i class="bi bi-box-arrow-up-right"></i></a>` : ''}</span></label>`;
  };
  // Each add-on group folds away (details), so the quote builder stays short; a group with chosen add-ons shows a count.
  const groupsHtml = (D.addonGroups || [['Add-ons', D.addons.map(a => a[0])]]).map(([g, ks]) => `<details class="adg" data-adg><summary class="adgh"><span>${esc(g)}</span><small>${ks.length} add-ons</small><em data-adgn hidden></em></summary><div class="adgb">${ks.map(k => addonRow(AD[k])).join('')}</div></details>`).join('');
  // Edit-it-yourself (CMS): three levels from the add-on list, a small try-it editor and what stays with THV.
  const CMSX = { cms1: ['Owners who only change prices, photos, offers and timings', ['Edit text and photos on every page', 'Prices, offers banner and opening hours', 'Team, reviews and contact details', 'Works on your phone', '1 login']],
    cms2: ['Businesses that post news, blogs or job openings every month', ['Everything in CMS Edit', 'Add blog posts, news and gallery albums', 'Add FAQs, job openings and offer pages from ready layouts', 'Draft, preview and schedule for later', 'Google title and description for each page', '3 logins']],
    cms3: ['Manufacturers, shops and groups with many products, branches or editors', ['Everything in CMS Publish', 'Products or services with categories and filters', 'Branches and locations', 'Second language content', 'Import a product list from Excel', 'Approve before publish, 10 logins with roles']] };
  const cmsCard = k => { const [, ic, n, , price, , o] = AD[k], [best, list] = CMSX[k];
    return `<article class="bd cmc"><div class="bdh"><span class="bdi"><i class="bi ${ic}" aria-hidden="true"></i></span><div><h3>${n}</h3><p>${esc(best)}</p></div></div>
<ul class="bdlist">${list.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ul>
<div class="bdtot"><p class="bdp"><span>Setup</span><b>${m(price, 'addon.' + k)} <small>${U.tax('+ GST', 'i')}</small></b></p><p><span>Logins, backups and updates</span><b>${m(o.yr, 'addon.' + k + '.yr')} a year</b></p><p class="cmmin">From the ${P[o.min].name} plan</p></div>
<button type="button" class="hb pri" data-cmsadd="${k}">Add ${n} to my quote</button></article>`; };
  const cmsHtml = `<p class="mop">A CMS is a private, simple editing screen for your website. Log in from your phone or laptop and change things yourself, without waiting for us. Choose the level that matches what you will change. Your website works the same without one.</p>
<div class="bdgrid">${['cms1', 'cms2', 'cms3'].map(cmsCard).join('')}</div>
<p class="ppn">${U.tax('All prices plus 18% GST.', 's')}</p>
<div class="cmg">
<div class="cmtry" data-cmtry><h3><i class="bi bi-hand-index" aria-hidden="true"></i> Try it: edit this sample</h3><p class="small">This is how CMS Edit feels. Type below and watch the sample change. Nothing is saved.</p>
<div class="cmtg"><div class="cmf"><label>Offer banner<input data-cmi="offer" maxlength="60" value="Diwali offer: 15% off all cakes"></label><label>Price of Chocolate cake (₹)<input data-cmi="price" type="number" inputmode="numeric" min="1" max="99999" value="650"></label><label>Opening hours<input data-cmi="hours" maxlength="40" value="Open 9 am to 10 pm, all days"></label></div>
<div class="cmv" aria-live="polite"><p class="cmvo" data-cmo="offer">Diwali offer: 15% off all cakes</p><div class="cmvb"><b>Golden Crust</b><span class="cmvi"><i class="bi bi-cake2" aria-hidden="true"></i> Chocolate cake <em>₹<span data-cmo="price">650</span></em></span><small><i class="bi bi-clock" aria-hidden="true"></i> <span data-cmo="hours">Open 9 am to 10 pm, all days</span></small></div></div></div></div>
<div class="cmno"><h3>Included with every CMS</h3><ul class="cmok"><li>A 1 hour training call and a short how-to video</li><li>Every change saved, with undo</li><li>Only you and the people you add can log in</li></ul>
<h3>What a CMS does not change</h3><ul class="cmx"><li>The design and layout of your pages</li><li>New features or new kinds of pages</li><li>Speed and security settings</li></ul><p class="small">We keep these with THV so an edit cannot spoil your design. Ask us, or use your yearly maintenance.</p>
<p class="small"><b>Which one?</b> Only prices, photos and timings: CMS Edit. Posts every month: CMS Publish. Many products, branches or editors: CMS Catalogue.</p></div>
</div>`;
  const planRadio = p => `<label><input type="radio" name="plan" value="${p.key}"${p.key === defaultPlan ? ' checked' : ''}><span><b>${p.name}</b><small>${p.pages}</small><em>${m(p.price, 'plan.' + p.key)}</em></span></label>`;
  // Design styles and their price tier (data.js styles / styleTiers). The level (pages and features) is the same in every
  // style; a premium or animated style adds the tier's design charge for the chosen plan. While styleTiers.approved is
  // false no amount is shown or added anywhere: the style and tier are shown and the charge is "confirmed in your quotation".
  const ST = D.styleTiers, STON = !!ST.approved, PTIERS = Object.keys(ST).filter(k => k !== 'approved');
  const SBY = Object.fromEntries(D.styles.map(s => [s.key, s]));
  const styleX = (t, pk) => (ST[t].extra || {})[pk] || 0;
  const styleU = (t, pk) => styleX(t, pk) ? ux(styleX(t, pk), 'style.' + t + '.' + pk) : 0;
  const styleOpts = PTIERS.map(t => `<optgroup label="${esc(ST[t].name)}${t === 'standard' ? ' (included)' : ''}">${D.styles.filter(s => s.tier === t).map(s => `<option value="${s.key}">${esc(s.name)} (${esc(s.note)})</option>`).join('')}</optgroup>`).join('');
  const SJS = JSON.stringify({ on: STON, s: Object.fromEntries(D.styles.map(s => [s.key, { n: s.name, t: s.tier }])),
    t: Object.fromEntries(PTIERS.map(t => [t, { n: ST[t].name, b: ST[t].blurb, x: Object.fromEntries(D.plans.map(p => [p.key, styleX(t, p.key)])), u: Object.fromEntries(D.plans.map(p => [p.key, styleU(t, p.key)])), ok: Object.fromEntries(D.plans.map(p => [p.key, STON])) }])) });
  const styleCard = t => {
    const T = ST[t], paid = t !== 'standard', sm = Math.min(...small.map(p => styleX(t, p.key)).filter(Boolean));
    const amounts = !paid ? `<p class="bdp"><span>Design charge</span><b>Included</b></p><p>In every plan price</p>`
      : STON ? big.map(p => `<p><span>${p.name} · ${p.pages.toLowerCase()}</span><b>+ ${m(styleX(t, p.key), 'style.' + t + '.' + p.key)}</b></p>`).join('') + (sm ? `<p><span>Small business plans</span><b>from + ${m(sm, styleU(t, small.find(p => styleX(t, p.key) === sm).key), minPk(small.filter(p => styleX(t, p.key)), 'style.' + t + '.'))}</b></p>` : '')
        : `<p class="bdp"><span>Design charge</span><b class="stq">Confirmed in your quotation</b></p>`;
    return `<article class="bd sttier" data-tier="${t}"><div class="bdh"><span class="bdi"><i class="bi ${paid ? (t === 'premium' ? 'bi-gem' : 'bi-magic') : 'bi-check2-square'}" aria-hidden="true"></i></span><div><h3>${esc(T.name)}</h3><p>${esc(T.blurb)}</p></div></div>
<p class="bdlab">Styles</p><ul class="bdlist">${D.styles.filter(s => s.tier === t).map(s => `<li><span><a href="/restaurant/growth?style=${s.key}" ${ext}>${esc(s.name)}</a> <small>${esc(s.note)}</small></span></li>`).join('')}</ul>
<div class="bdtot">${amounts}</div>${paid && STON ? `<p class="ppn stn">${U.tax('Plus 18% GST, added once to the plan price.', 's')}</p>` : ''}</article>`;
  };
  const stylesHtml = `<p class="mop">Every plan comes in any design style. The pages and features stay the same; only the look changes. A premium or animated style takes more design time, so it adds a one-time design charge to the plan price.${STON ? ' The charge for each plan is also shown on the plan cards.' : ' The exact charge for your plan is confirmed in your written quotation.'}</p>
<div class="bdgrid">${PTIERS.map(styleCard).join('')}</div>
<p class="ppn">Tap a style name to see it on a sample website. Choose your style in the quote builder.</p>`;

  const steps = {
    small: [['Day 1', 'Call, plan and 70% advance', 'bi-telephone'], ['Day 2', 'You send text and photos', 'bi-images'], ['Days 3 to 5', 'Design and build', 'bi-brush'], ['Day 6', 'Your review and changes', 'bi-chat-square-text'], ['Day 7', 'Final payment and go live', 'bi-rocket-takeoff']],
    pro: [['Day 1', 'Call, plan and 70% advance', 'bi-telephone'], ['Days 2 to 3', 'You send text and photos, we plan the pages', 'bi-images'], ['Days 4 to 7', 'Design and build every page', 'bi-brush'], ['Days 8 to 9', 'Your review and changes', 'bi-chat-square-text'], ['Day 10', 'Final payment and go live', 'bi-rocket-takeoff']],
    business: [['Days 1 to 2', 'Call, plan and 70% advance', 'bi-telephone'], ['Days 3 to 4', 'Content, sitemap and design direction', 'bi-diagram-3'], ['Days 5 to 10', 'Design and build every page', 'bi-brush'], ['Days 11 to 13', 'Your review and changes', 'bi-chat-square-text'], ['Days 14 to 15', 'Testing, SEO setup and go live', 'bi-rocket-takeoff']]
  };
  const tl = k => `<ol class="tl2" data-tl="${k}"${k === 'small' ? '' : ' hidden'}>${steps[k].map(([d, t, ic]) => `<li><i class="bi ${ic}" aria-hidden="true"></i><b>${d}</b><span>${t}</span></li>`).join('')}</ol>`;

  const run = [
    ['Hosting and SSL', 'Keeps your website online and secure. Not needed if you already have hosting.', m(small[0].host, 'plan.' + small[0].key + '.host'), m(big[0].host, 'plan.' + big[0].key + '.host'), 'a year'],
    ['Domain name', 'Your .com or .in address. Not needed if you already own one.', `from ${m(dom, 'addon.domain')}`, `from ${m(dom, 'addon.domain')}`, 'a year'],
    ['Yearly care (optional)', 'Updates, backups and up to 12 small changes a year.', m(small[0].amc, 'plan.' + small[0].key + '.amc'), m(big[0].amc, 'plan.' + big[0].key + '.amc'), 'a year']
  ];
  const faqs = [
    ['Why are hosting and the domain not in the plan price?', 'So you only pay for what you need. If you already have a domain or hosting, you keep using it. If not, we set them up at the yearly prices shown above.'],
    ['When do I pay?', '70% advance to start the work and 30% before the website goes live. The website goes live after full payment.'],
    ['How long does it take?', 'Starter plans are ready in 7 to 10 working days and Essential and Growth in 15 working days, from when we have your advance, text and photos. Enterprise timelines are agreed in your quotation.'],
    ['Can I start small and add more later?', 'Yes. Many businesses start with a Starter plan and add pages, add-ons or a bigger plan later. We quote any upgrade in writing before work starts.'],
    // The two most-asked "how we build" questions, worded once in websites-seo.js.
    ...require('./websites-seo.js').EN_FAQ.items.slice(7, 9),
    // clients outside India (owner, 21 Dec 2026), worded once in websites-seo.js with its 10 translations
    ...require('./websites-seo.js').EN_FAQ.items.slice(-4),
    ['How do I get a proposal?', 'Choose a plan or bundle and any add-ons below, then press "Download proposal". You get a complete proposal with every price, GST, the payment schedule and timeline straight away. Send your details too and we call you within 2 working hours on working days.', 'inr'],
    ['How do I get a proposal?', 'Choose a plan or bundle and any add-ons below, then press "Download proposal". You get a complete proposal with every price in US dollars, the payment schedule and timeline straight away. Send your details too and we reply within 2 working hours on working days (India time), then plan a call around your time zone.', 'usd']
  ];

  // Client-side data: only what the estimate and the proposal need.
  // `u` holds the USD prices (src/usd.js), so the estimate, the proposal and the form add up the same numbers the page shows.
  const usdNote = U.note;
  // hk, ak: the price keys of the plan's hosting and maintenance (one key per plan group, see src/usd.js table()).
  const yk = (p, f) => 'plan.' + D.plans.find(q => q.group === p.group && q[f] === p[f]).key + '.' + f;
  const PJS = JSON.stringify(Object.fromEntries(D.plans.map(p => [p.key, { n: p.name, price: p.price, host: p.host, amc: p.amc, hk: yk(p, 'host'), ak: yk(p, 'amc'), u: { price: ux(p.price, 'plan.' + p.key), host: ux(p.host, 'plan.' + p.key + '.host'), amc: ux(p.amc, 'plan.' + p.key + '.amc') }, i: D.plans.indexOf(p), g: p.group, pages: p.pages, days: p.days, f: p.features }])));
  const AJS = JSON.stringify(Object.fromEntries(D.addons.map(([k, , n, d, price, unit, o = {}]) => [k, { n, d, price, unit, u: typeof price === 'number' ? ux(price, 'addon.' + k) : 0, from: !!o.from, setup: !!o.setup, min: o.min || '', free: o.free || '', note: o.note || '', unote: usdNote(k, o.note), yr: o.yr || 0, uyr: o.yr ? ux(o.yr, 'addon.' + k + '.yr') : 0, p: !!o.proposed }])));
  const KJS = JSON.stringify(Object.fromEntries(D.kits.map(k => [k.key, { n: k.name, price: k.price, u: ux(k.price, 'kit.' + k.key), plan: k.plan, adds: k.adds }])));
  const IJS = JSON.stringify(Object.fromEntries(list.map(x => { const I = ready[x.slug]; return [x.slug, [I.brand, I.city, x.group, x.name]]; })));
  // The tax term in dollars (the other terms are the same in both currencies).
  const TERM_USD = 'Prices are in US dollars. ' + U.taxShort();
  const TERMS_USD = D.terms.map(t => /GST/.test(t) ? TERM_USD : t);
  // The full tax note, at the end of the proposal terms in both currencies.
  const TAXTERMS = ['Tax note: ' + U.cfg.taxDisclaimer, U.cfg.taxDisclaimerLine];
  const PAY = D.payment || {};
  const payOn = !!(PAY.upiId || PAY.razorpayLink);
  const L = D.legal;
  const company = [L.entity, L.city, L.gstin ? 'GSTIN ' + L.gstin : '', D.thvPhone, D.thvEmail].filter(Boolean).join(' · ');

  const QS = [
    ['type', 'What kind of business do you have?', [['shop', 'Shop or local service', 'bi-shop'], ['health', 'Clinic or health', 'bi-heart-pulse'], ['food', 'Restaurant, café or bakery', 'bi-cup-hot'], ['edu', 'School, coaching or classes', 'bi-mortarboard'], ['online', 'I mainly want to sell online', 'bi-bag'], ['company', 'Company, factory or B2B', 'bi-building']]],
    ['now', 'Do you have a website now?', [['none', 'No, this will be our first', 'bi-stars'], ['old', 'Yes, but it is old or not working', 'bi-arrow-repeat'], ['ok', 'Yes, and I want to add more to it', 'bi-plus-circle']]],
    ['goal', 'What matters most right now?', [['found', 'Get found on Google and Maps', 'bi-geo-alt'], ['calls', 'More calls and WhatsApp enquiries', 'bi-whatsapp'], ['book', 'Bookings or appointments', 'bi-calendar-check'], ['sell', 'Take orders and payments', 'bi-credit-card'], ['manage', 'Keep track of every enquiry', 'bi-kanban']]],
    ['budget', 'What budget do you have in mind?', [['10', 'Up to ₹10,000', 'bi-wallet2'], ['25', '₹10,000 to ₹25,000', 'bi-wallet2'], ['50', '₹25,000 to ₹50,000', 'bi-wallet2'], ['99', 'More than ₹50,000', 'bi-wallet2']]]
  ];
  // Budget buttons in dollars: the same rupee bands converted, rounded to a plain $50 or $100 step.
  const bu = n => { const x = U.raw(n); return U.fmtUsd(x < 1000 ? Math.round(x / 50) * 50 : Math.round(x / 100) * 100); };
  const BUDGET_USD = { 10: `Up to ${bu(10000)}`, 25: `${bu(10000)} to ${bu(25000)}`, 50: `${bu(25000)} to ${bu(50000)}`, 99: `More than ${bu(50000)}` };
  const finderHtml = `<section class="pps fnd" id="help"><div class="w"><div class="fndc" data-qz>
<div class="fndh"><div><p class="kick">Plan finder</p><h2>Not sure what to choose?</h2><p>Answer 4 quick questions and we suggest the plan, or bundle, that fits your business and budget. You can change anything after.</p></div><div class="fndp" aria-hidden="true"><i data-qzbar></i></div></div>
${QS.map(([k, q, opts], i) => `<fieldset class="fndq" data-qs="${k}"${i ? ' hidden' : ''}><legend><span class="qn">${i + 1}</span> ${esc(q)} <small>Question ${i + 1} of ${QS.length}</small></legend><div class="fndo">${opts.map(([v, t, ic]) => `<button type="button" data-qa="${v}"><i class="bi ${ic}" aria-hidden="true"></i>${k === 'budget' ? U.alt(esc(t), esc(BUDGET_USD[v])) : esc(t)}</button>`).join('')}</div>${i ? '<button type="button" class="fndb" data-qback><i class="bi bi-arrow-left"></i> Back</button>' : ''}</fieldset>`).join('')}
<div class="fndr" data-qres tabindex="-1" hidden></div>
<p class="small fndn">Budgets are before ${U.alt('GST', 'taxes')}. The suggestion uses the same fixed prices as everyone else.</p>
</div></div></section>`;

  const pricingScript = `<script>{
const API='/api/quote',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PL=${PJS},AD=${AJS},KT=${KJS},IN=${IJS},SS=${SJS},TL=${JSON.stringify(steps)},TERMS=${JSON.stringify(D.terms)},TERMS_USD=${JSON.stringify(TERMS_USD)},TAXTERMS=${JSON.stringify(TAXTERMS)},CO=${JSON.stringify(company)};
// Currency (assets/cur.js): every amount below is in the chosen currency. USD: no GST, the tax note instead.
const CUR=window.THVCUR||{cur:'inr',note:''},isU=()=>CUR.cur==='usd',NOTE=CUR.note||'',NOTEH=()=>CUR.noteHtml?CUR.noteHtml():E(NOTE),GSTR=()=>isU()?0:0.18;
const pp=(P,f)=>isU()?P.u[f||'price']:P[f||'price'],ap=a=>isU()?a.u:a.price,ayr=a=>isU()?a.uyr:a.yr,kp=K=>isU()?K.u:K.price,anote=a=>isU()?a.unote:a.note;
const inr=n=>isU()?'$'+Math.round(n).toLocaleString('en-US'):'₹'+Math.round(n).toLocaleString('en-IN'),withTax=n=>Math.round(n*(1+GSTR())),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ind=$('[data-ind]'),sty=$('[data-sty]');
// The owner's saved price changes (assets/prices.js, src/prices.js): the same prices the page shows, for the estimate,
// the totals, the proposal and the form. prices.js sends thv:prices, then thv:cur, which redraws everything below.
function livePrices(){const T=window.THVPRICES;if(!T||!T.eff)return;const g=k=>T.eff[k];let e;
 for(const k in PL){const P=PL[k];if(e=g('plan.'+k)){P.price=e.inr;P.u.price=e.usd}if(e=g(P.hk)){P.host=e.inr;P.u.host=e.usd}if(e=g(P.ak)){P.amc=e.inr;P.u.amc=e.usd}}
 for(const k in AD){const a=AD[k];if(typeof a.price==='number'&&(e=g('addon.'+k))){a.price=e.inr;a.u=e.usd;a.p=!e.approved}if(a.yr&&(e=g('addon.'+k+'.yr'))){a.yr=e.inr;a.uyr=e.usd}}
 for(const k in KT)if(e=g('kit.'+k)){KT[k].price=e.inr;KT[k].u=e.usd}
 for(const t in SS.t)for(const p in SS.t[t].x)if(e=g('style.'+t+'.'+p)){SS.t[t].x[p]=e.inr;SS.t[t].u[p]=e.usd;SS.t[t].ok[p]=e.approved}}
livePrices();document.addEventListener('thv:prices',livePrices);
let plan='${defaultPlan}',kit='',lines=[],EST={once:0,year:0,sub:0,gst:0,total:0,from:false,notes:[],pend:[]};
const now=new Date(),REF='THV-'+now.toISOString().slice(2,10).replace(/-/g,'')+'-'+String(Math.floor(Math.random()*900+100));
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
function group(g){$$('[data-pg]').forEach(b=>b.setAttribute('aria-selected',b.dataset.pg===g));$$('[data-pgp]').forEach(p=>p.hidden=p.dataset.pgp!==g)}
function setPlan(k,fromKit){plan=k;if(!fromKit&&kit)setKit('',true);$$('input[name=plan]').forEach(r=>r.checked=r.value===k);$$('.pc').forEach(c=>c.classList.toggle('sel',c.dataset.pc===k));
 $$('[data-planprice]').forEach(s=>s.textContent=inr(pp(PL[k],s.dataset.planprice)));
 $$('[data-ad][data-min]').forEach(l=>{const ok=PL[k].i>=PL[l.dataset.min].i,c=l.querySelector('input[type=checkbox]');c.disabled=!ok||l.classList.contains('kitin');if(!ok)c.checked=false;l.classList.toggle('off',!ok)});
 $$('[data-free]').forEach(f=>f.closest('[data-ad]').classList.toggle('isfree',PL[k].i>=PL[f.dataset.free].i));
 sync()}
function setKit(k,quiet){const prev=kit?KT[kit].adds:[];kit=k;
 $$('[data-ad]').forEach(l=>{const c=l.querySelector('[data-add]'),inK=!!k&&KT[k].adds.includes(l.dataset.ad);l.classList.toggle('kitin',inK);if(inK){c.checked=true;c.disabled=true}else if(prev.includes(l.dataset.ad)){c.checked=false;c.disabled=l.classList.contains('off')}});
 const on=$('[data-kiton]');on.hidden=!k;if(k){$('[data-kitname]').textContent=KT[k].n;$('[data-kitdesc]').textContent=PL[KT[k].plan].n+' plan with '+KT[k].adds.map(a=>AD[a].n).join(', ')+', for '+inr(kp(KT[k]))+(isU()?'. '+NOTE:' + GST.')}
 if(k){setPlan(KT[k].plan,true);openChosen()}else if(!quiet)sync()}
function indName(){return ind.value&&IN[ind.value]?IN[ind.value][3]:'Not chosen yet'}
function styName(){return sty.options[sty.selectedIndex].text.replace(/ \\(.*/,'')}
// The chosen style's tier: its design charge for the plan (or the bundle's plan) when approved; else only a note.
function styT(){const s=SS.s[sty.value]||{t:'standard'};return s.t}
function styOn(){const t=styT();return t==='standard'||!!SS.t[t].ok[plan]}
function styAmt(){const t=styT();return t==='standard'||!styOn()?0:isU()?SS.t[t].u[plan]:SS.t[t].x[plan]}
function styLabel(){return SS.t[styT()].n+' ('+styName()+')'}
function styNote(){const t=styT();return t!=='standard'&&!styOn()?'Design charge for '+SS.t[t].n+': confirmed in your quotation':''}
function styShown(){const t=styT();return styName()+(t==='standard'?'':' ('+SS.t[t].n+')')}
function sync(){
 $('[data-s-ind]').textContent=indName();$('[data-s-sty]').textContent=styShown();
 const P=PL[plan],K=kit?KT[kit]:null;let once=K?kp(K):pp(P),year=0,from=false;const notes=new Set(),pend=[];
 lines=[K?[K.n+' ('+P.n+' plan + '+K.adds.map(x=>AD[x].n).join(', ')+')',kp(K),'']:[P.n+' plan',pp(P),'']];
 const sa=styAmt();if(sa){once+=sa;lines.push([styLabel(),sa,'',''])}
 $$('[data-add]:checked').forEach(c=>{const k=c.value,a=AD[k];if(K&&K.adds.includes(k))return;
  // A proposed price not yet approved: listed with a note, nothing added to the total.
  if(a.p){pend.push([a.n,k]);return}const q=Math.max(1,Math.min(60,parseInt(c.closest('[data-ad]').querySelector('[data-qty]')?.value||'1',10)||1));
  const free=a.free&&P.i>=PL[a.free].i,unit=free?0:a.price==='plan'?pp(P,k):ap(a),mo=a.unit==='per month',amt=a.unit==='per page'?unit*q:mo?unit*12:unit;
  if(a.unit==='per year'||mo)year+=amt;else once+=amt;if(a.from)from=true;if(anote(a))notes.add(anote(a));
  lines.push([a.n+(a.unit==='per page'?' ('+q+(q>1?' pages':' page')+')':'')+(mo?' (12 months)':'')+(free?' (free with '+P.n+')':'')+(a.yr?' setup':''),amt,a.unit==='per year'||mo?'yearly':'',k]);
  if(a.yr&&!free){year+=ayr(a);lines.push([a.n+' logins, backups and updates',ayr(a),'yearly',k])}});
 const sub=once+year,gst=Math.round(sub*GSTR());
 $('[data-est]').innerHTML=lines.map(([n,a,t])=>'<tr><td>'+E(n)+(t?' <small>'+t+'</small>':'')+'</td><td>'+inr(a)+'</td></tr>').join('')+(styNote()?'<tr class="stnote"><td colspan="2">'+E(styNote())+'</td></tr>':'')+pend.map(([n])=>'<tr class="stnote"><td colspan="2">'+E(n)+': price confirmed in your quotation</td></tr>').join('')+
  '<tr class="sub"><td>Subtotal</td><td>'+inr(sub)+'</td></tr>'+(isU()?'<tr class="taxn"><td colspan="2">'+NOTEH()+'</td></tr>':'<tr><td>GST 18%</td><td>'+inr(gst)+'</td></tr>')+'<tr class="tot"><td>'+(year?'Total, first year':'Total')+'</td><td>'+inr(sub+gst)+'</td></tr>'+
  (year?'<tr class="ren"><td>Renews each year from year 2</td><td>'+inr(withTax(year))+'</td></tr>':'');
 $('[data-estnote]').textContent=[from?'Prices marked "from" are starting prices; the final cost is confirmed in writing.':'',...notes,'Advance to start: '+inr((sub+gst)*0.7)+' (70%).'].filter(Boolean).join(' ');
 EST={once,year,sub,gst,total:sub+gst,from,notes:[...notes],pend,cur:isU()?'USD':'INR'};
 $$('[data-adg]').forEach(g=>{const n=g.querySelectorAll('[data-add]:checked').length,e=g.querySelector('[data-adgn]');e.hidden=!n;e.textContent=n+' chosen'});
}
// Timeline tabs and plan-group tabs.
document.addEventListener('click',e=>{
 const pb=e.target.closest('[data-plan]');if(pb){setPlan(pb.dataset.plan);$('#quote').scrollIntoView({behavior:smooth()})}
 const kb=e.target.closest('[data-kit]');if(kb){setKit(kb.dataset.kit);track('bundle_chosen',{kit:kb.dataset.kit});$('#quote').scrollIntoView({behavior:smooth()})}
 if(e.target.closest('[data-kitoff]'))setKit('');
 const cb=e.target.closest('[data-cmsadd]');if(cb){const l=$('[data-ad="'+cb.dataset.cmsadd+'"]'),c=l.querySelector('[data-add]');if(c.disabled&&l.dataset.min&&PL[plan].i<PL[l.dataset.min].i){if(kit)setKit('',true);setPlan(l.dataset.min)}if(!c.disabled){c.checked=true;c.dispatchEvent(new Event('change'))}track('cms_chosen',{level:cb.dataset.cmsadd});l.closest('details').open=true;$('#addons').scrollIntoView({behavior:smooth()})}
 if(e.target.closest('[data-pdf]')){proposal();track('proposal_download',{plan:kit||plan,cur:EST.cur,total:isU()?(EST.total<500?'under $500':EST.total<1300?'$500 to $1,300':'$1,300 plus'):EST.total<15000?'under 15k':EST.total<40000?'15k to 40k':'40k plus'})}
 const gb=e.target.closest('[data-pg]');if(gb)group(gb.dataset.pg);
 const tb=e.target.closest('[data-tlb]');if(tb){$$('[data-tlb]').forEach(x=>x.setAttribute('aria-selected',x===tb));$$('[data-tl]').forEach(o=>o.hidden=o.dataset.tl!==tb.dataset.tlb)}
 const up=e.target.closest('[data-upi]');if(up){e.preventDefault();const a=$('[data-upiamt]').value;if(!(+a>0)){$('[data-upiamt]').focus();return}location.href='upi://pay?pa='+encodeURIComponent(up.dataset.upi)+'&pn='+encodeURIComponent(up.dataset.upin)+'&am='+(+a).toFixed(2)+'&cu=INR&tn='+encodeURIComponent('THV website advance')}
});
// Call slot picker: next 6 working days, Monday to Saturday, IST office hours.
(function(){const dw=$('[data-days]'),tw=$('[data-times]'),hid=$('[data-slot]'),msg=$('[data-slotmsg]');if(!dw)return;let day='',time='';
 const fmt=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}),T=['10:00 am','11:00 am','12:00 pm','2:00 pm','3:00 pm','4:00 pm','5:00 pm','6:00 pm'];
 const days=[];const d=new Date();d.setHours(0,0,0,0);while(days.length<6){d.setDate(d.getDate()+1);if(d.getDay()!==0)days.push(new Date(d))}
 dw.innerHTML=days.map(x=>'<button type="button" role="radio" aria-checked="false" data-day="'+fmt(x)+'"><small>'+x.toLocaleDateString('en-IN',{weekday:'short'})+'</small><b>'+x.getDate()+'</b><small>'+x.toLocaleDateString('en-IN',{month:'short'})+'</small></button>').join('');
 tw.innerHTML=T.map(t=>'<button type="button" role="radio" aria-checked="false" data-time="'+t+'" disabled>'+t+'</button>').join('');
 const upd=()=>{$$('[data-day]').forEach(b=>b.setAttribute('aria-checked',b.dataset.day===day));$$('[data-time]').forEach(b=>{b.disabled=!day;b.setAttribute('aria-checked',b.dataset.time===time)});
  hid.value=day&&time?day+', '+time+' IST':day?day+', any time':'Any time';msg.textContent=day&&time?'Call requested for '+hid.value+'. We confirm the slot on WhatsApp or by phone.':day?'Now pick a time, or leave it and we call you any time that day.':'No slot picked: we will call you at a convenient time. Calls are Monday to Saturday, 10 am to 7 pm IST.'};
 dw.addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b){day=day===b.dataset.day?'':b.dataset.day;if(!day)time='';upd()}});
 tw.addEventListener('click',e=>{const b=e.target.closest('[data-time]');if(b&&day){time=time===b.dataset.time?'':b.dataset.time;upd()}});})();
// The proposal: built in the browser from exactly what the customer picked, saved with the browser's Save as PDF.
function proposal(){
 const f=Object.fromEntries(new FormData($('[data-qform]')));for(const k in f)f[k]=String(f[k]).trim();
 const P=PL[plan],K=kit?KT[kit]:null,v=new Date(now.getTime()+15*864e5),fd=o=>o.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
 const who=f.business||'Your business',sub2=[f.name,f.city].filter(Boolean).join(', ');
 const row=(a,b,c)=>'<tr'+(c?' class="'+c+'"':'')+'><td>'+a+'</td><td>'+b+'</td></tr>';
 const U$=isU(),price=lines.map(([n,a,t])=>row(E(n)+(t?' <small>billed yearly</small>':''),inr(a))).join('')+(styNote()?row(E(styNote()),'','pqsn'):'')+EST.pend.map(([n])=>row(E(n)+': price confirmed in your quotation','','pqsn')).join('')+row('Subtotal',inr(EST.sub),'sub')+(U$?row(E(NOTE),''):row('GST at 18%',inr(EST.gst)))+row(EST.year?'Total for the first year':'Total',inr(EST.total)+(U$?' <small>USD</small>':''),'tot');
 const adv=Math.round(EST.total*0.7),bal=EST.total-adv;
 const sched=row('<b>1. Advance to start</b><small>70%, paid when you accept this proposal</small>',inr(adv))+row('<b>2. Before go-live</b><small>30%, the website goes live after full payment</small>',inr(bal))+(EST.year?row('<b>From year 2, every year</b><small>Renewal of yearly items'+(U$?'':', with GST')+'</small>',inr(withTax(EST.year))):'');
 const seenK={},inc=['<li><b>'+E(P.n)+' plan</b><span>'+E(P.f.join('. '))+'.</span></li>'];
 // One line per add-on: a CMS has a setup line and a yearly line in the price table, but is listed once here with both amounts.
 lines.slice(1).forEach(l=>{const k=l[3];if(!k||seenK[k])return;seenK[k]=1;const a=AD[k],two=lines.filter(x=>x[3]===k);
  const amt=two.length>1?' <small>('+two.map(x=>inr(x[1])+(x[2]?' a year':' setup')).join(', then ')+')</small>':'';inc.push('<li><b>'+E(a.n)+amt+'</b><span>'+E(a.d)+'</span></li>')});
 if(styT()!=='standard')inc.push('<li><b>'+E(styLabel())+(styOn()?'':' <small>(charge confirmed in your quotation)</small>')+'</b><span>'+E(SS.t[styT()].b)+' The pages and features are the same as in every style.</span></li>');
 EST.pend.forEach(([n,k])=>inc.push('<li><b>'+E(n)+' <small>(price confirmed in your quotation)</small></b><span>'+E(AD[k].d)+'</span></li>'));
 if(K)K.adds.forEach(k=>inc.push('<li><b>'+E(AD[k].n)+' <small>(in your bundle)</small></b><span>'+E(AD[k].d)+'</span></li>'));
 const t=TL[plan==='starterpro'?'pro':P.g==='small'?'small':'business'];
 const chosen=k=>lines.some(l=>l[3]===k)||(K&&K.adds.indexOf(k)>-1);const dq=(f.domainOwned||'');
 const notIn=[];if(!chosen('host'))notIn.push('Hosting and SSL, '+inr(pp(P,'host'))+' a year (not needed if you already have hosting)');if(!chosen('domain')&&!/^Yes/.test(dq))notIn.push('Domain name, from '+inr(ap(AD.domain))+' a year (not needed if you already own one)');

 const glance=[['Plan',P.n+(K?' ('+K.n+')':'')],['Pages',P.pages],['Ready in',P.days],['Design style',styShown()],['Business type',indName()],[EST.year?'First-year total':'Total',inr(EST.total)+(U$?' USD':' with GST')]];
 $('[data-printq] [data-pqbody]').innerHTML=
 '<div class="pqmeta"><div><span>Proposal no.</span><b>'+REF+'</b></div><div><span>Date</span><b>'+fd(now)+'</b></div><div><span>Valid until</span><b>'+fd(v)+'</b></div></div>'+
 '<section class="pqcover"><p class="pqk">Website proposal</p><h1>A new website for '+E(who)+'</h1>'+(sub2?'<p class="pqfor">Prepared for '+E(sub2)+'</p>':'')+'<p class="pqby">Prepared by The Harsmit Ventures, Ahmedabad</p></section>'+
 '<h2><span>1</span>Your website at a glance</h2><div class="pqg">'+glance.map(([a,b])=>'<div><span>'+a+'</span><b>'+E(b)+'</b></div>').join('')+'</div>'+
 '<h2><span>2</span>Price</h2><table class="pqt">'+price+'</table>'+(EST.year?'<p class="pqs">Yearly items renew at '+inr(withTax(EST.year))+' a year'+(U$?'':' with GST')+', from the go-live date.</p>':'')+
 (notIn.length?'<div class="pqni"><b>Not in this total, add only if you need it</b><ul>'+notIn.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul><small>'+(U$?E(NOTE):'Prices plus 18% GST.')+'</small></div>':'')+'<h2><span>3</span>Payment schedule</h2><table class="pqt pqpay">'+sched+'</table>'+
 '<h2><span>4</span>What is included</h2><ul class="pqinc">'+inc.join('')+'</ul>'+
 '<h2><span>5</span>From yes to live</h2><ol class="pqtl">'+t.map(([d,s])=>'<li><b>'+d+'</b><span>'+s+'</span></li>').join('')+'</ol><p class="pqs">The clock starts when we have your advance, text and photos.'+(P.g==='small'?'':' Enterprise timelines are agreed in writing.')+'</p>'+
 '<h2><span>6</span>Terms</h2><ul class="pqterms">'+(U$?TERMS_USD:TERMS).concat(EST.notes).concat(EST.from?['Items marked "from" are starting prices. Any difference is confirmed in writing before work starts.']:[]).concat(TAXTERMS).map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>'+
 '<div class="pqnote"><b>Please note</b><p>The sample websites on our site use made-up businesses to show designs. Your website is designed for your business, so its pages, text, photos and features can differ from any sample. What we deliver is what this proposal and your written quotation describe. Results such as enquiries or rankings are not promised, because they depend on your market and how you use the website.</p></div>'+'<div class="pqsign"><div><p>Accepted by the client</p><span>Name and signature</span><span>Date</span></div><div><p>For The Harsmit Ventures</p><span>Name and signature</span><span>Date</span></div></div>'+
 '<p class="pqf">'+(U$?'Prices are from the published US dollar price list of The Harsmit Ventures and are the same for every international client. This proposal is not an invoice; an invoice is issued for each payment.':'Prices are from the published price list of The Harsmit Ventures and are the same for every customer. This proposal is not a tax invoice; a GST invoice is issued for each payment.')+'<br>'+E(CO)+'</p>';
 const t0=document.title;document.title='THV proposal '+REF+(f.business?' '+f.business:'');window.print();setTimeout(()=>document.title=t0,1000)}
ind.addEventListener('change',sync);
sty.addEventListener('change',()=>{try{localStorage.setItem('thvStyle',sty.value)}catch(e){}sync()});
$$('input[name=plan]').forEach(r=>r.addEventListener('change',()=>setPlan(r.value)));
$$('[data-add]').forEach(c=>c.addEventListener('change',()=>{const g=c.closest('[data-one]');if(g&&c.checked)$$('[data-one="'+g.dataset.one+'"] [data-add]').forEach(o=>{if(o!==c&&!o.disabled)o.checked=false});sync()}));
$$('[data-cmi]').forEach(i=>i.addEventListener('input',()=>{const o=$('[data-cmo="'+i.dataset.cmi+'"]');if(o)o.textContent=i.dataset.cmi==='price'?(+i.value>0?Math.round(+i.value).toLocaleString('en-IN'):'0'):(i.value.trim()||' ')}));
$$('[data-qty]').forEach(q=>q.addEventListener('input',()=>{const c=q.closest('[data-ad]').querySelector('[data-add]');if(!c.checked&&!c.disabled)c.checked=true;sync()}));
const qf=$('[data-qform]'),qerr=$('[data-qerr]'),qbtn=$('[data-qsubmit]'),qok=$('[data-qok]');
// Server-side bot check: the server signs the time the form was opened; it refuses requests sent too soon after.
let qtok='',qtokAt=0;const getTok=()=>fetch(API,{method:'GET'}).then(r=>r.json()).then(j=>{if(j&&j.token){qtok=j.token;qtokAt=Date.now()}}).catch(()=>{});
qf.addEventListener('focusin',()=>{if(!qtok)getTok()},{once:true});
const mob=s=>{let d=String(s).replace(/\\D/g,'');if(d.length>10&&d.startsWith('00'))d=d.slice(2);if(d.length>10&&d.startsWith('91'))d=d.slice(2);if(d.length>10&&d.startsWith('0'))d=d.slice(1);return /^[6-9]\\d{9}$/.test(d)?d:''};
// Numbers outside India: typed with + or 00 and a country code other than 91 (same rule as the server, functions/api/quote.js).
const intl=s=>{s=String(s).trim();if(!/^(\\+|00)/.test(s))return '';const d=s.replace(/\\D/g,'').replace(/^00/,'');return /^[1-9]\\d{7,14}$/.test(d)&&!d.startsWith('91')?d:''};
const phPh=()=>{const p=qf.elements.phone;if(p)p.placeholder=isU()?'With country code, e.g. +44 20 7946 0000':'10-digit mobile'};phPh();
function bad(msg,el){qerr.textContent=msg;qerr.hidden=false;if(el){el.setAttribute('aria-invalid','true');el.focus()}}
qf.addEventListener('submit',async e=>{e.preventDefault();qerr.hidden=true;qf.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 const f=Object.fromEntries(new FormData(qf));for(const k in f)f[k]=String(f[k]).trim();
 for(const [k,m] of [['name','Please enter your name.'],['business','Please enter your business name.'],['phone','Please enter your mobile number.'],['email','Please enter your email.'],['city','Please enter your city.']])if(!f[k])return bad(m,qf.elements[k]);
 if(!mob(f.phone)&&!intl(f.phone))return bad(isU()?'Please enter your phone number with the country code, starting with +.':'Please enter a 10-digit mobile number.',qf.elements.phone);
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(f.email))return bad('Please check your email address.',qf.elements.email);
 if(!f.consent)return bad('Please tick the box to agree to how we use your details.',qf.elements.consent);
 Object.assign(f,{currency:EST.cur,items:lines.map(([n,a,t])=>[n,a,t]),totals:{sub:EST.sub,gst:EST.gst,total:EST.total,year:EST.year},intent:f.intent==='accept'?'accept':'call',quoteLink:quoteLink(),industry:indName(),style:styShown(),styleKey:sty.value,styleTier:styT(),planKey:plan,kitKey:kit,designCharge:styAmt(),ref:REF,level:kit?KT[kit].n+' ('+inr(kp(KT[kit]))+') on '+PL[plan].n:PL[plan].n+' ('+inr(pp(PL[plan]))+')',addons:lines.slice(1).map(([n,a,t])=>n+': '+inr(a)+(t?' '+t:'')).concat(EST.pend.map(([n])=>n+': price confirmed in your quotation')),pendingKeys:EST.pend.map(p=>p[1]),estimate:[...$$('[data-est] tr')].slice(lines.length).map(r=>r.cells[1]?r.cells[0].textContent+': '+r.cells[1].textContent:r.cells[0].textContent).join('; '),page:location.href.split('#')[0],consent:f.consent==='yes',marketing:f.marketing==='yes',noticeVersion:'${L.updated}'});
 qbtn.disabled=true;qbtn.textContent='Sending...';
 try{if(!qtok||Date.now()-qtokAt>9e6)await getTok();const w=qtokAt+3300-Date.now();if(w>0)await new Promise(r=>setTimeout(r,w));f.token=qtok;
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.ok)throw new Error(j.error||'send');
  qf.querySelectorAll('fieldset,.small,.qacts,.consent').forEach(x=>x.hidden=true);const cp=j.copied?' We have emailed a copy of your proposal to '+f.email+'.':'';if(f.intent==='accept'){qok.querySelector('h3').textContent='Thank you, your acceptance is with us';qok.querySelector('p').textContent='We will call you within 2 working hours on working days to confirm, then send the 70% advance request. Your proposal number is '+REF+'.'+cp}else if(cp)qok.querySelector('p').textContent+=cp;qok.hidden=false;qok.focus();track('quote_sent',{intent:f.intent,plan:kit||plan})}
 catch(err){bad(err.message&&err.message!=='send'&&!/fetch|network|load/i.test(err.message)?err.message:'Sorry, we could not send your request just now. Please email ${D.thvEmail} or call ${D.thvPhone}.');qbtn.disabled=false;qbtn.innerHTML='Send and email me my proposal <i class="bi bi-send"></i>'}
});
// Plan finder: 4 answers to a plan or bundle, using the same price list.
const track=(n,d)=>{try{window.va&&window.va('event',{name:n,data:d||{}})}catch(e){}};
(function(){const box=$('[data-qz]');if(!box)return;const qs=$$('[data-qs]'),bar=$('[data-qzbar]'),res=$('[data-qres]');let A={},at=0;
 const show=i=>{at=i;qs.forEach((q,k)=>q.hidden=k!==i);res.hidden=true;bar.style.width=(i/qs.length*100)+'%';if(i)qs[i].querySelector('button').focus()};
 const price=r=>r.kit?kp(KT[r.kit]):pp(PL[r.plan])+r.adds.reduce((t,a)=>t+(typeof AD[a].price==='number'?ap(AD[a]):0),0);
 function pick(a){const b=+a.budget,t=a.type,g=a.goal;
  if(t==='company'){if(b>=99)return{plan:'enterprise',adds:['seo','thvcrm'],why:'A premium website for a company with many products, branches or clients, with SEO and a full CRM for your sales team.'};if(b>=50)return{plan:'growth',adds:['seo','crmlite'],why:'Room for product and industry pages, with SEO so buyers find you and a CRM to follow up every enquiry.'};if(b>=25)return{plan:'essential',adds:['gbp','seo'],why:'A proper company website with up to 20 pages, set up to be found on Google.'};return{plan:'starterpro',adds:['gbp'],why:'A solid start within your budget: up to 12 pages with the text written for you.'}}
  if(t==='online'||g==='sell'){if(b>=25)return{kit:'shoponline',why:'Everything to take orders and payments online: a shop for up to 50 products and a payment gateway.'};return{kit:'godigital',why:'Within your budget, start by getting found and taking orders on WhatsApp. The online shop can be added later (it needs Starter Pro or above).'}}
  if(t==='health'){if(b>=50)return{plan:'growth',adds:['book','gbp','reviews'],why:'A richer clinic website with online appointments, your Google profile and a steady flow of patient reviews.'};if(b>10)return{kit:'clinickit',why:'Made for clinics: online appointments, your Google profile and patient reviews.'};return{plan:'starterplus',adds:['gbp'],why:'Within your budget: a clinic website plus your Google profile, so patients find you on Maps.'}}
  if(t==='food'){if(b>=50)return{plan:'growth',adds:['wa','book','gbp','reviews'],why:'A richer website with your menu on WhatsApp, table bookings, your Google profile and reviews.'};if(b>10)return{kit:'restokit',why:'Made for food businesses: menu on WhatsApp, table bookings, your Google profile and reviews.'};return{kit:'godigital',why:'Within your budget: a website, your Google profile and a WhatsApp catalogue for your menu.'}}
  if(t==='edu'){if(b>=50)return{plan:'growth',adds:['gbp','waauto','crmlite'],why:'Course pages, automatic WhatsApp replies to enquiries and a CRM to follow up every admission lead.'};if(b>10)return{kit:'schoolkit',why:'Made for schools and classes: up to 20 pages, WhatsApp automation and a CRM for admission enquiries.'};return{plan:'starterplus',adds:['gbp'],why:'Within your budget: a website for your classes plus your Google profile, so parents find you.'}}
  if(b>=50)return{plan:'growth',adds:['gbp','seo'],why:'A richer website with more pages, animation, SEO and your Google profile.'};
  if(g==='book')return b>10?{plan:'starterplus',adds:['book','gbp'],why:'Customers book a slot on your website, and you are on Google Maps.'}:{plan:'starter',adds:['gbp'],why:'Within your budget: a website with tap-to-call and WhatsApp, plus your Google profile. Online booking can be added later.'};
  if(g==='manage')return b>10?{plan:'essential',adds:['crmlite','gbp'],why:'Every enquiry goes into one pipeline with follow-up reminders, and you are on Google Maps.'}:{plan:'starterplus',adds:['crm'],why:'Within your budget: every enquiry saved to a Google Sheet so nothing is missed.'};
  return{kit:'godigital',why:'The quickest way to get online: a website, your Google profile and a WhatsApp catalogue.'}}
 function result(quiet){const r=pick(A);const items=r.kit?[PL[KT[r.kit].plan].n+' plan'].concat(KT[r.kit].adds.map(x=>AD[x].n)):[PL[r.plan].n+' plan'].concat(r.adds.map(x=>AD[x].n));
  const extra=A.now==='ok'?'<p class="small">You already have a website: we can rebuild it on your current domain, so untick hosting or domain if you have them.</p>':'';
  res.innerHTML='<p class="kick">Our suggestion</p><h3>'+(r.kit?E(KT[r.kit].n):E(PL[r.plan].n)+' plan'+(r.adds.length?' with '+r.adds.length+' add-on'+(r.adds.length>1?'s':''):''))+'</h3><p>'+E(r.why)+'</p><ul>'+items.map(x=>'<li><i class="bi bi-check2" aria-hidden="true"></i>'+E(x)+'</li>').join('')+'</ul><p class="fndt"><b>'+inr(price(r))+'</b> '+(isU()?'<small>'+NOTEH()+'</small>':'+ GST <small>('+inr(price(r)*1.18)+' with GST)</small>')+'</p>'+extra+'<div class="fndbt"><button type="button" class="hb gold" data-quse>Use this in my quote <i class="bi bi-arrow-down"></i></button><button type="button" class="hb line" data-qagain>Start again</button></div>';
  res.dataset.r=JSON.stringify(r);qs.forEach(q=>q.hidden=true);res.hidden=false;bar.style.width='100%';if(quiet)return;res.focus();track('finder_result',{type:A.type,budget:A.budget,result:r.kit||r.plan})}
 document.addEventListener('thv:cur',()=>{if(!res.hidden&&res.dataset.r)result(1)});
 box.addEventListener('click',e=>{const a=e.target.closest('[data-qa]');if(a){A[a.closest('[data-qs]').dataset.qs]=a.dataset.qa;at+1<qs.length?show(at+1):result()}
  if(e.target.closest('[data-qback]'))show(Math.max(0,at-1));
  if(e.target.closest('[data-qagain]')){A={};show(0)}
  if(e.target.closest('[data-quse]')){const r=JSON.parse(res.dataset.r);applyQuote(r.kit||'',r.plan||'',r.adds||[]);
   const cur=$('[name=current]');if(cur)cur.value=A.now==='none'?'No, this will be our first':A.now==='old'?'Yes, we want a new one':'Yes, we want to improve it';
   if(A.now!=='none'){const dm=$('[name=domainOwned]');if(dm)dm.value='Yes, we already have one'}
   $('#quote').scrollIntoView({behavior:smooth()})}});
})();
// Apply a plan, bundle and add-ons, used by the finder and by shared links.
function applyQuote(k,p,adds,qty){setKit('',true);$$('[data-add]').forEach(c=>{if(!c.disabled)c.checked=false});
 if(k&&KT[k])setKit(k);else setPlan(PL[p]?p:plan);
 (adds||[]).forEach(a=>{const c=$('[data-add][value="'+a+'"]');if(c&&!c.disabled)c.checked=true});
 if(qty)for(const a in qty){const q=$('[data-ad="'+a+'"] [data-qty]');if(q)q.value=Math.max(1,Math.min(60,+qty[a]||1))}
 group(PL[plan].g==='business'?'business':'small');sync();openChosen()}
// Unfold the add-on groups that hold a chosen add-on (after a bundle, the finder or a shared link fills the quote).
function openChosen(){$$('[data-adg]').forEach(g=>{if(g.querySelector('[data-add]:checked'))g.open=true})}
// Folded sections (details): a link or address ending in #bundles, #styles, #cms, #tax-note or #addons opens what holds it.
function openTo(h){if(!h||h.length<2)return;let t=null;try{t=document.querySelector(h)}catch(e){return}if(!t)return;let o=false;for(let d=t.closest('details');d;d=d.parentElement?d.parentElement.closest('details'):null)if(!d.open){d.open=true;o=true}if(o)setTimeout(()=>t.scrollIntoView({behavior:smooth()}),30)}
window.addEventListener('hashchange',()=>openTo(location.hash));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)openTo(a.getAttribute('href'))});
// Share: a link that reopens exactly this quote.
function quoteLink(){const u=new URL(location.origin+location.pathname);u.searchParams.set(kit?'kit':'plan',kit||plan);
 const ad=lines.slice(1).map(l=>l[3]).filter(Boolean).concat(EST.pend.map(p=>p[1]));if(ad.length)u.searchParams.set('add',ad.join(','));
 const q=$$('[data-qty]').map(i=>{const k=i.closest('[data-ad]').dataset.ad;return ad.includes(k)&&+i.value>1?k+':'+(+i.value):''}).filter(Boolean);if(q.length)u.searchParams.set('q',q.join(','));
 if(ind.value)u.searchParams.set('i',ind.value);if(sty.value!=='classic')u.searchParams.set('style',sty.value);if(isU())u.searchParams.set('cur','usd');return u.toString()+'#quote'}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-share]')){const t='My website quote from The Harsmit Ventures: '+lines.map(l=>l[0]).join(', ')+'. Total '+inr(EST.total)+(isU()?' (USD). ':' with GST. ')+'See it here: '+quoteLink();window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');track('quote_shared',{via:'whatsapp'})}
 const cp=e.target.closest('[data-copy]');if(cp){const l=quoteLink(),done=()=>{cp.innerHTML='<i class="bi bi-check2"></i> Link copied';setTimeout(()=>cp.innerHTML='<i class="bi bi-link-45deg"></i> Copy link',2200)};
  (navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(done,()=>{prompt('Copy this link',l)});track('quote_shared',{via:'link'})}
});
// Accept or call: changes the send button.
$$('[name=intent]').forEach(r=>r.addEventListener('change',()=>{const acc=$('[name=intent]:checked').value==='accept';qbtn.innerHTML=acc?'Accept proposal and send <i class="bi bi-check2-circle"></i>':'Send and email me my proposal <i class="bi bi-send"></i>'}));
// The ₹ / $ switch: redraw every amount the script wrote.
document.addEventListener('thv:cur',()=>{phPh();if(kit)setKit(kit);else setPlan(plan)});
const Q=new URLSearchParams(location.search);
if(Q.get('i')&&IN[Q.get('i')])ind.value=Q.get('i');
let st='classic';try{st=localStorage.getItem('thvStyle')||'classic'}catch(e){}if(SS.s[Q.get('style')])st=Q.get('style');sty.value=SS.s[st]?st:'classic';
const qp=Q.get('plan'),qk=Q.get('kit');
const qa=(Q.get('add')||'').split(',').filter(a=>AD[a]),qq={};(Q.get('q')||'').split(',').forEach(x=>{const [a,n]=x.split(':');if(AD[a])qq[a]=n});
if(qa.length||Object.keys(qq).length)applyQuote(KT[qk]?qk:'',qp,qa,qq);else if(qk&&KT[qk])setKit(qk);else setPlan(PL[qp]?qp:plan);
group(Q.get('group')==='business'||(PL[qp]&&PL[qp].g==='business')?'business':'small');
openTo(location.hash);
}</script>`;

  const pricing = head('Website Prices · The Harsmit Ventures', `Fixed website prices from ${inr(fromSmall)} plus GST. Small business and business plans, bundles, add-ons and yearly costs, with an instant proposal for exactly what you choose.`, site + '/pricing') + `<body class="prc">
${header('/pricing')}
<main>
<section class="pph"><div class="w hsplit"><div>
<p class="kick">Website prices</p><h1>Simple, <em>fixed prices.</em></h1><p class="lead">One fixed, one-time price to design and build your website. Every customer pays the same, and you get a full proposal the moment you choose.</p>
${U.sw('pphsw')}
<div class="pphb"><a class="hb gold ppfind" href="#help"><i class="bi bi-signpost-split" aria-hidden="true"></i> Not sure what to choose? Answer 4 questions</a><a class="ppcmp" href="/compare"><i class="bi bi-bar-chart-line" aria-hidden="true"></i> How do these prices compare with a developer or an app builder?</a></div>
</div>
<aside class="hx" aria-label="Prices at a glance"><p class="hxh">At a glance</p>
<a class="hxr" href="#plans"><span class="hxi" aria-hidden="true"><i class="bi bi-shop"></i></span><span><small>Small business plans</small><b>from ${mSmall}</b><em>Up to 12 pages · live in 7 to 10 working days</em></span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
<a class="hxr" href="/pricing?group=business#plans"><span class="hxi" aria-hidden="true"><i class="bi bi-building"></i></span><span><small>Business plans</small><b>from ${mBig}</b><em>20 to 80+ pages · custom design</em></span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
<a class="hxr" href="#bundles"><span class="hxi" aria-hidden="true"><i class="bi bi-gift"></i></span><span><small>Bundles</small><b>from ${mKit}</b><em>A website plus the add-ons you need, for one price</em></span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
<p class="hxn"><i class="bi bi-info-circle" aria-hidden="true"></i> <span>These prices are for making the website only. Domain, hosting and other running costs are extra: <a href="#running">see running costs</a>.</span></p>
</aside></div></section>

<section class="pps howp" id="how" aria-labelledby="how-h"><div class="w">
<h2 id="how-h">How your price is worked out</h2>
<div class="hwf">
<div class="hwc"><span class="hwn">1</span><b>Website plan</b><small>Pick a plan by the number of pages you need.</small><em>from ${mSmall}</em></div>
<span class="hwo" aria-hidden="true">+</span>
<div class="hwc"><span class="hwn">2</span><b>Design look</b><small>Standard styles are included. Premium or Animated adds a one-time design charge.</small><em>${STON ? `Premium from + ${m(styleX('premium', small[0].key), styleU('premium', small[0].key), sk('premium', small[0].key))}` : 'Standard included'}</em></div>
<span class="hwo" aria-hidden="true">+</span>
<div class="hwc"><span class="hwn">3</span><b>Add-ons</b><small>Only if you want them, such as online booking or an online shop.</small><em>Optional</em></div>
<span class="hwo" aria-hidden="true">=</span>
<div class="hwc hwt"><i class="bi bi-receipt" aria-hidden="true"></i><b>Your website price</b><small>Paid once.${U.only('inr', ' Plus 18% GST.')} 70% to start, 30% before go-live.</small><em>One-time</em></div>
</div>
<div class="runbox" id="running" aria-labelledby="run-h"><div class="rbh"><i class="bi bi-exclamation-circle" aria-hidden="true"></i><div><h3 id="run-h">Not included in the website price: running costs</h3><p>The website price is for designing and building your website only. These are paid separately to keep it online. Skip any you already have.</p></div></div>
<ul class="rbl">
<li><b>Domain name</b><span>from ${m(dom, 'addon.domain')} a year</span></li>
<li><b>Hosting and SSL</b><span>${m(small[0].host, 'plan.' + small[0].key + '.host')} a year for small business plans, ${m(big[0].host, 'plan.' + big[0].key + '.host')} a year for business plans</span></li>
<li><b>Yearly maintenance <small>optional</small></b><span>${m(small[0].amc, 'plan.' + small[0].key + '.amc')} or ${m(big[0].amc, 'plan.' + big[0].key + '.amc')} a year: updates, backups and small changes</span></li>
<li><b>Business email</b><span>Mailboxes billed by the email provider at their rates (we set it up for ${m(AD.email[4], 'addon.email')} one-time)</span></li>
<li><b>Payment gateway fees</b><span>Charged by the gateway on each payment, only if you take online payments</span></li>
<li><b>App store fees</b><span>Google Play $25 once, Apple $99 a year, only if you take an app</span></li>
<li><b>WhatsApp and chat usage</b><span>Charged by use, only with WhatsApp automation or the chat assistant</span></li>
<li><b>Changes after go-live</b><span>Charged separately, or covered by yearly maintenance</span></li>
</ul>
<p class="ppn">${U.tax('Our amounts are plus 18% GST.', 's')}</p>
</div>
</div></section>

<section class="pps alt" id="plans"><div class="w">
<div class="ppsh"><div><h2>Choose your plan</h2><p>Each price is one-time and covers designing and building your website.</p></div>
<div class="seg pptabs" role="tablist" aria-label="Plan type"><button type="button" role="tab" aria-selected="true" data-pg="small">Small business · from ${mSmall}</button><button type="button" role="tab" aria-selected="false" data-pg="business">Business · from ${mBig}</button></div></div>
<div class="pcgrid" data-pgp="small" role="tabpanel" aria-label="Small business plans"><p class="pcfor">For cafés, restaurants, salons, shops and local services getting online, many for the first time.</p>${small.map(planCard).join('')}</div>
<div class="pcgrid" data-pgp="business" role="tabpanel" aria-label="Business plans" hidden><p class="pcfor">For established firms, factories, hospitals, schools and brands that need more pages and a custom design.</p>${big.map(planCard).join('')}</div>
<div class="every"><h3>Included in every plan</h3><ul><li><i class="bi bi-phone" aria-hidden="true"></i>Works on every phone and computer</li><li><i class="bi bi-whatsapp" aria-hidden="true"></i>WhatsApp, call and enquiry buttons</li><li><i class="bi bi-geo-alt" aria-hidden="true"></i>Google Maps and opening hours</li><li><i class="bi bi-calendar-check" aria-hidden="true"></i>A fixed price and delivery date</li></ul></div>
</div></section>

${finderHtml}

<section class="quote" id="quote"><div class="w qg">
<div><h2>Build your quote and get your proposal</h2><p class="lead">Pick your plan and any add-ons. The total${U.only('inr', ' with GST')} updates as you go, and you can download a complete proposal at any time.</p>
<div class="bdon" data-kiton hidden><i class="bi bi-gift" aria-hidden="true"></i><div><b><span data-kitname></span> applied</b><span data-kitdesc></span></div><button type="button" class="hb line" data-kitoff>Remove bundle</button></div>
<fieldset class="qplan"><legend><span class="qn">1</span> Your plan</legend><p class="qgl">Small business</p><div class="qpl">${small.map(planRadio).join('')}</div><p class="qgl">Business</p><div class="qpl">${big.map(planRadio).join('')}</div></fieldset>
<fieldset class="adds" id="addons"><legend><span class="qn">2</span> Add-ons (optional${U.only('inr', ', prices plus GST')})</legend><p class="small adhint">Tap a group to see its add-ons.</p>${groupsHtml}</fieldset>
<form class="qf" id="details" data-qform novalidate><fieldset><legend><span class="qn">3</span> Your details</legend><p class="small" style="margin:-4px 0 14px">Add your details to put your name on your proposal. Send it to us and we email you a copy, or just download it.</p><div class="qfg">
<label class="fd"><span>Your name *</span><input name="name" autocomplete="name" required maxlength="80"></label>
<label class="fd"><span>Business name *</span><input name="business" autocomplete="organization" required maxlength="120"></label>
<label class="fd"><span>Mobile number *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="10-digit mobile"></label>
<label class="fd"><span>Email *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
<label class="fd"><span>City *</span><input name="city" autocomplete="address-level2" required maxlength="60"></label>
<label class="fd"><span>Your type of business</span><select data-ind><option value="">Choose your business type</option>${opts('')}</select></label>
<label class="fd"><span>Design style</span><select data-sty>${styleOpts}</select></label>
<label class="fd"><span>Do you have a website now?</span><select name="current"><option>No, this will be our first</option><option>Yes, we want a new one</option><option>Yes, we want to improve it</option></select></label>
<label class="fd"><span>Do you own a domain name?</span><select name="domainOwned"><option>Not sure</option><option>Yes, we already have one</option><option>No, we need one</option></select></label>
<div class="fd full slots"><span id="slotl">Book a call slot (optional)</span><div class="sday" role="radiogroup" aria-labelledby="slotl" data-days></div><div class="stime" role="radiogroup" aria-label="Call time" data-times></div><input type="hidden" name="callTime" value="Any time" data-slot><p class="small" data-slotmsg>No slot picked: we will call you at a convenient time. Calls are Monday to Saturday, 10 am to 7 pm IST.</p></div>
<label class="fd full"><span>Anything else we should know?</span><textarea name="notes" rows="4" maxlength="1500" placeholder="Pages you need, websites you like, a deadline..."></textarea></label>
<div class="fd full intent" role="radiogroup" aria-labelledby="intl"><span id="intl">What would you like to do?</span><label class="ck"><input type="radio" name="intent" value="call" checked><span><b>Call me to discuss</b> We call you, answer your questions and confirm the details.</span></label><label class="ck"><input type="radio" name="intent" value="accept"><span><b>I accept this proposal, please start</b> We call to confirm, then send the 70% advance request. Nothing is charged now.</span></label></div>
<label class="hp" aria-hidden="true">Leave this empty<input name="company_site" tabindex="-1" autocomplete="off"></label>
</div></fieldset>
<div class="consent"><p class="cnote"><b>How we use your details:</b> ${esc(L.entity)} will use your name, business name, mobile number, email, city and the choices above only to contact you and prepare your quote. They are emailed to our team, with a copy of your proposal to you, through our service providers (our website host and Resend). We keep them for up to 12 months from our last contact unless you become a client. You can access, correct or delete them, or withdraw consent, at any time by writing to <a href="mailto:${esc(L.grievanceEmail)}">${esc(L.grievanceEmail)}</a>. You can also complain to the Data Protection Board of India. Read the full <a href="/privacy" ${ext}>Privacy Notice</a>.</p>
<label class="ck"><input type="checkbox" name="consent" value="yes" required><span>I agree that THV may use my details to contact me about this quote, as explained above. *</span></label>
<label class="ck"><input type="checkbox" name="marketing" value="yes"><span>Also send me occasional offers and updates from THV by email or WhatsApp. (Optional)</span></label>
<p class="small">By sending this form you also accept our <a href="/terms" ${ext}>Terms of Use</a>.</p></div>
<p class="qerr" data-qerr role="alert" hidden></p>
<div class="qacts"><button class="hb pri qbtn" type="submit" data-qsubmit>Send and email me my proposal <i class="bi bi-send"></i></button><button type="button" class="hb line" data-pdf><i class="bi bi-file-earmark-pdf" aria-hidden="true"></i> Download PDF</button></div>
<p class="small">We email you a copy and call within 2 working hours on working days. No payment or commitment at this stage.</p>
<div class="qok" data-qok tabindex="-1" hidden><i class="bi bi-check-circle-fill" aria-hidden="true"></i><div><h3>Thank you, we have your request</h3><p data-qokp>Someone from The Harsmit Ventures will call you within 2 working hours on working days.</p><button type="button" class="hb line" data-pdf><i class="bi bi-file-earmark-pdf"></i> Download your proposal (PDF)</button></div></div>
</form></div>
<aside class="sum" aria-live="polite"><div class="sumh"><h3>Your estimate</h3>${U.sw('sumsw')}</div><dl><dt>Business type</dt><dd data-s-ind></dd><dt>Design style</dt><dd data-s-sty></dd></dl>
<table class="est"><tbody data-est></tbody></table>
<p class="small" data-estnote></p>
<div class="shr"><button type="button" class="hb line" data-share><i class="bi bi-whatsapp" aria-hidden="true"></i> Share</button><button type="button" class="hb line" data-copy><i class="bi bi-link-45deg" aria-hidden="true"></i> Copy link</button></div>
<a class="hb gold" href="#details" style="width:100%">Get your proposal <i class="bi bi-arrow-down" aria-hidden="true"></i></a><p class="small sumn">Add your details to get it by email or download it, with every price${U.only('inr', ', GST')}, payment schedule and timeline.</p>
${payOn ? `<div class="paybox" data-cur="inr"><h4><i class="bi bi-shield-lock"></i> Accepted our written quotation?</h4><p class="small">Pay the 70% advance online. Please pay only the amount written in your quotation.</p>${PAY.upiId ? `<label class="fd"><span>Amount in your quotation (₹)</span><input type="number" min="1" inputmode="numeric" data-upiamt></label><a class="hb gold" data-upi="${esc(PAY.upiId)}" data-upin="${esc(PAY.upiName || L.entity)}" href="#">Pay by UPI app</a><p class="small">UPI ID: <b>${esc(PAY.upiId)}</b></p>` : ''}${PAY.razorpayLink ? `<a class="hb line" href="${esc(PAY.razorpayLink)}" ${ext}>Pay by card or net banking</a>` : ''}</div>` : ''}</aside>
</div></section>

<section class="pps alt" id="more" aria-labelledby="more-h"><div class="w">
<div class="ppsh"><div><h2 id="more-h">More options</h2><p>Open any item for the details. You can pick all of them in the quote builder above.</p></div></div>
<div class="mopts">
<details class="mo" id="bundles"><summary><span class="moi"><i class="bi bi-gift" aria-hidden="true"></i></span><span class="mot"><b>Bundles: a plan plus add-ons for one lower price</b><small>From ${mKit}. Ready-made for shops, clinics, restaurants and schools.</small></span></summary><div class="mob">
<div class="bdgrid">${D.kits.map(bundle).join('')}</div>
<p class="ppn">Bundles do not include hosting or a domain. ${U.tax('All prices plus 18% GST.', 's')}</p></div></details>
<details class="mo" id="styles"><summary><span class="moi"><i class="bi bi-palette2" aria-hidden="true"></i></span><span class="mot"><b>Design styles: Standard, Premium and Animated</b><small>Which of the ${D.styles.length} styles is in which group, and what it adds.</small></span></summary><div class="mob">${stylesHtml}</div></details>
<details class="mo" id="cms"><summary><span class="moi"><i class="bi bi-pencil-square" aria-hidden="true"></i></span><span class="mot"><b>Edit your website yourself (CMS)</b><small>Three levels, from ${m(AD.cms1[4], 'addon.cms1')} setup. Try the sample editor.</small></span></summary><div class="mob">${cmsHtml}</div></details>
</div></div></section>

<section class="pps" id="timeline"><div class="w"><div class="tlw"><div class="tlh"><h2>From yes to live</h2><div class="seg" role="tablist" aria-label="Delivery time"><button type="button" role="tab" aria-selected="true" data-tlb="small">Small business plans · 7 working days</button><button type="button" role="tab" aria-selected="false" data-tlb="business">Essential and Growth · 15 working days</button></div></div>${tl('small')}${tl('business')}<p class="rnote">The clock starts when we have your advance, text and photos. Enterprise timelines are agreed in your quotation. Starter Pro takes up to 10 working days.</p></div></div></section>

<section class="pps alt" id="terms"><div class="w two2">
<div class="howpay2"><h2>How payment works</h2><ul>${D.terms.map(t => `<li><i class="bi bi-check2-circle" aria-hidden="true"></i>${/GST/.test(t) ? U.alt(esc(t), esc(TERM_USD)) : esc(t)}</li>`).join('')}</ul>${U.taxBox(esc)}</div>
<div class="pfaq"><h2>Questions about prices</h2>${faqs.map(([q, a, c]) => `<details${c ? ` data-cur="${c}"${c === 'usd' ? ' hidden' : ''}` : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="pps"><div class="w"><p class="svclink"><i class="bi bi-diagram-3"></i><span><b>Need more than a website?</b> CRM, WhatsApp automation, a 24x7 chat assistant, GST invoices and Android and iOS apps.</span><a class="hb line" href="/services">See services and demos</a></p></div></section>
</main>
${LEGAL.footer()}
<div class="printq" data-printq aria-hidden="true"><div class="pqtop"><img src="/assets/thv-logo.webp" alt="The Harsmit Ventures: One Hub, Finance. Tech. AI." width="153" height="80"><div class="pqco"><b>The Harsmit Ventures</b><span>${esc(D.thvPhone)}</span><span>${esc(D.thvEmail)}</span></div></div><div data-pqbody></div></div>
${U.script}${pricingScript}</body></html>`;

  return { home, pricing };
};
