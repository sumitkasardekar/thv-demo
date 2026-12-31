// Style videos for the /websites finder ("Watch the styles"): one short, silent screen recording of the same sample page
// in each design style in D.styles, scrolling gently, so visitors can see each look (and the Animated style's movement).
//
//   node src/build.js                      (the recordings are made from the built dist/ pages)
//   node scripts/style-videos.cjs          (all styles)   or   node scripts/style-videos.cjs motion tech   (some styles)
//
// Writes src/assets/sv/<style>.webm, <style>.mp4 and <style>.webp (poster). build.js copies src/assets/sv to dist/assets/sv,
// and split.js takes it to www with the other assets. Needs Playwright (preinstalled Chromium) and ffmpeg.
// Each video is about 12 seconds, 960x540, no sound, aiming at under 600 KB.
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const D = require('../src/data.js');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist'), OUT = path.join(ROOT, 'src', 'assets', 'sv');
const SAMPLE = '/clinic/growth/index.html';   // one sample for every style, so only the look changes
let PORT = +process.env.PORT || 0;   // 0: any free port
const SECONDS = 12;
const only = process.argv.slice(2);
const styles = D.styles.filter(s => !only.length || only.includes(s.key));

if (!fs.existsSync(path.join(DIST, SAMPLE))) { console.error('dist' + SAMPLE + ' is missing: run node src/build.js first'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(DIST, p);
  if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const ff = args => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const kb = f => Math.round(fs.statSync(f).size / 1024);

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r)); PORT = server.address().port;
  const browser = await chromium.launch();
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'thv-sv-'));
  try {
    for (const s of styles) {
      const dir = path.join(tmp, s.key);
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir, size: { width: 1280, height: 720 } }, reducedMotion: 'no-preference' });
      // the style is set the same way the THV bar sets it; the sample note and THV bar are hidden (html.framed, as in the finder preview)
      await ctx.addInitScript(k => { try { localStorage.setItem('thvStyle', k); sessionStorage.clear(); sessionStorage.setItem('thvPop', 'x'); } catch (e) {} }, s.key);
      const t0 = Date.now();
      const page = await ctx.newPage();
      await page.goto(`http://127.0.0.1:${PORT}${SAMPLE}`, { waitUntil: 'load' });
      await page.evaluate(() => { document.documentElement.classList.add('framed'); return document.fonts && document.fonts.ready; });
      await page.waitForTimeout(1200);
      const start = (Date.now() - t0) / 1000;
      await page.waitForTimeout(900);   // a moment at the top first
      // a gentle scroll: ease in and out over most of the clip, then a short rest at the end
      await page.evaluate(ms => new Promise(done => {
        const to = Math.min(document.documentElement.scrollHeight - innerHeight, 2600), t = performance.now();
        const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        const step = n => { const k = Math.min(1, (n - t) / ms); scrollTo({ top: to * ease(k), behavior: 'instant' }); k < 1 ? requestAnimationFrame(step) : done(); };
        requestAnimationFrame(step);
      }), (SECONDS - 2.6) * 1000);
      await page.waitForTimeout(1700);
      const video = page.video();
      await ctx.close();
      const raw = await video.path();
      const base = path.join(OUT, s.key), vf = 'scale=960:540:flags=lanczos,fps=24';
      ff(['-ss', start.toFixed(2), '-i', raw, '-t', String(SECONDS), '-an', '-vf', vf, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '44', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', base + '.webm']);
      ff(['-ss', start.toFixed(2), '-i', raw, '-t', String(SECONDS), '-an', '-vf', vf, '-c:v', 'libx264', '-crf', '31', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', base + '.mp4']);
      ff(['-ss', (start + 0.3).toFixed(2), '-i', raw, '-frames:v', '1', '-vf', 'scale=640:360:flags=lanczos', '-c:v', 'libwebp', '-quality', '72', base + '.webp']);
      console.log(`${s.key}: webm ${kb(base + '.webm')} KB, mp4 ${kb(base + '.mp4')} KB, poster ${kb(base + '.webp')} KB`);
    }
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})().catch(e => { console.error(e); process.exit(1); });
