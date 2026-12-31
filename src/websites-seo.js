// Search and answer-engine layer for the www showroom home (/websites) and its language versions:
// the visible FAQ, the JSON-LD graph (Organization, Service with the three levels, BreadcrumbList, FAQPage)
// and llms.txt. Every price and day count comes from data.js, so the page, the JSON-LD and llms.txt never disagree.
// FAQ words live in src/i18n/<code>.js (faq) and EN_FAQ below; each answer gets the same values in the same order.
const WWW = 'https://www.theharsmitventures.com';
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const num = s => parseInt(String(s), 10);

// Values the FAQ answers are filled with, in order, per question.
function faqArgs(D, mark) {
  // mark: prices as src/usd.js markers, so a page can switch them to US dollars (JSON-LD and llms.txt keep rupees).
  const U = require('./usd.js'), inr = mark ? (n, k) => U.mk(n, k) : n => '₹' + Number(n).toLocaleString('en-IN');
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
  const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
  const sDays = small.map(p => num(p.days)).filter(n => n);
  const bDays = [P.essential, P.growth].map(p => num(p.days));
  const rounds = D.plans.map(p => p.rounds);
  const amcChanges = (String(AD.amc[3]).match(/up to (\d+)/) || [])[1];
  if (new Set(bDays).size !== 1 || !amcChanges) throw new Error('websites-seo: FAQ data no longer matches the answers; update the FAQ');
  const lowP = small.reduce((a, p) => p.price < a.price ? p : a), amcP = D.plans.reduce((a, p) => p.amc < a.amc ? p : a);
  const from = inr(lowP.price, 'plan.' + lowP.key);
  const e = inr(P.essential.price, 'plan.essential'), g = inr(P.growth.price, 'plan.growth'), n = inr(P.enterprise.price, 'plan.enterprise');
  return [
    [from, e, g, n],
    [String(Math.min(...sDays)), String(Math.max(...sDays)), String(bDays[0])],
    [inr(AD.domain[4], 'addon.domain'), inr(small[0].host, 'plan.' + small[0].key + '.host'), inr(big[0].host, 'plan.' + big[0].key + '.host'), inr(AD.email[4], 'addon.email')],
    [String(Math.min(...rounds)), String(Math.max(...rounds)), inr(amcP.amc, 'plan.' + amcP.key + '.amc'), amcChanges, inr(AD.cms1[4], 'addon.cms1')],
    [], [],
    [e, g, n, from],
    [], [], [], [], [], [], [], [], []
  ];
}

const EN_FAQ = {
  h: 'Questions about getting a website',
  items: [
    ['How much does a website cost in Ahmedabad?', (s, e, g, n) => `Our prices are fixed and the same for every customer, in Ahmedabad or anywhere in India. Starter plans start at ${s}. The three business levels are Essential at ${e}, Growth at ${g} and Enterprise at ${n}. All prices are plus 18% GST.`],
    ['How long does it take?', (a, b, c) => `Starter plans take ${a} to ${b} working days, and Essential and Growth take ${c} working days, counted from when we have your advance, text and photos. Enterprise timelines are agreed in your quotation.`],
    ['Do I get a domain and hosting?', (d, hs, hb, em) => `They are priced separately, so you only pay for what you need. A domain is from ${d} a year, bought in your name. Hosting with SSL is ${hs} a year on Starter plans and ${hb} a year on business plans. If you already have a domain or hosting, you keep using it. Business email setup is ${em}; mailboxes are billed by the email provider.`],
    ['Can I update the website myself?', (r1, r2, amc, k, c) => `Yes, if you want to. With a CMS, from ${c} setup, you change your own text, photos, prices and offers from your phone. Without one, our team makes the changes: your plan includes ${r1} to ${r2} rounds of changes before the website goes live, and yearly maintenance from ${amc} a year covers updates, backups and up to ${k} small changes a year.`],
    ['Will it work on phones?', 'Yes. Every website works on every phone, with call and WhatsApp buttons. A person checks every page on small phones, tablets, laptops and big screens before it goes live.'],
    ['Is it made for my business or a template?', 'Starter plans use a design from our sample library, set up in your colours with your own text and photos. Essential and above get a design made for your business. Either way, it is built by hand and every page is about your business.'],
    ['What are Essential, Growth and Enterprise?', (e, g, n, s) => `They are the three levels you can open as live samples on this page, from simple to premium: Essential at ${e}, Growth at ${g} and Enterprise at ${n}, each plus 18% GST. Starter plans from ${s} use the Essential design with fewer pages.`],
      ['What do you build our website with?', 'We build every website in standard HTML, CSS and JavaScript, the languages every browser already understands. There is no page builder, no ready-made WordPress theme and no plugins. That keeps your website fast on phones, simple to keep safe and free of monthly builder fees.'],
      ['Will we own the website, and can another developer work on it later?', 'Yes. Your domain is bought in your name, and your text, photos and logo are yours. Your website is standard code that is not locked to any builder or to us, so you can move it or ask another developer to work on it later.'],
      ['Is my website secure?', 'Every page has the padlock (https). With no plugins to update, there is much less that can break or be attacked. Your website runs on fast, secure hosting, and yearly maintenance adds regular updates and backups.'],
      ['Will Google and AI assistants find my website?', 'Plans from Starter Plus include Google search setup, and business plans add search-ready page titles and a sitemap. Your business details are written so Google and AI assistants can read them clearly. No one can honestly promise a ranking, and we never do.'],
      ['Can you build logins, dashboards or a CRM?', 'Yes. For web apps such as customer logins, dashboards and THV CRM we use React and Next.js, widely used tools for fast, modern web apps. THV CRM keeps your data on servers in India.'],
      // Clients outside India (owner, 21 Dec 2026). Also on the prices page. Say nothing more than this.
      ['Do you work with clients outside India?', 'Yes. For clients outside India, prices are shown in US dollars, and anything that renews is billed yearly. Prices are fixed and the same for every international client. The work is done online, and calls are planned around your time zone.'],
      ['Is GST charged to clients outside India?', 'Services we supply from India to a client outside India count as an export under Indian GST law and are zero-rated when the conditions in the law are met, including payment in foreign currency through a bank or approved payment service. If they are not met, for example payment in rupees from an Indian account or a billing address in India, 18% GST is added. Taxes in your own country, such as VAT or local GST, are handled by you. The final tax is shown on your proposal and invoice.'],
      ['How is GST charged for clients in India?', 'Every price is plus 18% GST: 9% CGST and 9% SGST for clients within Gujarat, or 18% IGST for clients in other states. It is shown on every proposal and on the GST invoice.'],
      ['How do clients outside India pay?', 'By international bank transfer, or by an international payment option we share with your proposal. Payment is in US dollars, and anything that renews is billed yearly.']
  ]
};

// [[question, answer]] as plain text, for the page and the JSON-LD alike.
function faq(D, F = EN_FAQ, mark = false) {
  const args = faqArgs(D, mark);
  if (F.items.length !== args.length) throw new Error('websites-seo: FAQ needs ' + args.length + ' questions');
  return F.items.map(([q, a], i) => [q, typeof a === 'function' ? a(...args[i]) : a]);
}

// aEsc(answer, i): how an answer is written out (src/usd.js tx() for answers that switch to US dollars).
function faqSection(esc, h, items, aEsc = esc) {
  return `<section class="hfaq" id="faq" aria-labelledby="faq-h"><div class="w"><div class="madeh"><h2 id="faq-h">${esc(h)}</h2></div>
<div class="pfaq">${items.map(([q, a], i) => `<details><summary>${esc(q)}</summary><p>${aEsc(a, i)}</p></details>`).join('')}</div></div></section>`;
}

// One JSON-LD script with an @graph. lang: 'en' or a language code; url: the page's www address; crumb: extra breadcrumb name.
function jsonld(D, { lang = 'en', url, crumb, items }) {
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const org = {
    '@type': 'Organization', '@id': WWW + '/#organization', name: 'The Harsmit Ventures', url: WWW,
    logo: WWW + '/websites/assets/thv-logo.webp', telephone: D.thvPhone.replace(/\s/g, ''), email: D.thvEmail,
    address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' }
  };
  const lv = [['basic', 'essential'], ['mid', 'growth'], ['enterprise', 'enterprise']];
  const service = {
    '@type': 'Service', '@id': WWW + '/websites#service', name: 'Website design and development', serviceType: 'Website design and development',
    provider: { '@id': org['@id'] }, areaServed: { '@type': 'Country', name: 'India' }, url: WWW + '/websites',
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Website levels',
      itemListElement: lv.map(([l, k]) => ({
        '@type': 'Offer', name: `${P[k].name} website`, description: `${D.levels[l].pages}. ${D.levels[l].blurb} Price is plus 18% GST.`,
        price: String(P[k].price), priceCurrency: 'INR',
        priceSpecification: { '@type': 'PriceSpecification', price: String(P[k].price), priceCurrency: 'INR', valueAddedTaxIncluded: false },
        url: WWW + '/websites/pricing'
      }))
    }
  };
  const crumbs = [['Home', WWW + '/'], ['Websites', WWW + '/websites']];
  if (crumb) crumbs.push([crumb, url]);
  const bc = { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  const fq = { '@type': 'FAQPage', '@id': url + '#faq', url, inLanguage: lang, mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, service, bc, fq] });
  JSON.parse(json);
  return `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`;
}

// Plain Markdown summary for answer engines, served at www.theharsmitventures.com/websites/llms.txt.
function llms(D, langs) {
  const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
  const plan = p => `- ${p.name}: ${inr(p.price)} plus 18% GST, ${p.pages.toLowerCase()}, ${/\d/.test(p.days) ? p.days.toLowerCase() : "timeline " + p.days.toLowerCase()}. For ${p.best.charAt(0).toLowerCase() + p.best.slice(1)}.`;
  const items = faq(D);
  return `# The Harsmit Ventures: websites for businesses

> The Harsmit Ventures (THV), Ahmedabad, Gujarat, India, designs and builds websites for small and growing businesses across India. Every website is made for one business: its own words, its own photos, written, designed and checked by people. Prices are fixed, shown upfront and are plus 18% GST.

## What we build
- Websites for shops, clinics, restaurants, schools, professional firms, factories and service businesses.
- Live sample websites for ${D.industries.length} industries, in 3 levels and 3 design styles. All sample businesses are made up.
- Add-ons such as domain, hosting, business email, Google Business Profile, online booking, online shop, payment gateway, CRM, WhatsApp automation and mobile apps, each priced separately.

## Plans and prices (plus 18% GST)
Small business plans:
${small.map(plan).join('\n')}

Business plans (the three sample levels):
${big.map(plan).join('\n')}

${designStyles(D, inr)}

Hosting with SSL is ${inr(small[0].host)} a year on small business plans and ${inr(big[0].host)} a year on business plans. Payment terms: 70% advance to start and 30% before the website goes live.

## How we build your website
1. We listen to your business.
2. We write your words.
3. We design and build.
4. We check on every screen.
5. You approve before it goes live.

## Common questions
${items.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Pages
- [Sample websites and prices](${WWW}/websites)
- [All industries](${WWW}/websites/industries)
- [Plans, add-ons and quote builder](${WWW}/websites/pricing)
- [How THV compares](${WWW}/websites/compare)
- [Care and maintenance](${WWW}/websites/care)
- [Guides](${WWW}/websites/guides)
- [CRM and apps](${WWW}/websites/crm-and-apps)

## Other languages
${langs.map(l => `- [${l.en} (${l.name})](${WWW}/websites/${l.code})`).join('\n')}

## Contact
- Phone and WhatsApp: ${D.thvPhone}
- Email: ${D.thvEmail}
- Website: ${WWW}
`;
}

// Design styles by price tier (data.js styles / styleTiers). Amounts only once the owner approves them.
function designStyles(D, inr) {
  const T = D.styleTiers, tiers = Object.keys(T).filter(k => k !== 'approved');
  const biz = D.plans.filter(p => p.group === 'business');
  return 'Design styles: every plan comes in any design style; the pages and features stay the same.\n' + tiers.map(t => {
    const names = D.styles.filter(s => s.tier === t).map(s => s.name).join(', ');
    const charge = t === 'standard' ? 'included in the plan price' : T.approved ? 'adds ' + biz.map(p => inr(T[t].extra[p.key]) + ' on ' + p.name).join(', ') + ' (plus 18% GST)' : 'design charge confirmed in your quotation';
    return '- ' + T[t].name + ' (' + names + '): ' + charge + '.';
  }).join('\n');
}

module.exports = { WWW, faq, faqSection, jsonld, llms, EN_FAQ };
