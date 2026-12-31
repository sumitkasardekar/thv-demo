// Industry content for THV sample websites. All brands are fictional.
module.exports = {
  wa: '919712188122',
  thvPhone: '+91 97121 88122',
  thvEmail: 'support@theharsmitventures.com',
  // Insurance safe mode (owner's standing rule): until written broker approval, insurance samples take no enquiries.
  // build.js builds these samples with no forms, no chat call-back, no free-review offer, and a clearly fake phone
  // number in place of THV's line. The build fails if THV's number or a form slips into one of these pages.
  safeMode: { industries: ['insurance'], phone: '+91 00000 00000', tel: '+910000000000', email: 'hello@example.com' },
  // Finance samples never show money figures for the advisor's own work (no fee hints): no sample estimate calculator.
  noPriceEstimate: ['insurance', 'loans'],
  // Legal details shown on privacy.html, terms.html and disclaimer.html. Fill the empty ones before going live; empty fields are left out.
  legal: { entity: 'The Harsmit Ventures', entityType: 'A business carried on by a Hindu Undivided Family (HUF)', address: '', city: 'Ahmedabad, Gujarat, India', gstin: '24ABOHS0995R1Z1', grievanceName: 'Sumit Kasardekar', grievanceEmail: 'support@theharsmitventures.com', jurisdiction: 'Ahmedabad, Gujarat', updated: '8 December 2026' },
  // Sample levels (the three sample websites per industry). Names match the business plans below.
  // One source for every place that describes the levels: the level cards on the home page, the "Compare levels"
  // panel and the "What this level includes" strip on every sample page. `features` is what the level gives you;
  // `sample` is what you can click in this sample (the page count is added by build.js from the real pages).
  levels: {
    basic: { name: 'Essential', pages: 'Up to 20 pages', blurb: 'A clean, fast website that is easy to find and contact.',
      features: ['Clean, simple design that loads fast', 'Home, about, services and contact pages', 'Enquiry form, WhatsApp and tap-to-call', 'Google Maps, Google setup and analytics', 'Works on every phone'],
      sample: ['A framed cover photo and a short photo about section', 'Your industry tool, such as a menu or booking form', 'No scroll animation, so it stays fast and simple'] },
    mid: { name: 'Growth', pages: 'Up to 50 pages', blurb: 'A richer website with animation, more pages and trust-building sections.',
      features: ['Everything in Essential', 'Photo gallery and customer reviews', 'Enquiry section with a map on the home page', 'FAQ, blog and industry or product pages', 'Careers or offers page', 'Scroll animation and illustrated sections'],
      sample: ['Full-width photo hero and photo page headers', 'Featured service cards and a photo gallery', 'Enquiry form with a map block and a blog teaser', 'Scroll animation and count-up numbers'] },
    enterprise: { name: 'Enterprise', pages: '80+ pages', blurb: 'A premium website built to look like the market leader.',
      features: ['Everything in Growth', 'Premium animated design with a full-screen photo hero', 'Catalogue with filters and a sample quote calculator', 'Printable brochure and client logo strip', 'Case studies, branch locations and careers with job openings', 'Pages for each area you serve'],
      sample: ['Full-screen moving photo hero with a see-through menu', 'Filterable catalogue, sample estimate calculator and printable brochure', 'Client logo strip, review carousel, chat assistant and owner dashboard demos', 'English and Hindi language switch demo (a full second language is an add-on)'] }
  },
  // Online-shop samples (industries with `shop: true`, see src/shop.js) describe each level with these lists instead.
  // Same level names, pages and prices as above; only the feature and sample lists differ.
  shopLevels: {
    basic: { blurb: 'A clean, fast shop website where customers browse and order on WhatsApp.',
      features: ['Clean, simple design that loads fast', 'Home, about and contact pages', 'Featured categories and products with prices', 'Order on WhatsApp button on every product', 'Google Maps, Google setup and analytics', 'Works on every phone'],
      sample: ['A framed cover photo, featured categories and 8 featured products', 'Order on WhatsApp on every product, no cart', 'No scroll animation, so it stays fast and simple'] },
    mid: { blurb: 'A full shop front with a product page, cart demo and trust-building sections.',
      features: ['Everything in Essential', 'Shop page with category filter and sort', 'Product quick view and a demo cart', 'Offers banner, customer reviews and photo gallery', 'FAQ on shipping, returns and cash on delivery', 'Blog, offers page and scroll animation'],
      sample: ['Full-width photo hero and photo page headers', 'Shop page with filter, sort and quick view', 'Cart with quantity, remove and subtotal, kept in this browser only', 'Order the cart on WhatsApp'] },
    enterprise: { blurb: 'A premium shop that looks like the market leader, with search, wishlist and checkout demos.',
      features: ['Everything in Growth', 'Product search, wishlist and recently viewed', 'Checkout demo with address form, coupon field and delivery estimate', 'Bulk and gifting enquiry form', 'Premium animated design with a full-screen photo hero', 'Case studies, locations, careers and a printable brochure'],
      sample: ['Full-screen moving photo hero with a see-through menu', 'Search, wishlist and recently viewed, kept in this browser only', 'Demo checkout: no order is placed and no payment is taken', 'Client logo strip, review carousel, chat assistant and owner dashboard demos', 'English and Hindi language switch demo (a full second language is an add-on)'] }
  },
  // Design styles (owner feedback, 31 Dec 2026): more looks to choose from, in three price tiers. The level (pages and
  // features) is the same in every style; a premium or animated style adds the tier's design charge to the plan price.
  // `note` is the short description in the finders; `tier` points to styleTiers. Order = order shown.
  styles: [
    { key: 'classic', name: 'Classic', note: 'Light and simple', tier: 'standard', icon: 'bi-square' },
    { key: 'modern', name: 'Modern', note: 'Colourful and rounded', tier: 'standard', icon: 'bi-circle' },
    { key: 'bold', name: 'Bold', note: 'Dark and premium', tier: 'standard', icon: 'bi-moon-stars' },
    { key: 'minimal', name: 'Minimal', note: 'White space, thin lines, calm', tier: 'standard', icon: 'bi-dash-lg' },
    { key: 'corporate', name: 'Corporate', note: 'Structured, formal and trusted', tier: 'standard', icon: 'bi-building' },
    { key: 'warm', name: 'Warm', note: 'Soft, earthy and handmade', tier: 'standard', icon: 'bi-flower1' },
    { key: 'elegant', name: 'Elegant', note: 'Luxury serif type and fine gold lines', tier: 'premium', icon: 'bi-gem' },
    { key: 'editorial', name: 'Editorial', note: 'Magazine layout with big headlines', tier: 'premium', icon: 'bi-newspaper' },
    { key: 'motion', name: 'Animated', note: 'Moving hero, scroll effects and motion', tier: 'signature', icon: 'bi-magic' },
    { key: 'tech', name: 'Tech', note: 'Dark glass, glow and gradients', tier: 'signature', icon: 'bi-cpu' }
  ],
  // Design charge per tier, in rupees plus GST, added once to the plan price. Approved by the owner, 31 Dec 2026.
  // Market check (31 Dec 2026): custom design adds 30 to 50% over a template; an animated site costs about Rs 25,000 to
  // Rs 75,000 with a freelancer and Rs 60,000 to Rs 2,50,000+ with an agency. These charges keep THV at roughly half the
  // usual custom-design markup, so plan + style stays below a freelancer's custom price and far below an agency's.
  // Approved by Sumit on 31 Dec 2026. While approved is false, the finders show the style but say
  // "design charge confirmed in your quotation" instead of an amount, and the quote builder adds no charge.
  styleTiers: {
    approved: true,
    standard: { name: 'Standard design', blurb: 'Included in the plan price.', extra: {} },
    premium: { name: 'Premium design', blurb: 'Custom type, finer details and more design time on every page.',
      extra: { starter: 1499, starterplus: 1999, starterpro: 2499, essential: 3999, growth: 7999, enterprise: 11999 } },
    signature: { name: 'Animated design', blurb: 'Motion design, moving hero and scroll effects, built and tested on every screen.',
      extra: { starter: 2999, starterplus: 3999, starterpro: 4999, essential: 7999, growth: 14999, enterprise: 24999 } }
  },
  // Fixed prices, in rupees, plus 18% GST. Not negotiable. `sample` is the sample level that shows the design.
  plans: [
    { key: 'starter', group: 'small', name: 'Starter', price: 4999, pages: 'Up to 6 pages', days: '7 working days', rounds: 1, sample: 'basic', host: 2499, amc: 4999,
      best: 'Cafés, salons, tiffin services, tutors and small shops',
      features: ['A design from our sample library in your colours', 'Works on every phone', 'WhatsApp, call and enquiry buttons', 'Google Maps and opening hours', 'You send the text and photos, we set them up', '1 round of changes'] },
    { key: 'starterplus', group: 'small', name: 'Starter Plus', price: 7499, pages: 'Up to 8 pages', days: '7 working days', rounds: 2, sample: 'basic', host: 2499, amc: 4999, tag: 'Recommended',
      best: 'Restaurants, clinics, boutiques and local services',
      features: ['Everything in Starter', 'Any of the 6 standard design styles', 'Menu, price list or gallery page', 'We write the text for your home page', 'Basic Google search setup', '2 rounds of changes'] },
    { key: 'starterpro', group: 'small', name: 'Starter Pro', price: 9999, pages: 'Up to 12 pages', days: '10 working days', rounds: 3, sample: 'basic', host: 2499, amc: 4999,
      best: 'Small businesses with more services or 2 branches',
      features: ['Everything in Starter Plus', 'We write the text for every page', 'Scroll animation', 'Offers, FAQ and reviews sections', 'Google Analytics set up', '3 rounds of changes'] },
    { key: 'essential', group: 'business', name: 'Essential', price: 14999, pages: 'Up to 20 pages', days: '15 working days', rounds: 3, sample: 'basic', host: 3999, amc: 9999,
      best: 'Established businesses and service firms',
      features: ['Everything in Starter Pro', 'A design made for your business', 'A page for each main service', 'Search-ready page titles and sitemap', '3 rounds of changes'] },
    { key: 'growth', group: 'business', name: 'Growth', price: 34999, pages: 'Up to 50 pages', days: '15 working days', rounds: 3, sample: 'mid', host: 3999, amc: 9999, tag: 'More pages',
      best: 'Manufacturers, hospitals, schools and multi-service firms',
      features: ['Everything in Essential', 'Industry or product pages', 'Blog, FAQ and reviews', 'Careers or offers page', 'Illustrated sections and scroll animation'] },
    { key: 'enterprise', group: 'business', name: 'Enterprise', price: 74999, pages: '80+ pages', days: 'Agreed in your quotation', rounds: 3, sample: 'enterprise', host: 3999, amc: 9999,
      best: 'Market leaders, groups and multi-location brands',
      features: ['Everything in Growth', 'Premium animated design', 'Case studies and branch locations', 'Careers with job openings', 'Pages for each city you serve'] }
  ],
  // Add-ons: one-time unless `unit` says otherwise. `from`: starting price, final cost depends on availability.
  // `host` and `amc` take their price from the chosen plan. `min`: lowest plan it is offered on.
  addons: [
    ['pay', 'bi-credit-card', 'Payment gateway', 'UPI, card and net banking payments on your website. The gateway charges its own fees and needs KYC.', 2499, 'one-time'],
    ['domain', 'bi-globe', 'Domain name', 'Your own .com, .in or other address, bought in your name. Subject to availability; premium names cost more.', 1999, 'per year', { from: 1 }],
    ['host', 'bi-hdd-network', 'Hosting and SSL', 'Fast, secure hosting with the padlock (https).', 'plan', 'per year'],
    ['email', 'bi-envelope-at', 'Business email', 'Addresses like you@yourbrand.com. We set it up; mailboxes are billed by the provider at their rates.', 999, 'one-time', { setup: 1, note: 'Business email mailboxes are billed by the email provider at their rates.' }],
    ['gbp', 'bi-geo-alt', 'Google Business Profile', 'Create or fix your listing on Google Search and Maps, with photos, hours and categories.', 1999, 'one-time'],
    ['wa', 'bi-whatsapp', 'WhatsApp catalogue', 'Up to 25 products or services on WhatsApp Business, linked to your website.', 1499, 'one-time'],
    ['book', 'bi-calendar-check', 'Online booking', 'Appointments, tables or service slots booked from your website, with email and WhatsApp alerts.', 3999, 'one-time'],
    ['shop', 'bi-bag', 'Online shop', 'Up to 50 products with cart and checkout. Needs the payment gateway add-on.', 9999, 'one-time', { min: 'starterpro' }],
    ['write', 'bi-pencil', 'Content writing', 'We write the text for pages you have not written yourself.', 499, 'per page'],
    ['lang', 'bi-translate', 'Second language', 'A Hindi or regional language version of your pages.', 499, 'per page'],
    ['pages', 'bi-file-earmark-plus', 'Extra pages', 'More pages than your plan includes.', 999, 'per page'],
    ['seo', 'bi-search', 'SEO setup', 'Page titles, descriptions, sitemap, Search Console and business details for Google.', 2999, 'one-time'],
    ['crm', 'bi-table', 'Leads to a sheet or CRM', 'Every enquiry saved to Google Sheets or your CRM automatically.', 1999, 'one-time'],
    ['logo', 'bi-palette', 'Logo and brand kit', 'A new logo with 2 concepts, plus your colours and fonts.', 2999, 'one-time'],
    // Edit-it-yourself content manager (CMS). Three levels; a quote takes only one (`one`). `yr`: yearly charge on top of the setup.
    ['cms1', 'bi-pencil-square', 'CMS Edit', 'Change your own text, photos, prices, offers and opening hours from your phone, on the pages you already have. 1 login, every change saved and undoable.', 4999, 'one-time', { setup: 1, yr: 2499, one: 'cms', min: 'starterplus', note: 'The CMS yearly charge covers your login, backups of every change and updates.' }],
    ['cms2', 'bi-journal-richtext', 'CMS Publish', 'Everything in CMS Edit, plus add blog posts, news, gallery albums, FAQs, job openings and offer pages yourself from ready layouts, with draft, preview and scheduled publishing. 3 logins.', 12999, 'one-time', { setup: 1, yr: 4999, one: 'cms', min: 'essential', note: 'The CMS yearly charge covers your logins, backups of every change and updates.' }],
    ['cms3', 'bi-grid-3x3-gap', 'CMS Catalogue', 'Everything in CMS Publish, plus your own product or service catalogue with categories and filters, branches, a second language, Excel import and an approve-before-publish step. 10 logins with roles.', 29999, 'one-time', { setup: 1, yr: 9999, one: 'cms', min: 'growth', note: 'The CMS yearly charge covers your logins, backups of every change and updates.' }],
    ['amc', 'bi-tools', 'Yearly maintenance', 'Updates, backups and up to 12 small changes a year.', 'plan', 'per year', { one: 'care' }],
    ['reviews', 'bi-star-half', 'Reviews booster', 'A QR card and WhatsApp message that ask happy customers for a Google review, plus a reviews section on your website.', 1999, 'one-time'],
    ['bill', 'bi-receipt', 'GST invoices and payment links', 'Send GST invoices and UPI payment links from your phone. The billing tool may charge its own fees.', 4999, 'one-time', { setup: 1, note: 'Billing and payment tools charge their own fees.' }],
    ['crmlite', 'bi-kanban', 'CRM Lite', 'Every enquiry in one pipeline with stages, follow-up reminders and one-tap WhatsApp. Set up on a free or low-cost CRM.', 7499, 'one-time', { setup: 1, demo: 'crm.html' }],
    ['thvcrm', 'bi-diagram-3', 'THV CRM', 'Our own CRM with quotes, invoices, team roles and reports, set up for your industry. Essential plan for up to 10 users, billed yearly.', 23988, 'per year', { demo: 'crm-plans.html', note: 'THV CRM has a one-time setup fee from ₹7,999. Growth and Enterprise plans, and teams over 10 users, are on the CRM plans page.' }],
    ['waauto', 'bi-chat-dots', 'WhatsApp automation', 'Auto-replies, order and booking updates, and broadcast lists on the official WhatsApp Business API.', 4999, 'one-time', { setup: 1, demo: 'whatsapp.html', note: 'Meta charges per WhatsApp conversation, billed separately.' }],
    ['bot', 'bi-robot', '24x7 chat assistant', 'A chat assistant on your website that answers common questions and collects leads day and night, trained on your own details.', 9999, 'one-time', { setup: 1, demo: 'chat', note: 'The chat assistant has a monthly usage charge based on chats.' }],
    ['dash', 'bi-speedometer2', 'Owner dashboard', 'One screen with your visitors, enquiries, calls, WhatsApp clicks and top pages. Free with Growth and Enterprise.', 2999, 'one-time', { free: 'growth', demo: 'dashboard.html' }],
    ['app', 'bi-android2', 'Android app from your website', 'Your website as an Android app on the Play Store, with your icon and push notifications.', 24999, 'one-time', { demo: 'apps.html', note: 'Google Play charges a one-time USD 25 developer fee, billed separately.' }],
    ['appboth', 'bi-phone', 'Android and iOS app', 'Your website as apps on the Play Store and the App Store, with push notifications.', 44999, 'one-time', { demo: 'apps.html', note: 'Apple charges USD 99 a year and Google Play a one-time USD 25 developer fee, billed separately.' }],
    ['appcustom', 'bi-app-indicator', 'Custom app', 'A custom Android and iOS app with login, orders or bookings and an admin panel. Scope and price confirmed in your quotation.', 74999, 'one-time', { from: 1, demo: 'apps.html', note: 'A custom app is priced from ₹74,999; the final price is in your quotation.' }],
    // New add-ons, prices approved by the owner on 31 Dec 2026. `proposed: 1` on an add-on means a proposed price not yet approved:
    // hides the amount everywhere ("Price confirmed in your quotation"), the quote builder lists the add-on with that note
    // and adds nothing to the total, and translated pages leave it out. The owner can also un-approve or approve any add-on in the main site's admin (Website prices).
    ['festival', 'bi-stars', 'Festival and offer banner kit', 'Ready-made banners for Diwali, Navratri, Eid, Christmas and sale days, in your colours, set up on your website with copies for WhatsApp and social posts.', 2499, 'one-time'],
    ['greviews', 'bi-google', 'Google reviews on your website', 'Shows your Google star rating and recent Google reviews on your website. Reviews booster helps you collect reviews; this shows them on your site.', 1999, 'one-time'],
    ['catalogue', 'bi-file-earmark-pdf', 'Product catalogue PDF', 'A downloadable PDF catalogue made from your products or services page, with your logo, photos and prices.', 2999, 'one-time'],
    ['waorder', 'bi-whatsapp', 'WhatsApp order button', 'An order button on each product or service that opens WhatsApp with the item name and price already typed.', 1499, 'one-time'],
    ['care', 'bi-wrench-adjustable', 'Website care monthly plan', 'Up to 3 small changes each month, plus updates and backups, billed monthly. Take this or yearly maintenance, not both.', 999, 'per month', { one: 'care', note: 'Website care is billed monthly. Clients outside India are billed yearly.' }],
    ['langpack', 'bi-translate', 'Language pack (whole website)', 'Your whole website, up to 20 pages, in Hindi or Gujarati with a language switch. Second language is priced per page; the pack covers the whole site for one price.', 5999, 'one-time']
  ],
  // Order and headings for add-ons in the quote builder.
  addonGroups: [
    ['Get found', ['domain', 'host', 'email', 'gbp', 'seo', 'reviews', 'greviews']],
    ['Sell and get paid', ['pay', 'shop', 'bill', 'wa', 'waorder', 'catalogue', 'book']],
    ['Grow and manage', ['crm', 'crmlite', 'thvcrm', 'waauto', 'bot', 'dash']],
    ['Mobile apps', ['app', 'appboth', 'appcustom']],
    ['Edit it yourself (CMS)', ['cms1', 'cms2', 'cms3']],
    ['Content and care', ['write', 'lang', 'langpack', 'pages', 'logo', 'festival', 'amc', 'care']]
  ],
  // Ready-made bundles. Price is fixed; `worth` is the plan plus add-ons bought separately.
  kits: [
    { key: 'godigital', name: 'Go Digital Kit', icon: 'bi-rocket-takeoff', price: 9999, plan: 'starterplus', adds: ['gbp', 'wa'], best: 'Any shop or service going online for the first time' },
    { key: 'shoponline', name: 'Shop Online Kit', icon: 'bi-bag-check', price: 19999, plan: 'starterpro', adds: ['shop', 'pay'], best: 'Shops that want to take orders and payments online' },
    { key: 'clinickit', name: 'Clinic Kit', icon: 'bi-heart-pulse', price: 12999, plan: 'starterplus', adds: ['book', 'gbp', 'reviews'], best: 'Clinics, dentists, physios and diagnostic centres' },
    { key: 'restokit', name: 'Restaurant Kit', icon: 'bi-cup-hot', price: 13999, plan: 'starterplus', adds: ['wa', 'gbp', 'reviews', 'book'], best: 'Restaurants, cafés, bakeries and cloud kitchens' },
    { key: 'schoolkit', name: 'School Kit', icon: 'bi-mortarboard', price: 24999, plan: 'essential', adds: ['gbp', 'waauto', 'crmlite'], best: 'Schools, coaching classes and academies' }
  ],
  // US dollar prices for clients outside India (owner, 21 Dec 2026). Every USD price on every page, in the proposal and in
  // the quote emails comes from here (src/usd.js): USD = rupee price / rate * multiplier, then rounded to a clean amount.
  // Rate fixed on 21 Dec 2026 at 92.38; change it by hand, it does not update itself.
  // round 'nice': below $1,000 the nearest whole number ending in 9 (162.3 -> 159), from $1,000 the nearest ending in 99
  // (1,136.6 -> 1,099); a tie rounds up; amounts under $20 round to the nearest whole dollar.
  // USD is billed yearly only (no monthly option); rupee prices keep their monthly CRM option.
  // taxNote: the short line shown next to USD prices instead of "+ GST" ("tax note" links to the full note below).
  // gstExportReady: Sumit sets this to true only after the LUT (Letter of Undertaking for exports without GST) is filed;
  // then taxNoteReady is shown instead. taxDisclaimer and taxDisclaimerLine: the full "Tax note" box on the prices and
  // CRM plans pages, in the proposal terms and in the USD customer email.
  // overrides: set any USD price by hand, by key. Keys: plan.<plan>, plan.<plan>.host, plan.<plan>.amc, addon.<addon>,
  // addon.<addon>.yr, kit.<bundle>, crm.<plan>.flat | .extra | .setup (per month or one-time), crmaddon.<n>, crmwork.<n>
  // (n counts from 0 in src/pages/crmplans.js). `node src/usd.js` prints the full table.
  usd: { rate: 92.38, multiplier: 3, round: 'nice',
    gstExportReady: false,
    taxNote: 'Indian GST rules for exports apply. See tax note.',
    taxNoteReady: 'No Indian GST for clients outside India (export under LUT).',
    taxDisclaimer: 'For clients in India: all prices are plus 18% GST (9% CGST and 9% SGST within Gujarat, 18% IGST for other states). For clients outside India: services supplied from India to a client outside India count as an export under Indian GST law and are zero-rated when the conditions in the law are met, including payment received in foreign currency through a bank or approved payment service. If these conditions are not met, for example payment in rupees from an Indian account or a billing address in India, 18% GST is added. Taxes in your own country, such as VAT or local GST, are handled by you under your local rules. The final tax on your order is shown on your proposal and invoice.',
    taxDisclaimerLine: 'This is general information, not tax advice.',
    // CRM extra users (owner, 21 Dec 2026): $7, $13 and $26 a user a month, billed yearly.
    overrides: { 'addon.domain': 25, 'crm.essential.extra': 7, 'crm.growth.extra': 13, 'crm.enterprise.extra': 26 } },
  // Prices the owner changes in the main website's admin (Admin > Website > Website prices). The pages and the quote check
  // read the saved changes from these Supabase tables (src/prices.js). `key` is the main website's publishable (anon)
  // key: public, meant for browsers, read-only on the price columns. timeoutMs and cacheMs: how long the pages wait for
  // the read and how long they keep it (sessionStorage).
  priceSource: { url: 'https://kcghqyjaeoetyxoeiccu.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjZ2hxeWphZW9ldHl4b2VpY2N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0NzgzNjAsImV4cCI6MjExMDA1NDM2MH0.Wn16VmgcsrDATQlbSN4zuPbgLTiv63SATLf_VgQAqiE', timeoutMs: 3000, cacheMs: 300000 },
  // Online advance payment. Leave empty to hide the button; never put a made-up ID here.
  payment: { upiId: '', upiName: 'The Harsmit Ventures', razorpayLink: '' },
  // Real client work and short videos. Each section stays hidden while its list is empty. Only real, approved items.
  // realWork: [{ name, industry, city, url, image, quote }], videos: [{ title, src (mp4 or YouTube embed URL), poster }]
  realWork: [],
  videos: [],
  // Public site address, used for the sitemap and canonical links.
  site: 'https://demo.theharsmitventures.com',
  // Example inputs for the ROI calculator, per industry group: monthly website visitors, % who enquire, % of enquiries who buy, average sale in rupees.
  roi: {
    'Online shops': { visits: 900, enq: 3, win: 40, sale: 1800 },
    'Retail': { visits: 500, enq: 3, win: 30, sale: 2500 },
    'Healthcare': { visits: 400, enq: 5, win: 50, sale: 1500 },
    'Food & Hospitality': { visits: 600, enq: 4, win: 45, sale: 900 },
    'Property': { visits: 400, enq: 2.5, win: 4, sale: 150000 },
    'Professional': { visits: 300, enq: 3, win: 25, sale: 15000 },
    'Education': { visits: 400, enq: 3, win: 20, sale: 25000 },
    'Lifestyle': { visits: 400, enq: 4, win: 40, sale: 2000 },
    'Industry & B2B': { visits: 250, enq: 2, win: 10, sale: 120000 },
    'Services': { visits: 350, enq: 4, win: 35, sale: 4000 },
    'Technology & Startups': { visits: 600, enq: 2, win: 15, sale: 60000 },
    'Creators & Personal Brands': { visits: 800, enq: 2, win: 20, sale: 15000 },
    'Media & Entertainment': { visits: 700, enq: 2, win: 20, sale: 25000 },
    'Travel & Tourism': { visits: 700, enq: 3, win: 20, sale: 30000 },
    'Agriculture': { visits: 300, enq: 3, win: 25, sale: 20000 },
    'Automotive': { visits: 500, enq: 3, win: 15, sale: 50000 },
    'Events & Communities': { visits: 700, enq: 4, win: 30, sale: 12000 }
  },
  terms: ['70% advance to start, 30% before go-live', 'The website goes live after full payment', 'Prices are fixed and include no hidden charges', 'All prices are plus 18% GST', 'Plan prices do not include hosting, domain, business email or any add-on', 'Work starts when we have your text and photos', 'Changes after go-live are charged separately'],
  industries: [{"slug": "appliances", "name": "AC, RO & Appliance Shop", "group": "Retail", "sub": "Electronics & appliances"}, {"slug": "electronics", "name": "Mobile & Electronics Store", "group": "Retail", "sub": "Electronics & appliances"}, {"slug": "grocery", "name": "Supermarket & Grocery", "group": "Retail", "sub": "Food & daily needs"}, {"slug": "fashion", "name": "Fashion & Boutique", "group": "Retail", "sub": "Fashion & jewellery"}, {"slug": "jewellery", "name": "Jewellery Store", "group": "Retail", "sub": "Fashion & jewellery"}, {"slug": "furniture", "name": "Furniture & Home Decor", "group": "Retail", "sub": "Home & building"}, {"slug": "optical", "name": "Optical Store", "group": "Retail", "sub": "Health & personal care"}, {"slug": "pharmacy", "name": "Pharmacy & Medical Store", "group": "Retail", "sub": "Health & personal care"}, {"slug": "hardware", "name": "Hardware & Sanitaryware", "group": "Retail", "sub": "Home & building"}, {"slug": "bakery", "name": "Sweets, Bakery & Café", "group": "Retail", "sub": "Food & daily needs"}, {"slug": "autodealer", "name": "Car & Bike Showroom", "group": "Automotive", "sub": "Vehicles"}, {"slug": "buildmat", "name": "Tiles, Plywood & Building Materials", "group": "Retail", "sub": "Home & building"}, {"slug": "autoparts", "name": "Auto Parts & Tyres", "group": "Automotive", "sub": "Vehicles"}, {"slug": "gifts", "name": "Toys, Gifts & Stationery", "group": "Retail", "sub": "Gifts, books & hobbies"}, {"slug": "florist", "name": "Florist & Flower Shop", "group": "Retail", "sub": "Gifts, books & hobbies"}, {"slug": "clinic", "name": "Clinic & Doctors", "group": "Healthcare", "sub": "Clinics & doctors"}, {"slug": "dental", "name": "Dental Clinic", "group": "Healthcare", "sub": "Clinics & doctors"}, {"slug": "diagnostics", "name": "Diagnostic Lab & Pathology", "group": "Healthcare", "sub": "Hospitals & labs"}, {"slug": "hospital", "name": "Hospital & Nursing Home", "group": "Healthcare", "sub": "Hospitals & labs"}, {"slug": "physio", "name": "Physiotherapy Centre", "group": "Healthcare", "sub": "Therapy & wellness"}, {"slug": "petcare", "name": "Pet Clinic & Grooming", "group": "Healthcare", "sub": "Clinics & doctors"}, {"slug": "ayurveda", "name": "Ayurveda & Wellness Centre", "group": "Healthcare", "sub": "Therapy & wellness"}, {"slug": "ivf", "name": "IVF, Maternity & Child Care", "group": "Healthcare", "sub": "Hospitals & labs"}, {"slug": "eyehospital", "name": "Eye Hospital", "group": "Healthcare", "sub": "Hospitals & labs"}, {"slug": "skinclinic", "name": "Skin & Hair Clinic", "group": "Healthcare", "sub": "Clinics & doctors"}, {"slug": "homecare", "name": "Nursing & Home Care", "group": "Healthcare", "sub": "Therapy & wellness"}, {"slug": "homeopathy", "name": "Homeopathy Clinic", "group": "Healthcare", "sub": "Clinics & doctors"}, {"slug": "dietician", "name": "Dietician & Nutritionist", "group": "Healthcare", "sub": "Therapy & wellness"}, {"slug": "restaurant", "name": "Restaurant & Café", "group": "Food & Hospitality", "sub": "Restaurants & cafés"}, {"slug": "hotel", "name": "Hotel & Banquet Hall", "group": "Food & Hospitality", "sub": "Stays & venues"}, {"slug": "catering", "name": "Catering Services", "group": "Food & Hospitality", "sub": "Catering & delivery"}, {"slug": "cloudkitchen", "name": "Cloud Kitchen & Tiffin Service", "group": "Food & Hospitality", "sub": "Catering & delivery"}, {"slug": "resort", "name": "Resort & Homestay", "group": "Food & Hospitality", "sub": "Stays & venues"}, {"slug": "realestate", "name": "Real Estate Developer", "group": "Property", "sub": "Build & sell"}, {"slug": "interiors", "name": "Interior Designer", "group": "Property", "sub": "Design"}, {"slug": "construction", "name": "Construction & Contractors", "group": "Property", "sub": "Build & sell"}, {"slug": "architect", "name": "Architect", "group": "Property", "sub": "Design"}, {"slug": "coworking", "name": "Co-working & Office Space", "group": "Property", "sub": "Rent & stay"}, {"slug": "pg", "name": "Hostel & PG Accommodation", "group": "Property", "sub": "Rent & stay"}, {"slug": "ca", "name": "CA & Tax Consultant", "group": "Professional", "sub": "Finance & legal"}, {"slug": "legal", "name": "Law Firm & Advocates", "group": "Professional", "sub": "Finance & legal"}, {"slug": "insurance", "name": "Insurance & Financial Advisor", "group": "Professional", "sub": "Finance & legal"}, {"slug": "itservices", "name": "IT Services & Software", "group": "Professional", "sub": "Tech & marketing"}, {"slug": "marketing", "name": "Digital Marketing Agency", "group": "Professional", "sub": "Tech & marketing"}, {"slug": "consulting", "name": "Business Consultancy", "group": "Professional", "sub": "Advisory & HR"}, {"slug": "loans", "name": "Loans & Finance Advisor", "group": "Professional", "sub": "Finance & legal"}, {"slug": "recruitment", "name": "Recruitment & HR Consultancy", "group": "Professional", "sub": "Advisory & HR"}, {"slug": "coaching", "name": "Coaching Classes", "group": "Education", "sub": "Classes & coaching"}, {"slug": "school", "name": "School & Preschool", "group": "Education", "sub": "Schools & colleges"}, {"slug": "skills", "name": "Skill & Training Institute", "group": "Education", "sub": "Classes & coaching"}, {"slug": "college", "name": "College & University", "group": "Education", "sub": "Schools & colleges"}, {"slug": "studyabroad", "name": "Study Abroad Consultant", "group": "Education", "sub": "Classes & coaching"}, {"slug": "academy", "name": "Music & Dance Academy", "group": "Education", "sub": "Arts & hobbies"}, {"slug": "driving", "name": "Driving School", "group": "Education", "sub": "Classes & coaching"}, {"slug": "library", "name": "Library & Study Room", "group": "Education", "sub": "Classes & coaching"}, {"slug": "salon", "name": "Salon & Spa", "group": "Lifestyle", "sub": "Beauty"}, {"slug": "gym", "name": "Gym & Fitness Studio", "group": "Lifestyle", "sub": "Fitness & sport"}, {"slug": "photography", "name": "Photography Studio", "group": "Lifestyle", "sub": "Creative"}, {"slug": "yoga", "name": "Yoga & Wellness Studio", "group": "Lifestyle", "sub": "Fitness & sport"}, {"slug": "turf", "name": "Box Cricket & Football Turf", "group": "Lifestyle", "sub": "Fitness & sport"}, {"slug": "bridal", "name": "Bridal Makeup & Mehendi", "group": "Lifestyle", "sub": "Beauty"}, {"slug": "manufacturing", "name": "Manufacturing & Industrial", "group": "Industry & B2B", "sub": "Machinery & engineering"}, {"slug": "textile", "name": "Textile & Garments", "group": "Industry & B2B", "sub": "Textiles & consumer goods"}, {"slug": "pharma", "name": "Pharma & Chemicals", "group": "Industry & B2B", "sub": "Chemicals & pharma"}, {"slug": "engineering", "name": "Engineering & Machinery", "group": "Industry & B2B", "sub": "Machinery & engineering"}, {"slug": "solar", "name": "Solar Energy Installer", "group": "Industry & B2B", "sub": "Energy & electrical"}, {"slug": "packaging", "name": "Packaging Manufacturer", "group": "Industry & B2B", "sub": "Packaging, plastics & print"}, {"slug": "plastics", "name": "Plastics & Polymers", "group": "Industry & B2B", "sub": "Packaging, plastics & print"}, {"slug": "steel", "name": "Steel & Metal Fabrication", "group": "Industry & B2B", "sub": "Metals & parts"}, {"slug": "electrical", "name": "Electrical & Cables", "group": "Industry & B2B", "sub": "Energy & electrical"}, {"slug": "agro", "name": "Agro & Food Processing", "group": "Industry & B2B", "sub": "Food processing"}, {"slug": "exim", "name": "Import & Export Trading", "group": "Industry & B2B", "sub": "Trading"}, {"slug": "printing", "name": "Printing & Signage", "group": "Industry & B2B", "sub": "Packaging, plastics & print"}, {"slug": "pumps", "name": "Pumps, Tanks & Borewell", "group": "Industry & B2B", "sub": "Machinery & engineering"}, {"slug": "lifts", "name": "Lifts & Elevators", "group": "Industry & B2B", "sub": "Machinery & engineering"}, {"slug": "furnituremfg", "name": "Furniture Manufacturer", "group": "Industry & B2B", "sub": "Textiles & consumer goods"}, {"slug": "gems", "name": "Diamond & Gem Trading", "group": "Industry & B2B", "sub": "Trading"}, {"slug": "ceramics", "name": "Ceramic Tiles & Sanitaryware", "group": "Industry & B2B", "sub": "Textiles & consumer goods"}, {"slug": "dyes", "name": "Chemicals & Dyes Manufacturer", "group": "Industry & B2B", "sub": "Chemicals & pharma"}, {"slug": "cnc", "name": "CNC Machining & Job Work", "group": "Industry & B2B", "sub": "Metals & parts"}, {"slug": "brass", "name": "Brass Parts & Components", "group": "Industry & B2B", "sub": "Metals & parts"}, {"slug": "dairy", "name": "Dairy & Milk Products Plant", "group": "Industry & B2B", "sub": "Food processing"}, {"slug": "oilmill", "name": "Edible Oil Mill", "group": "Industry & B2B", "sub": "Food processing"}, {"slug": "flourmill", "name": "Flour, Rice & Dal Mill", "group": "Industry & B2B", "sub": "Food processing"}, {"slug": "masala", "name": "Spice Processing & Masala", "group": "Industry & B2B", "sub": "Food processing"}, {"slug": "security", "name": "Manpower & Security", "group": "Services", "sub": "Business services"}, {"slug": "logistics", "name": "Logistics & Transport", "group": "Services", "sub": "Transport & delivery"}, {"slug": "packers", "name": "Packers & Movers", "group": "Services", "sub": "Transport & delivery"}, {"slug": "cleaning", "name": "Cleaning & Facility Services", "group": "Services", "sub": "Business services"}, {"slug": "pestcontrol", "name": "Pest Control", "group": "Services", "sub": "Home services"}, {"slug": "travel", "name": "Travel Agency", "group": "Travel & Tourism", "sub": "Trips & tours"}, {"slug": "auto", "name": "Car Service & Garage", "group": "Automotive", "sub": "Vehicle services"}, {"slug": "events", "name": "Events & Wedding Planner", "group": "Services", "sub": "Events"}, {"slug": "ngo", "name": "NGO & Trust", "group": "Services", "sub": "Community & faith"}, {"slug": "temple", "name": "Temple & Religious Trust", "group": "Services", "sub": "Community & faith"}, {"slug": "laundry", "name": "Laundry & Dry Cleaning", "group": "Services", "sub": "Home services"}, {"slug": "cctv", "name": "CCTV & Home Automation", "group": "Services", "sub": "Home services"}, {"slug": "courier", "name": "Courier & Parcel Services", "group": "Services", "sub": "Transport & delivery"}, {"slug": "taxi", "name": "Car Rental & Taxi", "group": "Automotive", "sub": "Vehicle services"}, {"slug": "homeservices", "name": "Plumber, Electrician & Home Repairs", "group": "Services", "sub": "Home services"}, {"slug": "glass", "name": "Glass & Aluminium", "group": "Property", "sub": "Build & sell"}, {"slug": "fasteners", "name": "Fasteners, Nuts & Bolts", "group": "Industry & B2B", "sub": "Metals & parts"}, {"slug": "valves", "name": "Valves & Pipe Fittings", "group": "Industry & B2B", "sub": "Metals & parts"}, {"slug": "panels", "name": "Control Panels & Switchgear", "group": "Industry & B2B", "sub": "Energy & electrical"}, {"slug": "peb", "name": "PEB & Steel Buildings", "group": "Industry & B2B", "sub": "Metals & parts"}]
};
// Online shops: one shared shop template (src/shop.js); each shop is a content file in src/industries with `shop: true`.
module.exports.industries.push(
  { slug: 'shopsarees', sub: 'Fashion', name: 'Sarees & Ethnic Wear Online', group: 'Online shops' },
  { slug: 'shopspices', sub: 'Food & wellness', name: 'Organic Food & Spices Online', group: 'Online shops' },
  { slug: 'shophandicraft', sub: 'Home', name: 'Handicrafts & Home Decor Online', group: 'Online shops' },
  { slug: 'shopkids', sub: 'Kids', name: 'Kids & Baby Products Online', group: 'Online shops' }
);
// New categories and industries (owner feedback, 31 Dec 2026). `sub` groups industries inside a category in the finder.
module.exports.industries.push(
  { slug: 'saas', name: 'SaaS & Software Product', group: 'Technology & Startups', sub: 'Software' },
  { slug: 'appstartup', name: 'Mobile App Startup', group: 'Technology & Startups', sub: 'Software' },
  { slug: 'cyber', name: 'Cyber Security Firm', group: 'Technology & Startups', sub: 'Services' },
  { slug: 'gaming', name: 'Game Studio & Esports', group: 'Technology & Startups', sub: 'Media & games' },
  { slug: 'personal', name: 'Personal Brand & Portfolio', group: 'Creators & Personal Brands', sub: 'Personal brands' },
  { slug: 'creator', name: 'YouTuber & Influencer', group: 'Creators & Personal Brands', sub: 'Creators' },
  { slug: 'speaker', name: 'Author, Coach & Speaker', group: 'Creators & Personal Brands', sub: 'Personal brands' },
  { slug: 'freelancer', name: 'Freelance Designer & Developer', group: 'Creators & Personal Brands', sub: 'Personal brands' },
  { slug: 'artist', name: 'Artist & Art Gallery', group: 'Creators & Personal Brands', sub: 'Creators' },
  { slug: 'film', name: 'Film & Video Production', group: 'Media & Entertainment', sub: 'Production' },
  { slug: 'djband', name: 'DJ, Band & Live Music', group: 'Media & Entertainment', sub: 'Live entertainment' },
  { slug: 'news', name: 'News & Magazine Portal', group: 'Media & Entertainment', sub: 'Publishing' },
  { slug: 'tours', name: 'Tour Operator & Holiday Packages', group: 'Travel & Tourism', sub: 'Trips & tours' },
  { slug: 'adventure', name: 'Adventure & Trekking', group: 'Travel & Tourism', sub: 'Trips & tours' },
  { slug: 'visa', name: 'Visa & Passport Consultant', group: 'Travel & Tourism', sub: 'Travel services' },
  { slug: 'farm', name: 'Organic Farm & Farm Produce', group: 'Agriculture', sub: 'Farms' },
  { slug: 'nursery', name: 'Plant Nursery & Garden Centre', group: 'Agriculture', sub: 'Farms' },
  { slug: 'fpo', name: 'Farmer Producer Company', group: 'Agriculture', sub: 'Farmer groups' },
  { slug: 'tractors', name: 'Tractors & Farm Equipment Dealer', group: 'Agriculture', sub: 'Farm supplies' },
  { slug: 'evshowroom', name: 'EV Showroom & Charging', group: 'Automotive', sub: 'Vehicles' },
  { slug: 'carwash', name: 'Car Wash & Detailing', group: 'Automotive', sub: 'Vehicle services' },
  { slug: 'cosmetics', name: 'Perfume & Cosmetics Store', group: 'Retail', sub: 'Health & personal care' },
  { slug: 'sports', name: 'Sports Goods Store', group: 'Retail', sub: 'Gifts, books & hobbies' },
  { slug: 'books', name: 'Book Store', group: 'Retail', sub: 'Gifts, books & hobbies' },
  { slug: 'psychologist', name: 'Psychologist & Counselling', group: 'Healthcare', sub: 'Therapy & wellness' },
  { slug: 'ortho', name: 'Orthopaedic & Spine Clinic', group: 'Healthcare', sub: 'Clinics & doctors' },
  { slug: 'icecream', name: 'Ice Cream & Dessert Parlour', group: 'Food & Hospitality', sub: 'Restaurants & cafés' },
  { slug: 'foodtruck', name: 'Food Truck & Street Food', group: 'Food & Hospitality', sub: 'Restaurants & cafés' },
  { slug: 'trademark', name: 'Patent & Trademark Attorney', group: 'Professional', sub: 'Finance & legal' },
  { slug: 'architectural', name: '3D Visualisation & Walkthroughs', group: 'Professional', sub: 'Tech & marketing' },
  { slug: 'kidsactivity', name: 'Kids Activity & Abacus Centre', group: 'Education', sub: 'Classes & coaching' },
  { slug: 'onlinecourse', name: 'Online Course Creator', group: 'Education', sub: 'Classes & coaching' },
  { slug: 'tattoo', name: 'Tattoo Studio', group: 'Lifestyle', sub: 'Creative' },
  { slug: 'martial', name: 'Martial Arts Academy', group: 'Lifestyle', sub: 'Fitness & sport' },
  { slug: 'tailor', name: 'Tailor & Alteration Studio', group: 'Services', sub: 'Home services' },
  { slug: 'eventrental', name: 'Tent, Sound & Event Rentals', group: 'Services', sub: 'Events' },
  { slug: 'shopbeauty', name: 'Beauty & Skincare Online', group: 'Online shops', sub: 'Beauty' },
  { slug: 'shopgadgets', name: 'Electronics & Gadgets Online', group: 'Online shops', sub: 'Electronics' },
  { slug: 'shophome', name: 'Home & Kitchen Online', group: 'Online shops', sub: 'Home' },
  { slug: 'shopjewellery', name: 'Jewellery Online', group: 'Online shops', sub: 'Fashion' },
  { slug: 'shopbooks', name: 'Books & Stationery Online', group: 'Online shops', sub: 'Books & hobbies' },
  { slug: 'shoppet', name: 'Pet Supplies Online', group: 'Online shops', sub: 'Pets' },
  { slug: 'shopfashion', name: 'Fashion Brand Online (D2C)', group: 'Online shops', sub: 'Fashion' }
);
// Events & Communities (owner feedback, 31 Dec 2026): business networking clubs, founder communities, conferences,
// incubators, associations and event ticketing. All brands, people and numbers in these samples are made up.
module.exports.industries.push(
  { slug: 'bizclub', name: 'Business Networking Club', group: 'Events & Communities', sub: 'Networking' },
  { slug: 'founders', name: 'Startup Community & Founder Meetups', group: 'Events & Communities', sub: 'Startups' },
  { slug: 'conference', name: 'Conference, Summit & Expo', group: 'Events & Communities', sub: 'Events' },
  { slug: 'incubator', name: 'Incubator & Accelerator', group: 'Events & Communities', sub: 'Startups' },
  { slug: 'association', name: 'Industry Association & Chamber', group: 'Events & Communities', sub: 'Networking' },
  { slug: 'eventtickets', name: 'Event Ticketing & Workshops', group: 'Events & Communities', sub: 'Events' }
);
// More industries the showroom was missing (owner feedback, 31 Dec 2026). Kirana is covered by grocery.
module.exports.industries.push(
  { slug: 'broker', name: 'Real Estate Agent & Broker', group: 'Property', sub: 'Build & sell' },
  { slug: 'painting', name: 'Painting & Waterproofing Contractor', group: 'Property', sub: 'Build & sell' },
  { slug: 'kitchens', name: 'Modular Kitchens & Wardrobes', group: 'Property', sub: 'Design' },
  { slug: 'repair', name: 'Mobile & Laptop Repair', group: 'Services', sub: 'Repairs' },
  { slug: 'hvac', name: 'HVAC & AC Installation', group: 'Services', sub: 'Repairs' },
  { slug: 'corpgifts', name: 'Corporate Gifting', group: 'Services', sub: 'Business services' },
  { slug: 'freight', name: 'Freight Forwarder & Customs Clearing', group: 'Services', sub: 'Transport & delivery' },
  { slug: 'daycare', name: 'Day Care & Creche', group: 'Education', sub: 'Schools & colleges' },
  { slug: 'robotics', name: 'Robotics & STEM Lab', group: 'Education', sub: 'Classes & coaching' },
  { slug: 'seniorcare', name: 'Senior Care & Old Age Home', group: 'Healthcare', sub: 'Therapy & wellness' },
  { slug: 'medequip', name: 'Medical Equipment Supplier', group: 'Healthcare', sub: 'Medical supplies' },
  { slug: 'sportsacademy', name: 'Sports Academy (Cricket & Swimming)', group: 'Lifestyle', sub: 'Fitness & sport' },
  { slug: 'funzone', name: 'Fun Zone, Gaming Cafe & Escape Room', group: 'Lifestyle', sub: 'Fun & games' },
  { slug: 'venue', name: 'Party Plot & Wedding Venue', group: 'Food & Hospitality', sub: 'Stays & venues' },
  { slug: 'footwear', name: 'Footwear Store', group: 'Retail', sub: 'Fashion & jewellery' },
  { slug: 'distributor', name: 'Wholesale Distributor & Stockist', group: 'Industry & B2B', sub: 'Trading' },
  { slug: 'uniforms', name: 'Uniform Manufacturer', group: 'Industry & B2B', sub: 'Textiles & consumer goods' },
  { slug: 'firesafety', name: 'Fire Safety Equipment', group: 'Industry & B2B', sub: 'Safety & storage' },
  { slug: 'warehouse', name: 'Warehousing & Cold Storage', group: 'Industry & B2B', sub: 'Safety & storage' },
  { slug: 'recycling', name: 'Waste & E-waste Recycling', group: 'Industry & B2B', sub: 'Recycling' },
  { slug: 'compliance', name: 'Company Registration & Compliance', group: 'Professional', sub: 'Finance & legal' }
);
