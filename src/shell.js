// Shared shell for standalone THV pages (service demos, SEO pages, translations). Uses hub.css plus optional extra CSS.
// page({ title, desc, body, css: ['crm.css'], depth: 0, lang: 'en', canonical, robots, head, nav })
module.exports = function shell({ D, esc, waLink, LEGAL }) {
  const NAV = [['index.html#samples', 'Samples'], ['index.html#pricing', 'Prices'], ['index.html#roi', 'ROI'], ['services.html', 'CRM and apps'], ['index.html#quote', 'Get a quote']];
  const analytics = '<script defer src="/_vercel/insights/script.js"></script>';
  function page({ title, desc = '', body, css = [], depth = 0, lang = 'en', canonical = '', robots = 'index,follow', head = '', nav = NAV, script = '' }) {
    const up = '../'.repeat(depth);
    return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="robots" content="${robots}">${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Gujarati:wght@400;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="${up}assets/hub.css">${css.map(c => `<link rel="stylesheet" href="${up}assets/${c}">`).join('')}${head}${analytics}</head><body class="xp lang-${lang}">
<header class="hh"><div class="w hhr"><a href="${up}index.html"><img src="${up}assets/thv-logo.webp" alt="The Harsmit Ventures: One Hub, Finance. Tech. AI." width="115" height="60"></a><nav class="hnav hscroll" aria-label="Main">${nav.map(([h, n]) => `<a href="${/^https?:|^#/.test(h) ? h : up + h}">${n}</a>`).join('')}</nav><a class="hb pri" href="${waLink('Hi THV, I want to talk about my business website.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Talk to us</a></div></header>
<main>${body}</main>
${up ? LEGAL.footer().replace(/href="(privacy|terms|disclaimer)\.html/g, `href="${up}$1.html`) : LEGAL.footer()}
${script}</body></html>`;
  }
  return { page, NAV, analytics };
};
