// Splits the built site in two (run by build.js after clean URLs):
//   dist      demo.theharsmitventures.com: the sample websites and the CRM, app, WhatsApp and dashboard demos only.
//   dist-www  copied into the main website repo as public/websites: every page that sells (home, prices, compare,
//             care, guides, industry pages, language pages, CRM and apps prices), served at www.theharsmitventures.com/websites.
// One source, two outputs, so no page exists twice. Old demo addresses answer 301 to www (see vercel.json).
const fs = require('fs'), path = require('path');
const C = require('./chrome.js');

const DEMO = 'https://demo.theharsmitventures.com';
const WWW = 'https://www.theharsmitventures.com';
const LC = C.LANGS.map(l => l.code).filter(c => c !== 'en');

// Clean path on the demo build -> path on www, or null when the page stays on the demo site.
function sell(p) {
  if (p === '/' || p === '') return '/websites';
  if (p === '/websites') return '/websites/industries';
  if (/^\/websites\/[a-z0-9-]+$/.test(p)) return p;
  if (p === '/services') return '/websites/crm-and-apps';
  if (p === '/crm-plans') return '/websites/crm-plans';
  if (/^\/(pricing|compare|care)$/.test(p) || /^\/guides(\/[a-z0-9-]+)?$/.test(p)) return '/websites' + p;
  const m = p.match(/^\/([a-z]{2,3})(\/guides(\/[a-z0-9-]+)?)?$/);
  if (m && LC.includes(m[1])) return '/websites' + p;
  return null;
}
const parts = u => { const m = u.match(/^([^?#]*)(.*)$/); return [m[1] || '/', m[2]]; };

// A link inside a page that moves to www.
function onWww(u) {
  const [p, rest] = parts(u);
  if (p.startsWith('/assets/')) return '/websites' + p + rest;
  if (p.startsWith('/api/')) return DEMO + p + rest;   // the quote form is sent to the demo site (CORS allows www)
  if (/^\/(privacy|terms|disclaimer)$/.test(p)) return p + rest;   // the main website's own legal pages
  if (p.startsWith('/_vercel/')) return u;
  const s = sell(p);
  return s ? s + rest : DEMO + p + rest;
}
// A link inside a page that stays on the demo site.
function onDemo(u) {
  const [p, rest] = parts(u);
  const s = sell(p);
  return s ? WWW + s + rest : u;
}

function rewrite(html, www) {
  const fix = www ? onWww : onDemo;
  let h = html
    // absolute demo addresses (canonical, og:url, hreflang, JSON-LD, sitemap)
    .replace(/https:\/\/demo\.theharsmitventures\.com(\/[^\s"'<>\\)]*)?/g, (all, p) => {
      if (!p) return all;   // a bare origin is a base for scripts (chat assistant), not a page
      let [q, rest] = parts(p);
      q = q.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/(.)\/$/, '$1');
      const s = sell(q);
      return s ? WWW + s + rest : all;
    })
    // root-relative attributes
    .replace(/\b(href|src|action|data-src|poster)="(\/(?!\/)[^"]*)"/g, (all, a, u) => `${a}="${fix(u.replace(/&amp;/g, '&')).replace(/&/g, '&amp;')}"`)
    .replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/bootstrap-icons@1\.11\.3\/font\/bootstrap-icons\.min\.css/g, www ? '/websites/assets/bi/bootstrap-icons.min.css' : '/assets/bi/bootstrap-icons.min.css');
  if (www) {
    h = h.replace(/'__SAMPLES__/g, "'" + DEMO)
      .replace(/const API='\/api\/quote'/g, "const API='" + DEMO + "/api/quote'")
      .replace(/location\.replace\('\/pricing'/g, "location.replace('/websites/pricing'")
      .replace(/<script defer src="\/_vercel\/insights\/script\.js"><\/script>/g, '')
      // the main website's colour setting (key and default) so the choice carries across all pages
      .replace(/localStorage\.getItem\("thvTheme"\);document\.documentElement\.dataset\.theme=t\|\|\(matchMedia\("\(prefers-color-scheme: dark\)"\)\.matches\?"dark":"light"\)/g,
        'localStorage.getItem("thv-theme-mode");var d=t==="dark"||t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",r=document.documentElement;r.dataset.theme=d;r.classList.toggle("dark",d==="dark");r.style.colorScheme=d')
      // the main website's look (colours, buttons, light page tops); linked last so it wins
      .replace('</head>', '<link rel="stylesheet" href="/websites/assets/www.css"></head>')
      .replace(/localStorage\.setItem\('thvTheme',n\)/g, "localStorage.setItem('thv-theme-mode',n)")
      .replace(/localStorage\.getItem\('thvTheme'\)/g, "localStorage.getItem('thv-theme-mode')");
    // every link from www to the demo (live samples, CRM and app demos) opens in a new tab, so www stays open behind it
    h = h.replace(/<a\b([^>]*?)\bhref="(https:\/\/demo\.theharsmitventures\.com\/[^"]*)"([^>]*)>/g, (all, a, u, b) => {
      const rest = a + b;
      return `<a${a}href="${u}"${b}${/\btarget=/.test(rest) ? '' : ' target="_blank"'}${/\brel=/.test(rest) ? '' : ' rel="noopener"'}>`;
    });
    h = C.wwwChrome(h);
    h = h.split(WWW + '/').join('/').split('"' + WWW + '"').join('"/"');
    // canonical, og:url, hreflang and JSON-LD keep full addresses
    h = h.replace(/(<link rel="(?:canonical|alternate)"[^>]*href=")\//g, '$1' + WWW + '/').replace(/(<meta (?:property|name)="(?:og:url|og:image|og:image:secure_url|twitter:image)" content=")\//g, '$1' + WWW + '/');
    h = h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (all, j) => '<script type="application/ld+json">' + j.replace(/"(\/websites[^"]*)"/g, '"' + WWW + '$1"').replace(/"\/"/g, '"' + WWW + '/"') + '</script>');
  } else {
    h = h.replace(/'__SAMPLES__/g, "'");
  }
  return h;
}

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const cleanOf = rel => { let p = '/' + rel.replace(/\.html$/, '').replace(/(^|\/)index$/, ''); p = p.replace(/\/$/, ''); return p || '/'; };

module.exports = function split(OUT, WOUT) {
  fs.rmSync(WOUT, { recursive: true, force: true });
  let moved = 0, kept = 0;
  const wsite = [];
  for (const f of walk(OUT)) {
    const rel = path.relative(OUT, f).split(path.sep).join('/');
    if (!rel.endsWith('.html')) continue;
    const p = cleanOf(rel), s = sell(p);
    const html = fs.readFileSync(f, 'utf8');
    if (s) {
      const dest = path.join(WOUT, s.slice(1), 'index.html');
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, rewrite(html, true));
      fs.unlinkSync(f);
      wsite.push(s); moved++;
    } else {
      fs.writeFileSync(f, rewrite(html, false).replace('<meta name="robots" content="index,follow">', '<meta name="robots" content="noindex,follow">'));
      kept++;
    }
  }
  // empty folders left behind on the demo side
  for (const d of ['guides', 'websites', ...LC.map(c => c + '/guides')]) { const x = path.join(OUT, d); if (fs.existsSync(x) && !walk(x).length) fs.rmSync(x, { recursive: true, force: true }); }
  // www gets the shared assets; the demo keeps its own copy for the samples
  fs.cpSync(path.join(OUT, 'assets'), path.join(WOUT, 'websites', 'assets'), { recursive: true });
  fs.rmSync(path.join(OUT, 'assets', 'www.css'), { force: true });
  // on www the shared stylesheets use the main website's exact colours (light and dark)
  const MAIN_COLOURS = [['#0a1220', '#0B1F3A'], ['#111c2f', '#11294B'], ['#15233b', '#0E2546'], ['#0f1a2c', '#0E2546'], ['#26385a', '#1F3B63'], ['#d9e1ec', '#F3F5F8'], ['#a3b2c6', '#A9B6CA'], ['#f2f5f9', '#F3F5F8'], ['#f5f6f9', '#F3F5F8'], ['#e3e6ec', '#E2E7EE'], ['#5b6577', '#55607A'], ['#14213a', '#0B1F3A']];
  for (const f of walk(path.join(WOUT, 'websites', 'assets'))) {
    if (!f.endsWith('.css') || f.includes(path.sep + 'bi' + path.sep)) continue;
    let css = fs.readFileSync(f, 'utf8');
    for (const [a, b] of MAIN_COLOURS) css = css.split(a).join(b).split(a.toUpperCase()).join(b);
    fs.writeFileSync(f, css);
  }
  // sitemap for www; the demo site is not indexed (samples are made-up businesses)
  const today = new Date().toISOString().slice(0, 10);
  const pri = s => s === '/websites' ? '0.9' : /^\/websites\/(pricing|industries)$/.test(s) ? '0.9' : /guides/.test(s) ? '0.6' : '0.8';
  fs.writeFileSync(path.join(WOUT, 'websites', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${wsite.sort().map(s => `<url><loc>${WWW}${s}</loc><lastmod>${today}</lastmod><priority>${pri(s)}</priority></url>`).join('\n')}\n</urlset>\n`);
  for (const x of ['sitemap.xml']) fs.rmSync(path.join(OUT, x), { force: true });
  // Every demo page is noindex (meta tag above and X-Robots-Tag in vercel.json), so the demo has no sitemap of its own:
  // robots.txt points crawlers to the www sitemap, where the indexable pages live.
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${WWW}/websites/sitemap.xml\n`);
  return { moved, kept };
};
module.exports.sell = sell;
