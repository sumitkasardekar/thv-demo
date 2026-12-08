// Main page of the sample-websites site: finder, samples, fixed-price plans, quote builder with priced add-ons.
module.exports = function hubPage(ctx, ready) {
  const { D, esc, waLink, LV, STY, LEGAL, thumb } = ctx;
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const groups = [...new Set(D.industries.map(i => i.group))];
  const list = D.industries.filter(x => ready[x.slug]);
  const first = ready.appliances ? 'appliances' : list[0].slug;
  const styleNote = { classic: 'Light and simple', modern: 'Clean with colour bands', bold: 'Dark and premium' };
  const planFor = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
  const defaultPlan = 'starterplus';

  // Add-on price label; host and amc depend on the plan, so they get data-* and JS keeps them in step.
  const addonPrice = a => {
    const [k, , , , price, unit, o = {}] = a;
    if (price === 'plan') return `<span data-planprice="${k}">${inr(P[defaultPlan][k])}</span> ${unit}`;
    return `${o.from ? 'from ' : ''}${inr(price)} ${o.setup ? 'setup' : unit}${o.free ? `<span class="free" data-free="${o.free}"> · free with ${P[o.free].name} and above</span>` : ''}`;
  };
  const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
  const demoHref = d => d === 'chat' ? 'clinic/enterprise/index.html#chat' : d;
  const kitWorth = k => P[k.plan].price + k.adds.reduce((t, a) => t + AD[a][4], 0);

  const panels = list.map(x => {
    const I = ready[x.slug];
    return `<section class="panel" id="${x.slug}" data-name="${esc(x.name)}" data-group="${esc(x.group)}"${x.slug === first ? '' : ' hidden'}>
<div class="ph"><div><p class="eyb"><i class="bi ${I.icon}"></i>${esc(x.group)}</p><h2>${esc(x.name)}</h2><p>Sample brand: <b>${esc(I.brand)}</b>, ${esc(I.city)}. Open any level and click around like a real website.</p></div></div>
<div class="lvgrid">${LV.map(l => { const L = D.levels[l], pl = P[planFor[l]]; return `<article class="lv" data-lv="${l}"><div class="shot"><div class="tb3"><i></i><i></i><i></i><span>${esc(I.short.toLowerCase().replace(/[^a-z]/g, ''))}.in</span></div><div class="vp" data-w="1280" data-h="800" data-src="${x.slug}/${l}/index.html"></div></div><div class="lvb"><p class="tag">Your pick</p><h3>${L.name}</h3><p class="pr">${inr(pl.price)} <small>+ GST</small></p><p class="excl sm">Hosting, domain and add-ons extra</p><p class="pg">${L.pages}</p><p>${L.blurb}</p><ul>${L.features.map(f => `<li><i class="bi bi-check2"></i>${f}</li>`).join('')}</ul>${l === 'basic' ? '<p class="mini"><i class="bi bi-info-circle"></i> Starter plans from ₹4,999 use this design with fewer pages.</p>' : ''}
<div class="lvbtn"><a class="hb pri" data-open="${l}" href="${x.slug}/${l}/index.html">Open live sample <i class="bi bi-box-arrow-up-right"></i></a><button type="button" class="hb ghost" data-plan="${planFor[l]}">Choose ${L.name}</button></div></div></article>`; }).join('')}</div></section>`;
  }).join('');

  const opts = groups.map(g => `<optgroup label="${esc(g)}">${list.filter(i => i.group === g).map(i => `<option value="${i.slug}"${i.slug === first ? ' selected' : ''}>${esc(i.name)}</option>`).join('')}</optgroup>`).join('');

  const planCard = p => `<article class="plan${p.tag ? ' hot' : ''}">${p.tag ? `<p class="ptag">${p.tag}</p>` : ''}<h3>${p.name}</h3><p class="best">${esc(p.best)}</p>
<p class="amt">${inr(p.price)}<small> + GST</small></p><p class="gst">${inr(Math.round(p.price * 1.18))} with 18% GST</p><p class="excl"><i class="bi bi-info-circle"></i> Does not include hosting, domain, business email or other add-ons.</p>
<ul class="meta"><li><i class="bi bi-files"></i>${p.pages}</li><li><i class="bi bi-calendar3"></i>${p.days}</li></ul>
<ul class="feat">${p.features.map(f => `<li><i class="bi bi-check2"></i>${esc(f)}</li>`).join('')}</ul>
<div class="pbtn"><button type="button" class="hb ${p.tag ? 'gold' : 'pri'}" data-plan="${p.key}">Choose ${p.name}</button><a class="hb line" data-sample="${p.sample}" href="#samples">See the design</a></div></article>`;

  const planRadio = p => `<label><input type="radio" name="plan" value="${p.key}"${p.key === defaultPlan ? ' checked' : ''}><span><b>${p.name}</b><small>${p.pages}</small><em>${inr(p.price)}</em></span></label>`;
  const addonRow = a => {
    const [k, ic, n, d, , unit, o = {}] = a;
    return `<label class="ad" data-ad="${k}"${o.min ? ` data-min="${o.min}"` : ''}><input type="checkbox" value="${k}" data-add="${esc(n)}"><i class="bi ${ic}" aria-hidden="true"></i><span><b>${n}</b><small>${esc(d)}</small><em class="ap">${addonPrice(a)}</em>${unit === 'per page' ? `<span class="qty">Pages <input type="number" min="1" max="60" value="1" inputmode="numeric" data-qty aria-label="Number of pages for ${esc(n)}"></span>` : ''}${o.min ? `<span class="need">From ${P[o.min].name} plan</span>` : ''}<span class="inkit">Included in your kit</span>${o.demo ? `<a class="seedemo" href="${demoHref(o.demo)}" target="_blank" rel="noopener">See demo <i class="bi bi-box-arrow-up-right"></i></a>` : ''}</span></label>`;
  };

  // Client-side price data: only what the estimate needs.
  const PJS = JSON.stringify(Object.fromEntries(D.plans.map(p => [p.key, { n: p.name, price: p.price, host: p.host, amc: p.amc, i: D.plans.indexOf(p) }])));
  const AJS = JSON.stringify(Object.fromEntries(D.addons.map(([k, , n, , price, unit, o = {}]) => [k, { n, price, unit, from: !!o.from, setup: !!o.setup, min: o.min || '', free: o.free || '', note: o.note || '' }])));
  const KJS = JSON.stringify(Object.fromEntries(D.kits.map(k => [k.key, { n: k.name, price: k.price, plan: k.plan, adds: k.adds }])));
  const IJS = JSON.stringify(Object.fromEntries(list.map(x => { const I = ready[x.slug]; return [x.slug, [I.brand, I.city, x.group, x.name]]; })));
  const PAY = D.payment || {};
  const payOn = !!(PAY.upiId || PAY.razorpayLink);
  const kitCard = k => { const w = kitWorth(k); return `<article class="kit"><div class="kith"><i class="bi ${k.icon}" aria-hidden="true"></i><div><h3>${esc(k.name)}</h3><p>${esc(k.best)}</p></div></div>
<p class="kamt">${inr(k.price)}<small> + GST</small></p><p class="kworth">Worth ${inr(w)} if bought separately · <b>you save ${inr(w - k.price)}</b></p>
<ul class="feat"><li><i class="bi bi-check2"></i>${P[k.plan].name} website (${P[k.plan].pages.toLowerCase()})</li>${k.adds.map(a => `<li><i class="bi bi-check2"></i>${esc(AD[a][2])}</li>`).join('')}</ul>
<p class="excl"><i class="bi bi-info-circle"></i> Hosting, domain and other add-ons are extra.</p><button type="button" class="hb pri" data-kit="${k.key}">Choose this kit</button></article>`; };
  const kitRadio = k => `<label><input type="radio" name="kit" value="${k.key}"><span><b>${esc(k.name)}</b><small>${P[k.plan].name} + ${k.adds.length} add-ons</small><em>${inr(k.price)}</em></span></label>`;
  const groupsHtml = (D.addonGroups || [['Add-ons', D.addons.map(a => a[0])]]).map(([g, ks]) => `<div class="adg"><p class="adgh">${esc(g)}</p>${ks.map(k => addonRow(AD[k])).join('')}</div>`).join('');
  const realWork = (D.realWork || []).length ? `<section class="real" id="work"><div class="w"><h2>Websites we have built</h2><div class="rwg">${D.realWork.map(r => `<a class="rw" href="${esc(r.url)}" target="_blank" rel="noopener">${r.image ? `<img src="${esc(r.image)}" alt="${esc(r.name)} website" loading="lazy">` : ''}<b>${esc(r.name)}</b><span>${esc(r.industry)}${r.city ? ', ' + esc(r.city) : ''}</span>${r.quote ? `<q>${esc(r.quote)}</q>` : ''}</a>`).join('')}</div></div></section>` : '';
  const videos = (D.videos || []).length ? `<section class="vids" id="videos"><div class="w"><h2>Watch in 60 seconds</h2><div class="vg">${D.videos.map(v => /youtube|youtu\.be/.test(v.src) ? `<figure><iframe src="${esc(v.src)}" title="${esc(v.title)}" loading="lazy" allowfullscreen></iframe><figcaption>${esc(v.title)}</figcaption></figure>` : `<figure><video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ''} controls preload="none" playsinline></video><figcaption>${esc(v.title)}</figcaption></figure>`).join('')}</div></div></section>` : '';
  const dom = AD.domain[4];
  const roiField = (k, label, min, max, step, pre = '', post = '') => `<label class="rf"><span>${label}</span><span class="rv2">${pre}<input type="number" data-r="${k}" min="${min}" max="${max}" step="${step}" inputmode="decimal" aria-label="${label}">${post}</span><input type="range" data-rr="${k}" min="${min}" max="${max}" step="${step}" aria-hidden="true" tabindex="-1"></label>`;
  const steps = {
    small: [['Day 1', 'Call, plan and 70% advance', 'bi-telephone'], ['Day 2', 'You send text and photos', 'bi-images'], ['Days 3 to 5', 'Design and build', 'bi-brush'], ['Day 6', 'Your review and changes', 'bi-chat-square-text'], ['Day 7', 'Final payment and go live', 'bi-rocket-takeoff']],
    business: [['Days 1 to 2', 'Call, plan and 70% advance', 'bi-telephone'], ['Days 3 to 4', 'Content, sitemap and design direction', 'bi-diagram-3'], ['Days 5 to 10', 'Design and build every page', 'bi-brush'], ['Days 11 to 13', 'Your review and changes', 'bi-chat-square-text'], ['Days 14 to 15', 'Testing, SEO setup and go live', 'bi-rocket-takeoff']]
  };
  const tl = k => `<ol class="tl2" data-tl="${k}"${k === 'small' ? '' : ' hidden'}>${steps[k].map(([d, t, ic]) => `<li><i class="bi ${ic}" aria-hidden="true"></i><b>${d}</b><span>${t}</span></li>`).join('')}</ol>`;
  const roiSection = `<section class="roi" id="roi"><div class="w">
<div class="rhead"><p class="kick2">Why a website pays</p><h2>What could a website earn you?</h2><p class="lead">Set the numbers to match your business. We start you with typical example figures for <b data-roi-ind></b>. Your cost comes from the plan and add-ons you pick in the quote below.</p></div>
<div class="rgrid"><form class="rin" data-roi aria-label="ROI calculator inputs" novalidate>
${roiField('visits', 'Website visitors a month', 50, 20000, 50)}${roiField('enq', 'Visitors who enquire', 0.5, 15, 0.5, '', '%')}${roiField('win', 'Enquiries who become customers', 1, 90, 1, '', '%')}${roiField('sale', 'Average sale', 100, 1000000, 100, '₹')}${roiField('margin', 'Your profit on a sale', 5, 80, 1, '', '%')}
<button type="button" class="hb line" data-roi-reset><i class="bi bi-arrow-counterclockwise"></i> Back to example figures</button></form>
<div class="rout"><div class="rtiles"><p><small>New enquiries a month</small><b data-o="enq"></b></p><p><small>New customers a month</small><b data-o="cust"></b></p><p><small>Extra profit a month</small><b data-o="profit"></b></p><p class="hi"><small>Pays for itself in</small><b data-o="payback"></b></p></div>
<figure class="rchart"><figcaption><span><i class="lc"></i>Your website cost, first year with GST: <b data-o="cost"></b></span><span><i class="lp"></i>Profit from website customers, added up</span></figcaption><svg data-roi-chart viewBox="0 0 640 280" role="img" aria-label="Chart of website cost against profit over 12 months"></svg></figure>
<p class="rnote"><i class="bi bi-info-circle"></i> Example estimate only, based on the numbers above. It is not a promise of enquiries, sales or profit. Real results depend on your market, prices, competition and how quickly you reply to enquiries.</p></div></div>
<div class="upl"><div><h3>What each add-on could add</h3><p>Example extra profit a month from each add-on, using your numbers and a modest uplift for each. Tap one to add it to your quote.</p></div><div class="ubars" data-ubars></div></div>
<div class="offl"><h3>Every month without a website, at your numbers</h3><div class="ofg"><div><i class="bi bi-search" aria-hidden="true"></i><b data-o="lost-v"></b><span>people may look for a business like yours online and not find you</span></div><i class="bi bi-arrow-right oar" aria-hidden="true"></i><div><i class="bi bi-person-walking" aria-hidden="true"></i><b data-o="lost-e"></b><span>enquiries could go to a competitor who has a website</span></div><i class="bi bi-arrow-right oar" aria-hidden="true"></i><div><i class="bi bi-currency-rupee" aria-hidden="true"></i><b data-o="lost-s"></b><span>of sales a month could be missed</span></div></div><p class="rnote">Example, worked out from your numbers above.</p></div>
<div class="cmp3"><div><h3>3-year cost: three ways to get online</h3><p>For the plan you picked, with hosting and a domain for 3 years. Before GST.</p></div><div class="c3" data-c3></div><p class="rnote">Other options are typical market examples to compare against, not quotes. Prices vary by provider and plan, and a do-it-yourself builder also takes your own time to set up and keep updated.</p></div>
<div class="tlw"><div class="tlh"><h3>From yes to live</h3><div class="seg" role="tablist" aria-label="Delivery time"><button type="button" role="tab" aria-selected="true" data-tlb="small">Small business plans · 7 working days</button><button type="button" role="tab" aria-selected="false" data-tlb="business">Essential and Growth · 15 working days</button></div></div>${tl('small')}${tl('business')}<p class="rnote">The clock starts when we have your advance, text and photos. Enterprise timelines are agreed in your quotation.</p></div>
<div class="gmock"><div><h3>How customers find you on Google</h3><p>An illustration of a search like <b data-g-q></b>, before and after you have a website and a Google Business Profile.</p></div>
<div class="gg"><div class="gcard before"><p class="gtag">Before</p><div class="gbar"><i class="bi bi-search"></i><span data-g-q2></span></div><div class="gres"><p class="gurl">local-business-directory.example</p><p class="gt">Top 10 businesses in <span data-g-city></span></p><p class="gd">A list page where you share space with every competitor.</p></div><div class="gres"><p class="gurl">competitor-one.example</p><p class="gt">A competitor's website</p><p class="gd">Their prices, photos and WhatsApp button. The customer calls them.</p></div><p class="gmiss"><i class="bi bi-eye-slash"></i> Your business is not on the page</p></div>
<div class="gcard after"><p class="gtag">After</p><div class="gbar"><i class="bi bi-search"></i><span data-g-q3></span></div><div class="gmap"><span class="pin"><i class="bi bi-geo-alt-fill"></i></span><div><b data-g-brand></b><span>Open now · Directions · Call · Website</span></div></div><div class="gres you"><p class="gurl" data-g-url></p><p class="gt" data-g-title></p><p class="gd">Your services, prices, photos and a WhatsApp button, on every phone.</p><p class="gsl"><span>Services</span><span>Prices</span><span>Contact</span><span>Book now</span></p></div></div></div>
<p class="rnote">Illustration only. Search positions depend on many things, including competition and your Google reviews, and are not guaranteed.</p></div>
</div></section>`;

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sample Websites and Prices · The Harsmit Ventures</title>
<meta name="description" content="See working sample websites for ${list.length} industries and fixed website prices from ₹4,999 plus GST. Add a payment gateway, domain, hosting, Google Business Profile and more.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="assets/hub.css"><link rel="canonical" href="${D.site}/"><link rel="alternate" hreflang="hi" href="${D.site}/hi/index.html"><link rel="alternate" hreflang="gu" href="${D.site}/gu/index.html"><script defer src="/_vercel/insights/script.js"></script></head><body>
<header class="hh"><div class="w hhr"><img src="assets/thv-logo.webp" alt="The Harsmit Ventures: One Hub, Finance. Tech. AI." width="115" height="60"><nav class="hnav hscroll" aria-label="Page sections"><a href="#samples">Samples</a><a href="#roi">ROI</a><a href="#pricing">Prices</a><a href="services.html">CRM and apps</a><a href="#quote">Quote</a><span class="lsw" aria-label="Language"><a href="hi/index.html" lang="hi" hreflang="hi">हिन्दी</a><a href="gu/index.html" lang="gu" hreflang="gu">ગુજરાતી</a></span></nav><a class="hb pri" href="${waLink('Hi THV, I want a website for my business.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Talk to us</a></div></header>
<section class="intro"><div class="w ig"><div><p class="kick">${list.length} industries · 3 design styles · from ₹4,999</p><h1>See the website your business could have</h1><p>Choose your industry, a design style and a level. Open the sample and click around like a real website. Prices are fixed and shown upfront, from ${inr(small[0].price)} plus GST.</p></div>
<form class="finder" data-finder aria-label="Find a sample website">
<label class="fd"><span>Category</span><select data-cat><option value="">All categories</option>${groups.map(g => `<option>${esc(g)}</option>`).join('')}</select></label>
<label class="fd"><span>Industry</span><select data-ind>${opts}</select></label>
<label class="fd"><span>Design style</span><select data-sty>${STY.map(([k, n]) => `<option value="${k}">${n} (${styleNote[k]})</option>`).join('')}</select></label>
<label class="fd"><span>Level</span><select data-lvl>${LV.map(l => `<option value="${l}"${l === 'mid' ? ' selected' : ''}>${D.levels[l].name} (${D.levels[l].pages.toLowerCase()})</option>`).join('')}</select></label>
<div class="fbtn"><a class="hb gold" data-go href="#">Open live sample <i class="bi bi-arrow-right"></i></a><a class="hb line" href="#pricing">See prices</a></div>
</form></div>
<div class="w stage" aria-hidden="true"><div class="laptop"><div class="lbar"><i></i><i></i><i></i><span data-url></span></div><div class="vp" data-w="1440" data-h="900" data-hero></div></div><div class="lbase"></div>
<div class="phone"><div class="vp" data-w="390" data-h="844" data-hero></div></div>
<p class="fl f1"><i class="bi bi-tag-fill"></i> Fixed price from ${inr(small[0].price)}</p><p class="fl f2"><i class="bi bi-lightning-charge-fill"></i> Starter plans live in 7 days</p><p class="fl f3"><i class="bi bi-phone-fill"></i> Works on every phone</p></div>
<p class="w stagecap">Live preview of the sample you picked above. Change the industry, style or level and it updates.</p>
</section>
<div class="marq" aria-label="Industries with sample websites"><div>${[...list, ...list].map(x => `<span><i class="bi ${ready[x.slug].icon}"></i>${esc(x.name)}</span>`).join('')}</div></div>
<div class="w" id="samples">${panels}</div>
${realWork}${videos}${roiSection}
<section class="pricing" id="pricing"><div class="w">
<div class="ptop"><div><h2>Simple, fixed prices</h2><p class="lead">The price you see is the price you pay. No hidden charges and no bargaining: every customer pays the same. Add-ons are optional.</p></div><p class="exclbar"><i class="bi bi-exclamation-circle"></i><span><b>Plan prices cover design and build only.</b> Hosting, domain, business email, payment gateway and other add-ons are not included and are charged separately. See them below.</span></p></div>
<div class="pgrp"><div class="pgh"><h3>Small business plans</h3><p>For cafés, restaurants, salons, shops and local services getting online, many for the first time.</p></div><div class="pgrid">${small.map(planCard).join('')}</div></div>
<div class="pgrp"><div class="pgh"><h3>Business plans</h3><p>For established firms, factories, hospitals, schools and brands that need more pages and a custom design.</p></div><div class="pgrid">${big.map(planCard).join('')}</div></div>
<div class="pgrp kits" id="kits"><div class="pgh"><h3>Ready-made kits</h3><p>A plan with the add-ons most businesses of that kind need, for less than buying them one by one.</p></div><div class="kgrid">${D.kits.map(kitCard).join('')}</div></div>
<p class="svclink"><i class="bi bi-diagram-3"></i><span><b>Need more than a website?</b> CRM, WhatsApp automation, a 24x7 chat assistant, GST invoices and Android and iOS apps.</span><a class="hb line" href="services.html">See services and demos</a></p>
<div class="howpay"><h3><i class="bi bi-shield-check"></i> How payment works</h3><ul>${D.terms.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
</div></section>
<section class="quote" id="quote"><div class="w qg">
<div><h2>Add-ons and your quote</h2><p class="lead">Pick a plan and anything you want added. You will see the total, with GST, as you go. Send it to us and we confirm in writing within 2 working hours.</p>
<fieldset class="qplan qkit"><legend>Start with a kit (optional)</legend><div class="qpl"><label><input type="radio" name="kit" value="" checked><span><b>No kit</b><small>Pick plan and add-ons yourself</small><em>&nbsp;</em></span></label>${D.kits.map(kitRadio).join('')}</div></fieldset>
<fieldset class="qplan"><legend>Your plan</legend><p class="qgl">Small business</p><div class="qpl">${small.map(planRadio).join('')}</div><p class="qgl">Business</p><div class="qpl">${big.map(planRadio).join('')}</div></fieldset>
<fieldset class="adds"><legend>Add-ons (optional, prices plus GST)</legend>${groupsHtml}</fieldset>
<form class="qf" id="details" data-qform novalidate><fieldset><legend>Your details</legend><div class="qfg">
<label class="fd"><span>Your name *</span><input name="name" autocomplete="name" required maxlength="80"></label>
<label class="fd"><span>Business name *</span><input name="business" autocomplete="organization" required maxlength="120"></label>
<label class="fd"><span>Mobile number *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="10-digit mobile"></label>
<label class="fd"><span>Email *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
<label class="fd"><span>City *</span><input name="city" autocomplete="address-level2" required maxlength="60"></label>
<label class="fd"><span>Do you have a website now?</span><select name="current"><option>No, this will be our first</option><option>Yes, we want a new one</option><option>Yes, we want to improve it</option></select></label>
<label class="fd"><span>Do you own a domain name?</span><select name="domainOwned"><option>Not sure</option><option>Yes, we already have one</option><option>No, we need one</option></select></label>
<div class="fd full slots"><span id="slotl">Book a call slot (optional)</span><div class="sday" role="radiogroup" aria-labelledby="slotl" data-days></div><div class="stime" role="radiogroup" aria-label="Call time" data-times></div><input type="hidden" name="callTime" value="Any time" data-slot><p class="small" data-slotmsg>No slot picked: we will call you at a convenient time. Calls are Monday to Saturday, 10 am to 7 pm IST.</p></div>
<label class="fd full"><span>Anything else we should know?</span><textarea name="notes" rows="4" maxlength="1500" placeholder="Pages you need, websites you like, a deadline..."></textarea></label>
<label class="hp" aria-hidden="true">Leave this empty<input name="company_site" tabindex="-1" autocomplete="off"></label>
</div></fieldset>
<div class="consent"><p class="cnote"><b>How we use your details:</b> ${esc(D.legal.entity)} will use your name, business name, mobile number, email, city and the choices above only to contact you and prepare your quote. They are emailed to our team through our service providers (our website host and Resend). We keep them for up to 12 months from our last contact unless you become a client. You can access, correct or delete them, or withdraw consent, at any time by writing to <a href="mailto:${esc(D.legal.grievanceEmail)}">${esc(D.legal.grievanceEmail)}</a>. You can also complain to the Data Protection Board of India. Read the full <a href="privacy.html" target="_blank" rel="noopener">Privacy Notice</a>.</p>
<label class="ck"><input type="checkbox" name="consent" value="yes" required><span>I agree that THV may use my details to contact me about this quote, as explained above. *</span></label>
<label class="ck"><input type="checkbox" name="marketing" value="yes"><span>Also send me occasional offers and updates from THV by email or WhatsApp. (Optional)</span></label>
<p class="small">By sending this form you also accept our <a href="terms.html" target="_blank" rel="noopener">Terms of Use</a>.</p></div>
<p class="qerr" data-qerr role="alert" hidden></p>
<button class="hb pri qbtn" type="submit" data-qsubmit>Send my quote request <i class="bi bi-send"></i></button>
<p class="small">We reply within 2 working hours on working days. No payment or commitment at this stage.</p>
<div class="qok" data-qok tabindex="-1" hidden><i class="bi bi-check-circle-fill" aria-hidden="true"></i><div><h3>Thank you, we have your request</h3><p>We have sent a copy to your email. Someone from The Harsmit Ventures will call you within 2 working hours on working days.</p><button type="button" class="hb line" data-pdf><i class="bi bi-file-earmark-pdf"></i> Save this estimate as PDF</button></div></div>
</form></div>
<aside class="sum" aria-live="polite"><h3>Your estimate</h3><dl><dt>Industry</dt><dd data-s-ind></dd><dt>Design style</dt><dd data-s-sty></dd></dl>
<table class="est"><tbody data-est></tbody></table>
<p class="small" data-estnote></p>
<a class="hb pri" href="#details" style="width:100%">Add your details <i class="bi bi-arrow-down"></i></a><button type="button" class="hb line" data-pdf style="width:100%;margin-top:10px"><i class="bi bi-file-earmark-pdf"></i> Download estimate (PDF)</button>
${payOn ? `<div class="paybox"><h4><i class="bi bi-shield-lock"></i> Accepted our written quotation?</h4><p class="small">Pay the 70% advance online. Please pay only the amount written in your quotation.</p>${PAY.upiId ? `<label class="fd"><span>Amount in your quotation (₹)</span><input type="number" min="1" inputmode="numeric" data-upiamt></label><a class="hb gold" data-upi="${esc(PAY.upiId)}" data-upin="${esc(PAY.upiName || D.legal.entity)}" href="#">Pay by UPI app</a><p class="small">UPI ID: <b>${esc(PAY.upiId)}</b></p>` : ''}${PAY.razorpayLink ? `<a class="hb line" href="${esc(PAY.razorpayLink)}" target="_blank" rel="noopener">Pay by card or net banking</a>` : ''}</div>` : ''}</aside>
</div></section>
${LEGAL.footer()}
<div class="printq" data-printq aria-hidden="true"></div>
<script>{
const API='/api/quote',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PL=${PJS},AD=${AJS},KT=${KJS},IN=${IJS},ROI=${JSON.stringify(D.roi)},DOM=${dom},LVP=${JSON.stringify(planFor)};
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const cat=$('[data-cat]'),ind=$('[data-ind]'),sty=$('[data-sty]'),lvl=$('[data-lvl]'),go=$('[data-go]');
const all=$$('[data-ind] option').map(o=>({v:o.value,t:o.textContent,g:o.parentNode.label}));
let cur=ind.value,plan='${defaultPlan}',kit='',lines=[],EST={once:0,year:0,total:0};
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
function fill(){const g=cat.value,keep=cur;ind.innerHTML='';const gs=[...new Set(all.map(a=>a.g))].filter(x=>!g||x===g);gs.forEach(x=>{const og=document.createElement('optgroup');og.label=x;all.filter(a=>a.g===x).forEach(a=>og.append(new Option(a.t,a.v)));ind.append(og)});if([...ind.options].some(o=>o.value===keep))ind.value=keep;else{ind.selectedIndex=0;show(ind.value)}}
function show(s,scroll){cur=s;ind.value=s;$$('.panel').forEach(p=>p.hidden=p.id!==s);sync();if(scroll)$('#samples').scrollIntoView({behavior:smooth()})}
function setPlan(k,fromKit){plan=k;if(!fromKit&&kit)setKit('',true);$$('input[name=plan]').forEach(r=>r.checked=r.value===k);
 $$('[data-planprice]').forEach(s=>s.textContent=inr(PL[k][s.dataset.planprice]));
 $$('[data-ad][data-min]').forEach(l=>{const ok=PL[k].i>=PL[l.dataset.min].i,c=l.querySelector('input[type=checkbox]');c.disabled=!ok;if(!ok)c.checked=false;l.classList.toggle('off',!ok)});
 $$('[data-free]').forEach(f=>f.closest('[data-ad]').classList.toggle('isfree',PL[k].i>=PL[f.dataset.free].i));
 sync()}
function setKit(k,quiet){const prev=kit?KT[kit].adds:[];kit=k;$$('input[name=kit]').forEach(r=>r.checked=r.value===k);
 $$('[data-ad]').forEach(l=>{const c=l.querySelector('[data-add]'),inK=!!k&&KT[k].adds.includes(l.dataset.ad);l.classList.toggle('kitin',inK);if(inK){c.checked=true;c.disabled=true}else if(prev.includes(l.dataset.ad)){c.checked=false;c.disabled=l.classList.contains('off')}});
 if(k)setPlan(KT[k].plan,true);else if(!quiet)sync()}
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
function fit(b){b.style.setProperty('--k',b.clientWidth/+b.dataset.w)}
function paint(f){try{const r=f.contentDocument.documentElement;r.dataset.style=sty.value;r.classList.add('framed')}catch(e){}}
function frame(b,src){let f=b.querySelector('iframe');if(!f){f=document.createElement('iframe');f.tabIndex=-1;f.title='';f.setAttribute('aria-hidden','true');f.style.width=b.dataset.w+'px';f.style.height=b.dataset.h+'px';f.addEventListener('load',()=>paint(f));b.append(f);ro.observe(b)}if(f.dataset.src!==src){f.dataset.src=src;f.src=src}fit(b)}
function frames(p,l){const src=cur+'/'+l+'/index.html';$$('[data-hero]').forEach(b=>frame(b,src));const u=$('[data-url]');if(u)u.textContent=p.querySelector('.shot span').textContent;p.querySelectorAll('.vp[data-src]').forEach(b=>frame(b,b.dataset.src))}
function sync(){const p=document.getElementById(cur),l=lvl.value;frames(p,l);
 p.querySelectorAll('.lv').forEach(c=>c.classList.toggle('on',c.dataset.lv===l));
 go.href=p.querySelector('[data-open="'+l+'"]').getAttribute('href');
 $('[data-s-ind]').textContent=p.dataset.name;$('[data-s-sty]').textContent=sty.options[sty.selectedIndex].text.replace(/ \\(.*/,'');
 const P=PL[plan],K=kit?KT[kit]:null;let once=K?K.price:P.price,year=0,from=false;const notes=new Set();
 lines=[K?[K.n+' ('+P.n+' plan + '+K.adds.map(x=>AD[x].n).join(', ')+')',K.price,'']:[P.n+' plan',P.price,'']];
 $$('[data-add]:checked').forEach(c=>{const k=c.value,a=AD[k];if(K&&K.adds.includes(k))return;const q=Math.max(1,Math.min(60,parseInt(c.closest('[data-ad]').querySelector('[data-qty]')?.value||'1',10)||1));
  const free=a.free&&P.i>=PL[a.free].i,unit=free?0:a.price==='plan'?P[k]:a.price,amt=a.unit==='per page'?unit*q:unit;
  if(a.unit==='per year')year+=amt;else once+=amt;if(a.from)from=true;if(a.note)notes.add(a.note);
  lines.push([a.n+(a.unit==='per page'?' ('+q+(q>1?' pages':' page')+')':'')+(free?' (free with '+P.n+')':''),amt,a.unit==='per year'?'yearly':'']);});
 const sub=once+year,gst=Math.round(sub*0.18);
 $('[data-est]').innerHTML=lines.map(([n,a,t])=>'<tr><td>'+n+(t?' <small>'+t+'</small>':'')+'</td><td>'+inr(a)+'</td></tr>').join('')+
  '<tr class="sub"><td>Subtotal</td><td>'+inr(sub)+'</td></tr><tr><td>GST 18%</td><td>'+inr(gst)+'</td></tr><tr class="tot"><td>Total, first year</td><td>'+inr(sub+gst)+'</td></tr>'+
  (year?'<tr class="ren"><td>Renews each year from year 2</td><td>'+inr(year*1.18)+'</td></tr>':'');
 $('[data-estnote]').textContent=[from?'Prices marked "from" are starting prices; the final cost is in your quotation.':'',...notes,'Advance to start: '+inr((once+year)*1.18*0.7)+' (70%).'].filter(Boolean).join(' ');
 EST={once,year,total:sub+gst,plan,kit};roi();
}
// ROI calculator, offline cost, 3-year comparison and Google mock. Example estimates only.
const rIn=k=>$('[data-r="'+k+'"]'),rR=k=>$('[data-rr="'+k+'"]'),RK=['visits','enq','win','sale','margin'];let rGroup='',rTouched=false;
const UP=[['gbp','visits',.2],['seo','visits',.15],['reviews','win',.1],['wa','enq',.1],['waauto','win',.1],['bot','enq',.08],['book','enq',.1],['crmlite','win',.1],['shop','enq',.15],['app','win',.05]];
function rVals(){const v={};RK.forEach(k=>v[k]=Math.max(+rIn(k).min,Math.min(+rIn(k).max,parseFloat(rIn(k).value)||0)));return v}
function rDefaults(force){const g=(IN[cur]||[])[2];if(!force&&(rTouched||g===rGroup))return;rGroup=g;const d=Object.assign({margin:30},ROI[g]||{visits:800,enq:3,win:25,sale:5000});RK.forEach(k=>{rIn(k).value=d[k];rR(k).value=d[k]})}
const num=n=>Math.round(n).toLocaleString('en-IN');
function profitOf(v,m){const x=Object.assign({},v,m||{});return x.visits*x.enq/100*x.win/100*x.sale*x.margin/100}
function roi(){if(!rIn('visits'))return;rDefaults(false);const v=rVals(),e=v.visits*v.enq/100,c=e*v.win/100,p=profitOf(v),cost=EST.total;
 const I=IN[cur]||['Your business','your city','',''];$('[data-roi-ind]').textContent=I[3].toLowerCase();
 const o=(k,t)=>{const el=$('[data-o="'+k+'"]');if(el)el.textContent=t};
 o('enq',num(e));o('cust',c<10?c.toFixed(1):num(c));o('profit',inr(p));o('cost',inr(cost));
 const pb=p>0?cost/p:Infinity;o('payback',!isFinite(pb)?'Change the numbers':pb<1?'Under 1 month':pb>36?'Over 3 years':(pb<10?pb.toFixed(1):Math.round(pb))+' months');
 o('lost-v',num(v.visits));o('lost-e',num(e));o('lost-s',inr(c*v.sale));
 // chart
 const W=640,H=280,L=64,R=16,T=16,B=36,maxY=Math.max(cost*1.15,p*12*1.05,1),X=m=>L+(W-L-R)*m/12,Y=y=>T+(H-T-B)*(1-y/maxY);
 let g='';for(let i=0;i<=4;i++){const y=maxY*i/4;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(y)+'" y2="'+Y(y)+'" class="gl"/><text x="'+(L-8)+'" y="'+(Y(y)+4)+'" text-anchor="end">'+(y>=1e5?'₹'+(y/1e5).toFixed(y>=1e6?0:1)+'L':'₹'+Math.round(y/1000)+'k')+'</text>'}
 for(let m=0;m<=12;m+=2)g+='<text x="'+X(m)+'" y="'+(H-12)+'" text-anchor="middle">'+(m?'M'+m:'Start')+'</text>';
 let pts=[];for(let m=0;m<=12;m++)pts.push(X(m)+','+Y(p*m));
 g+='<path class="pa" d="M'+X(0)+','+Y(0)+' L'+pts.join(' L')+' L'+X(12)+','+Y(0)+'Z"/><polyline class="pl" points="'+pts.join(' ')+'"/>';
 g+='<line class="cl" x1="'+X(0)+'" x2="'+X(12)+'" y1="'+Y(cost)+'" y2="'+Y(cost)+'"/>';
 if(pb<=12){g+='<line class="bl" x1="'+X(pb)+'" x2="'+X(pb)+'" y1="'+T+'" y2="'+(H-B)+'"/><circle class="bd" cx="'+X(pb)+'" cy="'+Y(cost)+'" r="7"/><text class="bt" x="'+Math.min(X(pb)+10,W-120)+'" y="'+(T+14)+'">Break-even</text>'}
 $('[data-roi-chart]').innerHTML=g;
 // add-on uplift bars
 const ups=UP.filter(([k])=>AD[k]).map(([k,f,u])=>[k,profitOf(v,{[f]:v[f]*(1+u)})-p,f,u]).sort((a,b)=>b[1]-a[1]),mx=Math.max(...ups.map(u=>u[1]),1);
 $('[data-ubars]').innerHTML=ups.map(([k,d,f,u])=>{const on=$('[data-ad="'+k+'"] [data-add]')?.checked;return '<button type="button" class="ub'+(on?' on':'')+'" data-uadd="'+k+'" aria-pressed="'+!!on+'"><span class="un">'+AD[k].n+'<small>+'+Math.round(u*100)+'% '+({visits:'visitors',enq:'enquiries',win:'customers won'})[f]+'</small></span><span class="ut"><i style="width:'+(d/mx*100).toFixed(1)+'%"></i></span><b>+'+inr(d)+'</b><span class="uc"><i class="bi '+(on?'bi-check-lg':'bi-plus-lg')+'"></i></span></button>'}).join('');
 // 3-year comparison
 const P=PL[plan],thv=(kit?KT[kit].price:P.price)+P.host*3+DOM*3,rows=[['The Harsmit Ventures, '+(kit?KT[kit].n:P.n),thv,'Fixed price, built for you, hosting and domain for 3 years'],['Do-it-yourself builder',1500*36+DOM*3,'About ₹1,500 a month paid plan, plus your own time'],['Typical agency',50000+20000*3,'About ₹50,000 to build plus ₹20,000 a year upkeep']],cm=Math.max(...rows.map(r=>r[1]));
 $('[data-c3]').innerHTML=rows.map((r,i)=>'<div class="c3r'+(i?'':' us')+'"><p><b>'+r[0]+'</b><small>'+r[2]+'</small></p><div class="c3t"><i style="width:'+(r[1]/cm*100).toFixed(1)+'%"></i></div><b class="c3v">'+inr(r[1])+'</b></div>').join('');
 // Google mock
 const q=I[3].replace(/ ?&.*$/,'').toLowerCase()+' near me in '+I[1].split(',')[0];
 ['[data-g-q]','[data-g-q2]','[data-g-q3]'].forEach(s=>$(s).textContent=q);$('[data-g-city]').textContent=I[1].split(',')[0];$('[data-g-brand]').textContent=I[0];
 $('[data-g-url]').textContent=I[0].toLowerCase().replace(/[^a-z]/g,'').slice(0,18)+'.in';$('[data-g-title]').textContent=I[0]+' · '+I[3]+' in '+I[1].split(',')[0];
}
RK.forEach(k=>{rIn(k)?.addEventListener('input',()=>{rTouched=true;rR(k).value=rIn(k).value;roi()});rR(k)?.addEventListener('input',()=>{rTouched=true;rIn(k).value=rR(k).value;roi()})});
$('[data-roi-reset]')?.addEventListener('click',()=>{rTouched=false;rDefaults(true);roi()});
$('[data-roi]')?.addEventListener('submit',e=>e.preventDefault());
// Call slot picker: next 6 working days, Monday to Saturday, IST office hours.
(function(){const dw=$('[data-days]'),tw=$('[data-times]'),hid=$('[data-slot]'),msg=$('[data-slotmsg]');if(!dw)return;let day='',time='';
 const fmt=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}),T=['10:00 am','11:00 am','12:00 pm','2:00 pm','3:00 pm','4:00 pm','5:00 pm','6:00 pm'];
 const days=[];const d=new Date();d.setHours(0,0,0,0);while(days.length<6){d.setDate(d.getDate()+1);if(d.getDay()!==0)days.push(new Date(d))}
 dw.innerHTML=days.map((x,i)=>'<button type="button" role="radio" aria-checked="false" data-day="'+fmt(x)+'"><small>'+x.toLocaleDateString('en-IN',{weekday:'short'})+'</small><b>'+x.getDate()+'</b><small>'+x.toLocaleDateString('en-IN',{month:'short'})+'</small></button>').join('');
 tw.innerHTML=T.map(t=>'<button type="button" role="radio" aria-checked="false" data-time="'+t+'" disabled>'+t+'</button>').join('');
 const upd=()=>{$$('[data-day]').forEach(b=>b.setAttribute('aria-checked',b.dataset.day===day));$$('[data-time]').forEach(b=>{b.disabled=!day;b.setAttribute('aria-checked',b.dataset.time===time)});
  hid.value=day&&time?day+', '+time+' IST':day?day+', any time':'Any time';msg.textContent=day&&time?'Call requested for '+hid.value+'. We confirm the slot on WhatsApp or by phone.':day?'Now pick a time, or leave it and we call you any time that day.':'No slot picked: we will call you at a convenient time. Calls are Monday to Saturday, 10 am to 7 pm IST.'};
 dw.addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b){day=day===b.dataset.day?'':b.dataset.day;if(!day)time='';upd()}});
 tw.addEventListener('click',e=>{const b=e.target.closest('[data-time]');if(b&&day){time=time===b.dataset.time?'':b.dataset.time;upd()}});})();
// Printable estimate: the browser's Save as PDF.
function pdf(){const p=document.getElementById(cur),d=new Date(),ref='THV-'+d.toISOString().slice(2,10).replace(/-/g,'')+'-'+String(Math.floor(Math.random()*900+100)),v=new Date(d.getTime()+15*864e5),f=o=>o.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
 const el=$('[data-printq]');el.innerHTML='<div class="pqh"><img src="assets/thv-logo.webp" alt="The Harsmit Ventures"><div><h1>Website estimate</h1><p>Ref '+ref+'<br>Date '+f(d)+'<br>Valid until '+f(v)+'</p></div></div>'+
 '<p><b>Industry:</b> '+p.dataset.name+' · <b>Design style:</b> '+$('[data-s-sty]').textContent+'</p><table>'+$('[data-est]').innerHTML+'</table><p>'+$('[data-estnote]').textContent+'</p>'+
 '<h2>Payment terms</h2><ul>'+${JSON.stringify(D.terms.map(t => esc(t)))}.map(t=>'<li>'+t+'</li>').join('')+'</ul>'+
 '<p class="pqf">This is an estimate made on our website, not a tax invoice or a quotation. Your final scope and price are only those in our written quotation. ${esc(D.legal.entity)} · ${esc(D.legal.city)}${D.legal.gstin ? ' · GSTIN ' + esc(D.legal.gstin) : ''} · ${esc(D.thvPhone)} · ${esc(D.thvEmail)}</p>';
 window.print()}
function setSty(v){sty.value=v;try{localStorage.setItem('thvStyle',v)}catch(e){}$$('iframe').forEach(paint);sync()}
cat.addEventListener('change',fill);
ind.addEventListener('change',()=>{history.replaceState(null,'','#'+ind.value);show(ind.value)});
sty.addEventListener('change',()=>setSty(sty.value));
lvl.addEventListener('change',()=>{setPlan(LVP[lvl.value])});
$$('input[name=plan]').forEach(r=>r.addEventListener('change',()=>setPlan(r.value)));
$$('input[name=kit]').forEach(r=>r.addEventListener('change',()=>setKit(r.value)));
$$('[data-add]').forEach(c=>c.addEventListener('change',sync));
$$('[data-qty]').forEach(q=>q.addEventListener('input',()=>{const c=q.closest('[data-ad]').querySelector('[data-add]');if(!c.checked&&!c.disabled)c.checked=true;sync()}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-plan]');if(b){setPlan(b.dataset.plan);$('#quote').scrollIntoView({behavior:smooth()})}
 const kb=e.target.closest('[data-kit]');if(kb){setKit(kb.dataset.kit);$('#quote').scrollIntoView({behavior:smooth()})}
 if(e.target.closest('[data-pdf]'))pdf();
 const ub=e.target.closest('[data-uadd]');if(ub){const c=$('[data-ad="'+ub.dataset.uadd+'"] [data-add]');if(c&&!c.disabled){c.checked=!c.checked;sync()}}
 const tb=e.target.closest('[data-tlb]');if(tb){$$('[data-tlb]').forEach(x=>x.setAttribute('aria-selected',x===tb));$$('[data-tl]').forEach(o=>o.hidden=o.dataset.tl!==tb.dataset.tlb)}
 const up=e.target.closest('[data-upi]');if(up){e.preventDefault();const a=$('[data-upiamt]').value;if(!(+a>0)){$('[data-upiamt]').focus();return}location.href='upi://pay?pa='+encodeURIComponent(up.dataset.upi)+'&pn='+encodeURIComponent(up.dataset.upin)+'&am='+(+a).toFixed(2)+'&cu=INR&tn='+encodeURIComponent('THV website advance')}
 const s=e.target.closest('[data-sample]');if(s){lvl.value=s.dataset.sample;sync()}});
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
 Object.assign(f,{industry:p.dataset.name,style:$('[data-s-sty]').textContent,level:kit?KT[kit].n+' ('+inr(KT[kit].price)+') on '+PL[plan].n:PL[plan].n+' ('+inr(PL[plan].price)+')',addons:lines.slice(1).map(([n,a,t])=>n+': '+inr(a)+(t?' '+t:'')),estimate:[...$$('[data-est] tr')].slice(lines.length).map(r=>r.cells[0].textContent+': '+r.cells[1].textContent).join('; '),page:location.href.split('#')[0],elapsed:Date.now()-t0,consent:f.consent==='yes',marketing:f.marketing==='yes',noticeVersion:'${D.legal.updated}'});
 qbtn.disabled=true;qbtn.textContent='Sending...';
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.ok)throw new Error(j.error||'send');
  qf.querySelectorAll('fieldset,.small,[data-qsubmit]').forEach(x=>x.hidden=true);qok.hidden=false;qok.focus()}
 catch(err){bad(err.message&&err.message!=='send'&&!/fetch|network|load/i.test(err.message)?err.message:'Sorry, we could not send your request just now. Please email ${D.thvEmail} or call ${D.thvPhone}.');qbtn.disabled=false;qbtn.innerHTML='Send my quote request <i class="bi bi-send"></i>'}
});
let st='classic';try{st=localStorage.getItem('thvStyle')||'classic'}catch(e){}
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).classList.contains('panel'))show(h,true);
setSty(['classic','modern','bold'].includes(st)?st:'classic');setPlan(plan);
}</script></body></html>`;
};
