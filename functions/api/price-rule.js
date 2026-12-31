// Written by src/build.js from src/prices.js. Change prices in src/data.js or in the main website's admin.
// The quote check (quote.js) uses livePrices(): the prices the pages show, with the owner's saved changes applied.
export const PRICE_DEFAULTS = {"usd":{"rate":92.38,"multiplier":3,"round":"nice"},"items":{"plan.starter":[4999,159,1,0],"plan.starterplus":[7499,239,1,0],"plan.starterpro":[9999,329,1,0],"plan.essential":[14999,489,1,0],"plan.growth":[34999,1099,1,0],"plan.enterprise":[74999,2399,1,0],"plan.starter.host":[2499,79,1,0],"plan.starter.amc":[4999,159,1,0],"plan.essential.host":[3999,129,1,0],"plan.essential.amc":[9999,329,1,0],"style.premium.starter":[1499,49,1,0],"style.premium.starterplus":[1999,69,1,0],"style.premium.starterpro":[2499,79,1,0],"style.premium.essential":[3999,129,1,0],"style.premium.growth":[7999,259,1,0],"style.premium.enterprise":[11999,389,1,0],"style.signature.starter":[2999,99,1,0],"style.signature.starterplus":[3999,129,1,0],"style.signature.starterpro":[4999,159,1,0],"style.signature.essential":[7999,259,1,0],"style.signature.growth":[14999,489,1,0],"style.signature.enterprise":[24999,809,1,0],"addon.pay":[2499,79,1,0],"addon.domain":[1999,25,1,1],"addon.email":[999,29,1,0],"addon.gbp":[1999,69,1,0],"addon.wa":[1499,49,1,0],"addon.book":[3999,129,1,0],"addon.shop":[9999,329,1,0],"addon.write":[499,16,1,0],"addon.lang":[499,16,1,0],"addon.pages":[999,29,1,0],"addon.seo":[2999,99,1,0],"addon.crm":[1999,69,1,0],"addon.logo":[2999,99,1,0],"addon.reviews":[1999,69,1,0],"addon.bill":[4999,159,1,0],"addon.crmlite":[7499,239,1,0],"addon.thvcrm":[23988,828,1,1],"addon.waauto":[4999,159,1,0],"addon.bot":[9999,329,1,0],"addon.dash":[2999,99,1,0],"addon.app":[24999,809,1,0],"addon.appboth":[44999,1499,1,0],"addon.appcustom":[74999,2399,1,0],"addon.festival":[2499,79,0,0],"addon.greviews":[1999,69,0,0],"addon.catalogue":[2999,99,0,0],"addon.waorder":[1499,49,0,0],"addon.care":[999,29,0,0],"addon.langpack":[5999,199,0,0],"kit.godigital":[9999,329,1,0],"kit.shoponline":[19999,649,1,0],"kit.clinickit":[12999,419,1,0],"kit.restokit":[13999,459,1,0],"kit.schoolkit":[24999,809,1,0],"addon.cms1":[4999,159,1,0],"addon.cms1.yr":[2499,79,1,0],"addon.cms2":[12999,419,1,0],"addon.cms2.yr":[4999,159,1,0],"addon.cms3":[29999,979,1,0],"addon.cms3.yr":[9999,329,1,0],"crm.essential.flat":[1999,69,1,0],"crm.essential.extra":[199,7,1,1],"crm.essential.setup":[7999,259,1,0],"crm.growth.flat":[3999,129,1,0],"crm.growth.extra":[399,13,1,1],"crm.growth.setup":[19999,649,1,0],"crm.enterprise.flat":[7999,259,1,0],"crm.enterprise.extra":[799,26,1,1],"crm.enterprise.setup":[39999,1299,1,0],"crmaddon.0":[1999,69,1,0],"crmaddon.1":[999,29,1,0],"crmaddon.2":[499,16,1,0],"crmaddon.3":[249,8,1,0],"crmaddon.4":[1999,69,1,0],"crmaddon.5":[14999,489,1,0],"crmaddon.6":[9999,329,1,0],"crmaddon.7":[1499,49,1,0],"crmwork.0":[1499,49,1,0],"crmwork.1":[1499,49,1,0],"crmwork.2":[4999,159,1,0],"crmwork.3":[9999,329,1,0],"crmwork.4":[14999,489,1,0]}};
export const PRICE_URLS = {"prices":"https://kcghqyjaeoetyxoeiccu.supabase.co/rest/v1/website_prices?select=key,inr,usd,approved,updated_at","settings":"https://kcghqyjaeoetyxoeiccu.supabase.co/rest/v1/website_price_settings?select=rate,multiplier,updated_at&id=eq.1"};
export const PRICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjZ2hxeWphZW9ldHl4b2VpY2N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ0NzgzNjAsImV4cCI6MjExMDA1NDM2MH0.Wn16VmgcsrDATQlbSN4zuPbgLTiv63SATLf_VgQAqiE";
// Names of every add-on (data.js addons), so an add-on the owner marks as not approved can be named in the emails.
export const ADDON_NAMES = {"pay":"Payment gateway","domain":"Domain name","host":"Hosting and SSL","email":"Business email","gbp":"Google Business Profile","wa":"WhatsApp catalogue","book":"Online booking","shop":"Online shop","write":"Content writing","lang":"Second language","pages":"Extra pages","seo":"SEO setup","crm":"Leads to a sheet or CRM","logo":"Logo and brand kit","cms1":"CMS Edit","cms2":"CMS Publish","cms3":"CMS Catalogue","amc":"Yearly maintenance","reviews":"Reviews booster","bill":"GST invoices and payment links","crmlite":"CRM Lite","thvcrm":"THV CRM","waauto":"WhatsApp automation","bot":"24x7 chat assistant","dash":"Owner dashboard","app":"Android app from your website","appboth":"Android and iOS app","appcustom":"Custom app","festival":"Festival and offer banner kit","greviews":"Google reviews on your website","catalogue":"Product catalogue PDF","waorder":"WhatsApp order button","care":"Website care monthly plan","langpack":"Language pack (whole website)"};
function thvNice(x){x=Number(x);if(!(x>0))return 0;var up=function(v){return Math.floor(v+0.5+1e-9)};
if(x<20)return Math.max(1,up(x));if(x<1000)return up((x-9)/10)*10+9;return up((x-99)/100)*100+99}
function thvWorked(inr,s){var v=Number(inr)/s.rate*s.multiplier;return s.round==='nice'?thvNice(v):Math.round(v)}
function thvNum(v,min,max){if(v===null||v===undefined||v==='')return null;var n=Number(v);return isFinite(n)&&n>=min&&n<=max?n:null}
function thvEffective(def,rows,set){
var d=def.usd,s={rate:d.rate,multiplier:d.multiplier,round:d.round},r,k,out={},by={},changed=false,i;
if(set){r=thvNum(set.rate,1,10000);if(r!==null)s.rate=r;r=thvNum(set.multiplier,0.01,100);if(r!==null)s.multiplier=r}
var same=s.rate===d.rate&&s.multiplier===d.multiplier;
if(rows&&rows.length)for(i=0;i<rows.length;i++){r=rows[i];if(r&&typeof r.key==='string'&&def.items.hasOwnProperty(r.key))by[r.key]=r}
for(k in def.items){if(!def.items.hasOwnProperty(k))continue;var it=def.items[k],row=by[k]||null,
 inr=row?thvNum(row.inr,0,1e9):null,usdO=row?thvNum(row.usd,0,1e8):null,ap=row&&typeof row.approved==='boolean'?row.approved:!!it[2];
 if(inr===null)inr=it[0];
 var fixed=it[3]?true:it[1]!==thvWorked(it[0],d),usd=usdO!==null?Math.round(usdO):(inr===it[0]&&(fixed||same)?it[1]:thvWorked(inr,s));
 out[k]={inr:inr,usd:usd,approved:ap};if(inr!==it[0]||usd!==it[1]||ap!==!!it[2])changed=true}
return {settings:s,items:out,changed:changed}}
export const nice = thvNice, worked = thvWorked, effective = thvEffective;
let cache = null;
export function _resetPriceCache() { cache = null; }
// The saved changes, read with a timeout of about 2 seconds and kept for a minute. On any error: the built prices.
export async function livePrices({ fetcher = globalThis.fetch, now = Date.now(), timeoutMs = 2000, ttlMs = 60000 } = {}) {
  if (cache && now - cache.t < ttlMs) return cache.r;
  let r;
  try {
    const get = async url => {
      const c = typeof AbortController === 'function' ? new AbortController() : null;
      const t = setTimeout(() => c && c.abort(), timeoutMs);
      try {
        const res = await fetcher(url, { headers: { apikey: PRICE_KEY, Accept: 'application/json' }, signal: c ? c.signal : undefined });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } finally { clearTimeout(t); }
    };
    const [rows, set] = await Promise.all([get(PRICE_URLS.prices), get(PRICE_URLS.settings)]);
    r = Object.assign(thvEffective(PRICE_DEFAULTS, Array.isArray(rows) ? rows : [], Array.isArray(set) ? set[0] || null : null), { live: true });
  } catch (e) {
    r = Object.assign(thvEffective(PRICE_DEFAULTS, [], null), { live: false });
    cache = { t: now - ttlMs + 10000, r };   // try again in 10 seconds
    return r;
  }
  cache = { t: now, r };
  return r;
}
