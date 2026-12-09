// Shared shell for standalone THV pages (service demos, SEO pages, translations). Uses hub.css plus optional extra CSS.
// page({ title, desc, body, css: ['crm.css'], depth: 0, lang: 'en', dir, canonical, robots, head, nav, talk, talkHref })
// Links may be written relative to the page (depth says how deep it is); build.js rewrites every link to a clean URL.
module.exports = function shell({ D, esc, waLink, LEGAL }) {
  const C = require('./chrome.js');
  const OG = require('./og.js');
  const NAV = C.NAV;
  const analytics = '<script>(function(){try{var t=localStorage.getItem("thvTheme");document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){}})()</script><script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script><script defer src="/_vercel/insights/script.js"></script>';
  function page({ title, desc = '', body, css = [], depth = 0, lang = 'en', dir = '', canonical = '', robots = 'index,follow', head = '', nav = NAV, script = '', talk = 'Talk to us', talkHref = waLink('Hi THV, I want to talk about my business website.'), active = '', image, imageAlt }) {
    const up = '../'.repeat(depth);
    const navAbs = nav.map(([h, n]) => [/^https?:|^#|^\//.test(h) ? h : up + h, n]);
    return `<!DOCTYPE html><html lang="${lang}"${dir ? ` dir="${dir}"` : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="robots" content="${robots}">${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
${OG.ogTags(esc, { title, desc, url: canonical, image, alt: imageAlt, locale: lang + '_IN' })}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">${C.fontLink([lang])}
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="/assets/hub.css">${css.map(c => `<link rel="stylesheet" href="/assets/${c}">`).join('')}${head}${analytics}</head><body class="xp lang-${lang}">
${C.header({ cur: lang, nav: navAbs, active, talk: esc(talk), talkHref })}
<main>${body}</main>
${up ? LEGAL.footer().replace(/href="(privacy|terms|disclaimer)\.html/g, `href="${up}$1.html`) : LEGAL.footer()}
${script}</body></html>`;
  }
  return { page, NAV, analytics };
};
