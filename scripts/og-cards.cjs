#!/usr/bin/env node
/**
 * Link preview images (1200 x 630 JPEG), one per industry: the THV logo, "Website for <industry>" and a picture of
 * that industry's Growth sample. Used by the sample websites and by the www /websites/<industry> pages, so a link
 * shared on WhatsApp, LinkedIn, Instagram or email shows a card instead of a bare address.
 *
 * Run after `node src/build.js`, and again when the samples' look changes:  node scripts/og-cards.cjs [slug ...]
 * Needs Playwright with Chromium (require('playwright')). Writes src/assets/og/<slug>.jpg (the build copies them).
 */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const D = require('../src/data.js');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'src', 'assets', 'og');
const LOGO = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'src', 'assets', 'thv-logo.webp')).toString('base64');
const LOW = Math.min(...D.plans.map(p => p.price)).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Small static server for dist (clean URLs: /clinic/growth -> clinic/growth/index.html or clinic/growth.html).
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
function serve() {
  return new Promise(res => {
    const s = http.createServer((req, r) => {
      const p = decodeURIComponent(req.url.split(/[?#]/)[0]);
      const f = [path.join(DIST, p), path.join(DIST, p, 'index.html'), path.join(DIST, p + '.html')].find(x => x.startsWith(DIST) && fs.existsSync(x) && fs.statSync(x).isFile());
      if (!f) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(r);
    }).listen(0, () => res(s));
  });
}

const card = (name, shot) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
<style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:#0B1F3A;color:#fff;position:relative}
.glow{position:absolute;left:-220px;bottom:-260px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(200,153,48,.22),rgba(200,153,48,0) 70%)}
.left{position:absolute;left:64px;top:56px;width:480px}
.logo{display:inline-grid;place-items:center;background:#fff;border-radius:18px;padding:10px 14px}
.logo img{height:74px;width:auto;display:block}
.eyebrow{margin-top:34px;display:flex;align-items:center;gap:12px;color:#E2B85A;font-weight:700;font-size:19px;letter-spacing:.14em;text-transform:uppercase}
.eyebrow:before{content:"";width:40px;height:3px;background:#C89930}
h1{margin:14px 0 0;font-size:${name.length > 28 ? 40 : 46}px;line-height:1.08;font-weight:800;letter-spacing:-.02em}
.tag{margin-top:18px;font-size:24px;font-weight:700;color:#E2B85A}
.foot{position:absolute;left:64px;bottom:40px;font-size:20px;font-weight:700}
.shot{position:absolute;left:590px;top:84px;width:660px;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 40px 80px -30px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.08)}
.bar{height:34px;background:#E9EDF3;display:flex;align-items:center;gap:7px;padding:0 14px}
.bar i{width:11px;height:11px;border-radius:50%;background:#F26B5E}.bar i+i{background:#F5BE4F}.bar i+i+i{background:#5FC454}
.bar span{margin-left:12px;font-size:13px;font-weight:600;color:#55607A;background:#fff;border-radius:999px;padding:4px 14px}
.shot img{display:block;width:660px;height:auto}
</style></head><body><div class="glow"></div>
<div class="left"><div class="logo"><img src="${LOGO}" alt=""></div>
<div class="eyebrow">Sample website</div>
<h1>Website for ${esc(name)}</h1>
<div class="tag">Live sample, plans from ₹${LOW} + GST</div></div>
<div class="foot">theharsmitventures.com</div>
<div class="shot"><div class="bar"><i></i><i></i><i></i><span>Sample website by The Harsmit Ventures</span></div><img src="${shot}" alt=""></div>
</body></html>`;

(async () => {
  if (!fs.existsSync(path.join(DIST, 'assets'))) throw new Error('dist/ missing: run node src/build.js first');
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  const list = D.industries.filter(x => fs.existsSync(path.join(DIST, x.slug)) && (!only.length || only.includes(x.slug)));
  const srv = await serve(), base = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch();
  const site = await b.newPage({ viewport: { width: 1280, height: 760 } });
  // skip the "This is a demo website" popup, which would otherwise cover the picture
  await site.addInitScript(() => { try { sessionStorage.setItem('thvPop', 'x'); } catch (e) {} });
  const pic = await b.newPage({ viewport: { width: 1200, height: 630 } });
  // the demo notice pop-up and sample note open once per visit; mark them seen so the card shows the page itself
  await site.addInitScript(() => { try { sessionStorage.setItem('thvPop', 'x'); sessionStorage.setItem('thvDisc', 'x'); sessionStorage.setItem('thvNudge', 'x'); } catch (e) {} });
  let total = 0;
  for (const x of list) {
    await site.goto(`${base}/${x.slug}/growth`, { waitUntil: 'load' });
    // the clean website, as in the www preview frame: no sample toolbar or notice, animations finished
    await site.evaluate(() => { document.documentElement.classList.add('framed'); document.querySelectorAll('.rv,[data-rv]').forEach(e => e.classList.add('in')); });
    await site.waitForTimeout(900);
    const shot = 'data:image/jpeg;base64,' + (await site.screenshot({ type: 'jpeg', quality: 88 })).toString('base64');
    await pic.setContent(card(x.name, shot), { waitUntil: 'networkidle' });
    await pic.evaluate(() => document.fonts.ready);
    const f = path.join(OUT, x.slug + '.jpg');
    fs.writeFileSync(f, await pic.screenshot({ type: 'jpeg', quality: 80 }));
    total += fs.statSync(f).size;
    console.log(`${x.slug}.jpg ${Math.round(fs.statSync(f).size / 1024)} KB`);
  }
  console.log(`${list.length} cards, ${Math.round(total / 1024)} KB in all`);
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
