// SEO landing pages: one page per industry at websites/<slug>.html, a directory at websites/index.html,
// plus sitemap.xml and robots.txt. Prices always come from D.plans, D.kits and D.addons.
module.exports = ctx => {
  const { D, esc, waLink, ready, shell } = ctx;
  const SEO = require('../websites-seo.js'), M = SEO.MARKET;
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
  Object.assign(WHO, { 'Technology & Startups': 'users and buyers', 'Creators & Personal Brands': 'fans, clients and brands', 'Media & Entertainment': 'viewers and clients', 'Travel & Tourism': 'travellers', 'Agriculture': 'buyers and farmers', 'Automotive': 'drivers and buyers', 'Events & Communities': 'members, visitors and attendees' });
  Object.assign(GROUP_LINE, {
    'Technology & Startups': 'Users and investors judge a product by its website first. A clear site explains what you make, shows it working and turns visitors into sign-ups or demo requests.',
    'Creators & Personal Brands': 'Brands, clients and fans search your name before they reach out. Your own website shows your work, your story and how to book or collaborate, in one place you own.',
    'Media & Entertainment': 'Clients and audiences want to see your work, dates and how to book. A website puts your showreel, events and enquiry form a tap away.',
    'Travel & Tourism': 'Travellers compare trips, prices and reviews before they book. A website shows your packages clearly and takes enquiries on WhatsApp.',
    'Agriculture': 'Buyers, dealers and farmers look for products, prices and contact details online. A simple website lists what you grow or sell and brings enquiries straight to you.',
    'Automotive': 'Buyers check models, prices, offers and service slots online first. A website shows your range and books test drives and services in a tap.',
    'Events & Communities': 'Visitors, members and sponsors check your next event, who is in the group and how to join before they turn up. A website lists your meetings and events, takes seat bookings and shows your member directory.'
  });
  Object.assign(PLAN_GROUP, { 'Technology & Startups': ['essential', 'growth'], 'Creators & Personal Brands': ['starterplus', 'starterpro'], 'Media & Entertainment': ['starterpro', 'essential'], 'Travel & Tourism': ['starterpro', 'essential'], 'Agriculture': ['starterplus', 'starterpro'], 'Automotive': ['starterpro', 'essential'], 'Events & Communities': ['essential', 'growth'] });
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
  Object.assign(ADD_SLUG, { shopsarees: ['shop', 'pay', 'wa', 'lang', 'reviews'], shopspices: ['shop', 'pay', 'wa', 'waauto', 'bill'], shophandicraft: ['shop', 'pay', 'wa', 'lang', 'seo'], shopkids: ['shop', 'pay', 'wa', 'waauto', 'reviews'],
    shopbeauty: ['shop', 'pay', 'wa', 'reviews', 'seo'], shopgadgets: ['shop', 'pay', 'wa', 'waauto', 'reviews'], shophome: ['shop', 'pay', 'wa', 'lang', 'reviews'],
    shopjewellery: ['shop', 'pay', 'wa', 'lang', 'reviews'], shopbooks: ['shop', 'pay', 'wa', 'seo', 'reviews'], shoppet: ['shop', 'pay', 'wa', 'waauto', 'reviews'], shopfashion: ['shop', 'pay', 'wa', 'lang', 'reviews'] });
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

  // ---------- "How much does a website cost for a <business>?" ----------
  // One cost section per industry page (id="cost"), answered in the first two sentences from data.js prices, plus the
  // cost guide page (websites/website-cost.html). No industry x city pages: THV is in Ahmedabad and works across India
  // and abroad at one price, so that is said in the text instead of in near-duplicate city pages.
  const recOf = I => PLAN_SLUG[I.slug] || PLAN_GROUP[groupOf(I.slug)] || ['starterplus', 'starterpro'];
  const P$ = p => U.mk(p.price, 'plan.' + p.key);
  const hostKey = p => 'plan.' + D.plans.find(x => x.host === p.host).key + '.host';
  const amcKey = p => 'plan.' + D.plans.find(x => x.amc === p.amc).key + '.amc';
  const A$ = (k, n) => { const a = addon(k); return U.mk(n == null ? a.price : n, 'addon.' + k + (n == null ? '' : '.yr')); };
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const art = t => /^[aeiou]/i.test(t) ? 'an' : 'a';
  const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const readyIn = p => /\d/.test(p.days) ? `ready in ${p.days}` : 'on a timeline agreed in your quotation';
  const AMC_CHANGES = (String(addon('amc').desc).match(/up to (\d+)/) || [])[1] || '12';
  const STD = D.styles.filter(x => x.tier === 'standard');
  const tierStyles = t => D.styles.filter(x => x.tier === t).map(x => x.name);
  // Design style line: amounts only once the owner approves D.styleTiers (approved: true).
  const styleLine = p => {
    const T = D.styleTiers, tiers = Object.keys(T).filter(k => k !== 'approved' && k !== 'standard');
    const head = `<b>Design style:</b> the ${STD.length} standard styles are included. `;
    if (!T.approved) return head + `${tiers.map(t => `${esc(T[t].name)} (${esc(tierStyles(t).join(', '))})`).join(' and ')}: design charge confirmed in your quotation.`;
    return head + tiers.map(t => `${esc(T[t].name)} (${esc(tierStyles(t).join(', '))}) adds ${U.m(T[t].extra[p.key], 'style.' + t + '.' + p.key)}`).join(', ') + `${GT(' plus GST')}.`;
  };
  // Pages a business of this kind usually needs: [name, what goes on it].
  const pagesFor = I => {
    const who = WHO[groupOf(I.slug)] || 'customers', svc = I.services.slice(0, 3).map(x => x[0]), seg = (I.segments || []).slice(0, 3).map(x => x[0]);
    const q = ((I.faqs || [])[0] || [])[0];
    const faqP = ['FAQ', q ? `Answers to questions such as "${q}"` : `Answers to the questions ${who} ask most`];
    if (I.shop) return [['Home', `Featured categories and products, with an Order on WhatsApp button`], ['Shop', 'All products with prices, a category filter and sort'], [cap(I.segTitle), andList(seg)], ['About', 'Your story, your team and how you work'], faqP, ['Contact', 'Map, timings, phone, WhatsApp and an enquiry form']];
    return [['Home', `What you offer, why ${who} choose you, and call and WhatsApp buttons`], ['About', 'Your story, your team and photos'], ['Services', `${andList(svc)}, and your other services`], [cap(I.segTitle), andList(seg)], [I.extraTitle, `A page for your ${I.extraTitle.toLowerCase()}`], faqP, ['Contact', `Map, timings and the "${I.cta}" form`]];
  };
  function costOf(I) {
    const g = groupOf(I.slug), who = WHO[g] || 'customers';
    const [recKey, altKey] = recOf(I), rec = plan(recKey), alt = plan(altKey);
    const adds = ADD_SLUG[I.slug] || ADD_GROUP[g] || ['gbp', 'reviews', 'wa'];
    const an = `${art(I.name)} ${I.name}`, PG = pagesFor(I);
    const s1 = `${cap(an)} website usually costs ${P$(rec)} plus 18% GST with our ${rec.name} plan, a one-time price for making the website.`;
    const s2 = `That covers ${lc(rec.pages)}, ${rec.rounds} round${rec.rounds > 1 ? 's' : ''} of changes and a design that works on every phone, ${readyIn(rec)}. The domain, hosting and yearly maintenance are extra.`;
    const s3 = `Plans start at ${P$(lowPlan)} for ${lowPlan.name}, and the price is the same in Ahmedabad or anywhere else in India.`;
    const d = addon('domain').price;
    const fyInr = rec.price + d + rec.host, fyUsd = U.price(rec.price, 'plan.' + rec.key) + U.price(d, 'addon.domain') + U.price(rec.host, hostKey(rec));
    const keepInr = d + rec.host, keepUsd = U.price(d, 'addon.domain') + U.price(rec.host, hostKey(rec));
    const cms = addon('cms1'), cmsLate = planIdx(cms.o.min) > planIdx(recKey);
    const time = p => /\d/.test(p.days) ? `${p.name} is usually ready in ${p.days}` : `${p.name} timelines are agreed in your quotation`;
    let order;
    if (I.shop || adds.includes('shop')) order = [`Can ${who} order on WhatsApp?`, `Yes. Every product can have an Order on WhatsApp button, and every page has WhatsApp and tap-to-call. For a cart and checkout, the online shop add-on is ${A$('shop')} one-time, available from ${plan(addon('shop').o.min).name}, and it needs the payment gateway add-on at ${A$('pay')}.`];
    else if (adds.includes('book')) order = [`Can ${who} book on WhatsApp or on the website?`, `Yes. Every page has a WhatsApp button and tap-to-call, so ${who} can message or call you in one tap. For slot booking, the online booking add-on at ${A$('book')} one-time lets ${who} pick a slot on your website, and you get an email and WhatsApp alert for each booking.`];
    else order = [`Can ${who} enquire on WhatsApp?`, `Yes. Every page has a WhatsApp button and tap-to-call, and the "${I.cta}" form sends their details to you. A WhatsApp catalogue of up to 25 products or services, linked to your website, is ${A$('wa')} one-time.`];
    const faqs = [
      [`How much does a website cost for ${an} business?`, `${s1} ${s2} ${s3} The exact scope and price are in your written quotation.`],
      [`Do I need a website for my ${I.name} business?`, `It is your choice, but it helps. ${GROUP_LINE[g] || `${cap(who)} look you up online before they call.`} A Google profile and WhatsApp help too, and a website brings them together in one place you own.`],
      [`What pages should ${an} website have?`, `Most need these pages: ${andList(PG.map(([n]) => n))}. ${rec.name} covers ${lc(rec.pages)}, and ${plan('essential').name} and above give each main service its own page.`],
      [`How long does it take to make ${an} website?`, `${time(rec)}, counted from when we have your advance, text and photos. ${time(alt)}.`],
      [`Can I edit the website myself?`, `Yes, if you want to. With CMS Edit, at ${A$('cms1')} setup plus ${A$('cms1', cms.o.yr)} a year, you change your own text, photos, prices and timings from your phone${cmsLate ? `; it is available from ${plan(cms.o.min).name}` : ''}. Without it, our team makes the changes: ${rec.name} includes ${rec.rounds} round${rec.rounds > 1 ? 's' : ''} of changes before launch, and yearly maintenance at ${U.mk(rec.amc, amcKey(rec))} a year covers up to ${AMC_CHANGES} small changes.`],
      order,
      [`What are the yearly costs after the website is made?`, `To keep it online you pay for hosting with SSL, ${U.mk(rec.host, hostKey(rec))} a year on ${rec.name}, and your domain, from ${A$('domain')} a year. Yearly maintenance is optional at ${U.mk(rec.amc, amcKey(rec))} a year. There is no monthly fee for the website itself; some add-ons, such as CMS, have their own yearly charge. All prices are plus 18% GST.`],
      [`How does the price compare with a freelancer or an agency?`, `A freelancer usually charges about ${SEO.marketRange('freelancer')} for a small business website in India, and an agency about ${SEO.marketRange('agency')}. Our ${rec.name} plan is ${P$(rec)} plus 18% GST, a fixed published price that is the same for every customer. Market ranges are approximate and vary with city and scope.`]
    ];
    const feats = rec.features.filter(f => !/design styles?$/i.test(f));
    const html = `<section class="s-sec s-cost" id="cost" aria-labelledby="cost-h"><div class="w">
<p class="s-eyb">Cost</p>
<h2 id="cost-h">How much does a website cost for ${esc(an)} business?</h2>
<p class="s-ans">${U.tx(esc, `${s1} ${s2}`)}</p>
<p class="s-ans2">${U.alt(U.tx(esc, s3), esc(U.usdTextK(`Plans start at ${P$(lowPlan)} for ${lowPlan.name}. Clients outside India pay in US dollars.`)))} THV is based in Ahmedabad, Gujarat, and works with businesses across India and abroad, online and on WhatsApp.</p>
<div class="cursw-row l">${U.sw()}</div>
<div class="s-cg">
<div class="s-cbox s-in"><h3><i class="bi bi-check2-circle" aria-hidden="true"></i> In the ${esc(rec.name)} price</h3><p class="s-big">${mp(rec)} <small>${GT('plus 18% GST', '')}</small></p><ul>
<li>${esc(rec.pages)}, ${esc(readyIn(rec))}</li><li>${rec.rounds} round${rec.rounds > 1 ? 's' : ''} of changes before it goes live</li>${feats.filter(f => !/rounds? of changes/i.test(f)).map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
<div class="s-cbox s-ex"><h3><i class="bi bi-plus-circle" aria-hidden="true"></i> Extra, only if you need it</h3><ul>
<li><b>Domain name:</b> from ${A$m('domain')} a year, bought in your name</li>
<li><b>Hosting with SSL:</b> ${U.m(rec.host, hostKey(rec))} a year</li>
<li><b>Yearly maintenance:</b> ${U.m(rec.amc, amcKey(rec))} a year, optional</li>
<li><b>Business email setup:</b> ${A$m('email')}; mailboxes are billed by the email provider</li>
<li>${styleLine(rec)}</li>
<li><b>Add-ons</b> such as ${esc(andList(adds.slice(0, 3).map(k => addon(k)).filter(Boolean).map(a => a.name)))}, priced below</li></ul></div>
</div>
<p class="s-fy"><i class="bi bi-calendar3" aria-hidden="true"></i> <span>${U.tx(esc, `First year with a domain and hosting: from ${U.mk(fyInr, fyUsd, `plan.${rec.key}+addon.domain+${hostKey(rec)}`)} plus 18% GST. After that, from ${U.mk(keepInr, keepUsd, `addon.domain+${hostKey(rec)}`)} a year to keep it online.`)}</span></p>
<h3 class="s-h3">Compared with a freelancer or an agency</h3>
<div class="s-cmpg">
<div class="s-cmp"><p class="s-cmpn">${esc(M.freelancer.name)}</p><p class="s-cmpr">${esc(SEO.marketRange('freelancer'))}</p><p>Price and scope vary. Ask what is included, and the yearly costs, in writing.</p></div>
<div class="s-cmp"><p class="s-cmpn">${esc(M.agency.name)}</p><p class="s-cmpr">${esc(SEO.marketRange('agency'))}</p><p>More people and process, usually a bigger budget and a longer timeline.</p></div>
<div class="s-cmp s-cmpt"><p class="s-cmpn">THV ${esc(rec.name)}</p><p class="s-cmpr">${mp(rec)}${GT(' plus GST')}</p><p>One fixed published price, the same for every customer.</p></div>
</div>
<p class="s-fine">Approximate ranges for a small business website in India; they vary with city and scope.${U.only('usd', ' Freelancer and agency ranges are typical costs in India, in rupees.')} <a href="/compare">How THV compares</a> · <a href="website-cost.html">What a website costs in India</a></p>
<h3 class="s-h3">Pages ${esc(an)} website usually needs</h3>
<ul class="s-pages">${PG.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('')}</ul>
<h3 class="s-h3">Questions people ask about ${esc(I.name)} websites</h3>
<div class="s-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${U.tx(esc, a)}</p></details>`).join('')}</div>
</div></section>`;
    const row = { slug: I.slug, name: I.name, group: g, rec, url: `${SEO.WWW}/websites/${I.slug}`, answer: U.plain(`${s1} ${s2} ${s3}`), pages: PG.map(([n]) => n).join(', ') };
    return { html, faqs, row };
  }
  const A$m = k => U.m(addon(k).price, 'addon.' + k);
  const summary = [];

  function landing(I) {
    const g = groupOf(I.slug), who = WHO[g] || 'customers';
    const [recKey, altKey] = recOf(I);
    const rec = plan(recKey), alt = plan(altKey);
    const C = costOf(I); summary.push(C.row);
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
      [`Who will own my website and domain?`, `Your domain is bought in your name. Ownership and licence of the website we build are set out in your written quotation, so you know exactly what is yours before you pay.`],
      [`Will a website get me more ${who}?`, `A clear website can help ${who} find you, trust you and contact you. We set up the search basics, but nobody can promise rankings, traffic or sales, and we do not.`]
    ];

    const related = D.industries.filter(x => x.group === g && x.slug !== I.slug && ready[x.slug]);
    const i0 = D.industries.filter(x => x.group === g).findIndex(x => x.slug === I.slug);
    const rel = related.slice(i0).concat(related.slice(0, i0)).slice(0, 4);

    const kitWorth = K ? plan(K.plan).price + K.adds.reduce((s, k) => s + (typeof addon(k).price === 'number' ? addon(k).price : 0), 0) : 0;
    const kitWorthU = K ? U.price(plan(K.plan).price, 'plan.' + K.plan) + K.adds.reduce((s, k) => s + (typeof addon(k).price === 'number' ? U.price(addon(k).price, 'addon.' + k) : 0), 0) : 0;

    const addsList = adds.map(a => { const minNote = a.o.min && planIdx(a.o.min) > planIdx(recKey) ? ` Available from ${plan(a.o.min).name}.` : ''; const free = a.o.free && planIdx(recKey) >= planIdx(a.o.free) ? ` Free with ${rec.name}.` : ''; return `<div class="s-add"><i class="bi ${esc(a.icon)}"></i><div><h4>${esc(a.name)}</h4><p>${esc((WHY[a.key] || (() => a.desc))(who) + minNote + free)}</p><p class="s-ap">${addPrice(a, rec)}${GT(' plus GST')}${a.o.note ? `. ${/₹/.test(a.o.note) ? U.noteAlt(esc, a.key, a.o.note) : esc(a.o.note)}` : ''}</p></div></div>`; }).join('');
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

${C.html}

<section class="s-sec s-soft"><div class="w">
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

<section class="s-sec"><div class="w">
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
${kitWorth > K.price ? `<p class="s-meta">Bought separately: ${U.m(kitWorth, kitWorthU, ['plan.' + K.plan, ...K.adds.filter(k => typeof addon(k).price === 'number').map(k => 'addon.' + k)].join('+'))}${GT(' plus GST')}.</p>` : ''}<a class="hb pri" href="/pricing?kit=${K.key}&i=${I.slug}#quote">Choose this bundle</a> <a class="hb line" href="/pricing#bundles">See all bundles</a></div>` : `<div class="s-rgadd"><h3 class="s-h3">Add-ons for ${esc(I.name)}</h3><div class="s-adds s-adds1">${addsList}</div></div>`}
</div>
${K ? `<h3 class="s-h3">Add-ons for ${esc(I.name)}</h3>
<div class="s-adds">${addsList}</div>` : ''}
</div></section>

<section class="s-sec s-soft"><div class="w">
<p class="s-eyb">Fixed prices</p>
<h2>All website plans</h2>
<p class="lead">The same fixed prices for every business. Pick a plan that fits your business today and add more later.</p>
<div class="cursw-row l">${U.sw()}</div>
${pricingTable(recKey)}
</div></section>

<section class="s-sec"><div class="w s-fq">
<div><p class="s-eyb">Questions</p><h2>${esc(I.name)} website FAQ</h2><p class="lead">Still unsure? Ask us on WhatsApp and we reply within working hours.</p></div>
<div class="s-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${own.some(o => o[1] === a) ? esc(a) : U.tx(esc, a)}</p></details>`).join('')}</div>
</div></section>

${rel.length ? `<section class="s-sec s-soft"><div class="w"><p class="s-eyb">More ${esc(g)} websites</p><h2>Related industries</h2><div class="s-rel">${rel.map(x => { const R = ready[x.slug]; return `<a href="${x.slug}.html"><i class="bi ${esc(R.icon)}"></i><span><b>${esc(x.name)}</b><small>${esc(R.sig && R.sig.kick ? R.sig.kick : R.tagline)}</small></span></a>`; }).join('')}</div><p class="s-more"><a href="index.html">See all ${D.industries.length} industries <i class="bi bi-arrow-right"></i></a></p></div></section>` : ''}
${cta(I, `Hi THV, I want a website for my ${I.name} business.`)}`;

    const ld = { '@context': 'https://schema.org', '@graph': [
      ORG,
      { '@type': 'Service', '@id': url + '#service', name: `Website design for ${I.name}`, serviceType: 'Website design and development', description: `Websites for ${I.name} businesses in India, with ${svc.slice(0, 3).map(s => s[0]).join(', ')} pages${sig.kick ? ', plus a ' + sig.kick + ' tool' : ''}. Fixed prices plus 18% GST.`, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'India' }, url,
        offers: D.plans.map(p => ({ '@type': 'Offer', name: `${p.name} website plan`, price: String(p.price), priceCurrency: 'INR', description: `${p.pages}, ${p.days}. Price is plus 18% GST. Hosting, domain, business email and add-ons are extra.`, priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.price), priceCurrency: 'INR', valueAddedTaxIncluded: false }, url: SITE + '/pricing' })) },
      { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: [...C.faqs, ...faqs].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      Object.assign({ '@id': url + '#breadcrumb' }, crumbLd([['Home', SITE + '/'], ['Websites by industry', SITE + '/websites/'], [I.name, url]]))
    ] };

    const title = `Website for ${I.name} in India: cost and live samples · The Harsmit Ventures`;
    const desc = `${cap(art(I.name))} ${I.name} website usually costs ${inr(rec.price)} plus GST with our ${rec.name} plan; plans from ${inr(LOW)}. What is included, what is extra, 3 live samples and common questions.`;
    return { path: `websites/${I.slug}.html`, html: shell.page({ title, desc, body, css: ['seo.css'], depth: 1, canonical: url, head: json(ld), script: U.script, image: require('../og.js').industryCard(I.slug), imageAlt: `Website for ${I.name}: a live sample by The Harsmit Ventures` }) };
  }

  function directory() {
    const url = `${SITE}/websites/`;
    const body = `
<section class="s-hero"><div class="w">
${crumbs([['Home', '../index.html'], ['Websites by industry', '']])}
<p class="kick">${all.length} industries · from ${mLOW}${GT(' plus GST')}</p>
<h1>Websites by industry</h1>
<p class="s-lead">Pick your industry to see what your website will have, what it usually costs, three live samples and the plan we suggest.${GT(' All prices are plus 18% GST.', 'sp')} <a class="s-lk" href="website-cost.html">How much does a website cost in India?</a></p>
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

  // websites/website-cost.html -> www.theharsmitventures.com/websites/website-cost: the general cost question, answered
  // from data.js, with the cost for every ready industry (from the cost sections above).
  function costGuide() {
    const url = `${SITE}/websites/website-cost.html`;
    const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
    const sp = plan('starterplus'), es = plan('essential'), gr = plan('growth');
    const HIGH = Math.max(...D.plans.map(p => p.price)), highPlan = D.plans.find(p => p.price === HIGH);
    const d = addon('domain').price;
    const fy = p => { const i = p.price + d + p.host, u = U.price(p.price, 'plan.' + p.key) + U.price(d, 'addon.domain') + U.price(p.host, hostKey(p)); return U.mk(i, u, `plan.${p.key}+addon.domain+${hostKey(p)}`); };
    const s1 = `A business website in India costs ${P$(lowPlan)} to ${P$(highPlan)} plus 18% GST with The Harsmit Ventures, a one-time price for making it, depending on how many pages and features you need.`;
    const s2 = `Shops, clinics and local services usually fit ${sp.name} at ${P$(sp)}, established firms ${es.name} at ${P$(es)}, and manufacturers, hospitals and schools ${gr.name} at ${P$(gr)}. The domain, hosting and yearly maintenance are extra.`;
    const sty = D.styleTiers;
    const faqs = [
      ['How much does a website cost in India?', `${s1} ${s2} A freelancer usually charges about ${SEO.marketRange('freelancer')} and an agency about ${SEO.marketRange('agency')} for a small business website; these market ranges are approximate.`],
      ['How much does a small business website cost?', `Our small business plans are ${andList(small.map(p => `${p.name} at ${P$(p)}`))}, each plus 18% GST. They cover ${lc(small[0].pages)} to ${lc(small[small.length - 1].pages)} and are usually ready in ${andList([...new Set(small.map(p => p.days))])}.`],
      ['Why do website prices vary so much?', `The price depends on the number of pages, who writes the text, how custom the design is, and features such as booking, an online shop, a second language or a content manager. A freelancer, an agency and a fixed-price studio also work in different ways. Ask for the scope, the rounds of changes and the yearly costs in writing.`],
      ['Is there a monthly fee?', `No. The website itself is a one-time price. To keep it online you pay for hosting with SSL, ${U.mk(small[0].host, hostKey(small[0]))} a year on small business plans and ${U.mk(big[0].host, hostKey(big[0]))} a year on business plans, and for your domain, from ${A$('domain')} a year. Some add-ons, such as CMS, have their own yearly charge. All prices are plus 18% GST.`],
      ['How much does a website cost in Ahmedabad?', `The same as anywhere else. THV is based in Ahmedabad, Gujarat, and our prices are fixed and the same for every customer in India: from ${P$(lowPlan)} plus 18% GST. We also work with businesses abroad, online, and show their prices in US dollars.`],
      ['Do I pay everything upfront?', `No. ${D.terms[0]}. The exact scope and price are in your written quotation before you pay.`],
      ['Does a premium or animated design cost more?', `The ${STD.length} standard design styles are included in every plan. ${sty.approved ? `The Premium and Animated styles add a design charge that depends on the plan, shown on the prices page.` : `The Premium and Animated styles add a design charge, confirmed in your quotation.`} The pages and features stay the same in every style.`],
      ['Can I start small and add more later?', `Yes. You can start with a small plan and add pages, booking, an online shop, a content manager or a second language later, each at a published price.`]
    ];
    const groups = GROUPS.filter(g => summary.some(r => r.group === g));
    const body = `
<section class="s-hero"><div class="w">
${crumbs([['Home', '../index.html'], ['Websites by industry', 'index.html'], ['Website cost', '']])}
<div class="hsplit"><div>
<p class="kick">Website cost guide · updated ${new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
<h1>How much does a website cost in India?</h1>
<p class="s-lead">${U.tx(esc, `${s1} ${s2}`)}</p>
<div class="s-btns"><a class="hb gold" href="/pricing#quote"><i class="bi bi-calculator"></i> Get a fixed quote</a><a class="hb s-wa" href="${waLink('Hi THV, I want to know what my website will cost.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp us</a></div>
</div>
<aside class="hx" aria-label="The plan most businesses choose"><p class="hxh">The plan most businesses choose</p>
<a class="hxr" href="#plans-h"><span class="hxi" aria-hidden="true"><i class="bi bi-shop"></i></span><span><small>Shops, clinics and local services</small><b>${esc(sp.name)}: ${mp(sp)}</b><em>${esc(sp.pages)}</em></span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
<a class="hxr" href="#plans-h"><span class="hxi" aria-hidden="true"><i class="bi bi-briefcase"></i></span><span><small>Established firms</small><b>${esc(es.name)}: ${mp(es)}</b><em>${esc(es.pages)}</em></span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
<a class="hxr" href="#plans-h"><span class="hxi" aria-hidden="true"><i class="bi bi-buildings"></i></span><span><small>Manufacturers, hospitals and schools</small><b>${esc(gr.name)}: ${mp(gr)}</b><em>${esc(gr.pages)}</em></span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
<p class="hxn"><i class="bi bi-info-circle" aria-hidden="true"></i> <span>${U.tx(esc, 'Prices are plus 18% GST.')} One-time, for making the website. Domain, hosting and yearly costs are extra: <a href="#extra-h">see what is extra</a>.</span></p>
</aside></div>
</div></section>

<section class="s-sec"><div class="w">
<p class="s-eyb">Plans</p><h2 id="plans-h">Website prices by plan</h2>
<p class="lead">One fixed price for making the website, the same for every customer.</p>
<div class="cursw-row l">${U.sw()}</div>
${pricingTable('')}
</div></section>

<section class="s-sec s-soft"><div class="w">
<p class="s-eyb">What is extra</p><h2 id="extra-h">What the price does not include</h2>
<div class="s-cg">
<div class="s-cbox s-ex"><h3><i class="bi bi-plus-circle" aria-hidden="true"></i> Running costs</h3><ul>
<li><b>Domain name:</b> from ${A$m('domain')} a year, bought in your name</li>
<li><b>Hosting with SSL:</b> ${U.m(small[0].host, hostKey(small[0]))} a year on small business plans, ${U.m(big[0].host, hostKey(big[0]))} on business plans</li>
<li><b>Yearly maintenance:</b> ${U.m(small[0].amc, amcKey(small[0]))} or ${U.m(big[0].amc, amcKey(big[0]))} a year, optional, with up to ${AMC_CHANGES} small changes</li>
<li><b>Business email setup:</b> ${A$m('email')}; mailboxes are billed by the email provider</li></ul></div>
<div class="s-cbox s-ex"><h3><i class="bi bi-sliders" aria-hidden="true"></i> Only if you choose them</h3><ul>
<li>${styleLine(es).replace(/ adds /g, ' adds, on Essential, ')}</li>
<li><b>Online booking:</b> ${A$m('book')} one-time</li>
<li><b>Online shop:</b> ${A$m('shop')} one-time, plus the payment gateway at ${A$m('pay')}</li>
<li><b>Edit it yourself (CMS Edit):</b> ${A$m('cms1')} setup plus ${U.m(addon('cms1').o.yr, 'addon.cms1.yr')} a year</li>
<li><b>Second language:</b> ${A$m('lang')} a page</li></ul>
<p class="s-fine"><a href="/pricing#addons">See every add-on and its price</a></p></div>
</div>
<h3 class="s-h3">First-year examples</h3>
<ul class="s-pages">${[sp, es, gr].map(p => `<li><b>${esc(p.name)}</b><span>${U.tx(esc, `${P$(p)} + domain from ${A$('domain')} + hosting ${U.mk(p.host, hostKey(p))} = from ${fy(p)} plus 18% GST in the first year.`)}</span></li>`).join('')}</ul>
</div></section>

<section class="s-sec"><div class="w">
<p class="s-eyb">Compared</p><h2>Freelancer, agency or THV</h2>
<div class="s-cmpg">
<div class="s-cmp"><p class="s-cmpn">${esc(M.freelancer.name)}</p><p class="s-cmpr">${esc(SEO.marketRange('freelancer'))}</p><p>${esc(M.freelancer.note)}. Price and scope vary; ask what is included in writing.</p></div>
<div class="s-cmp"><p class="s-cmpn">${esc(M.agency.name)}</p><p class="s-cmpr">${esc(SEO.marketRange('agency'))}</p><p>${esc(M.agency.note)}. More people and process, usually a longer timeline.</p></div>
<div class="s-cmp s-cmpt"><p class="s-cmpn">THV</p><p class="s-cmpr">${mp(lowPlan)} to ${mp(highPlan)}${GT(' plus GST')}</p><p>One fixed published price for your plan, the same for every customer.</p></div>
</div>
<p class="s-fine">Approximate ranges for India from published 2026 cost guides; they vary with city and scope.${U.only('usd', ' Freelancer and agency ranges are typical costs in India, in rupees.')} <a href="/compare">Read the full comparison</a></p>
</div></section>

<section class="s-sec s-soft"><div class="w">
<p class="s-eyb">By industry</p><h2>Website cost for your kind of business</h2>
<p class="lead">The plan we usually suggest for each industry, with its price. Open one to see what is included, the pages it needs and three live samples.</p>
${groups.map(g => `<div class="s-dg"><h3>${esc(g)}</h3><div class="s-rel s-costl">${summary.filter(r => r.group === g).map(r => `<a href="${r.slug}.html#cost"><span><b>${esc(r.name)}</b><small>${esc(r.rec.name)}: ${mp(r.rec)}</small></span></a>`).join('')}</div></div>`).join('')}
</div></section>

<section class="s-sec"><div class="w s-fq">
<div><p class="s-eyb">Questions</p><h2>Website cost questions</h2><p class="lead">Ask us on WhatsApp if your question is not here.</p></div>
<div class="s-faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${U.tx(esc, a)}</p></details>`).join('')}</div>
</div></section>
${cta(null, 'Hi THV, I want to know what my website will cost.')}`;
    const ld = { '@context': 'https://schema.org', '@graph': [ORG,
      { '@type': 'WebPage', '@id': url + '#page', name: 'How much does a website cost in India?', url, description: U.plain(s1), about: { '@id': url + '#service' } },
      { '@type': 'Service', '@id': url + '#service', name: 'Website design and development', serviceType: 'Website design and development', provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'India' }, url,
        offers: D.plans.map(p => ({ '@type': 'Offer', name: `${p.name} website plan`, price: String(p.price), priceCurrency: 'INR', description: `${p.pages}, ${p.days}. Price is plus 18% GST. Hosting, domain, business email and add-ons are extra.`, priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.price), priceCurrency: 'INR', valueAddedTaxIncluded: false }, url: SITE + '/pricing' })) },
      { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      Object.assign({ '@id': url + '#breadcrumb' }, crumbLd([['Home', SITE + '/'], ['Websites by industry', SITE + '/websites/'], ['Website cost', url]]))] };
    return { path: 'websites/website-cost.html', html: shell.page({ title: `How much does a website cost in India? Prices from ${inr(LOW)} + GST · The Harsmit Ventures`, desc: `A business website costs ${inr(LOW)} to ${inr(HIGH)} plus GST with THV, a one-time price. What is included, what is extra, first-year examples, freelancer and agency ranges, and the cost for ${summary.length} industries.`, body, css: ['seo.css'], depth: 1, canonical: url, head: json(ld), script: U.script }) };
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    [SITE + '/', '1.0'], [SITE + '/websites/', '0.9'],
    ...all.map(I => [`${SITE}/websites/${I.slug}.html`, '0.8']),
    [SITE + '/pricing', '0.9'],
    [SITE + '/websites/website-cost.html', '0.8'], [SITE + '/compare', '0.8'], [SITE + '/care', '0.6'],
    ...['', 'hi/', 'gu/'].flatMap(l => ['', '/google-maps', '/whatsapp-catalogue', '/google-reviews'].map(g => [`${SITE}/${l}guides${g}`, '0.6'])),
    ...['services.html', 'crm.html', 'apps.html', 'whatsapp.html', 'dashboard.html', ...require('../chrome.js').LANGS.filter(l => l.code !== 'en').map(l => l.code + '/index.html')].map(p => [`${SITE}/${p}`, '0.7']),
    ...['privacy.html', 'terms.html', 'disclaimer.html'].map(p => [`${SITE}/${p}`, '0.3'])
  ];
  const xe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `<url><loc>${xe(u)}</loc><lastmod>${today}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`;

  const pages = [...all.map(landing), directory(), costGuide()];
  module.exports.summary = summary;
  return [...pages, { path: 'sitemap.xml', html: sitemap }, { path: 'robots.txt', html: robots }];
};
