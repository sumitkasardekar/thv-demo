// Photo credits: photo-credits.html. Every photo on the sample websites is free stock under CC0 or public domain
// (no credit needed), listed here anyway with its source page. Data: src/photos.json (written by the photo picker).
const fs = require('fs'), path = require('path');
module.exports = ctx => {
  const { D, esc, shell } = ctx;
  const f = path.join(__dirname, '..', 'photos.json');
  const man = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  const name = slug => (D.industries.find(x => x.slug === slug) || { name: slug }).name;
  const LIC = { cc0: 'CC0 1.0 (public domain dedication)', pdm: 'Public domain' };
  const LINK = l => { const m = String(l).match(/^CC BY(-SA)? ([1-4]\.[05])/i); return m ? `https://creativecommons.org/licenses/${m[1] ? 'by-sa' : 'by'}/${m[2]}/` : ''; };
  const rows = Object.keys(man).sort((a, b) => name(a).localeCompare(name(b))).map(slug => `<section class="pcr"><h2>${esc(name(slug))}</h2><ol>${man[slug].map(p => `<li>${p.page ? `<a href="${esc(p.page)}" target="_blank" rel="noopener nofollow">${esc(p.alt)}</a>` : esc(p.alt)}${p.creator ? ` by ${esc(p.creator)}` : ''}, ${esc(p.source === 'stocksnap' ? 'StockSnap' : p.source === 'wikimedia' ? 'Wikimedia Commons' : p.source)}, ${LINK(p.license) ? `<a href="${LINK(p.license)}" target="_blank" rel="noopener nofollow">${esc(p.license)}</a>` : esc(LIC[p.license] || p.license)}</li>`).join('')}</ol></section>`).join('');
  const body = `<section class="pcw"><div class="w" style="max-width:860px;padding:clamp(40px,6vw,80px) 0"><h1>Photo credits</h1>
<p>The sample websites use free photos from StockSnap and Wikimedia Commons. Each photo below is released under CC0, marked as public domain, or shared under a Creative Commons Attribution (CC BY or CC BY-SA) licence that allows use with credit. We credit every photographer and link to the original here. Photos may be cropped and resized. People in the photos are not staff of the made-up businesses.</p>
<p>Your own website uses your photos or stock chosen for your business.</p>${rows || '<p>No photos yet.</p>'}</div></section>
<style>.pcr{margin-top:28px}.pcr h2{font-size:20px;margin:0 0 8px}.pcr ol{margin:0;padding-left:22px;display:grid;gap:6px}.pcr a{overflow-wrap:anywhere}</style>`;
  return [{ path: 'photo-credits.html', html: shell.page({ title: 'Photo credits · THV sample websites', desc: 'Sources and licences of the free stock photos used on the THV sample websites.', body, robots: 'noindex,follow' }) }];
};
