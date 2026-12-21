// Level layer: what each sample level adds, so the step from Essential to Growth to Enterprise is easy to see.
//   strip      "What this level includes" and "What the next level adds", on every sample page. Its text comes only
//              from D.levels (features and sample), the same lists the level cards and the Compare panel show.
//   Growth     photo gallery, enquiry section with a map block, blog teaser (plus FAQ, reviews and animation from build.js)
//   Enterprise client logo strip, filterable catalogue, sample estimate calculator, printable brochure, careers page,
//              English and Hindi language switch, richer motion (off under prefers-reduced-motion).
// Everything is built from the industry content files, so it works for every industry. Nothing is sent or stored.
module.exports = ({ D, esc, waLink, sec, head2, PR, pagesOf, file, label }) => {
  const NEXT = { basic: 'mid', mid: 'enterprise' };
  const LVURL = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  // Online shops (I.shop) take their level lists from D.shopLevels, so the strip, nudge and Compare panel describe
  // shop features. Names, page counts and prices still come from D.levels and D.plans.
  const levelOf = (I, l) => I && I.shop && D.shopLevels && D.shopLevels[l] ? Object.assign({}, D.levels[l], D.shopLevels[l]) : D.levels[l];
  const own = (l, I) => levelOf(I, l).features;
  const adds = (l, I) => own(l, I).filter(f => !/^Everything in /.test(f));
  // HTML: the THV price switches with the visitor's currency (assets/cur.js, src/usd.js).
  const U = require('./usd.js');
  const addonName = k => { const a = D.addons.find(x => x[0] === k); return a ? `${esc(a[2])} add-on (${U.m(a[4], 'addon.' + k)}${U.tax(' + GST', 'i')})` : ''; };
  // Shops: a real cart and checkout is an add-on on any plan, so say so next to the level lists.
  const shopNote = I => I && I.shop ? `<p class="lvs lvshop"><i class="bi bi-info-circle" aria-hidden="true"></i> The cart and checkout here are demos. Taking real orders and payments on your website needs the ${addonName('shop')} and the ${addonName('pay')}.</p>` : '';
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const group = I => (D.industries.find(x => x.slug === I.slug) || {}).group || 'Services';
  const mapsHref = a => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a);
  const MSG = `<p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp.</p>`;
  const opts = I => I.services.map(x => `<option>${esc(x[0])}</option>`).join('');

  // ---------- the level strip (THV chrome) ----------
  const pagesIn = (I, l) => `${pagesOf(I, l).length} pages in this sample`;
  function strip(I, lv, k) {
    const L = levelOf(I, lv), nx = NEXT[lv];
    const li = a => a.map(f => `<li><i class="bi bi-check2" aria-hidden="true"></i>${esc(f)}</li>`).join('');
    const here = `<div class="lvc"><p class="lvk">You are viewing ${esc(L.name)}</p><h2 id="lvinc-h">What ${esc(L.name)} includes</h2><ul>${li(own(lv, I))}</ul><p class="lvs"><b>In this sample (${pagesOf(I, lv).length} pages):</b> ${L.sample.map(esc).join('. ')}.</p>${shopNote(I)}</div>`;
    let next;
    if (nx) {
      const N = D.levels[nx], target = pagesOf(I, nx).includes(k) ? file(I, k) : 'index.html';
      next = `<div class="lvc nx"><p class="lvk">Next level</p><h2>What ${esc(N.name)} adds</h2><ul class="plus">${adds(nx, I).map(f => `<li><i class="bi bi-plus-lg" aria-hidden="true"></i>${esc(f)}</li>`).join('')}</ul><a class="lvgo" href="../${nx}/${target}">Open the ${esc(N.name)} sample <i class="bi bi-arrow-right" aria-hidden="true"></i></a></div>`;
    } else {
      next = `<div class="lvc nx all"><p class="lvk">Top level</p><h2>Everything included</h2><p>${esc(L.name)} has every feature of ${esc(D.levels.basic.name)} and ${esc(D.levels.mid.name)}, plus the premium features listed here.</p><button type="button" class="lvgo" data-cmpopen>Compare all three levels <i class="bi bi-arrow-right" aria-hidden="true"></i></button></div>`;
    }
    return `<aside class="lvinc" aria-labelledby="lvinc-h"><div class="wrap lvincw">${here}${next}</div></aside>`;
  }
  // The same lists as one line, for the level nudge
  const nudge = (lv, I) => { const nx = NEXT[lv]; return nx ? { name: D.levels[nx].name, key: nx, text: adds(nx, I).slice(0, 3).map(f => /^[A-Z]{2}/.test(f) ? f : f[0].toLowerCase() + f.slice(1)).join('; ') } : null; };
  // For the Compare panel: computed page count first, then the sample list
  const sampleList = (I, l) => [pagesIn(I, l), ...levelOf(I, l).sample];

  // ---------- Growth and up ----------
  function gallery(I) {
    const cap = i => (I.segments[i] || I.services[i] || [I.name])[0];
    const fig = PR.has(I)
      ? i => `<figure class="rv" style="--d:${i * 60}ms">${PR.img(I, [3, 4, 5, 6, 7, 8][i], '', '(max-width:700px) 50vw, 380px')}</figure>`
      : i => `<figure class="rv noimg" style="--d:${i * 60}ms"><i class="bi ${I.icon}" aria-hidden="true"></i><figcaption>${esc(cap(i))}</figcaption></figure>`;
    return sec('galg-band', head2('Photo gallery', `A look at ${I.short} and our work in ${I.city}.`) + `<div class="galg">${[0, 1, 2, 3, 4, 5].map(fig).join('')}</div>`);
  }
  const mapBlock = I => {
    const [n, a] = I.locations[0];
    return `<figure class="mapb"><div class="mapart" aria-hidden="true"><svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"><rect width="400" height="240" class="m0"/><path class="m1" d="M-10 170C80 150 140 190 220 150S350 80 420 96"/><path class="m2" d="M120-10L150 250M290-10L250 250M-10 70H420"/><path class="m3" d="M30 20h60v34H30zM190 92h46v40h-46zM310 150h60v50h-60zM40 190h50v30H40z"/></svg><span class="pin"><i class="bi bi-geo-alt-fill"></i></span></div>
<figcaption><b>${esc(n)}</b><span>${esc(a)}</span><span class="small">Open Monday to Saturday, 9:30 am to 7:30 pm</span><a class="btn sec sm" href="${mapsHref(a)}" target="_blank" rel="noopener"><i class="bi bi-map" aria-hidden="true"></i> Open in Google Maps</a></figcaption></figure>`;
  };
  const enquiry = I => sec('alt enq-band', `<div class="enq"><div class="rv"><p class="kick">Send an enquiry</p><h2>Tell us what you need</h2><p class="lead">Share a few details and ${esc(I.short)} replies within working hours. You can also call or WhatsApp us.</p>
<form class="form" data-form novalidate><div class="qrow"><label>Your name<input name="n" required autocomplete="name"></label><label>Phone number<input name="p" type="tel" required autocomplete="tel"></label></div><label>What do you need?<select name="s">${opts(I)}</select></label><label>When should we call?<select name="t"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><label>Message<textarea name="m" rows="3"></textarea></label><button class="btn pri" type="submit">Send enquiry</button>${MSG}</form></div>
<div class="rv"><h2 class="vh">Find us</h2>${mapBlock(I)}</div></div>`);
  const blogTeaser = I => sec('', head2('From our blog', 'Helpful guides from our team.') + `<div class="grid three">${I.posts.slice(0, 3).map(([t, d], i) => `<a class="card post rv" style="--d:${i * 60}ms" href="blog.html"><span class="thumb"><i class="bi ${I.icon}" aria-hidden="true"></i></span><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Read article <i class="bi bi-arrow-right" aria-hidden="true"></i></span></a>`).join('')}</div>`);

  // ---------- Enterprise ----------
  const initials = c => c.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const logos = I => `<section class="logos" aria-labelledby="logos-h"><div class="wrap"><h2 class="logoh" id="logos-h">Trusted by businesses across ${esc(I.city)}</h2></div><div class="marq lgmarq"><div>${[...I.clients, ...I.clients].map((c, i) => `<span class="lg s${i % 4}"${i >= I.clients.length ? ' aria-hidden="true"' : ''}><b aria-hidden="true">${esc(initials(c))}</b>${esc(c)}</span>`).join('')}</div><button type="button" class="mqp" aria-pressed="false" aria-label="Pause the moving list"><i class="bi bi-pause-fill" aria-hidden="true"></i></button></div><p class="wrap note">Sample client names for this demo website.</p></section>`;

  const careersLike = I => I.extraPage === 'careers';
  const NOTCAT = /career|join our team|opening|guide|calculator|notice|teacher training|get involved/i;
  function catalogue(I) {
    const cats = [['svc', 'Services', I.services.map(([t, d]) => [t, d, ''])], ['seg', label(I, 'segments'), I.segments.map(([t, d]) => [t, d, ''])]];
    if (!careersLike(I) && !NOTCAT.test(I.extraTitle)) cats.push(['ext', I.extraTitle, I.jobs.map(([t, d, x]) => [t, d, x])]);
    const n = cats.reduce((a, c) => a + c[2].length, 0);
    const items = cats.flatMap(([k, name, arr]) => arr.map(([t, d, x]) => `<li class="ctit" data-cat="${k}" data-t="${esc((t + ' ' + d + ' ' + x).toLowerCase())}"><span class="cttag">${esc(name)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p>${x ? `<p class="ctx">${esc(x)}</p>` : ''}<a href="${waLink(`Hi ${I.short}, I am interested in: ${t}`)}" target="_blank" rel="noopener">Ask about this <i class="bi bi-arrow-right" aria-hidden="true"></i></a></li>`)).join('');
    return `<section class="band ctlg-band" id="catalogue"><div class="wrap">${head2('Browse our catalogue', `Everything ${I.short} offers in one place. Filter by type or search by name.`)}
<div class="ctlg" data-catalog><div class="ctf"><div class="ctb" role="group" aria-label="Filter the catalogue">${[['all', 'All'], ...cats.map(c => [c[0], c[1]])].map(([k, nm], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${esc(nm)}</button>`).join('')}</div>
<label class="cts"><span class="vh">Search the catalogue</span><i class="bi bi-search" aria-hidden="true"></i><input type="search" data-q placeholder="Search" autocomplete="off"></label></div>
<p class="ctc" role="status" aria-live="polite" data-ctc>${n} of ${n} items shown</p><ul class="ctg">${items}</ul><p class="ctempty" data-empty hidden>No items match. Try another word or pick All.</p></div></div></section>`;
  }

  // Sample estimate: base figures come from the industry group's typical sale (D.roi), scaled per service.
  const FACT = [0.6, 0.8, 1, 1.2, 1.5, 2];
  function calculator(I) {
    if ((D.noPriceEstimate || []).includes(I.slug)) return '';
    const sale = (D.roi[group(I)] || { sale: 4000 }).sale;
    const base = I.services.map((s, i) => Math.max(100, Math.round(sale * FACT[i % FACT.length] / 100) * 100));
    const chip = (name, list) => `<div class="chips">${list.map(([l, v], i) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${i === 1 ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>`;
    return `<section class="band alt qc-band" id="estimate"><div class="wrap"><div class="qcalc" data-qcalc data-base="${esc(JSON.stringify(base))}">
<div class="qci"><p class="kick">Sample estimate</p><h2>Work out a sample estimate</h2><p>Pick a service and a few options. The estimate is worked out in your browser: nothing is sent and no payment is taken.</p>
<label>Service<select data-qs>${I.services.map((s, i) => `<option value="${i}">${esc(s[0])}</option>`).join('')}</select></label>
<label>Quantity, visits or people<span class="qstep"><button type="button" data-qd="-1" aria-label="One less"><i class="bi bi-dash-lg" aria-hidden="true"></i></button><input type="number" data-qn min="1" max="50" value="1" inputmode="numeric"><button type="button" data-qd="1" aria-label="One more"><i class="bi bi-plus-lg" aria-hidden="true"></i></button></span></label>
<fieldset><legend>How soon</legend>${chip('qt-' + I.slug, [['Planned ahead', '0.9'], ['Standard', '1'], ['Priority', '1.2']])}</fieldset>
<fieldset><legend>Extras</legend><div class="chips"><label class="chip"><input type="checkbox" data-qx="0.1"><span>Site visit or consultation</span></label><label class="chip"><input type="checkbox" data-qx="0.08"><span>Follow-up support</span></label></div></fieldset></div>
<div class="qco"><p>Sample estimate</p><output data-qo aria-live="polite">${inr(Math.round(base[0] * 0.9 / 100) * 100)} to ${inr(Math.round(base[0] * 1.1 / 100) * 100)}</output><p class="small">Example figures for this demo website, not a quote. Plus taxes where they apply. Your website shows your own prices and rules.</p><a class="btn pri wide" href="contact.html">Ask for an exact quote</a></div>
</div></div></section>`;
  }

  const ROLES = I => [
    ['Customer care executive', 'Answer calls, WhatsApp and walk-in enquiries, and keep customers updated.', 'Full time'],
    ['Sales and enquiries executive', `Explain our services to customers in ${I.city} and follow up on enquiries.`, 'Full time'],
    ['Operations assistant', 'Plan the day, keep records and make sure work is done on time.', 'Full time'],
    ['Marketing intern', 'Help with photos, social media posts and the website.', 'Internship']
  ];
  const careers = I => sec('', `<div class="list">${ROLES(I).map(([t, w, x], i) => `<div class="row rv" style="--d:${i * 50}ms"><div><h3>${esc(t)}</h3><p>${esc(w)}</p></div><span class="tag">${esc(x)}</span><a class="btn sm" href="${waLink(`Hi ${I.short}, I want to apply for: ${t}`)}" target="_blank" rel="noopener">Apply on WhatsApp</a></div>`).join('')}</div><p class="note">Sample job openings for this demo website.</p>`)
    + sec('alt', head2('Why work with us') + `<div class="grid three">${[['bi-mortarboard', 'Training from day one', 'Learn the work with a senior team member beside you.'], ['bi-calendar-check', 'Fixed hours', 'Clear shifts and a weekly day off.'], ['bi-graph-up-arrow', 'Room to grow', `Many of our team leads at ${I.short} started as freshers.`]].map(([ic, t, d], i) => `<div class="card rv" style="--d:${i * 60}ms"><i class="bi ${ic}" aria-hidden="true"></i><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);
  const careersTitle = 'Careers';

  const more = I => sec('alt', `<div class="more2"><a class="card rv more-c" href="brochure.html"><i class="bi bi-file-earmark-richtext" aria-hidden="true"></i><h3>Download our brochure</h3><p>A printable summary of ${esc(I.short)}: services, numbers, clients and contact details. Print it or save it as a PDF.</p><span class="more">View the brochure <i class="bi bi-arrow-right" aria-hidden="true"></i></span></a>
<a class="card rv more-c" href="${careersLike(I) ? file(I, 'extra') : 'careers.html'}"><i class="bi bi-people" aria-hidden="true"></i><h3>We are hiring</h3><p>See open roles at ${esc(I.short)} in ${esc(I.city)} and apply on WhatsApp.</p><span class="more">See careers <i class="bi bi-arrow-right" aria-hidden="true"></i></span></a></div>`);

  // ---------- printable brochure (built once per industry, no server, no PDF library) ----------
  function brochure(I, head) {
    const L = I.locations;
    const ph = PR.has(I) ? `<figure class="bcov">${PR.img(I, 1, '', '(max-width:800px) 100vw, 800px', true)}</figure>` : '';
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Brochure · ${esc(I.brand)}</title>${head}
<style>:root{--p:${I.p};--s:${I.s};--a:${I.a};--ink:${I.ink};--hf:'${I.font}'}</style></head><body class="bro">
<div class="btool"><a class="bback" href="index.html"><i class="bi bi-arrow-left" aria-hidden="true"></i> Back to the website</a><button type="button" class="bprint" data-print><i class="bi bi-printer" aria-hidden="true"></i> Print or save as PDF</button></div>
<main class="bpage"><header class="bhead"><span class="blogo"><i class="bi ${I.icon}" aria-hidden="true"></i></span><div><p class="bk">${esc(I.name)} · ${esc(I.city)}</p><h1>${esc(I.brand)}</h1><p class="btag">${esc(I.tagline)}</p></div></header>
${ph}<p class="bintro">${esc(I.intro)}</p>
<ul class="bstats">${I.stats.map(([n, l]) => `<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}</ul>
<section><h2>What we do</h2><ul class="bgrid">${I.services.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ul></section>
<section><h2>${esc(I.segTitle)}</h2><p class="bline">${I.segments.map(s => esc(s[0])).join(' · ')}</p></section>
<section><h2>Results for our clients</h2><ul class="bgrid">${I.cases.map(([t, w, r]) => `<li><h3>${esc(t)}</h3><p>${esc(w)}. ${esc(r)}.</p></li>`).join('')}</ul></section>
<section><h2>Some of our clients</h2><p class="bline">${I.clients.map(esc).join(' · ')}</p></section>
<section class="bcontact"><h2>Contact</h2><p>${esc(D.thvPhone)} · ${esc(D.thvEmail)}</p><p>${L.map(([n, a]) => `${esc(n)}: ${esc(a)}`).join('<br>')}</p></section>
<p class="bnote">Sample brochure for a made-up business, made by The Harsmit Ventures for this demo website. Names, figures and results are examples. Contact details reach The Harsmit Ventures.</p></main>
<script>document.querySelector('[data-print]').addEventListener('click',function(){window.print()})</script></body></html>`;
  }

  // ---------- language switch (English and Hindi headings and menu) ----------
  const HI = {
    'Shop': 'दुकान', 'Checkout': 'चेकआउट', 'Offers': 'ऑफ़र', 'Shop by category': 'कैटेगरी के हिसाब से देखें', 'Featured products': 'ख़ास प्रोडक्ट', 'Recently viewed': 'हाल ही में देखे गए', 'Order for an event or your team': 'इवेंट या टीम के लिए ऑर्डर करें', 'Shipping, returns and payment': 'डिलीवरी, वापसी और पेमेंट', 'Need help choosing?': 'चुनने में मदद चाहिए?', 'Delivery address': 'डिलीवरी का पता', 'Order summary': 'ऑर्डर की जानकारी', 'Our story': 'हमारी कहानी',
    'Home': 'होम', 'About': 'हमारे बारे में', 'Services': 'सेवाएँ', 'Catalogue': 'कैटलॉग', 'Case studies': 'केस स्टडी', 'Locations': 'हमारी शाखाएँ', 'Careers': 'करियर', 'Blog': 'ब्लॉग', 'FAQ': 'सवाल जवाब', 'Contact': 'संपर्क',
    'Our services': 'हमारी सेवाएँ', 'What customers say': 'ग्राहक क्या कहते हैं', 'What guests say': 'मेहमान क्या कहते हैं', 'What clients say': 'क्लाइंट क्या कहते हैं', 'What members say': 'सदस्य क्या कहते हैं',
    'Common questions': 'आम सवाल', 'How it works': 'काम कैसे होता है', 'Most asked for': 'सबसे ज़्यादा माँग', 'Browse our catalogue': 'हमारा कैटलॉग देखें', 'Work out a sample estimate': 'अनुमानित खर्च देखें',
    'Tell us what you need': 'बताइए आपको क्या चाहिए', 'From our blog': 'हमारे ब्लॉग से', 'Download our brochure': 'हमारा ब्रोशर डाउनलोड करें', 'We are hiring': 'हमें लोगों की ज़रूरत है', 'Why work with us': 'हमारे साथ काम क्यों करें',
    'Frequently asked questions': 'अक्सर पूछे जाने वाले सवाल', 'Contact us': 'संपर्क करें', 'Our locations': 'हमारी शाखाएँ', 'Who we are': 'हम कौन हैं', 'Reach us': 'हमसे जुड़िए', 'Photo gallery': 'फ़ोटो गैलरी', 'Find us': 'हमें यहाँ पाइए'
  };
  const hiOf = (t, I) => HI[t] || (t === 'About ' + I.short ? `${I.short} के बारे में` : t === 'Inside ' + I.short ? `${I.short} की एक झलक` : t.startsWith('Trusted by businesses across ') ? `${I.city} के कारोबारों का भरोसा` : '');
  const addHi = (html, I) => html.replace(/<(h1|h2|h3)((?: [a-z-]+="[^"]*")*)>([^<]+)<\/\1>/g, (m, tag, at, t) => { const h = hiOf(t, I); return h && !/data-hi=/.test(at) ? `<${tag}${at} data-hi="${esc(h)}">${t}</${tag}>` : m; });
  const navHi = (k, I, text) => { const h = hiOf(text, I) || HI[{ cases: 'Case studies', locations: 'Locations', careers: 'Careers', catalogue: 'Catalogue', shop: 'Shop', checkout: 'Checkout' }[k]] || ''; return h ? ` data-hi="${esc(h)}"` : ''; };
  const langSwitch = `<div class="langsw" role="group" aria-label="Language" data-langsw><button type="button" data-lang="en" aria-pressed="true" lang="en" aria-label="English">EN</button><button type="button" data-lang="hi" aria-pressed="false" lang="hi" aria-label="हिन्दी (Hindi)">हि</button></div>`;

  return { FOOTONLY: ['catalogue', 'careers'], levelOf, strip, nudge, sampleList, gallery, mapBlock, mapsHref, enquiry, blogTeaser, logos, catalogue, calculator, careers, careersTitle, careersLike, more, brochure, addHi, navHi, langSwitch, LVURL };
};
