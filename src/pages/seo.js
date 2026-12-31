// SEO landing pages: one page per industry at websites/<slug>.html, a directory at websites/index.html,
// plus sitemap.xml and robots.txt. Prices always come from D.plans, D.kits and D.addons.
module.exports = ctx => {
  const { D, esc, waLink, ready, shell } = ctx;
  const SITE = D.site.replace(/\/+$/, '');
  const inr = n => {
    const s = String(Math.round(n)); if (s.length <= 3) return '₹' + s;
    const last = s.slice(-3), rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return '₹' + rest + ',' + last;
  };
  const plan = k => D.plans.find(p => p.key === k);
  const addon = k => { const a = D.addons.find(x => x[0] === k); return a && { key: a[0], icon: a[1], name: a[2], desc: a[3], price: a[4], unit: a[5], o: a[6] || {} }; };
  const kit = k => D.kits.find(x => x.key === k);
  const LOW = Math.min(...D.plans.map(p => p.price));
  const lowPlan = D.plans.find(p => p.price === LOW);
  // ₹ / $ switch (src/usd.js): visible prices are written so the browser can show them in US dollars.
  const U = require('../usd.js');
  const mp = p => U.m(p.price, 'plan.' + p.key), mLOW = mp(lowPlan), GT = (t, mode = 'i') => U.tax(t, mode);
  const json = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
  const lc = s => String(s).split(' ').map(w => /^[A-Z][A-Z0-9,]+\b/.test(w) || /^[A-Z][a-z]*[A-Z]/.test(w) ? w : w.toLowerCase()).join(' ');
  const GROUPS = [];
  for (const x of D.industries) if (!GROUPS.includes(x.group)) GROUPS.push(x.group);
  const all = D.industries.filter(x => ready[x.slug]).map(x => ready[x.slug]);
  const groupOf = slug => D.industries.find(x => x.slug === slug).group;
  const gslug = g => g.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

  // Who visits each kind of business website, and what the group needs.
  const WHO = { 'Retail': 'shoppers', 'Healthcare': 'patients', 'Food & Hospitality': 'guests', 'Property': 'buyers and clients', 'Professional': 'clients', 'Education': 'students and parents', 'Lifestyle': 'clients', 'Industry & B2B': 'buyers', 'Services': 'customers' };
  const GROUP_LINE = {
    'Retail': 'Shoppers check prices, stock and timings on their phone before they visit. Your website puts that in one place, with WhatsApp and directions a tap away.',
    'Healthcare': 'Patients look up timings, doctors and treatments before they call. A clear website answers those questions and makes booking simple.',
    'Food & Hospitality': 'Guests look at the menu, photos and location before they decide. Your website shows all three and takes bookings or orders on WhatsApp.',
    'Property': 'Buyers and clients compare projects, plans and past work online first. A website lets them see your work and send an enquiry the same evening.',
    'Professional': 'Clients want to know what you handle, how you charge and how to reach you. A website explains your services in plain language and collects enquiries.',
    'Education': 'Parents and students compare courses, fees and results before they visit. A website answers their questions and makes admission enquiries easy.',
    'Lifestyle': 'Clients look at your work, prices and timings before they book. Your website shows all of it and lets them book or message you in one tap.',
    'Industry & B2B': 'Buyers check your range, capacity and certifications before they ask for a quote. A website with clear product pages and an enquiry form can help you get serious enquiries.',
    'Services': 'Customers want to know what you do, which areas you cover and how to book. Your website answers that and puts call and WhatsApp buttons on every page.'
  };

  // Online shops (src/shop.js): shoppers browse, add to cart and order; a real shop needs the shop and payment add-ons.
  WHO['Online shops'] = 'shoppers';
  GROUP_LINE['Online shops'] = 'Shoppers browse products, compare prices and order from their phone. An online shop website shows your range with clear prices and takes orders on WhatsApp or through a cart and checkout.';

  // Recommended plan (and an alternative) per industry. Group default first, then specific cases.
  const PLAN_GROUP = { 'Retail': ['starterplus', 'starterpro'], 'Healthcare': ['starterplus', 'starterpro'], 'Food & Hospitality': ['starterplus', 'starterpro'], 'Property': ['starterpro', 'essential'], 'Professional': ['essential', 'growth'], 'Education': ['starterpro', 'essential'], 'Lifestyle': ['starterplus', 'starterpro'], 'Industry & B2B': ['essential', 'growth'], 'Services': ['starterplus', 'starterpro'] };
  const PLAN_SLUG = {
    hospital: ['growth', 'essential'], ivf: ['essential', 'growth'], eyehospital: ['essential', 'growth'],
    hotel: ['starterpro', 'essential'], resort: ['starterpro', 'essential'],
    realestate: ['essential', 'growth'], construction: ['essential', 'growth'], pg: ['starterplus', 'starterpro'],
    college: ['growth', 'essential'], school: ['essential', 'growth'], driving: ['starterplus', 'starterpro'],
    manufacturing: ['growth', 'essential'], pharma: ['growth', 'essential'], engineering: ['growth', 'essential'], textile: ['growth', 'essential'], steel: ['growth', 'essential'], dyes: ['growth', 'essential'], cnc: ['essential', 'growth'],
    manufacturing: ['growth', 'essential'], pharma: ['growth', 'essential'], engineering: ['growth', 'essential'], textile: ['growth', 'essential'], steel: ['growth', 'essential'], fasteners: ['growth', 'essential'], valves: ['growth', 'essential'], panels: ['growth', 'essential'], peb: ['growth', 'essential'],
    logistics: ['essential', 'growth'], security: ['essential', 'growth'], autodealer: ['starterpro', 'essential']
  };
  PLAN_GROUP['Online shops'] = ['starterpro', 'essential'];
  // New categories (owner feedback, 31 Dec 2026).
  Object.assign(WHO, { 'Technology & Startups': 'users and buyers', 'Creators & Personal Brands': 'fans, clients and brands', 'Media & Entertainment': 'viewers and clients', 'Travel & Tourism': 'travellers', 'Agriculture': 'buyers and farmers', 'Automotive': 'drivers and buyers' });
  Object.assign(GROUP_LINE, {
    'Technology & Startups': 'Users and investors judge a product by its website first. A clear site explains what you make, shows it working and turns visitors into sign-ups or demo requests.',
    'Creators & Personal Brands': 'Brands, clients and fans search your name before they reach out. Your own website shows your work, your story and how to book or collaborate, in one place you own.',
    'Media & Entertainment': 'Clients and audiences want to see your work, dates and how to book. A website puts your showreel, events and enquiry form a tap away.',
    'Travel & Tourism': 'Travellers compare trips, prices and reviews before they book. A website shows your packages clearly and takes enquiries on WhatsApp.',
    'Agriculture': 'Buyers, dealers and farmers look for products, prices and contact details online. A simple website lists what you grow or sell and brings enquiries straight to you.',
    'Automotive': 'Buyers check models, prices, offers and service slots online first. A website shows your range and books test drives and services in a tap.'
  });
  Object.assign(PLAN_GROUP, { 'Technology & Startups': ['essential', 'growth'], 'Creators & Personal Brands': ['starterplus', 'starterpro'], 'Media & Entertainment': ['starterpro', 'essential'], 'Travel & Tourism': ['starterpro', 'essential'], 'Agriculture': ['starterplus', 'starterpro'], 'Automotive': ['starterpro', 'essential'] });
  // Relevant ready-made kit per industry.
  const KIT = {
    clinic: 'clinickit', dental: 'clinickit', diagnostics: 'clinickit', physio: 'clinickit', ayurveda: 'clinickit', skinclinic: 'clinickit', petcare: 'clinickit', homecare: 'clinickit', ivf: 'clinickit', eyehospital: 'clinickit',
    restaurant: 'restokit', bakery: 'restokit', cloudkitchen: 'restokit', catering: 'restokit',
    school: 'schoolkit', coaching: 'schoolkit', academy: 'schoolkit', skills: 'schoolkit', driving: 'schoolkit',
    grocery: 'shoponline', fashion: 'shoponline', gifts: 'shoponline', electronics: 'shoponline', pharmacy: 'shoponline', autoparts: 'shoponline', optical: 'shoponline'
  };
  const KIT_GROUP = { 'Retail': 'godigital', 'Lifestyle': 'godigital', 'Services': 'godigital', 'Food & Hospitality': 'godigital' };
  KIT_GROUP['Online shops'] = 'shoponline';
  // Relevant add-ons per group, then per industry.
  const ADD_GROUP = {
    'Retail': ['wa', 'gbp', 'shop', 'reviews', 'pay'], 'Healthcare': ['book', 'gbp', 'reviews', 'waauto', 'lang'], 'Food & Hospitality': ['book', 'wa', 'gbp', 'reviews', 'pay'],
    'Property': ['crmlite', 'waauto', 'gbp', 'lang', 'bot'], 'Professional': ['crmlite', 'gbp', 'bill', 'bot', 'seo'], 'Education': ['waauto', 'crmlite', 'gbp', 'lang', 'app'],
    'Lifestyle': ['book', 'gbp', 'reviews', 'wa', 'pay'], 'Industry & B2B': ['crmlite', 'wa', 'seo', 'lang', 'dash'], 'Services': ['book', 'gbp', 'reviews', 'waauto', 'crm']
  };
  const ADD_SLUG = {
    autodealer: ['crmlite', 'gbp', 'reviews', 'waauto', 'bot'], buildmat: ['wa', 'gbp', 'crm', 'bill', 'reviews'], glass: ['wa', 'gbp', 'crmlite', 'reviews', 'waauto'], hardware: ['wa', 'gbp', 'bill', 'reviews', 'crm'],
    jewellery: ['wa', 'gbp', 'reviews', 'book', 'lang'], furniture: ['wa', 'gbp', 'reviews', 'book', 'pay'],
    homeopathy: ['book', 'waauto', 'gbp', 'reviews', 'lang'], dietician: ['book', 'pay', 'waauto', 'gbp', 'reviews'], florist: ['wa', 'shop', 'pay', 'gbp', 'reviews'], homeservices: ['book', 'waauto', 'gbp', 'reviews', 'bill'],
    hospital: ['book', 'bot', 'lang', 'crmlite', 'dash'], homecare: ['book', 'waauto', 'crmlite', 'gbp', 'reviews'], diagnostics: ['book', 'pay', 'waauto', 'gbp', 'reviews'],
    cloudkitchen: ['wa', 'pay', 'waauto', 'gbp', 'reviews'], catering: ['wa', 'crmlite', 'pay', 'gbp', 'reviews'], hotel: ['book', 'pay', 'gbp', 'reviews', 'lang'], resort: ['book', 'pay', 'gbp', 'reviews', 'bot'],
    pg: ['gbp', 'reviews', 'book', 'pay', 'waauto'], coworking: ['book', 'pay', 'crmlite', 'gbp', 'reviews'],
    driving: ['book', 'gbp', 'reviews', 'pay', 'waauto'], college: ['waauto', 'thvcrm', 'lang', 'bot', 'app'],
    photography: ['book', 'gbp', 'reviews', 'pay', 'crmlite'], gym: ['book', 'pay', 'waauto', 'gbp', 'app'],
    turf: ['book', 'pay', 'waauto', 'gbp', 'reviews'], bridal: ['book', 'wa', 'gbp', 'reviews', 'pay'], library: ['book', 'pay', 'gbp', 'reviews', 'waauto'], taxi: ['book', 'waauto', 'pay', 'gbp', 'reviews'],
    packers: ['book', 'gbp', 'reviews', 'crmlite', 'bill'], travel: ['crmlite', 'waauto', 'pay', 'bot', 'reviews'], events: ['crmlite', 'waauto', 'gbp', 'reviews', 'pay'],
    ngo: ['pay', 'lang', 'crm', 'waauto', 'seo'], temple: ['pay', 'lang', 'waauto', 'gbp', 'app'], courier: ['waauto', 'bot', 'bill', 'gbp', 'crm'], logistics: ['crmlite', 'bot', 'waauto', 'seo', 'dash'],
    security: ['crmlite', 'seo', 'gbp', 'bill', 'dash'], gems: ['wa', 'lang', 'pay', 'crmlite', 'seo'], exim: ['crmlite', 'lang', 'seo', 'bot', 'dash'],
    ceramics: ['crmlite', 'wa', 'lang', 'seo', 'gbp'], dyes: ['crmlite', 'lang', 'seo', 'bot', 'dash'], cnc: ['crmlite', 'wa', 'seo', 'bill', 'dash'], brass: ['crmlite', 'lang', 'wa', 'seo', 'bot'],
    dairy: ['wa', 'waauto', 'crmlite', 'gbp', 'lang'], oilmill: ['wa', 'shop', 'pay', 'crmlite', 'seo'], flourmill: ['wa', 'crmlite', 'bill', 'lang', 'seo'], masala: ['wa', 'shop', 'lang', 'crmlite', 'seo'],
    printing: ['wa', 'pay', 'bill', 'gbp', 'crm'], pumps: ['wa', 'gbp', 'crmlite', 'bill', 'lang'], lifts: ['crmlite', 'waauto', 'bill', 'gbp', 'dash'], solar: ['crmlite', 'gbp', 'reviews', 'waauto', 'lang'],
    printing: ['wa', 'pay', 'bill', 'gbp', 'crm'], pumps: ['wa', 'gbp', 'crmlite', 'bill', 'lang'], lifts: ['crmlite', 'waauto', 'bill', 'gbp', 'dash'], fasteners: ['crmlite', 'wa', 'lang', 'seo', 'bill'], valves: ['crmlite', 'seo', 'lang', 'bot', 'dash'], panels: ['crmlite', 'seo', 'bill', 'waauto', 'dash'], peb: ['crmlite', 'seo', 'gbp', 'reviews', 'waauto'], solar: ['crmlite', 'gbp', 'reviews', 'waauto', 'lang'],
    loans: ['crmlite', 'waauto', 'bot', 'gbp', 'lang'], insurance: ['crmlite', 'waauto', 'gbp', 'reviews', 'lang'], recruitment: ['crmlite', 'bot', 'waauto', 'seo', 'dash'],
    studyabroad: ['crmlite', 'waauto', 'bot', 'gbp', 'reviews'], pharmacy: ['wa', 'waauto', 'pay', 'gbp', 'reviews'], grocery: ['wa', 'shop', 'pay', 'waauto', 'gbp']
  };
  ADD_GROUP['Online shops'] = ['shop', 'pay', 'wa', 'waauto', 'reviews'];
  Object.assign(ADD_SLUG, { shopsarees: ['shop', 'pay', 'wa', 'lang', 'reviews'], shopspices: ['shop', 'pay', 'wa', 'waauto', 'bill'], shophandicraft: ['shop', 'pay', 'wa', 'lang', 'seo'], shopkids: ['shop', 'pay', 'wa', 'waauto', 'reviews'] });
  // Why each add-on helps, written for the people who visit that kind of business.
  const WHY = {
    pay: w => `Let ${w} pay advances, fees or orders by UPI or card on your website.`,
    domain: () => 'Your own web address, bought in your name.',
    host: () => 'Fast, secure hosting with the padlock (https).',
    email: () => 'Business addresses on your own domain.',
    gbp: w => `Helps ${w} nearby find you on Google Search and Maps, with the right hours and photos.`,
    wa: w => `Show your range on WhatsApp Business so ${w} can browse and ask in the chat they already use.`,
    book: w => `${w.charAt(0).toUpperCase() + w.slice(1)} pick a slot on your website and you get an email and WhatsApp alert.`,
    shop: w => `${w.charAt(0).toUpperCase() + w.slice(1)} order and pay on your website. Needs the payment gateway add-on.`,
    write: () => 'We write the text for pages you have not written.',
    lang: w => `A Hindi or regional language version, for ${w} who prefer to read in their own language.`,
    pages: () => 'More pages than your plan includes.',
    seo: () => 'Page titles, descriptions, sitemap and Search Console, so Google can read your pages properly.',
    crm: () => 'Every enquiry saved to a Google Sheet automatically, so none is lost.',
    logo: () => 'A new logo with 2 concepts, plus your colours and fonts.',
    amc: () => 'Updates, backups and small changes through the year.',
    reviews: w => `A QR card and WhatsApp message that ask happy ${w} for a Google review.`,
    bill: w => `Send GST invoices and UPI payment links to ${w} from your phone.`,
    crmlite: w => `Every enquiry from ${w} in one pipeline, with follow-up reminders and one-tap WhatsApp.`,
    thvcrm: () => 'THV CRM with pipelines for admissions or sales, team roles, quotes, invoices and reports.',
    waauto: w => `Automatic WhatsApp replies and updates for ${w}, on the official WhatsApp Business API.`,
    bot: w => `A chat assistant that answers common questions from ${w} day and night and collects their details.`,
    dash: () => 'One screen with your visitors, enquiries, calls and WhatsApp clicks.',
    app: w => `Your website as an Android app, with push notifications to ${w}.`,
    appboth: () => 'Your website as apps on the Play Store and the App Store.',
    appcustom: () => 'A custom app with login, orders or bookings and an admin panel.'
  };
  const UNIT = { 'one-time': 'one-time', 'per year': 'a year', 'per page': 'a page' };
  const addPrice = (a, p) => {
    const n = a.price === 'plan' ? p[a.key] : a.price;
    return `${a.o.from ? 'From ' : ''}${U.m(n, a.price === 'plan' ? 'plan.' + p.key + '.' + a.key : 'addon.' + a.key)} ${UNIT[a.unit] || a.unit}${a.o.setup ? ' setup' : ''}`;
  };
  const planIdx = k => D.plans.findIndex(p => p.key === k);

  const pricingTable = (recKey) => `<div class="s-ptab" role="table" aria-label="Website plans and prices">
<div class="s-pr s-phd" role="row"><span role="columnheader">Plan</span><span role="columnheader">Price</span><span role="columnheader">Pages</span><span role="columnheader">Ready in</span><span role="columnheader">Good for</span></div>
${D.plans.map(p => `<div class="s-pr${p.key === recKey ? ' s-rec' : ''}" role="row"><span role="cell" class="s-pn"><b>${esc(p.name)}</b>${p.key === recKey ? '<em>Recommended</em>' : ''}</span><span role="cell" class="s-pp" data-l="Price"><b>${mp(p)}</b>${GT(' plus 18% GST')}</span><span role="cell" data-l="Pages">${esc(p.pages)}</span><span role="cell" data-l="Ready in">${esc(p.days)}</span><span role="cell" data-l="Good for">${esc(p.best)}</span></div>`).join('')}
</div>
<p class="s-fine">${GT('All prices are plus 18% GST.', 's')} Plan prices do not include hosting, domain, business email or add-ons. ${esc(D.terms[0])}. The exact scope and price are in your written quotation.</p>`;

  const cta = (I, msg) => `<section class="s-cta"><div class="w s-ctaw"><div><h2>Ready to talk about your ${esc(I ? I.name : 'business')} website?</h2><p>Tell us about your business and we send a fixed-price quotation. Call or WhatsApp ${esc(D.thvPhone)}.</p></div><div class="s-btns"><a class="hb gold" href="${I ? `/pricing?i=${I.slug}#quote` : `/pricing#quote`}"><i class="bi bi-calculator"></i> Get a quote</a><a class="hb s-wa" href="${waLink(msg)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp us</a></div></div></section>`;

  const crumbs = items => `<nav class="s-bc" aria-label="Breadcrumb"><ol>${items.map(([n, h], i) => `<li>${h ? `<a href="${h}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join('')}</ol></nav>`;
  const crumbLd = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => Object.assign({ '@type': 'ListItem', position: i + 1, name: n }, u ? { item: u } : {})) });
  const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: D.legal.entity, url: SITE + '/', telephone: D.thvPhone, email: D.thvEmail, address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' } };

  function landing(I) {
    const g = groupOf(I.slug), who = WHO[g] || 'customers';
    const [recKey, altKey] = PLAN_SLUG[I.slug] || PLAN_GROUP[g] || ['starterplus', 'starterpro'];
    const rec = plan(recKey), alt = plan(altKey);
    const K = kit(KIT[I.slug] || KIT_GROUP[g]);
    const adds = (ADD_SLUG[I.slug] || ADD_GROUP[g] || ['gbp', 'reviews', 'wa']).map(addon).filter(Boolean);
    const sig = I.sig || {};
    const url = `${SITE}/websites/${I.slug}.html`;
    const svc = I.services;
    const segs = I.segments || [];
    const sample = lv => `../${I.slug}/${lv}/index.html`;

    // FAQs: the industry's own questions reworded, then general ones.
    const safeFaqs = I.faqs.filter(([q, a]) => !/guarant|promise|profit|returns|rank|win\b|fee|paid|commission|registered|licen[cs]ed|agent|distributor|irdai|rbi|sebi|brokerage/i.test(q + ' ' + a));
    const own = safeFaqs.slice(0, 2).map(([q, a]) => [`Will my website answer "${q}" for my ${who}?`, `Yes. Your FAQ section answers questions like this in your own words, so ${who} get the answer before they call. On the ${I.name} sample, the answer reads: "${a}" On your website we use your real answer.`]);
    const faqs = [
      ...(sig.title ? [[`Will my website have a tool like the "${sig.kick}" on the samples?`, `It can. The samples show "${sig.title}". ${(sig.sub || '').trim()} We can build a tool like this for your business and confirm the setup and any extra cost in your written quotation.`.replace(/\s+/g, ' ')]] : []),
      ...own,
      [`Will my website have a page for each of my services?`, `Plans from ${plan('starterplus').name} include a services page, and ${plan('essential').name} and above give each main service its own page. For ${I.name}, that can mean pages such as ${svc.slice(0, 3).map(s => s[0]).join(', ')}.`],
      [`How much does a website for my ${I.name} business cost?`, `Plans start at ${U.mk(LOW, 'plan.' + lowPlan.key)} plus 18% GST for ${lowPlan.name}. For ${I.name} we usually suggest ${rec.name} at ${U.mk(rec.price, 'plan.' + rec.key)} plus GST. Plan prices do not include hosting, domain, business email or add-ons, and the final price is in your written quotation.`],
      [`How long will it take?`, `${rec.name} is usually ready in ${rec.days} once we have your text and photos. ${alt.name} takes ${lc(alt.days)}.`],
      [`Is hosting included?`, `No. Hosting and SSL is an add-on at ${U.mk(rec.host, 'plan.' + (rec.group === 'small' ? D.plans.find(p => p.group === 'small') : D.plans.find(p => p.group === 'business')).key + '.host')} a year on ${rec.name}. The domain name is from ${U.mk(addon('domain').price, 'addon.domain')} a year and business email setup is ${U.mk(addon('email').price, 'addon.email')}, with mailboxes billed by the provider.`],
      [`Who will own my website and domain?`, `Your domain is bought in your name. Ownership and licence of the website we build are set out in your written quotation, so you know exactly what is yours before you pay.`],
      [`Will a website get me more ${who}?`, `A clear website can help ${who} find you, trust you and contact you. We set up the search basics, but nobody can promise rankings, traffic or sales, and we do not.`]
    ];

    const related = D.industries.filter(x => x.group === g && x.slug !== I.slug && ready[x.slug]);
    const i0 = D.industries.filter(x => x.group === g).findIndex(x => x.slug === I.slug);
    const rel = related.slice(i0).concat(related.slice(0, i0)).slice(0, 4);

    const kitWorth = K ? plan(K.plan).price + K.adds.reduce((s, k) => s + (typeof addon(k).price === 'number' ? addon(k).price : 0), 0) : 0;
    const kitWorthU = K ? U.price(plan(K.plan).price, 'plan.' + K.plan) + K.adds.reduce((s, k) => s + (typeof addon(k).price === 'number' ? U.price(addon(k).price, 'addon.' + k) : 0), 0) : 0;

    const body = `
<section class="s-hero"><div class="w">
${crumbs([['Home', '../index.html'], ['Websites by industry', 'index.html'], [I.name, '']])}
<div class="s-hg"><div>
<p class="kick">${esc(g)} websites · from ${mLOW}${GT(' plus GST')}</p>
<h1>Website for <em>${esc(I.name)}</em> in India</h1>
<p class="s-lead">${esc(GROUP_LINE[g] || '')} See three live samples we made for ${esc(I.brand)}, a fictional business in ${esc(I.city)}.</p>
<div class="s-btns"><a class="hb gold" href="/pricing?plan=${rec.key}&i=${I.slug}#quote"><i class="bi bi-calculator"></i> Get a fixed quote</a><a class="hb s-wa" href="${waLink(`Hi THV, I want a website for my ${I.name} business.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp us</a></div>
<p class="s-pricel">Plans from <b>${mLOW}</b>${GT(' plus 18% GST')}. Hosting, domain and add-ons are extra.</p>
</div>
<div class="s-prev" aria-label="Live sample websites"><p class="s-prevh"><i class="bi bi-window-stack"></i> Live preview: ${esc(I.brand)}</p>
${['basic', 'mid', 'enterprise'].map(lv => `<a class="s-lv" href="${sample(lv)}"><span class="s-sw" style="--p:${esc(I.p)};--a:${esc(I.a)}"><i class="bi ${esc(I.icon)}"></i></span><span><b>${esc(D.levels[lv].name)} sample</b><small>${esc(D.levels[lv].pages)} · ${esc(D.levels[lv].blurb)}</small></span><i class="bi bi-arrow-right s-go" aria-hidden="true"></i></a>`).join('')}
<p class="s-tiny">Sample brand, reviews and figures are fictional.</p></div>
</div></div></section>

<section class="s-sec"><div class="w">
<p class="s-eyb">What your website will have</p>
<h2>Built for ${esc(I.name)}</h2>
<p class="lead">Every business is different, so we start from your services and your ${esc(who)}. Here is what the ${esc(I.name)} samples include, using the services of a typical business in ${esc(I.city)}.</p>
${sig.title ? `<div class="s-sig"><span class="s-sigi"><i class="bi bi-stars"></i></span><div><p class="kick">${esc(sig.kick)}</p><h3>${esc(sig.title)}</h3><p>${esc(sig.sub || '')}</p><a class="hb line" href="${sample('basic')}">Try it on the sample <i class="bi bi-box-arrow-up-right"></i></a></div></div>` : ''}
<div class="s-grid">${svc.map(([t, d]) => `<div class="s-card"><i class="bi bi-check2-circle"></i><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
<div class="s-also"><h3>Also on the samples</h3><ul>
<li><b>${esc(I.segTitle)}:</b> ${esc(segs.map(s => s[0]).join(', '))}.</li>
<li><b>${esc(I.extraTitle)} page</b> on the ${esc(D.levels.mid.name)} and ${esc(D.levels.enterprise.name)} samples.</li>
<li><b>${esc(I.cta)}</b> form, WhatsApp button and tap-to-call on every page.</li>
<li><b>FAQ section</b> with answers to questions ${esc(who)} ask, such as "${esc((safeFaqs[0] || I.faqs[0])[0])}"</li>
</ul></div>
</div></section>

<section class="s-sec s-soft"><div class="w">
<p class="s-eyb">Recommended for ${esc(I.name)}</p>
<h2>Our suggestion: ${esc(rec.name)}</h2>
<div class="cursw-row l">${U.sw()}</div>
<div class="s-rg">
<div class="s-plan"><p class="s-tagx">${esc(rec.tag || 'Recommended')}</p><h3>${esc(rec.name)}</h3><p class="s-big">${mp(rec)} <small>${GT('plus 18% GST', '')}</small></p><p class="s-meta">${esc(rec.pages)} · ${esc(rec.days)} · ${rec.rounds} round${rec.rounds > 1 ? 's' : ''} of changes</p>
<ul>${rec.features.map(f => `<li><i class="bi bi-check-lg"></i>${esc(f)}</li>`).join('')}</ul>
<p class="s-meta">Want more? ${esc(alt.name)} is ${mp(alt)}${GT(' plus GST')}, ${esc(lc(alt.pages))}, good for ${esc(lc(alt.best))}.</p>
<a class="hb pri" href="/pricing?plan=${rec.key}&i=${I.slug}#quote">Get a quote for ${esc(rec.name)}</a></div>
${K ? `<div class="s-plan s-kit"><p class="s-tagx">Bundle</p><h3><i class="bi ${esc(K.icon)}"></i> ${esc(K.name)}</h3><p class="s-big">${U.m(K.price, 'kit.' + K.key)} <small>${GT('plus 18% GST', '')}</small></p><p class="s-meta">${esc(K.best)}</p>
<ul><li><i class="bi bi-check-lg"></i>${esc(plan(K.plan).name)} website</li>${K.adds.map(k => `<li><i class="bi bi-check-lg"></i>${esc(addon(k).name)}</li>`).join('')}</ul>
${kitWorth > K.price ? `<p class="s-meta">Bought separately: ${U.m(kitWorth, kitWorthU)}${GT(' plus GST')}.</p>` : ''}<a class="hb pri" href="/pricing?kit=${K.key}&i=${I.slug}#quote">Choose this bundle</a> <a class="hb line" href="/pricing#bundles">See all bundles</a></div>` : ''}
</div>
<h3 class="s-h3">Add-ons for ${esc(I.name)}</h3>
<div class="s-adds">${adds.map(a => { const minNote = a.o.min && planIdx(a.o.min) > planIdx(recKey) ? ` Available from ${plan(a.o.min).name}.` : ''; const free = a.o.free && planIdx(recKey) >= planIdx(a.o.free) ? ` Free with ${rec.name}.` : ''; return `<div class="s-add"><i class="bi ${esc(a.icon)}"></i><div><h4>${esc(a.name)}</h4><p>${esc((WHY[a.key] || (() => a.desc))(who) + minNote + free)}</p><p class="s-ap">${addPrice(a, rec)}${GT(' plus GST')}${a.o.note ? `. ${/₹/.test(a.o.note) ? U.alt(esc(a.o.note), esc(U.note(a.key, a.o.note))) : esc(a.o.note)}` : ''}</p></div></div>`; }).join('')}</div>
</div></section>

<section class="s-sec"><div class="w">
<p class="s-eyb">Fixed prices</p>
<h2>All website plans</h2>
<p class="lead">The same fixed prices for every business. Pick a plan that fits your business today and add more later.</p>
<div class="cursw-row l">${U.sw()}</div>
${pricingTable(recKey)}
</div></section>

<section class="s-sec s-soft"><div class="w s-fq">
<div><p class="s-eyb">Questions</p><h2>${esc(I.name)} website FAQ</h2><p class="lead">Still unsure? Ask us on WhatsApp and we reply within working hours.</p></div>
<div class="s-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${own.some(o => o[1] === a) ? esc(a) : U.tx(esc, a)}</p></details>`).join('')}</div>
</div></section>

${rel.length ? `<section class="s-sec"><div class="w"><p class="s-eyb">More ${esc(g)} websites</p><h2>Related industries</h2><div class="s-rel">${rel.map(x => { const R = ready[x.slug]; return `<a href="${x.slug}.html"><i class="bi ${esc(R.icon)}"></i><span><b>${esc(x.name)}</b><small>${esc(R.sig && R.sig.kick ? R.sig.kick : R.tagline)}</small></span></a>`; }).join('')}</div><p class="s-more"><a href="index.html">See all ${D.industries.length} industries <i class="bi bi-arrow-right"></i></a></p></div></section>` : ''}
${cta(I, `Hi THV, I want a website for my ${I.name} business.`)}`;

    const ld = { '@context': 'https://schema.org', '@graph': [
      ORG,
      { '@type': 'Service', '@id': url + '#service', name: `Website design for ${I.name}`, serviceType: 'Website design and development', description: `Websites for ${I.name} businesses in India, with ${svc.slice(0, 3).map(s => s[0]).join(', ')} pages${sig.kick ? ', plus a ' + sig.kick + ' tool' : ''}. Fixed prices plus 18% GST.`, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'India' }, url,
        offers: D.plans.map(p => ({ '@type': 'Offer', name: `${p.name} website plan`, price: String(p.price), priceCurrency: 'INR', description: `${p.pages}, ${p.days}. Price is plus 18% GST. Hosting, domain, business email and add-ons are extra.`, priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.price), priceCurrency: 'INR', valueAddedTaxIncluded: false }, url: SITE + '/index.html#pricing' })) },
      { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      Object.assign({ '@id': url + '#breadcrumb' }, crumbLd([['Home', SITE + '/'], ['Websites by industry', SITE + '/websites/'], [I.name, url]]))
    ] };

    const title = `Website for ${I.name} in India from ${inr(LOW)} + GST · The Harsmit Ventures`;
    const desc = `${I.name} website with ${svc.slice(0, 3).map(s => s[0]).join(', ')}${sig.kick ? ', a ' + sig.kick + ' tool' : ''} and WhatsApp enquiries. See 3 live samples. Plans from ${inr(LOW)} plus 18% GST.`;
    return { path: `websites/${I.slug}.html`, html: shell.page({ title, desc, body, css: ['seo.css'], depth: 1, canonical: url, head: json(ld), script: U.script, image: require('../og.js').industryCard(I.slug), imageAlt: `Website for ${I.name}: a live sample by The Harsmit Ventures` }) };
  }

  function directory() {
    const url = `${SITE}/websites/`;
    const body = `
<section class="s-hero"><div class="w">
${crumbs([['Home', '../index.html'], ['Websites by industry', '']])}
<p class="kick">${all.length} industries · from ${mLOW}${GT(' plus GST')}</p>
<h1>Websites by industry</h1>
<p class="s-lead">Pick your industry to see what your website will have, three live samples, the plan we suggest and fixed prices.${GT(' All prices are plus 18% GST.', 'sp')}</p>
<nav class="s-jump" aria-label="Industry groups">${GROUPS.map(g => `<a href="#${gslug(g)}">${esc(g)}</a>`).join('')}</nav>
</div></section>
<section class="s-sec"><div class="w">
${GROUPS.map(g => { const list = D.industries.filter(x => x.group === g && ready[x.slug]); return `<div class="s-dg" id="${gslug(g)}"><h2>${esc(g)} <small>${list.length} industries</small></h2><div class="s-rel">${list.map(x => { const R = ready[x.slug]; return `<a href="${x.slug}.html"><i class="bi ${esc(R.icon)}"></i><span><b>${esc(x.name)}</b><small>${esc(R.sig && R.sig.kick ? R.sig.kick : R.tagline)}</small></span></a>`; }).join('')}</div></div>`; }).join('')}
</div></section>
<section class="s-sec s-soft"><div class="w"><p class="s-eyb">Fixed prices</p><h2>Website plans</h2><div class="cursw-row l">${U.sw()}</div>${pricingTable('')}</div></section>
${cta(null, 'Hi THV, I want to talk about my business website.')}`;
    const ld = { '@context': 'https://schema.org', '@graph': [ORG,
      { '@type': 'CollectionPage', '@id': url + '#page', name: 'Websites by industry', url, about: { '@type': 'Service', name: 'Website design and development', provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'India' } },
        mainEntity: { '@type': 'ItemList', itemListElement: all.map((I, i) => ({ '@type': 'ListItem', position: i + 1, name: `Website for ${I.name}`, url: `${SITE}/websites/${I.slug}.html` })) } },
      Object.assign({ '@id': url + '#breadcrumb' }, crumbLd([['Home', SITE + '/'], ['Websites by industry', url]]))] };
    return { path: 'websites/index.html', html: shell.page({ title: `Business websites for ${all.length} industries in India from ${inr(LOW)} + GST · The Harsmit Ventures`, desc: `Website plans and live samples for ${all.length} industries: shops, clinics, restaurants, schools, factories and more. Fixed prices from ${inr(LOW)} plus 18% GST.`, body, css: ['seo.css'], depth: 1, canonical: url, head: json(ld), script: U.script }) };
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    [SITE + '/', '1.0'], [SITE + '/websites/', '0.9'],
    ...all.map(I => [`${SITE}/websites/${I.slug}.html`, '0.8']),
    [SITE + '/pricing', '0.9'],
    [SITE + '/compare', '0.8'], [SITE + '/care', '0.6'],
    ...['', 'hi/', 'gu/'].flatMap(l => ['', '/google-maps', '/whatsapp-catalogue', '/google-reviews'].map(g => [`${SITE}/${l}guides${g}`, '0.6'])),
    ...['services.html', 'crm.html', 'apps.html', 'whatsapp.html', 'dashboard.html', ...require('../chrome.js').LANGS.filter(l => l.code !== 'en').map(l => l.code + '/index.html')].map(p => [`${SITE}/${p}`, '0.7']),
    ...['privacy.html', 'terms.html', 'disclaimer.html'].map(p => [`${SITE}/${p}`, '0.3'])
  ];
  const xe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `<url><loc>${xe(u)}</loc><lastmod>${today}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`;

  return [...all.map(landing), directory(), { path: 'sitemap.xml', html: sitemap }, { path: 'robots.txt', html: robots }];
};
