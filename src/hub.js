// Main page of the sample-websites site: finder, samples, fixed-price plans, quote builder with priced add-ons.
module.exports = function hubPage(ctx, ready) {
  const { D, esc, waLink, LV, STY, LEGAL, thumb } = ctx;
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const groups = [...new Set(D.industries.map(i => i.group))];
  const list = D.industries.filter(x => ready[x.slug]);
  const first = ready.appliances ? 'appliances' : list[0].slug;
  const styleNote = { classic: 'Light and simple', modern: 'Clean with colour bands', bold: 'Dark and premium' };
  const planFor = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
  const defaultPlan = 'starterplus';

  // Add-on price label; host and amc depend on the plan, so they get data-* and JS keeps them in step.
  const addonPrice = a => {
    const [k, , , , price, unit, o = {}] = a;
    if (price === 'plan') return `<span data-planprice="${k}">${inr(P[defaultPlan][k])}</span> ${unit}`;
    return `${o.from ? 'from ' : ''}${inr(price)} ${o.setup ? 'setup' : unit}`;
  };

  const panels = list.map(x => {
    const I = ready[x.slug];
    return `<section class="panel" id="${x.slug}" data-name="${esc(x.name)}" data-group="${esc(x.group)}"${x.slug === first ? '' : ' hidden'}>
<div class="ph"><div><p class="eyb"><i class="bi ${I.icon}"></i>${esc(x.group)}</p><h2>${esc(x.name)}</h2><p>Sample brand: <b>${esc(I.brand)}</b>, ${esc(I.city)}. Open any level and click around like a real website.</p></div></div>
<div class="lvgrid">${LV.map(l => { const L = D.levels[l], pl = P[planFor[l]]; return `<article class="lv" data-lv="${l}"><div class="shot"><div class="tb3"><i></i><i></i><i></i><span>${esc(I.short.toLowerCase().replace(/[^a-z]/g, ''))}.in</span></div><div class="vp" data-w="1280" data-h="800" data-src="${x.slug}/${l}/index.html"></div></div><div class="lvb"><p class="tag">Your pick</p><h3>${L.name}</h3><p class="pr">${inr(pl.price)} <small>+ GST</small></p><p class="excl sm">Hosting, domain and add-ons extra</p><p class="pg">${L.pages}</p><p>${L.blurb}</p><ul>${L.features.map(f => `<li><i class="bi bi-check2"></i>${f}</li>`).join('')}</ul>${l === 'basic' ? '<p class="mini"><i class="bi bi-info-circle"></i> Starter plans from ₹4,999 use this design with fewer pages.</p>' : ''}
<div class="lvbtn"><a class="hb pri" data-open="${l}" href="${x.slug}/${l}/index.html">Open live sample <i class="bi bi-box-arrow-up-right"></i></a><button type="button" class="hb ghost" data-plan="${planFor[l]}">Choose ${L.name}</button></div></div></article>`; }).join('')}</div></section>`;
  }).join('');

  const opts = groups.map(g => `<optgroup label="${esc(g)}">${list.filter(i => i.group === g).map(i => `<option value="${i.slug}"${i.slug === first ? ' selected' : ''}>${esc(i.name)}</option>`).join('')}</optgroup>`).join('');

  const planCard = p => `<article class="plan${p.tag ? ' hot' : ''}">${p.tag ? `<p class="ptag">${p.tag}</p>` : ''}<h3>${p.name}</h3><p class="best">${esc(p.best)}</p>
<p class="amt">${inr(p.price)}<small> + GST</small></p><p class="gst">${inr(Math.round(p.price * 1.18))} with 18% GST</p><p class="excl"><i class="bi bi-info-circle"></i> Does not include hosting, domain, business email or other add-ons.</p>
<ul class="meta"><li><i class="bi bi-files"></i>${p.pages}</li><li><i class="bi bi-calendar3"></i>${p.days}</li></ul>
<ul class="feat">${p.features.map(f => `<li><i class="bi bi-check2"></i>${esc(f)}</li>`).join('')}</ul>
<div class="pbtn"><button type="button" class="hb ${p.tag ? 'gold' : 'pri'}" data-plan="${p.key}">Choose ${p.name}</button><a class="hb line" data-sample="${p.sample}" href="#samples">See the design</a></div></article>`;

  const planRadio = p => `<label><input type="radio" name="plan" value="${p.key}"${p.key === defaultPlan ? ' checked' : ''}><span><b>${p.name}</b><small>${p.pages}</small><em>${inr(p.price)}</em></span></label>`;
  const addonRow = a => {
    const [k, ic, n, d, , unit, o = {}] = a;
    return `<label class="ad" data-ad="${k}"${o.min ? ` data-min="${o.min}"` : ''}><input type="checkbox" value="${k}" data-add="${esc(n)}"><i class="bi ${ic}" aria-hidden="true"></i><span><b>${n}</b><small>${esc(d)}</small><em class="ap">${addonPrice(a)}</em>${unit === 'per page' ? `<span class="qty">Pages <input type="number" min="1" max="60" value="1" inputmode="numeric" data-qty aria-label="Number of pages for ${esc(n)}"></span>` : ''}${o.min ? `<span class="need">From ${P[o.min].name} plan</span>` : ''}</span></label>`;
  };

  // Client-side price data: only what the estimate needs.
  const PJS = JSON.stringify(Object.fromEntries(D.plans.map(p => [p.key, { n: p.name, price: p.price, host: p.host, amc: p.amc, i: D.plans.indexOf(p) }])));
  const AJS = JSON.stringify(Object.fromEntries(D.addons.map(([k, , n, , price, unit, o = {}]) => [k, { n, price, unit, from: !!o.from, setup: !!o.setup, min: o.min || '' }])));

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sample Websites and Prices · The Harsmit Ventures</title>
<meta name="description" content="See working sample websites for ${list.length} industries and fixed website prices from ₹4,999 plus GST. Add a payment gateway, domain, hosting, Google Business Profile and more.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
<link rel="stylesheet" href="assets/hub.css"></head><body>
<header class="hh"><div class="w hhr"><img src="assets/thv-logo.webp" alt="The Harsmit Ventures: One Hub, Finance. Tech. AI." width="115" height="60"><nav class="hnav" aria-label="Page sections"><a href="#samples">Samples</a><a href="#pricing">Prices</a><a href="#quote">Add-ons and quote</a></nav><a class="hb pri" href="${waLink('Hi THV, I want a website for my business.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Talk to us</a></div></header>
<section class="intro"><div class="w ig"><div><p class="kick">${list.length} industries · 3 design styles · from ₹4,999</p><h1>See the website your business could have</h1><p>Choose your industry, a design style and a level. Open the sample and click around like a real website. Prices are fixed and shown upfront, from ${inr(small[0].price)} plus GST.</p></div>
<form class="finder" data-finder aria-label="Find a sample website">
<label class="fd"><span>Category</span><select data-cat><option value="">All categories</option>${groups.map(g => `<option>${esc(g)}</option>`).join('')}</select></label>
<label class="fd"><span>Industry</span><select data-ind>${opts}</select></label>
<label class="fd"><span>Design style</span><select data-sty>${STY.map(([k, n]) => `<option value="${k}">${n} (${styleNote[k]})</option>`).join('')}</select></label>
<label class="fd"><span>Level</span><select data-lvl>${LV.map(l => `<option value="${l}"${l === 'mid' ? ' selected' : ''}>${D.levels[l].name} (${D.levels[l].pages.toLowerCase()})</option>`).join('')}</select></label>
<div class="fbtn"><a class="hb gold" data-go href="#">Open live sample <i class="bi bi-arrow-right"></i></a><a class="hb line" href="#pricing">See prices</a></div>
</form></div>
<div class="w stage" aria-hidden="true"><div class="laptop"><div class="lbar"><i></i><i></i><i></i><span data-url></span></div><div class="vp" data-w="1440" data-h="900" data-hero></div></div><div class="lbase"></div>
<div class="phone"><div class="vp" data-w="390" data-h="844" data-hero></div></div>
<p class="fl f1"><i class="bi bi-tag-fill"></i> Fixed price from ${inr(small[0].price)}</p><p class="fl f2"><i class="bi bi-lightning-charge-fill"></i> Starter plans live in 7 days</p><p class="fl f3"><i class="bi bi-phone-fill"></i> Works on every phone</p></div>
<p class="w stagecap">Live preview of the sample you picked above. Change the industry, style or level and it updates.</p>
</section>
<div class="marq" aria-label="Industries with sample websites"><div>${[...list, ...list].map(x => `<span><i class="bi ${ready[x.slug].icon}"></i>${esc(x.name)}</span>`).join('')}</div></div>
<div class="w" id="samples">${panels}</div>
<section class="pricing" id="pricing"><div class="w">
<div class="ptop"><div><h2>Simple, fixed prices</h2><p class="lead">The price you see is the price you pay. No hidden charges and no bargaining: every customer pays the same. Add-ons are optional.</p></div><p class="exclbar"><i class="bi bi-exclamation-circle"></i><span><b>Plan prices cover design and build only.</b> Hosting, domain, business email, payment gateway and other add-ons are not included and are charged separately. See them below.</span></p></div>
<div class="pgrp"><div class="pgh"><h3>Small business plans</h3><p>For cafés, restaurants, salons, shops and local services getting online, many for the first time.</p></div><div class="pgrid">${small.map(planCard).join('')}</div></div>
<div class="pgrp"><div class="pgh"><h3>Business plans</h3><p>For established firms, factories, hospitals, schools and brands that need more pages and a custom design.</p></div><div class="pgrid">${big.map(planCard).join('')}</div></div>
<div class="howpay"><h3><i class="bi bi-shield-check"></i> How payment works</h3><ul>${D.terms.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
</div></section>
<section class="quote" id="quote"><div class="w qg">
<div><h2>Add-ons and your quote</h2><p class="lead">Pick a plan and anything you want added. You will see the total, with GST, as you go. Send it to us and we confirm in writing within 2 working hours.</p>
<fieldset class="qplan"><legend>Your plan</legend><p class="qgl">Small business</p><div class="qpl">${small.map(planRadio).join('')}</div><p class="qgl">Business</p><div class="qpl">${big.map(planRadio).join('')}</div></fieldset>
<fieldset class="adds"><legend>Add-ons (optional, prices plus GST)</legend>${D.addons.map(addonRow).join('')}</fieldset>
<form class="qf" id="details" data-qform novalidate><fieldset><legend>Your details</legend><div class="qfg">
<label class="fd"><span>Your name *</span><input name="name" autocomplete="name" required maxlength="80"></label>
<label class="fd"><span>Business name *</span><input name="business" autocomplete="organization" required maxlength="120"></label>
<label class="fd"><span>Mobile number *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="10-digit mobile"></label>
<label class="fd"><span>Email *</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>
<label class="fd"><span>City *</span><input name="city" autocomplete="address-level2" required maxlength="60"></label>
<label class="fd"><span>Do you have a website now?</span><select name="current"><option>No, this will be our first</option><option>Yes, we want a new one</option><option>Yes, we want to improve it</option></select></label>
<label class="fd"><span>Do you own a domain name?</span><select name="domainOwned"><option>Not sure</option><option>Yes, we already have one</option><option>No, we need one</option></select></label>
<label class="fd"><span>Best time to call</span><select name="callTime"><option>Any time</option><option>Morning (10 am to 1 pm)</option><option>Afternoon (1 pm to 5 pm)</option><option>Evening (5 pm to 8 pm)</option></select></label>
<label class="fd full"><span>Anything else we should know?</span><textarea name="notes" rows="4" maxlength="1500" placeholder="Pages you need, websites you like, a deadline..."></textarea></label>
<label class="hp" aria-hidden="true">Leave this empty<input name="company_site" tabindex="-1" autocomplete="off"></label>
</div></fieldset>
<div class="consent"><p class="cnote"><b>How we use your details:</b> ${esc(D.legal.entity)} will use your name, business name, mobile number, email, city and the choices above only to contact you and prepare your quote. They are emailed to our team through our service providers (our website host and Resend). We keep them for up to 12 months from our last contact unless you become a client. You can access, correct or delete them, or withdraw consent, at any time by writing to <a href="mailto:${esc(D.legal.grievanceEmail)}">${esc(D.legal.grievanceEmail)}</a>. You can also complain to the Data Protection Board of India. Read the full <a href="privacy.html" target="_blank" rel="noopener">Privacy Notice</a>.</p>
<label class="ck"><input type="checkbox" name="consent" value="yes" required><span>I agree that THV may use my details to contact me about this quote, as explained above. *</span></label>
<label class="ck"><input type="checkbox" name="marketing" value="yes"><span>Also send me occasional offers and updates from THV by email or WhatsApp. (Optional)</span></label>
<p class="small">By sending this form you also accept our <a href="terms.html" target="_blank" rel="noopener">Terms of Use</a>.</p></div>
<p class="qerr" data-qerr role="alert" hidden></p>
<button class="hb pri qbtn" type="submit" data-qsubmit>Send my quote request <i class="bi bi-send"></i></button>
<p class="small">We reply within 2 working hours on working days. No payment or commitment at this stage.</p>
<div class="qok" data-qok tabindex="-1" hidden><i class="bi bi-check-circle-fill" aria-hidden="true"></i><div><h3>Thank you, we have your request</h3><p>We have sent a copy to your email. Someone from The Harsmit Ventures will call you within 2 working hours on working days.</p></div></div>
</form></div>
<aside class="sum" aria-live="polite"><h3>Your estimate</h3><dl><dt>Industry</dt><dd data-s-ind></dd><dt>Design style</dt><dd data-s-sty></dd></dl>
<table class="est"><tbody data-est></tbody></table>
<p class="small" data-estnote></p>
<a class="hb pri" href="#details" style="width:100%">Add your details <i class="bi bi-arrow-down"></i></a></aside>
</div></section>
${LEGAL.footer()}
<script>{
const API='/api/quote',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PL=${PJS},AD=${AJS},LVP=${JSON.stringify(planFor)};
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const cat=$('[data-cat]'),ind=$('[data-ind]'),sty=$('[data-sty]'),lvl=$('[data-lvl]'),go=$('[data-go]');
const all=$$('[data-ind] option').map(o=>({v:o.value,t:o.textContent,g:o.parentNode.label}));
let cur=ind.value,plan='${defaultPlan}',lines=[];
const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
function fill(){const g=cat.value,keep=cur;ind.innerHTML='';const gs=[...new Set(all.map(a=>a.g))].filter(x=>!g||x===g);gs.forEach(x=>{const og=document.createElement('optgroup');og.label=x;all.filter(a=>a.g===x).forEach(a=>og.append(new Option(a.t,a.v)));ind.append(og)});if([...ind.options].some(o=>o.value===keep))ind.value=keep;else{ind.selectedIndex=0;show(ind.value)}}
function show(s,scroll){cur=s;ind.value=s;$$('.panel').forEach(p=>p.hidden=p.id!==s);sync();if(scroll)$('#samples').scrollIntoView({behavior:smooth()})}
function setPlan(k){plan=k;$$('input[name=plan]').forEach(r=>r.checked=r.value===k);
 $$('[data-planprice]').forEach(s=>s.textContent=inr(PL[k][s.dataset.planprice]));
 $$('[data-ad][data-min]').forEach(l=>{const ok=PL[k].i>=PL[l.dataset.min].i,c=l.querySelector('input[type=checkbox]');c.disabled=!ok;if(!ok)c.checked=false;l.classList.toggle('off',!ok)});
 sync()}
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
function fit(b){b.style.setProperty('--k',b.clientWidth/+b.dataset.w)}
function paint(f){try{const r=f.contentDocument.documentElement;r.dataset.style=sty.value;r.classList.add('framed')}catch(e){}}
function frame(b,src){let f=b.querySelector('iframe');if(!f){f=document.createElement('iframe');f.tabIndex=-1;f.title='';f.setAttribute('aria-hidden','true');f.style.width=b.dataset.w+'px';f.style.height=b.dataset.h+'px';f.addEventListener('load',()=>paint(f));b.append(f);ro.observe(b)}if(f.dataset.src!==src){f.dataset.src=src;f.src=src}fit(b)}
function frames(p,l){const src=cur+'/'+l+'/index.html';$$('[data-hero]').forEach(b=>frame(b,src));const u=$('[data-url]');if(u)u.textContent=p.querySelector('.shot span').textContent;p.querySelectorAll('.vp[data-src]').forEach(b=>frame(b,b.dataset.src))}
function sync(){const p=document.getElementById(cur),l=lvl.value;frames(p,l);
 p.querySelectorAll('.lv').forEach(c=>c.classList.toggle('on',c.dataset.lv===l));
 go.href=p.querySelector('[data-open="'+l+'"]').getAttribute('href');
 $('[data-s-ind]').textContent=p.dataset.name;$('[data-s-sty]').textContent=sty.options[sty.selectedIndex].text.replace(/ \\(.*/,'');
 const P=PL[plan];let once=P.price,year=0,from=false,setup=false;lines=[[P.n+' plan',P.price,'']];
 $$('[data-add]:checked').forEach(c=>{const k=c.value,a=AD[k],q=Math.max(1,Math.min(60,parseInt(c.closest('[data-ad]').querySelector('[data-qty]')?.value||'1',10)||1));
  const unit=a.price==='plan'?P[k]:a.price,amt=a.unit==='per page'?unit*q:unit;
  if(a.unit==='per year')year+=amt;else once+=amt;if(a.from)from=true;if(a.setup)setup=true;
  lines.push([a.n+(a.unit==='per page'?' ('+q+(q>1?' pages':' page')+')':''),amt,a.unit==='per year'?'yearly':'']);});
 const sub=once+year,gst=Math.round(sub*0.18);
 $('[data-est]').innerHTML=lines.map(([n,a,t])=>'<tr><td>'+n+(t?' <small>'+t+'</small>':'')+'</td><td>'+inr(a)+'</td></tr>').join('')+
  '<tr class="sub"><td>Subtotal</td><td>'+inr(sub)+'</td></tr><tr><td>GST 18%</td><td>'+inr(gst)+'</td></tr><tr class="tot"><td>Total, first year</td><td>'+inr(sub+gst)+'</td></tr>'+
  (year?'<tr class="ren"><td>Renews each year from year 2</td><td>'+inr(year*1.18)+'</td></tr>':'');
 $('[data-estnote]').textContent=[from?'Domain shown at its starting price; the final cost depends on the name you choose.':'',setup?'Business email mailboxes are billed by the email provider at their rates.':'','Advance to start: '+inr((once+year)*1.18*0.7)+' (70%).'].filter(Boolean).join(' ');
}
function setSty(v){sty.value=v;try{localStorage.setItem('thvStyle',v)}catch(e){}$$('iframe').forEach(paint);sync()}
cat.addEventListener('change',fill);
ind.addEventListener('change',()=>{history.replaceState(null,'','#'+ind.value);show(ind.value)});
sty.addEventListener('change',()=>setSty(sty.value));
lvl.addEventListener('change',()=>{setPlan(LVP[lvl.value])});
$$('input[name=plan]').forEach(r=>r.addEventListener('change',()=>setPlan(r.value)));
$$('[data-add]').forEach(c=>c.addEventListener('change',sync));
$$('[data-qty]').forEach(q=>q.addEventListener('input',()=>{const c=q.closest('[data-ad]').querySelector('[data-add]');if(!c.checked&&!c.disabled)c.checked=true;sync()}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-plan]');if(b){setPlan(b.dataset.plan);$('#quote').scrollIntoView({behavior:smooth()})}
 const s=e.target.closest('[data-sample]');if(s){lvl.value=s.dataset.sample;sync()}});
$('[data-finder]').addEventListener('submit',e=>e.preventDefault());
const qf=$('[data-qform]'),qerr=$('[data-qerr]'),qbtn=$('[data-qsubmit]'),qok=$('[data-qok]'),t0=Date.now();
function bad(msg,el){qerr.textContent=msg;qerr.hidden=false;if(el){el.setAttribute('aria-invalid','true');el.focus()}}
qf.addEventListener('submit',async e=>{e.preventDefault();qerr.hidden=true;qf.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 const f=Object.fromEntries(new FormData(qf));for(const k in f)f[k]=String(f[k]).trim();
 for(const [k,m] of [['name','Please enter your name.'],['business','Please enter your business name.'],['phone','Please enter your mobile number.'],['email','Please enter your email.'],['city','Please enter your city.']])if(!f[k])return bad(m,qf.elements[k]);
 if(f.phone.replace(/\\D/g,'').replace(/^(91|0)/,'').length!==10)return bad('Please enter a 10-digit mobile number.',qf.elements.phone);
 if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(f.email))return bad('Please check your email address.',qf.elements.email);
 if(!f.consent)return bad('Please tick the box to agree to how we use your details.',qf.elements.consent);
 const p=document.getElementById(cur);
 Object.assign(f,{industry:p.dataset.name,style:$('[data-s-sty]').textContent,level:PL[plan].n+' ('+inr(PL[plan].price)+')',addons:lines.slice(1).map(([n,a,t])=>n+': '+inr(a)+(t?' '+t:'')),estimate:[...$$('[data-est] tr')].slice(lines.length).map(r=>r.cells[0].textContent+': '+r.cells[1].textContent).join('; '),page:location.href.split('#')[0],elapsed:Date.now()-t0,consent:f.consent==='yes',marketing:f.marketing==='yes',noticeVersion:'${D.legal.updated}'});
 qbtn.disabled=true;qbtn.textContent='Sending...';
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.ok)throw new Error(j.error||'send');
  qf.querySelectorAll('fieldset,.small,[data-qsubmit]').forEach(x=>x.hidden=true);qok.hidden=false;qok.focus()}
 catch(err){bad(err.message&&err.message!=='send'&&!/fetch|network|load/i.test(err.message)?err.message:'Sorry, we could not send your request just now. Please email ${D.thvEmail} or call ${D.thvPhone}.');qbtn.disabled=false;qbtn.innerHTML='Send my quote request <i class="bi bi-send"></i>'}
});
let st='classic';try{st=localStorage.getItem('thvStyle')||'classic'}catch(e){}
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&document.getElementById(h).classList.contains('panel'))show(h,true);
setSty(['classic','modern','bold'].includes(st)?st:'classic');setPlan(plan);
}</script></body></html>`;
};
