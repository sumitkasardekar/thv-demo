// Three extras for the /websites finder (home page, src/hub.js), kept in their own file so the finder stays readable:
//   1. "Which style suits me?": a 3 question quiz that picks a main and an alternative style from D.styles
//   2. Before and after: a slider with the sample as it comes on the left and the visitor's logo, colours, font and name
//      on the right. It reads what the visitor set in "Make it yours" (sessionStorage, this browser only); nothing is uploaded.
//   3. Style videos: a short silent clip of the same sample in each style (made by scripts/style-videos.cjs into src/assets/sv)
// html() returns the two sections, js() the script that runs inside the finder's script block (it uses its helpers:
// $, $$, HD, STY, M, sty, lvl, cur, raw, getLogo, setSty, smooth, fmt, isU, PK).
const fs = require('fs'), path = require('path');

module.exports = function appeal({ D, esc, list, ready }) {
  const STYS = D.styles, TIERS = D.styleTiers;
  const svDir = path.join(__dirname, 'assets', 'sv');
  const vids = STYS.filter(s => ['webm', 'mp4', 'webp'].every(x => fs.existsSync(path.join(svDir, s.key + '.' + x))));
  const tierShort = { standard: 'Standard', premium: 'Premium', signature: 'Animated' };

  // ---------- the quiz: answers give points to styles; the two highest win (ties go to the order in D.styles) ----------
  const Q = [
    { k: 'feel', q: 'What feel do you want for your business?', a: [
      ['formal', 'Trusted and formal', 'Like a law firm, a hospital or a factory', 'bi-shield-check', 'a trusted, formal feel'],
      ['warm', 'Warm and friendly', 'Like a family shop or a neighbourhood clinic', 'bi-emoji-smile', 'a warm, friendly feel'],
      ['luxury', 'Luxury and refined', 'Like a jeweller or a boutique hotel', 'bi-gem', 'a luxury, refined feel'],
      ['bold', 'Bold and modern', 'Confident, stands out, a little daring', 'bi-lightning-charge', 'a bold, modern feel'],
      ['tech', 'Techy', 'Like an app, a software firm or a startup', 'bi-cpu', 'a techy feel']] },
    { k: 'move', q: 'How much movement do you like on a website?', a: [
      ['calm', 'Calm', 'Still and quiet, nothing moves', 'bi-pause-circle', ' with a calm, still page'],
      ['some', 'A little', 'Soft touches as you scroll', 'bi-wind', ' with a little movement'],
      ['lots', 'Lots', 'A moving hero and effects as you scroll', 'bi-magic', ' with lots of movement']] },
    { k: 'who', q: 'Who are most of your customers?', a: [
      ['local', 'Families and locals', 'People nearby who walk in or call', 'bi-people', 'for families and locals'],
      ['b2b', 'Businesses', 'Companies, buyers and dealers', 'bi-briefcase', 'for businesses'],
      ['premium', 'Premium buyers', 'People who pay more for quality', 'bi-star', 'for premium buyers'],
      ['young', 'Young people online', 'They find you on their phone and social media', 'bi-phone', 'for young people online']] }
  ];
  const W = {
    formal: { corporate: 3, classic: 2, minimal: 1 }, warm: { warm: 3, modern: 2, classic: 1 }, luxury: { elegant: 3, editorial: 2, bold: 1 },
    bold: { bold: 3, modern: 2, editorial: 1, motion: 1 }, tech: { tech: 3, motion: 2, minimal: 1 },
    calm: { minimal: 2, classic: 1, corporate: 1, elegant: 1, warm: 1, motion: -3, tech: -1 }, some: { modern: 1, editorial: 1, bold: 1, elegant: 1, warm: 1 },
    lots: { motion: 3, tech: 2, bold: 1, minimal: -1, corporate: -1 },
    local: { warm: 2, classic: 2, modern: 1 }, b2b: { corporate: 2, minimal: 1, tech: 1, classic: 1 }, premium: { elegant: 2, editorial: 1, bold: 1 },
    young: { modern: 2, motion: 1, tech: 1, bold: 1 }
  };
  const PHR = Object.fromEntries(Q.flatMap(q => q.a.map(a => [a[0], a[4]])));

  const quizStep = (q, i) => `<div class="sqq" data-qs="${i}" role="group" aria-labelledby="sqh${i}"${i ? ' hidden' : ''}><h3 id="sqh${i}" tabindex="-1">${esc(q.q)}</h3><div class="sqo">${q.a.map(a => `<button type="button" data-qa="${a[0]}" aria-pressed="false"><i class="bi ${a[3]}" aria-hidden="true"></i><b>${esc(a[1])}</b><small>${esc(a[2])}</small></button>`).join('')}</div></div>`;

  const svCard = s => `<li class="svc" data-svk="${s.key}"><div class="svv"><video muted playsinline loop preload="none" data-poster="/assets/sv/${s.key}.webp" width="960" height="540" aria-label="${esc(s.name)} style: a short clip of a sample clinic website scrolling, no sound"><source data-src="/assets/sv/${s.key}.webm" type="video/webm"><source data-src="/assets/sv/${s.key}.mp4" type="video/mp4"></video><button type="button" class="svp" data-svplay aria-pressed="false" aria-label="Play the ${esc(s.name)} style clip"><i class="bi bi-play-fill" aria-hidden="true"></i></button></div>
<div class="svt"><p><b>${esc(s.name)}</b><span class="svtier t-${s.tier}">${tierShort[s.tier] || esc(s.tier)}</span></p><small>${esc(s.note)}</small></div><button type="button" class="hb line svuse" data-use="${s.key}" aria-pressed="false">Use this style</button></li>`;

  const html = () => `<section class="ba" id="before-after" aria-labelledby="ba-h"><div class="w">
<div class="madeh"><p class="kick2">Before and after</p><h2 id="ba-h">The same sample, with your brand on it</h2><p class="lead">Drag the handle. On the left, the sample as it comes. On the right, with your logo, colours, font and name. It all stays in this browser; nothing is uploaded.</p></div>
<div class="bae" data-baempty><span class="baei" aria-hidden="true"><i class="bi bi-brush"></i></span><div><p><b>Add your brand to see it here.</b> Type your business name, or add your logo, colours or font in <b>Make it yours</b> above.</p><button type="button" class="hb pri" data-baopen><i class="bi bi-brush" aria-hidden="true"></i> Add my brand</button></div></div>
<div class="bax" data-ba hidden>
<div class="bas" data-bastage><div class="bap" data-bab aria-hidden="true"></div><div class="bap baa" data-baa aria-hidden="true"></div>
<span class="bal bal1" aria-hidden="true">As it comes</span><span class="bal bal2" aria-hidden="true">With your brand</span>
<div class="bah" data-bah role="slider" tabindex="0" aria-label="Before and after: move left to see more of your brand, right to see more of the sample" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Half sample, half your brand"><span><i class="bi bi-chevron-left" aria-hidden="true"></i><i class="bi bi-chevron-right" aria-hidden="true"></i></span></div></div>
<p class="bacap" data-bacap>Sample: <span data-baind></span>. Your website is designed for you and can differ.</p>
</div>
</div></section>
<section class="sty" id="style-quiz" aria-labelledby="sty-h"><div class="w">
<div class="madeh"><p class="kick2">Which style suits me?</p><h2 id="sty-h">Find your design style in 3 quick questions</h2><p class="lead">Every style comes at every level. Standard styles are in the plan price; Premium and Animated styles add a design charge.</p></div>
<div class="sqz" data-quiz>
<div class="sqtop"><p class="sqn" data-qn>Question 1 of 3</p><div class="sqbar" aria-hidden="true"><span data-qbar></span></div><button type="button" class="sqback" data-qback hidden><i class="bi bi-arrow-left" aria-hidden="true"></i> Back</button></div>
${Q.map(quizStep).join('\n')}
<div class="sqr" data-qres hidden><h3 tabindex="-1" data-qrh>Your style</h3><p class="sqwhy" data-qwhy></p><div class="sqcards" data-qcards></div><p class="sqdone" data-qdone role="status"></p><button type="button" class="hb line" data-qagain><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Start again</button></div>
</div>
${vids.length ? `<div class="svs" id="watch-styles"><div class="svh"><h3>Watch the ${vids.length} styles</h3><p>The same sample clinic website in each style, about 12 seconds each, no sound. Tap a clip to play it.</p></div>
<ul class="svl" data-svl>${vids.map(svCard).join('')}</ul></div>` : ''}
</div></section>`;

  // sample look per industry for the "before" side: brand, tagline, colours, font, button text, icon, has a photo
  const BA = Object.fromEntries(list.map(x => { const I = ready[x.slug]; return [x.slug, [I.brand, I.tagline || '', I.p || '#0B1F3A', I.a || I.p || '#C89930', I.font || 'Inter', (I.cta || 'Contact us').slice(0, 28), I.icon || 'bi-shop', fs.existsSync(path.join(__dirname, 'ph', x.slug, '1-s.webp')) ? 1 : 0]]; }));
  const HJ = o => JSON.stringify(o).replace(/</g, '\\u003c');
  const QJ = { q: Q.map(q => ({ k: q.k, a: q.a.map(a => a[0]) })), w: W, p: PHR };

  const js = () => `
// ---------- Which style suits me? (src/finder-appeal.js) ----------
const QZ=${HJ(QJ)},BA=${HJ(BA)};
function tierLine(k){const S=STY[k]||{},T=HD.tiers[S.tier]||{};if(S.tier==='standard'||!T.x)return (T.name||'Standard design')+': included in the plan price.';
 const X=isU()?T.u[PK[lvl.value]]:T.x[PK[lvl.value]];return HD.approved&&X?T.name+': + '+fmt(X)+' on '+HD.lvn[lvl.value]+'.':T.name+': design charge confirmed in your quotation.'}
(function(){const qz=$('[data-quiz]');if(!qz)return;const steps=[...qz.querySelectorAll('[data-qs]')],res=qz.querySelector('[data-qres]'),back=qz.querySelector('[data-qback]'),ans=[];
 const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
 function go(i){steps.forEach((s,k)=>s.hidden=k!==i);res.hidden=i<steps.length;back.hidden=i===0||i>=steps.length;
  qz.querySelector('[data-qn]').textContent=i<steps.length?'Question '+(i+1)+' of '+steps.length:'Your result';qz.querySelector('[data-qbar]').style.width=(Math.min(i,steps.length)/steps.length*100)+'%';
  steps.forEach((s,k)=>s.querySelectorAll('[data-qa]').forEach(b=>b.setAttribute('aria-pressed',String(ans[k]===b.dataset.qa))))}
 function card(k,main){const S=STY[k]||{},v=$('.svc[data-svk="'+k+'"] .svv'),c=document.createElement('article');c.className='sqc'+(main?' main':'');
  c.innerHTML='<p class="sqtag">'+(main?'Best match':'Also a good fit')+'</p>'+'<div class="sqcv"></div><h4></h4><p class="sqnote"></p><p class="sqtier"></p><button type="button" class="hb '+(main?'gold':'line')+'" data-use="'+k+'"><i class="bi bi-check2-circle" aria-hidden="true"></i> Use '+S.name+' in the preview</button>';
  c.querySelector('h4').textContent=S.name;c.querySelector('.sqnote').textContent=S.note;c.querySelector('.sqtier').textContent=tierLine(k);c.querySelector('.sqtier').dataset.tierk=k;
  const cv=c.querySelector('.sqcv');if(v){const n=v.cloneNode(true);cv.append(n);svWire(n)}else cv.remove();return c}
 function result(){const sc={};Object.keys(STY).forEach(k=>sc[k]=0);ans.forEach(a=>Object.entries(QZ.w[a]||{}).forEach(([k,v])=>{if(k in sc)sc[k]+=v}));
  const order=Object.keys(STY).sort((a,b)=>sc[b]-sc[a]),m=order[0],alt=order[1],S=STY[m],A=STY[alt];
  qz.querySelector('[data-qrh]').textContent='Your style: '+S.name;
  qz.querySelector('[data-qwhy]').textContent='You want '+QZ.p[ans[0]]+QZ.p[ans[1]]+' '+QZ.p[ans[2]]+', so we suggest '+S.name+' ('+lc(S.note)+'). '+A.name+' is also a good fit ('+lc(A.note)+').';
  const cs=qz.querySelector('[data-qcards]');cs.replaceChildren(card(m,1),card(alt,0));qz.querySelector('[data-qdone]').textContent='';go(steps.length);qz.querySelector('[data-qrh]').focus({preventScroll:true})
  // the best match's clip plays once the result shows, unless the visitor prefers less motion or saves data
  const v=cs.querySelector('.sqc.main video');if(v&&!RM()&&!(navigator.connection&&navigator.connection.saveData))svPlay(v)}
 steps.forEach((s,i)=>s.querySelectorAll('[data-qa]').forEach(b=>b.addEventListener('click',()=>{ans[i]=b.dataset.qa;ans.length=i+1;if(i+1<steps.length){go(i+1);steps[i+1].querySelector('h3').focus({preventScroll:true})}else result()})));
 back.addEventListener('click',()=>{const i=steps.findIndex(s=>!s.hidden);if(i>0){go(i-1);steps[i-1].querySelector('h3').focus({preventScroll:true})}});
 qz.querySelector('[data-qagain]').addEventListener('click',()=>{ans.length=0;go(0);steps[0].querySelector('h3').focus({preventScroll:true})});
 window.thvQuizTier=()=>qz.querySelectorAll('[data-tierk]').forEach(p=>p.textContent=tierLine(p.dataset.tierk));
 go(0)})();
// "Use this style" (quiz result and the clips): puts the style on the finder preview, no reload
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-use]');if(!b||!STY[b.dataset.use])return;setSty(b.dataset.use);
 const d=$('[data-qdone]');if(d&&b.closest('[data-quiz]'))d.textContent=STY[b.dataset.use].name+' is on in the preview at the top of the page.';
 const st=$('.stage');if(st&&b.closest('[data-quiz]')){const r=st.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight)st.scrollIntoView({behavior:smooth(),block:'center'})}});
function styOn(){const v=sty.value;$$('[data-use]').forEach(b=>{if(b.classList.contains('svuse')){b.setAttribute('aria-pressed',String(b.dataset.use===v));b.textContent=b.dataset.use===v?'In the preview':'Use this style'}});$$('.svc').forEach(c=>c.classList.toggle('on',c.dataset.svk===v));if(window.thvQuizTier)thvQuizTier()}
// ---------- Style clips: poster when near, sources only when played, never autoplay with reduced motion ----------
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const svNear='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){svNear.unobserve(e.target);e.target.poster=e.target.dataset.poster}}),{rootMargin:'300px'}):null;
function svPause(v){v.pause();const b=v.parentNode.querySelector('[data-svplay]');if(b){b.setAttribute('aria-pressed','false');b.innerHTML='<i class="bi bi-play-fill" aria-hidden="true"></i>';b.setAttribute('aria-label',b.getAttribute('aria-label').replace(/^Pause/,'Play'))}}
function svPlay(v){$$('video[data-poster]').forEach(o=>{if(o!==v&&!o.paused)svPause(o)});if(!v.dataset.ld){v.querySelectorAll('source').forEach(s=>s.src=s.dataset.src);v.dataset.ld=1;v.load()}
 const p=v.play();if(p&&p.catch)p.catch(()=>{});const b=v.parentNode.querySelector('[data-svplay]');if(b){b.setAttribute('aria-pressed','true');b.innerHTML='<i class="bi bi-pause-fill" aria-hidden="true"></i>';b.setAttribute('aria-label',b.getAttribute('aria-label').replace(/^Play/,'Pause'))}}
function svWire(box){const v=box.querySelector('video'),b=box.querySelector('[data-svplay]');if(!v||!b)return;if(svNear)svNear.observe(v);else v.poster=v.dataset.poster;
 b.addEventListener('click',()=>v.paused?svPlay(v):svPause(v));v.addEventListener('ended',()=>svPause(v))}
$$('.svl .svv').forEach(svWire);
// ---------- Before and after: the sample's own look on the left, the visitor's on the right ----------
function baFont(f,id){if(!f)return;const href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+':wght@500;700;800&display=swap';let l=document.getElementById(id);if(!l){l=document.createElement('link');l.id=id;l.rel='stylesheet';document.head.append(l)}if(l.href!==href)l.href=href}
function baMock(box,o){box.style.setProperty('--bp',o.p);box.style.setProperty('--ba',o.a);box.style.setProperty('--bhf',"'"+o.hf+"',system-ui,sans-serif");box.style.setProperty('--bbf',"'"+o.bf+"',system-ui,sans-serif");
 box.innerHTML='<div class="bam"><div class="bamn"><span class="bamlogo"></span><b class="bamb"></b><span class="bamnav"><i>Home</i><i>About</i><i>Services</i><i>Contact</i></span><span class="bamcta"></span></div><div class="bamh"><div class="bamt"><span class="bamhl"></span><small></small><h3></h3><p></p><span class="bamr"><span class="bambtn"></span><span class="bambtn2">WhatsApp us</span></span></div></div><div class="bamc"><i></i><i></i><i></i></div></div>';
 const q=s=>box.querySelector(s),lg=q('.bamlogo');if(o.logo){const i=new Image();i.alt='';i.src=o.logo;lg.classList.add('img');lg.append(i)}else lg.innerHTML='<i class="bi '+o.icon+'"></i>';
 const hl=q('.bamhl');if(o.logo){const i=new Image();i.alt='';i.src=o.logo;hl.append(i)}else hl.innerHTML='<i class="bi '+o.icon+'"></i>';
 q('.bamb').textContent=o.name;q('h3').textContent=o.name;q('.bamt small').textContent='Welcome to';q('.bamt p').textContent=o.tag;q('.bambtn').textContent=o.cta;q('.bamcta').textContent=o.cta;
 if(o.photo)q('.bamh').style.backgroundImage='linear-gradient(rgba(8,14,26,.62),rgba(8,14,26,.62)),url("'+o.photo+'")'}
let baX=50;
function baSet(x){baX=Math.max(0,Math.min(100,x));const s=$('[data-bastage]'),h=$('[data-bah]');if(!s)return;s.style.setProperty('--x',baX+'%');h.setAttribute('aria-valuenow',String(Math.round(baX)));
 h.setAttribute('aria-valuetext',baX<=2?'All your brand':baX>=98?'All sample':Math.round(100-baX)+' percent your brand')}
function baDraw(){const box=$('[data-ba]');if(!box)return;const m=raw(),L=getLogo(),F=M&&M.FONTS[m.font],has=!!(m.name||m.color||F||L);$('[data-baempty]').hidden=has;box.hidden=!has;if(!has)return;
 const b=BA[cur];if(!b)return;const photo=b[7]?SB+'/ph/'+cur+'/1-s.webp':'';baFont(b[4],'baF1');if(F){baFont(F[1],'baF2');if(F[2]!==F[1])baFont(F[2],'baF3')}
 const P=m.color&&M?M.palette(m.color,m.color2||''):null;
 baMock($('[data-bab]'),{name:b[0],tag:b[1],p:b[2],a:b[3],hf:b[4],bf:b[4],cta:b[5],icon:b[6],photo,logo:''});
 baMock($('[data-baa]'),{name:m.name||b[0],tag:b[1],p:P?P.p:b[2],a:P?P.a:b[3],hf:F?F[1]:b[4],bf:F?F[2]:b[4],cta:b[5],icon:b[6],photo,logo:L});
 const o=ind.options[ind.selectedIndex];$('[data-baind]').textContent=(o?o.textContent:'')+', '+b[0]+' (a made-up business)';baFit()}
function baFit(){const s=$('[data-bastage]');if(!s||!s.clientWidth)return;const sm=s.clientWidth<600;if(s.classList.contains('sm')!==sm)s.classList.toggle('sm',sm);$$('[data-bab],[data-baa]').forEach(p=>p.style.setProperty('--k',s.clientWidth/(sm?640:960)))}
(function(){const s=$('[data-bastage]'),h=$('[data-bah]');if(!s)return;let drag=false;
 const at=e=>{const r=s.getBoundingClientRect();baSet((e.clientX-r.left)/r.width*100)};
 s.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=true;s.setPointerCapture(e.pointerId);at(e);h.focus({preventScroll:true})});
 s.addEventListener('pointermove',e=>{if(drag)at(e)});['pointerup','pointercancel'].forEach(t=>s.addEventListener(t,()=>drag=false));
 h.addEventListener('keydown',e=>{const k={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,PageDown:-20,PageUp:20}[e.key];if(k!=null){baSet(baX+k);e.preventDefault()}else if(e.key==='Home'){baSet(0);e.preventDefault()}else if(e.key==='End'){baSet(100);e.preventDefault()}});
 if('ResizeObserver' in window)new ResizeObserver(baFit).observe(s);baSet(50);
 const op=$('[data-baopen]');if(op)op.addEventListener('click',()=>{const d=$('[data-my]'),n=$('[data-myname]');if(d&&!d.hidden){d.open=true;d.scrollIntoView({behavior:smooth(),block:'center'});d.querySelector('summary').focus({preventScroll:true})}else if(n){n.scrollIntoView({behavior:smooth(),block:'center'});n.focus({preventScroll:true})}})})();
baDraw();styOn();
`;
  return { html, js, count: vids.length };
};
