// Link preview tags (Open Graph and Twitter), so a link shared on WhatsApp, LinkedIn, Instagram, Facebook, X or email
// shows a card with a picture, title and description instead of a bare address. Image addresses are always full https.
// Cards: www.theharsmitventures.com/og/websites.png (made in the main site repo, scripts/og/generate.mjs) and one per
// industry at demo.theharsmitventures.com/og/<slug>.jpg (scripts/og-cards.cjs in this repo).
const WEBSITES_CARD = 'https://www.theharsmitventures.com/og/websites.png';
const WEBSITES_ALT = `The Harsmit Ventures: websites for ${require('./data.js').industries.length} industries, fixed prices, live samples`;
const industryCard = slug => `https://demo.theharsmitventures.com/og/${slug}.jpg`;

function ogTags(esc, { title, desc = '', url = '', image = WEBSITES_CARD, alt = WEBSITES_ALT, locale = 'en_IN' }) {
  const type = /\.jpe?g$/i.test(image) ? 'image/jpeg' : 'image/png';
  return [
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="The Harsmit Ventures">`,
    `<meta property="og:locale" content="${locale}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    desc ? `<meta property="og:description" content="${esc(desc)}">` : '',
    url ? `<meta property="og:url" content="${url}">` : '',
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:secure_url" content="${image}">`,
    `<meta property="og:image:type" content="${type}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(alt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    desc ? `<meta name="twitter:description" content="${esc(desc)}">` : '',
    `<meta name="twitter:image" content="${image}">`,
    `<meta name="twitter:image:alt" content="${esc(alt)}">`,
  ].join('');
}

module.exports = { ogTags, industryCard, WEBSITES_CARD, WEBSITES_ALT };
