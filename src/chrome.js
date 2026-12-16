// Shared site chrome: the language list, the header (logo links home on every page) and the language menu.
// A language appears only when its strings file exists in src/i18n, so a half-finished language never ships.
const fs = require('fs'), path = require('path');

const ALL = [
  { code: 'en', name: 'English', en: 'English' },
  { code: 'hi', name: 'हिन्दी', en: 'Hindi', font: 'Noto+Sans+Devanagari' },
  { code: 'bn', name: 'বাংলা', en: 'Bengali', font: 'Noto+Sans+Bengali' },
  { code: 'mr', name: 'मराठी', en: 'Marathi', font: 'Noto+Sans+Devanagari' },
  { code: 'te', name: 'తెలుగు', en: 'Telugu', font: 'Noto+Sans+Telugu' },
  { code: 'ta', name: 'தமிழ்', en: 'Tamil', font: 'Noto+Sans+Tamil' },
  { code: 'gu', name: 'ગુજરાતી', en: 'Gujarati', font: 'Noto+Sans+Gujarati' },
  { code: 'ur', name: 'اردو', en: 'Urdu', font: 'Noto+Naskh+Arabic', dir: 'rtl' },
  { code: 'kn', name: 'ಕನ್ನಡ', en: 'Kannada', font: 'Noto+Sans+Kannada' },
  { code: 'or', name: 'ଓଡ଼ିଆ', en: 'Odia', font: 'Noto+Sans+Oriya' },
  { code: 'ml', name: 'മലയാളം', en: 'Malayalam', font: 'Noto+Sans+Malayalam' }
];
const LANGS = ALL.filter(l => l.code === 'en' || fs.existsSync(path.join(__dirname, 'i18n', l.code + '.js')));
const langHref = c => c === 'en' ? '/' : '/' + c;

const NAV = [['/#samples', 'Samples'], ['/#why', 'Why a website'], ['/pricing', 'Prices'], ['/compare', 'Compare'], ['/services', 'CRM and apps'], ['/pricing#quote', 'Get a quote']];
const LOGO = '<img src="/assets/thv-logo.webp" alt="The Harsmit Ventures: One Hub, Finance. Tech. AI." width="115" height="60">';

function langMenu(cur = 'en') {
  const c = LANGS.find(l => l.code === cur) || LANGS[0];
  return `<details class="langm"><summary><i class="bi bi-translate" aria-hidden="true"></i><span lang="${c.code}">${c.name}</span><span class="vh">: change language</span><i class="bi bi-chevron-down" aria-hidden="true"></i></summary><div class="langl">${LANGS.map(l => `<a href="${langHref(l.code)}" lang="${l.code}" hreflang="${l.code}"${l.dir ? ` dir="${l.dir}"` : ''}${l.code === cur ? ' aria-current="page"' : ''}><b>${l.name}</b><small lang="en">${l.en}</small></a>`).join('')}</div></details>`;
}
// Closes the language menu on an outside click or Escape. Included once per page by header().
const menuScript = `<script>(()=>{const c=()=>document.querySelectorAll('details.langm[open]');document.addEventListener('click',e=>{c().forEach(d=>{if(!d.contains(e.target))d.open=false});if(e.target.closest('[data-thm]')){const r=document.documentElement,n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('thvTheme',n)}catch(x){}try{window.va&&va('event',{name:'theme',data:{theme:n}})}catch(x){}}const l=e.target.closest('.langl a[hreflang]'),w=e.target.closest('a[href^="https://wa.me/"]');try{if(l&&window.va)va('event',{name:'language_chosen',data:{lang:l.getAttribute('hreflang')}});if(w&&window.va)va('event',{name:'whatsapp_click',data:{page:location.pathname}})}catch(x){}});try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',m=>{if(!localStorage.getItem('thvTheme'))document.documentElement.dataset.theme=m.matches?'dark':'light'})}catch(x){};document.addEventListener('keydown',e=>{if(e.key==='Escape')c().forEach(d=>{d.open=false;d.querySelector('summary').focus()})})})()</script>`;

// active: the nav href to mark as the current page.
function header({ cur = 'en', nav = NAV, active = '', talkHref, talk = 'Talk to us', navLabel = 'Main' }) {
  const links = nav.map(([h, n]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  return `<header class="hh"><div class="w hhr"><a class="hlogo" href="/">${LOGO}</a><nav class="hnav hscroll" aria-label="${navLabel}">${links}</nav><div class="hact"><button type="button" class="thm" data-thm aria-label="Switch between light and dark mode" title="Light or dark mode"><i class="bi bi-moon-stars" aria-hidden="true"></i><i class="bi bi-sun" aria-hidden="true"></i></button>${langMenu(cur)}<a class="hb pri" href="${talkHref}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> <span class="htalk">${talk}</span></a></div></div></header>${menuScript}`;
}

// hreflang links for the hub in every language.
const alternates = site => LANGS.map(l => `<link rel="alternate" hreflang="${l.code}" href="${site}${l.code === 'en' ? '/' : '/' + l.code}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${site}/">`;
const fontLink = codes => {
  const fams = [...new Set(codes.map(c => (ALL.find(l => l.code === c) || {}).font).filter(Boolean))];
  return fams.length ? `<link href="https://fonts.googleapis.com/css2?${fams.map(f => `family=${f}:wght@400;600;700`).join('&')}&display=swap" rel="stylesheet">` : '';
};

// ---------- www.theharsmitventures.com/websites ----------
// On the main website the pages get its main menu on top and the Websites menu below it, and a footer with the
// main website's legal pages. Full www addresses here are turned into site paths by split.js.
const WWW = 'https://www.theharsmitventures.com';
const MAIN = [['/insurance', 'Insurance'], ['/loans', 'Loans'], ['/payments', 'Payments'], ['/software', 'Software'], ['/ai', 'AI'], ['/industries', 'Industries'], ['/resources', 'Resources'], ['/about', 'Company']];
const MAIN_LEGAL = [['/privacy', 'Privacy policy'], ['/terms', 'Terms of service'], ['/refund', 'Refund and cancellation'], ['/disclaimer', 'Disclaimer'], ['/grievance-redressal-policy', 'Grievance'], ['/cookie-policy', 'Cookie policy']];
const SITE_LINKS = [['/websites#samples', 'Sample websites'], ['/websites/pricing', 'Prices and quote'], ['/websites/compare', 'How we compare'], ['/websites/care', 'After go-live care'], ['/websites/guides', 'Free guides'], ['/websites/industries', 'Websites by industry'], ['/websites/crm-and-apps', 'CRM and apps']];
const THV_LINKS = [['/insurance', 'Insurance'], ['/loans', 'Loans'], ['/payments', 'Payments'], ['/software', 'Software'], ['/ai', 'AI solutions'], ['/about', 'About us'], ['/contact', 'Contact us']];
function wwwChrome(h) {
  const a = ([p, n]) => `<a href="${WWW}${p}">${n}</a>`;
  // The main website's build (scripts/websites-chrome.mjs in the theharsmitventures repo) swaps what sits between
  // <!--thv:top--> and <!--/thv:top-->, and <!--thv:foot--> and <!--/thv:foot-->, for its own top bar, header and
  // footer. What is written here is only the stand-in for a local preview.
  h = h.replace(/<header class="hh">([\s\S]*?)<\/header>/, (all, inner) => {
    const pick = re => (inner.match(re) || [''])[0];
    const nav = (inner.match(/<nav class="hnav[^"]*"[^>]*>([\s\S]*?)<\/nav>/) || [])[1] || '';
    const logo = pick(/<img [^>]*>/), lang = pick(/<details class="langm">[\s\S]*?<\/details>/), talk = pick(/<a class="hb pri"[\s\S]*?<\/a>/), thm = pick(/<button type="button" class="thm"[\s\S]*?<\/button>/);
    const main = MAIN.map(([p, n]) => `<a href="${WWW}${p}"${p === '/software' ? ' class="on"' : ''}>${n}</a>`).join('');
    return `<div class="thvc thvc-top"><!--thv:top--><header class="hh wh"><div class="w hhr"><a class="hlogo" href="${WWW}/" aria-label="The Harsmit Ventures home">${logo}</a><nav class="wmn" aria-label="Main">${main}</nav><div class="hact">${thm}${talk}<details class="mmenu"><summary><i class="bi bi-list" aria-hidden="true"></i><span>Menu</span></summary><nav aria-label="Main menu">${main}</nav></details></div></div></header><!--/thv:top--></div>`
      + `<div class="wsub"><div class="wsubr"><a class="hsec" href="${WWW}/websites"><i class="bi bi-window-stack" aria-hidden="true"></i> Websites</a><nav class="hnav wsubn" aria-label="Websites">${nav}</nav>${lang}</div></div>`;
  });
  // Free website audit banner above the footer, English pages only (owner decision, 12 Dec 2026). The copy matches
  // AUDIT_CTA in the main repo (src/content/websiteAudit.ts); the link carries utm tags so Leads shows where it came from.
  if (/<html lang="en"/.test(h)) h = h.replace(/<footer class="hf">/, `<aside class="wsaud" aria-label="Free website health check"><div class="w wsaudr"><span class="wsaud-ic" aria-hidden="true"><i class="bi bi-speedometer2"></i></span><div class="wsaud-t"><b>Already have a website? Get a free health check</b><p>See what is stopping your website from bringing in customers: SEO, AI search, speed, security and more. Report by email, free.</p></div><a class="wsaud-b" href="${WWW}/free-audit?utm_source=websites&amp;utm_medium=banner&amp;utm_campaign=websites-pages">Check my website <i class="bi bi-arrow-right" aria-hidden="true"></i></a></div></aside><footer class="hf">`);
  h = h.replace(/<footer class="hf">([\s\S]*?)<\/footer>/, (all, inner) => {
    const who = ((inner.match(/<div class="w hfr"><div>([\s\S]*?)<br>/) || [])[1] || '').trim().replace(/^The Harsmit Ventures\s*·\s*/, '');
    // This note is English on every page; on the language pages it is marked lang="en" so screen readers switch voice.
    const en = /<html lang="en"/.test(h) ? '' : ' lang="en"';
    return `<aside class="wfnote" aria-label="Websites"${en}><div class="w"><nav aria-label="Website plans">${SITE_LINKS.map(a).join('')}</nav><p>Sample websites are fictional businesses made by THV to show designs. Prices are fixed and shown with GST.</p></div></aside>`
      + `<div class="thvc thvc-foot"><!--thv:foot--><footer class="hf wf"><div class="w"><div class="wfg"><div><p class="wfn">The Harsmit Ventures</p><p>${who}</p></div>`
      + `<nav aria-label="The Harsmit Ventures"><h2>The Harsmit Ventures</h2>${THV_LINKS.map(a).join('')}</nav></div>`
      + `<nav class="wfl" aria-label="Legal">${MAIN_LEGAL.map(a).join('')}</nav></div></footer><!--/thv:foot--></div>`;
  });
  return h;
}

module.exports = { ALL, LANGS, NAV, LOGO, langMenu, langHref, header, alternates, fontLink, wwwChrome, WWW };
