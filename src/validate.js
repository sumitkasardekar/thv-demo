// node validate.js [slug...]  -> checks industry content files against the schema
const fs=require('fs'),path=require('path');
const icons=new Set([...fs.readFileSync(path.join(__dirname,'assets/bi/bootstrap-icons.min.css'),'utf8').matchAll(/\.bi-([a-z0-9-]+)::?before/g)].map(m=>m[1]));
// Samples are spread across India, so Gujarat places are refused, except for industries listed here.
// glass: the owner asked for an Ahmedabad sample for a local prospect.
const GUJ_OK=['glass'];
const D=require('./data.js');const bad=[];
const reserved=['index','about','services','contact','faq','blog','cases','locations'];
const hex=/^#[0-9A-Fa-f]{6}$/;
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const want=process.argv.slice(2);
for(const x of D.industries){ if(want.length&&!want.includes(x.slug))continue;
 const f=path.join(__dirname,'industries',x.slug+'.js'); if(!fs.existsSync(f)){if(want.length)bad.push(x.slug+': missing file');continue}
 let I;try{delete require.cache[f];I=require(f)}catch(e){bad.push(x.slug+': '+e.message);continue}
 const e=m=>bad.push(x.slug+': '+m);
 for(const k of ['brand','short','tagline','intro','cta','city','icon','font','segTitle','segPage','extraTitle','extraPage'])if(typeof I[k]!=='string'||!I[k].trim())e('missing '+k);
 for(const k of ['p','s','a','ink'])if(!hex.test(I[k]||''))e('bad colour '+k);
 if(hex.test(I.p||'')&&cr(I.p,'#FFFFFF')<4.5)e('p too light for white text '+cr(I.p,'#FFFFFF').toFixed(2));
 if(hex.test(I.a||'')&&cr(I.a,'#FFFFFF')<3)e('a too light for white text '+cr(I.a,'#FFFFFF').toFixed(2));
 if(hex.test(I.s||'')&&lum(I.s)<.75)e('s not a light tint');
 if(hex.test(I.ink||'')&&cr(I.ink,'#FFFFFF')<10)e('ink too light');
 if(I.icon&&!icons.has(I.icon.replace(/^bi-/,'')))e('unknown icon '+I.icon);
 const arr=(k,n,w)=>{if(!Array.isArray(I[k])||I[k].length<n)return e(k+' needs '+n);I[k].forEach((r,i)=>{if(w===0){if(typeof r!=='string')e(k+'['+i+'] not string')}else if(!Array.isArray(r)||r.length!==w||r.some(v=>typeof v!=='string'||!v.trim()))e(k+'['+i+'] needs '+w+' strings')})};
 arr('stats',4,2);arr('services',6,2);arr('segments',6,2);arr('steps',4,2);arr('reviews',3,2);arr('faqs',4,2);arr('jobs',4,3);arr('cases',3,3);arr('locations',2,2);arr('posts',3,2);arr('clients',6,0);
 if(reserved.includes(I.segPage)||reserved.includes(I.extraPage))e('segPage/extraPage uses a reserved name');
 if(I.segPage===I.extraPage)e('segPage equals extraPage');
 if(I.shop){ // online shop template (src/shop.js): products, optional catIcons and ship, plus the shop pages
  if(['shop','checkout'].includes(I.segPage)||['shop','checkout'].includes(I.extraPage))e('segPage/extraPage uses a shop page name');
  const cats=Array.isArray(I.segments)?I.segments.map(s=>s[0]):[];
  if(!Array.isArray(I.products)||I.products.length<12)e('products needs 12');
  else{const used=new Set(),ids=new Set();I.products.forEach((p,i)=>{const pe=m=>e('products['+i+'] '+m);
   for(const k of ['name','cat','desc'])if(typeof p[k]!=='string'||!p[k].trim())pe('missing '+k);
   if(!cats.includes(p.cat))pe('cat is not a segment name');else used.add(p.cat);
   if(!Number.isFinite(p.price)||p.price<=0)pe('price must be a number of rupees');
   if(p.mrp!==undefined&&(!Number.isFinite(p.mrp)||p.mrp<=p.price))pe('mrp must be above price');
   if(p.badge!==undefined&&(typeof p.badge!=='string'||!p.badge.trim()))pe('bad badge');
   if(p.ph!==undefined&&!(Number.isInteger(p.ph)&&p.ph>=1&&p.ph<=8))pe('ph must be 1 to 8');
   if(p.icon!==undefined&&!icons.has(String(p.icon).replace(/^bi-/,'')))pe('unknown icon '+p.icon);
   const id=String(p.name).toLowerCase().replace(/[^a-z0-9]+/g,'-');if(ids.has(id))pe('duplicate name');ids.add(id);});
   if(used.size<3)e('products need 3 or more categories');}
  if(I.catIcons!==undefined&&(!Array.isArray(I.catIcons)||I.catIcons.some(c=>!icons.has(String(c).replace(/^bi-/,'')))))e('bad catIcons');
  if(I.ship!==undefined&&!['free','fee','cod'].every(k=>I.ship[k]===undefined||Number.isFinite(I.ship[k])))e('bad ship');
  const t=JSON.stringify(I);for(const w of ['\\bbest\\b','guarantee','cheapest','instant approval','certified','100% compliant','risk free','assured return','–'])if(new RegExp(w,'i').test(t))e('avoid word: '+w);
 }
 if(!/^[a-z-]+$/.test(I.segPage||'')||!/^[a-z-]+$/.test(I.extraPage||''))e('page slug must be lowercase letters/hyphens');
 const txt=JSON.stringify(I);
 for(const w of ['AI','artificial intelligence','cutting-edge','state-of-the-art','seamless','revolutioni','unleash','elevate','world-class','synerg','leverage','empower','—'])if(new RegExp(w==='AI'?'\\bAI\\b':w,'i').test(txt))e('avoid word: '+w);
 if(!GUJ_OK.includes(x.slug)&&/Ahmedabad|Gujarat|Gandhinagar|Surat|Vadodara|Rajkot/.test(txt))e('mentions Gujarat (spread across India instead)');
}
// USD settings (src/usd.js): the quote emails read the tax wording from functions/api/usd-config.js, written by build.js.
if(!want.length){const U=require('./usd.js'),cf=path.join(__dirname,'..','functions','api','usd-config.js');
 if(!fs.existsSync(cf)||fs.readFileSync(cf,'utf8')!==U.serverConfig())bad.push('functions/api/usd-config.js is out of date: run node src/build.js');
 const c=D.usd||{};if(!(c.rate>0)||!(c.multiplier>0)||['taxNote','taxNoteReady','taxDisclaimer','taxDisclaimerLine'].some(k=>typeof c[k]!=='string'||!c[k].trim())||typeof c.gstExportReady!=='boolean')bad.push('data.js usd needs rate, multiplier, gstExportReady (true or false), taxNote, taxNoteReady, taxDisclaimer and taxDisclaimerLine');
 if(/[–—]/.test(JSON.stringify(c)))bad.push('data.js usd: no en or em dashes');
 const keys=new Set(U.table().map(r=>r.key));for(const [k,v] of Object.entries(c.overrides||{})){if(!(Number(v)>0))bad.push('data.js usd.overrides.'+k+' must be a price above 0');if(!keys.has(k))bad.push('data.js usd.overrides.'+k+' is not a known price key (see node src/usd.js)')}}
// Saved price changes (src/prices.js): the quote check reads its defaults and rule from functions/api/price-rule.js.
if(!want.length){const PR=require('./prices.js'),rf=path.join(__dirname,'..','functions','api','price-rule.js');
 if(!fs.existsSync(rf)||fs.readFileSync(rf,'utf8')!==PR.serverJs())bad.push('functions/api/price-rule.js is out of date: run node src/build.js');
 const S=D.priceSource||{};if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(S.url||'')||!/^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(S.key||'')||!(S.timeoutMs>0)||!(S.cacheMs>0))bad.push('data.js priceSource needs url, key (the publishable key), timeoutMs and cacheMs');
 try{const r=JSON.parse(Buffer.from(String(S.key).split('.')[1],'base64url').toString());if(r.role!=='anon')bad.push('data.js priceSource.key must be the publishable (anon) key, never a secret key')}catch(e){bad.push('data.js priceSource.key is not readable')}
 const ks=PR.items().map(i=>i.key);if(new Set(ks).size!==ks.length)bad.push('src/prices.js: two prices share a key');}
console.log(bad.length?bad.join('\n'):'all good');process.exitCode=bad.length?1:0;
