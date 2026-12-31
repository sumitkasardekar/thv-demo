// /make-it-mine: the "Make it mine" studio. The visitor types their business name, adds a logo and colours, then
// switches industry, level, style and device and sees the same personalised sample. Stays on the demo site, so the
// preview frame is the same origin and reads the details from this tab's sessionStorage. Logic: assets/mine.js.
module.exports = ctx => {
  const { D, esc, ready, shell } = ctx;
  const list = D.industries.filter(x => ready[x.slug]);
  if (!list.length) return [];
  const groups = [...new Set(list.map(x => x.group))];
  const first = ready.clinic ? 'clinic' : list[0].slug;
  const names = Object.fromEntries(list.map(x => [x.slug, x.name]));
  const opts = groups.map(g => `<optgroup label="${esc(g)}">${list.filter(x => x.group === g).map(x => `<option value="${x.slug}"${x.slug === first ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
  const seg = (name, legend, items, cur, cls = '') => `<fieldset class="mseg ${cls}" data-seg="${name}"><legend>${legend}</legend>${items.map(([v, n, ic]) => `<label><input type="radio" name="${name}" value="${v}"${v === cur ? ' checked' : ''}><span>${ic ? `<i class="bi ${ic}" aria-hidden="true"></i>` : ''}${n}</span></label>`).join('')}</fieldset>`;
  const hasHi = !!ready.grocery;
  // Design styles from data.js, grouped by price tier. While the tier prices are not approved, no amount is shown.
  const ST = D.styles, TI = D.styleTiers, tiers = [...new Set(ST.map(x => x.tier))];
  const STJ = Object.fromEntries(ST.map(x => [x.key, { name: x.name, note: x.note, tier: x.tier }]));
  const styleSeg = `<fieldset class="mseg msty" data-seg="st"><legend>Style</legend>${tiers.map(t => `<div class="mtier"><p class="mtn">${esc(TI[t] ? TI[t].name : t)}</p><div class="mtc">${ST.filter(x => x.tier === t).map(x => `<label title="${esc(x.note)}"><input type="radio" name="st" value="${x.key}"${x.key === ST[0].key ? ' checked' : ''}><span><i class="bi ${x.icon}" aria-hidden="true"></i>${esc(x.name)}</span></label>`).join('')}</div></div>`).join('')}<p class="mnote" data-mstynote></p></fieldset>`;

  const body = `<section class="mst"><div class="w">
<h1>Make it mine</h1>
<p class="mlead">Type your business name, add your logo and see our sample websites as your own. Switch the industry, level, style and screen to compare. Everything stays on your device and is erased when you close the page.</p>
<div class="msg2">
<div class="msside">
<div class="mpick">
<label class="mf">Industry<select data-mind>${opts}</select></label>
${seg('lv', 'Level', [['basic', D.levels.basic.name], ['mid', D.levels.mid.name], ['enterprise', D.levels.enterprise.name]], 'mid')}
${styleSeg}
${hasHi ? `<div data-langw hidden>${seg('lang', 'Language', [['en', 'English'], ['hi', '<bdi lang="hi">हिन्दी</bdi>']], 'en')}<p class="mnote">The Hindi sample shows your name in a Hindi website at the ${esc(D.levels.basic.name)} level.</p></div>` : ''}
</div>
<div data-mhost></div>
</div>
<div class="mstage" data-mstage>
<div class="mbar">${seg('dev', 'Screen', [['phone', 'Phone', 'bi-phone'], ['tablet', 'Tablet', 'bi-tablet'], ['laptop', 'Laptop', 'bi-laptop']], 'laptop')}<div class="mcta"><a class="mbtn" data-mfull href="/" target="_blank"><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i> Open full screen</a><a class="mbtn mgold" data-get2 href="/pricing#quote" target="_blank" rel="noopener">I want this website <i class="bi bi-arrow-right" aria-hidden="true"></i></a><a class="mbtn mwa" data-getwa2 href="https://wa.me/919712188122" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask THV on WhatsApp</a></div></div>
<div class="mdev d-laptop" data-mdev><div class="mframe"><div class="mscreen" data-mscreen><iframe data-mframe title="Your personalised sample website"></iframe></div></div></div>
<p class="mcap"><span data-mwhat></span>. A sample design with a made-up business underneath. Your own website is designed for your business, so it can differ. <a href="/disclaimer">Disclaimer</a></p>
</div>
</div></div></section>`;

  const script = `<script>window.THV_STYLES=${JSON.stringify(STJ).replace(/</g, '\\u003c')}</script><script src="/assets/mine.js"></script><script>(()=>{const M=window.THVMine;if(!M)return;const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NAMES=${JSON.stringify(names).replace(/</g, '\\u003c')},STY=window.THV_STYLES,TIERS=${JSON.stringify(Object.fromEntries(tiers.map(t => [t, TI[t] ? TI[t].name : t]))).replace(/</g, '\\u003c')},APPROVED=${TI.approved ? 1 : 0},TX=${JSON.stringify(Object.fromEntries(tiers.map(t => [t, (TI[t] || {}).extra || {}])))},LU={basic:'essential',mid:'growth',enterprise:'enterprise'},LK={essential:'basic',growth:'mid'},DEV={phone:[390,844],tablet:[820,1180],laptop:[1440,900]};
const ind=$('[data-mind]'),fr=$('[data-mframe]'),dev=$('[data-mdev]'),scr=$('[data-mscreen]'),langw=$('[data-langw]');
const val=n=>(($$('input[name='+n+']').find(i=>i.checked))||{}).value,set=(n,v)=>$$('input[name='+n+']').forEach(i=>{i.checked=i.value===v});
const q=new URLSearchParams(location.search);let st0='${ST[0].key}';try{st0=localStorage.getItem('thvStyle')||st0}catch(e){}
if(NAMES[q.get('i')])ind.value=q.get('i');const l0=LK[q.get('l')]||q.get('l');if(LU[l0])set('lv',l0);const s0=q.get('s')||st0;if(STY[s0])set('st',s0);if(q.get('lang')==='hi')set('lang','hi');
const hi=()=>ind.value==='grocery'&&val('lang')==='hi';
const src=()=>hi()?'/hi/grocery':'/'+ind.value+'/'+LU[val('lv')];
function paint(){try{const w=fr.contentWindow;w.postMessage({thv:1,style:val('st')},location.origin);if(w.THVMine)w.THVMine.apply()}catch(e){}}
function fit(){const d=val('dev')||'laptop',[w,h]=DEV[d];dev.className='mdev d-'+d;dev.style.setProperty('--dw',w);dev.style.setProperty('--dh',h);const k=Math.min(1,scr.clientWidth/w)||1;dev.style.setProperty('--k',k)}
function load(){const u=src();if(fr.dataset.u!==u){fr.dataset.u=u;fr.classList.add('ld');fr.src=u+'?style='+val('st')}}
fr.addEventListener('load',()=>{fr.classList.remove('ld');paint()});
const FO={change:()=>sync(),done:()=>{if(innerWidth<980)$('[data-mstage]').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})},doc:()=>fr.contentDocument,share:()=>M.shareUrl(src(),val('st'))};let F=M.form($('[data-mhost]'),FO);
function sync(){$('[data-mfull]').href=src()+'?style='+val('st');if(langw)langw.hidden=ind.value!=='grocery';$('[data-seg=lv]').disabled=hi();load();paint();const lv=hi()?'basic':val('lv'),st=val('st');
 const L=M.getLinks(NAMES[ind.value]||'business',ind.value,lv,st);F.links(L);$('[data-get2]').href=L.quote;$('[data-getwa2]').href=L.wa;$('[data-mwhat]').textContent=(NAMES[ind.value]||'')+', '+({basic:'Essential',mid:'Growth',enterprise:'Enterprise'})[lv]+', '+(STY[st]?STY[st].name:st)+(hi()?', Hindi':'');const sn=$('[data-mstynote]');if(sn){const T=STY[st]||{};sn.textContent=(STY[st]?T.name+': '+T.note+'. ':'')+(T.tier==='standard'?TIERS.standard+', included in the plan price.':APPROVED&&TX[T.tier]&&TX[T.tier][LU[lv]]?TIERS[T.tier]+': + \u20b9'+TX[T.tier][LU[lv]].toLocaleString('en-IN')+' plus GST on the '+({basic:'Essential',mid:'Growth',enterprise:'Enterprise'})[lv]+' plan.':(TIERS[T.tier]||'')+'. Premium and Animated designs have a design charge, confirmed in your quotation.')}
 try{localStorage.setItem('thvStyle',st)}catch(e){}const u=new URL(location.href);u.search='';u.searchParams.set('i',ind.value);u.searchParams.set('l',LU[val('lv')]);u.searchParams.set('s',st);if(hi())u.searchParams.set('lang','hi');history.replaceState(null,'',u.pathname+u.search)}
// The finder that opened this tab answered with the logo and details: show them in the form and the preview.
addEventListener('thv:hand',()=>{F=M.form($('[data-mhost]'),FO);sync()});
ind.addEventListener('change',sync);$$('input[name=lv],input[name=st],input[name=lang]').forEach(i=>i.addEventListener('change',sync));
$$('input[name=dev]').forEach(i=>i.addEventListener('change',fit));
const full=$('[data-mfull]');full.addEventListener('click',()=>{full.href=src()+'?style='+val('st');M.hand(src())});
if('ResizeObserver' in window)new ResizeObserver(fit).observe(scr);addEventListener('resize',fit);
fit();sync()})()</script>`;

  return [{
    path: 'make-it-mine/index.html',
    html: shell.page({
      title: 'Make it mine: see a sample as your own website · The Harsmit Ventures',
      desc: 'Type your business name, add your logo and colours, and see THV sample websites as your own on a phone, tablet and laptop. Nothing leaves your browser.',
      body, css: ['mine.css'], robots: 'noindex,follow', script, canonical: D.site.replace(/\/$/, '') + '/make-it-mine'
    })
  }];
};
