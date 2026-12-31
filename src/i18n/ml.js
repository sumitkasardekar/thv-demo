// Malayalam strings for ml/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Malayalam a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'ml',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'വില', inr: 'ഇന്ത്യൻ രൂപ', usd: 'യുഎസ് ഡോളർ', show: 'വില കാണിക്കുക', note: 'Export-ന് Indian GST നിയമങ്ങൾ ബാധകമാണ്. ടാക്സ് നോട്ട് കാണുക.', link: 'ടാക്സ് നോട്ട്', noteReady: 'ഇന്ത്യയ്ക്ക് പുറത്തുള്ള clients ന് Indian GST ഇല്ല (LUT പ്രകാരം export).', boxH: 'ടാക്സ് നോട്ട്', boxSum: 'ഇന്ത്യയ്ക്ക് പുറത്തുള്ള clients: ടാക്സ്', line: 'ഇത് പൊതുവായ വിവരമാണ്, ടാക്സ് ഉപദേശമല്ല.', oneTime: 'ഒറ്റത്തവണ വില.' },
  name: 'മലയാളം',
  title: 'Sample websites, വില · The Harsmit Ventures',
  desc: n => `${n} തരം ബിസിനസുകളുടെ sample websites കാണൂ. ഫിക്സഡ് വില, ₹4,999 + GST മുതൽ. Domain, hosting പോലുള്ള add-ons-ന്റെ വിലയും വ്യക്തമാണ്.`,
  langLabel: 'ഭാഷ',
  nav: [['#samples', 'Samples'], ['#prices', 'വില'], ['#addons', 'Add-ons'], ['#terms', 'പേയ്മെന്റ്'], ['index.html#quote', 'Quote വാങ്ങൂ']],
  talk: 'സംസാരിക്കാം',
  waTalk: 'നമസ്കാരം THV, എന്റെ ബിസിനസിന്റെ website-നെ കുറിച്ച് സംസാരിക്കണം.',
  waMain: 'നമസ്കാരം THV, നിങ്ങളുടെ മലയാളം പേജ് കണ്ടു. എന്റെ ബിസിനസിന് ഒരു website വേണം.',

  hero: {
    kick: (n, from) => `${n} തരം ബിസിനസുകൾ · 3 ഡിസൈൻ സ്റ്റൈൽ · ${from} മുതൽ`,
    h1: 'നിങ്ങളുടെ ബിസിനസിനായി ഉണ്ടാക്കിയ website. Generate ചെയ്തതല്ല.',
    line: 'നിങ്ങളുടെ വാക്കുകൾ, നിങ്ങളുടെ ഫോട്ടോകൾ, നിങ്ങളുടെ ബിസിനസ്. ആളുകൾ എഴുതുന്നു, ഡിസൈൻ ചെയ്യുന്നു, പരിശോധിക്കുന്നു.',
    p: from => `THV ഇന്ത്യയിലുടനീളം ചെറുതും വളരുന്നതുമായ ബിസിനസുകൾക്ക് website ഉണ്ടാക്കുന്നു, കടകളും ക്ലിനിക്കുകളും മുതൽ സ്കൂളുകളും ഫാക്ടറികളും വരെ. ഫിക്സഡ് വില, ${from} + GST മുതൽ. നിങ്ങളുടെ ബിസിനസ് തിരഞ്ഞെടുത്ത് live sample തുറക്കൂ.`,
    prices: 'വില കാണൂ'
  },
  pick: {
    h: 'നിങ്ങളുടെ ബിസിനസിന്റെ sample തിരഞ്ഞെടുക്കൂ',
    cat: 'വിഭാഗം', all: 'എല്ലാ വിഭാഗങ്ങളും', ind: 'നിങ്ങളുടെ ബിസിനസ്', lvl: 'ലെവൽ',
    go: 'Sample website തുറക്കൂ',
    note: 'Sample websites English-ൽ ആണ്. നിങ്ങളുടെ സ്വന്തം website മലയാളത്തിലോ English-ലോ രണ്ടിലുമോ ഉണ്ടാക്കാം.'
  },
  groups: {
    'Online shops': 'ഓൺലൈൻ കടകൾ',
    'Retail': 'കടകളും ഷോറൂമുകളും', 'Healthcare': 'ഹെൽത്ത്കെയറും ക്ലിനിക്കുകളും', 'Food & Hospitality': 'ഭക്ഷണം, ഹോട്ടൽ, കഫേ',
    'Property': 'പ്രോപ്പർട്ടിയും കൺസ്ട്രക്ഷനും', 'Professional': 'പ്രൊഫഷണൽ സർവീസുകൾ', 'Education': 'പഠനവും ട്രെയിനിങ്ങും',
    'Lifestyle': 'ലൈഫ്സ്റ്റൈലും ഫിറ്റ്നസും', 'Industry & B2B': 'ഫാക്ടറിയും B2B-യും', 'Services': 'സർവീസുകൾ',
    'Technology & Startups': 'ടെക്നോളജിയും സ്റ്റാർട്ടപ്പും',
    'Creators & Personal Brands': 'ക്രിയേറ്ററും പേഴ്സണൽ ബ്രാൻഡും',
    'Media & Entertainment': 'മീഡിയയും വിനോദവും',
    'Travel & Tourism': 'യാത്രയും ടൂറിസവും',
    'Agriculture': 'കൃഷി',
    'Automotive': 'വാഹനങ്ങളും ഓട്ടോമൊബൈലും',
    'Events & Communities': 'ഇവന്റുകളും കമ്മ്യൂണിറ്റികളും'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'സാരി, ഓൺലൈൻ', shopspices: 'മസാല, ഓൺലൈൻ', shophandicraft: 'കരകൗശലം, ഓൺലൈൻ', shopkids: 'കുട്ടികളുടെ സാധനങ്ങൾ, ഓൺലൈൻ',
    appliances: 'AC, RO കട', electronics: 'മൊബൈൽ കട', grocery: 'പലചരക്ക് കട', fashion: 'തുണിക്കട', jewellery: 'ജ്വല്ലറി, സ്വർണക്കട',
    furniture: 'ഫർണിച്ചർ', optical: 'കണ്ണട കട', pharmacy: 'മെഡിക്കൽ ഷോപ്പ്', hardware: 'ഹാർഡ്‌വെയർ', bakery: 'ബേക്കറി, മധുരപലഹാരം',
    autodealer: 'കാർ, ബൈക്ക് ഷോറൂം', buildmat: 'ടൈൽസ്, പ്ലൈവുഡ്', autoparts: 'സ്പെയർ പാർട്സ്, ടയർ', gifts: 'കളിപ്പാട്ടം, സ്റ്റേഷനറി',
    clinic: 'ഡോക്ടറുടെ ക്ലിനിക്', dental: 'പല്ലിന്റെ ക്ലിനിക്', diagnostics: 'ലാബ്', hospital: 'ആശുപത്രി', physio: 'ഫിസിയോ',
    petcare: 'മൃഗാശുപത്രി', ayurveda: 'ആയുർവേദം', ivf: 'IVF, പ്രസവ ആശുപത്രി', eyehospital: 'കണ്ണാശുപത്രി', skinclinic: 'സ്കിൻ, ഹെയർ',
    homecare: 'ഹോം നഴ്സിങ്', restaurant: 'ഹോട്ടൽ, റെസ്റ്റോറന്റ്', hotel: 'ലോഡ്ജ്, ഓഡിറ്റോറിയം', catering: 'കാറ്ററിങ്', cloudkitchen: 'ടിഫിൻ സർവീസ്',
    homeservices: 'പ്ലംബർ, ഇലക്ട്രീഷ്യൻ', florist: 'പൂക്കട', homeopathy: 'ഹോമിയോപ്പതി', dietician: 'ഡയറ്റീഷ്യൻ',
    resort: 'റിസോർട്ട്, ഹോംസ്റ്റേ', realestate: 'ബിൽഡർ', interiors: 'ഇന്റീരിയർ', construction: 'കോൺട്രാക്ടർ', architect: 'ആർക്കിടെക്റ്റ്',
    pg: 'ഹോസ്റ്റൽ, PG', ca: 'CA, ടാക്സ്', legal: 'വക്കീൽ', insurance: 'ഇൻഷുറൻസ്', loans: 'ലോൺ', recruitment: 'ജോലി, HR',
    coaching: 'ട്യൂഷൻ സെന്റർ', school: 'സ്കൂൾ', college: 'കോളേജ്', studyabroad: 'വിദേശ പഠനം', academy: 'സംഗീതം, ഡാൻസ്', driving: 'ഡ്രൈവിങ് സ്കൂൾ',
    salon: 'സലൂൺ, ബ്യൂട്ടി പാർലർ', gym: 'ജിം', photography: 'ഫോട്ടോ സ്റ്റുഡിയോ', yoga: 'യോഗ', textile: 'തുണി വ്യവസായം', solar: 'സോളാർ',
    gems: 'വജ്രം', security: 'സെക്യൂരിറ്റി ഗാർഡ്', logistics: 'ട്രാൻസ്പോർട്ട്', packers: 'പാക്കേഴ്സ് മൂവേഴ്സ്', cleaning: 'ക്ലീനിങ്',
    pestcontrol: 'പെസ്റ്റ് കൺട്രോൾ', travel: 'ട്രാവൽ ഏജൻസി', auto: 'വർക്ക്ഷോപ്പ്', events: 'കല്യാണം, ഇവന്റ്', ngo: 'NGO, ട്രസ്റ്റ്', temple: 'ക്ഷേത്ര ട്രസ്റ്റ്',
    laundry: 'അലക്ക്, ഡ്രൈ ക്ലീനിങ്', cctv: 'CCTV', courier: 'കൊറിയർ', printing: 'പ്രിന്റിങ്', pumps: 'പമ്പ്, കുഴൽക്കിണർ', lifts: 'ലിഫ്റ്റ്',
    turf: 'ടർഫ്, ബോക്സ് ക്രിക്കറ്റ്', library: 'ലൈബ്രറി, സ്റ്റഡി റൂം', bridal: 'ബ്രൈഡൽ മേക്കപ്പ്, മൈലാഞ്ചി', taxi: 'ടാക്സി, വാടക കാർ',
    ceramics: 'ടൈൽസ്, സാനിറ്ററിവെയർ', dyes: 'ഡൈ, കെമിക്കൽ', cnc: 'CNC ജോബ് വർക്ക്', brass: 'പിച്ചള പാർട്സ്', glass: 'ഗ്ലാസ്, അലുമിനിയം ജനൽ'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'ഞങ്ങളിൽ നിന്ന് ഒരിക്കലും കിട്ടാത്തത്: അർത്ഥമില്ലാത്ത text, വ്യാജ ഫോട്ടോകൾ, chatbot',
    h: 'നിങ്ങൾക്ക് എന്ത് കിട്ടും',
    items: [
      ['അർത്ഥമില്ലാത്ത text ഇല്ല', 'ഓരോ വരിയും നിങ്ങളുടെ ബിസിനസ്, നിങ്ങളുടെ സേവനങ്ങൾ, നിങ്ങളുടെ നഗരം എന്നിവയെക്കുറിച്ചാണ്.'],
      ['വ്യാജ ഫോട്ടോകൾ ഇല്ല', 'നിങ്ങളുടെ സ്വന്തം ഫോട്ടോകൾ അല്ലെങ്കിൽ യഥാർത്ഥ licensed ഫോട്ടോകൾ. AI ഉണ്ടാക്കിയ മുഖങ്ങളോ പ്രോഡക്റ്റുകളോ ഒരിക്കലും ഇല്ല.'],
      ['കൈകൊണ്ട് ഉണ്ടാക്കിയത്', 'Drag-and-drop template അല്ല, അതുകൊണ്ട് വേഗവും വൃത്തിയുമുള്ളത്.'],
      ['ഒരാൾ പരിശോധിക്കുന്നു', 'ചെറിയ ഫോൺ മുതൽ TV വരെ, ഓരോ സ്ക്രീനിലും, live ആകുന്നതിന് മുമ്പ്.'],
      ['വിളിക്കാൻ കഴിയുന്ന യഥാർത്ഥ ടീം', 'നിങ്ങൾ സംസാരിക്കുന്നത് THV യോടാണ്, chatbot നോടല്ല.']
    ],
    stepsH: 'നിങ്ങളുടെ website ഞങ്ങൾ എങ്ങനെ ഉണ്ടാക്കുന്നു',
    steps: [
      ['നിങ്ങളുടെ ബിസിനസിനെക്കുറിച്ച് കേൾക്കുന്നു', 'നിങ്ങളുടെ സേവനങ്ങൾ, ഉപഭോക്താക്കൾ, വില, നഗരം എന്നിവയെക്കുറിച്ച് ഒരു കോൾ.'],
      ['നിങ്ങളുടെ വാക്കുകൾ എഴുതുന്നു', 'നിങ്ങൾ പറയുന്നതിൽ നിന്ന് വ്യക്തവും ലളിതവുമായ text, നിങ്ങളോടൊപ്പം പരിശോധിച്ച്.'],
      ['ഡിസൈൻ ചെയ്ത് നിർമ്മിക്കുന്നു', 'കൈകൊണ്ട്, നിങ്ങളുടെ ഫോട്ടോകൾ, നിറങ്ങൾ, ബ്രാൻഡ് എന്നിവയ്ക്ക് ചേരുംവിധം.'],
      ['ഓരോ സ്ക്രീനിലും പരിശോധിക്കുന്നു', 'ചെറിയ ഫോൺ, ടാബ്‌ലെറ്റ്, ലാപ്‌ടോപ്പ്, വലിയ TV, ഓരോന്നായി.'],
      ['Live ആകുന്നതിന് മുമ്പ് നിങ്ങൾ അംഗീകരിക്കുന്നു', 'ആദ്യം നിങ്ങൾ മുഴുവൻ website കണ്ട് മാറ്റങ്ങൾ പറയുന്നു.']
    ],
    dairy: 'ഡെയറി, പാൽ', oilmill: 'എണ്ണ മിൽ', flourmill: 'മാവ്, അരി, പരിപ്പ് മിൽ', masala: 'മസാല',
    fasteners: 'നട്ട് ബോൾട്ട്', valves: 'വാൽവ്, പൈപ്പ് ഫിറ്റിംഗ്', panels: 'ഇലക്ട്രിക് പാനൽ', peb: 'സ്റ്റീൽ ഷെഡ്, ഗോഡൗൺ'
  },
  sampleBox: {
    kick: 'പുതിയത്',
    h: 'ഹിന്ദി sample website കാണൂ',
    p: 'DailyBasket Supermart എന്ന ഒരു സാങ്കൽപ്പിക പലചരക്ക് കടയുടെ sample website, മുഴുവനും ഹിന്ദിയിൽ. ഉപഭോക്താക്കൾക്ക് സ്വന്തം ഭാഷയിൽ website എങ്ങനെ തോന്നും എന്ന് കണ്ടുനോക്കൂ. മലയാളത്തിലും ഇതുപോലെ website ഉണ്ടാക്കാം.',
    btn: 'ഹിന്ദി sample website കാണൂ'
  },
  levels: {
    h: '3 ലെവൽ, നിങ്ങളുടെ ആവശ്യം അനുസരിച്ച്',
    lead: 'ഓരോ ബിസിനസിനും മൂന്ന് sample websites ഉണ്ട്. ബിസിനസ് വലുതാകുന്തോറും കൂടുതൽ പേജുകളും ഫീച്ചറുകളും.',
    from: ' മുതൽ',
    starterNote: from => `Starter plans-ൽ (${from} മുതൽ) ഇതേ ഡിസൈൻ കുറച്ച് പേജുകളോടെ കിട്ടും.`,
    open: 'ഈ ലെവൽ തുറക്കൂ',
    items: {
      basic: { pages: '20 പേജ് വരെ', blurb: 'വൃത്തിയുള്ള, വേഗമുള്ള website, ഉപഭോക്താക്കൾക്ക് നിങ്ങളെ കണ്ടെത്താനും നേരിട്ട് ബന്ധപ്പെടാനും.',
        features: ['ലളിതവും വൃത്തിയുള്ളതുമായ ഡിസൈൻ', 'Enquiry form, WhatsApp ബട്ടൺ', 'ഒറ്റ ടാപ്പിൽ കോൾ, Google Maps', 'Google setup, analytics', 'എല്ലാ ഫോണിലും നന്നായി പ്രവർത്തിക്കും'] },
      mid: { pages: '50 പേജ് വരെ', blurb: 'കൂടുതൽ പേജുകളും animation-ഉം വിശ്വാസം കൂട്ടുന്ന സെക്ഷനുകളും ഉള്ള വലിയ website.',
        features: ['Essential-ലെ എല്ലാം', 'Scroll animation, ചിത്രങ്ങളുള്ള സെക്ഷനുകൾ', 'Industry അല്ലെങ്കിൽ product-ന് പ്രത്യേക പേജുകൾ', 'FAQ, blog, reviews സെക്ഷനുകൾ', 'Careers അല്ലെങ്കിൽ offers പേജ്'] },
      enterprise: { pages: '80+ പേജ്', blurb: 'നിങ്ങളുടെ ബിസിനസിനെ മാർക്കറ്റിലെ വലിയ പേരുകളെ പോലെ കാണിക്കുന്ന premium website.',
        features: ['Growth-ലെ എല്ലാം', 'Premium animated ഡിസൈൻ', 'Case studies, branch locations', 'Job openings ഉള്ള careers പേജ്', 'പല സ്ഥലങ്ങളിലെ search മനസ്സിൽ കണ്ട് ഉണ്ടാക്കിയത്'] }
    }
  },
  pricing: {
    h: 'ലളിതവും ഫിക്സഡുമായ വില',
    lead: 'കാണുന്ന വില മാത്രം കൊടുത്താൽ മതി. ഒളിഞ്ഞിരിക്കുന്ന ചാർജ് ഇല്ല, വിലപേശൽ ഇല്ല: എല്ലാ ഉപഭോക്താക്കൾക്കും ഒരേ വില. Add-ons എടുക്കണോ എന്നത് നിങ്ങളുടെ ഇഷ്ടം.',
    exclB: 'Plan-ന്റെ വിലയിൽ ഡിസൈനും website ഉണ്ടാക്കലും മാത്രമേ ഉള്ളൂ.',
    excl: 'Hosting, domain, business email, payment gateway, മറ്റ് add-ons എന്നിവ ഉൾപ്പെടുന്നില്ല, അവയ്ക്ക് ചാർജ് വേറെയാണ്. താഴെ നോക്കൂ.',
    smallH: 'ചെറിയ ബിസിനസുകൾക്കുള്ള plans', smallP: 'കഫേ, റെസ്റ്റോറന്റ്, സലൂൺ, കടകൾ, ലോക്കൽ സർവീസുകൾ എന്നിവയ്ക്ക്, പലപ്പോഴും ആദ്യമായി online വരുന്നവർക്ക്.',
    bigH: 'Business plans', bigP: 'നന്നായി നടക്കുന്ന ബിസിനസുകൾ, ഫാക്ടറികൾ, ആശുപത്രികൾ, സ്കൂളുകൾ, ബ്രാൻഡുകൾ എന്നിവയ്ക്ക്, കൂടുതൽ പേജുകളും പ്രത്യേക ഡിസൈനും വേണ്ടവർക്ക്.',
    withGst: amt => `18% GST ഉൾപ്പെടെ ${amt}`,
    planExcl: 'ഇതിൽ hosting, domain, business email, മറ്റ് add-ons ഒന്നും ഉൾപ്പെടുന്നില്ല.',
    ask: 'WhatsApp-ൽ ചോദിക്കൂ',
    waPlan: (n, amt) => `നമസ്കാരം THV, ${n} plan-നെ (${amt} + GST) കുറിച്ച് അറിയണം.`
  },
  plans: {
    starter: { best: 'കഫേ, സലൂൺ, ടിഫിൻ സർവീസ്, ട്യൂഷൻ, ചെറിയ കടകൾ', pages: '6 പേജ് വരെ', days: '7 പ്രവൃത്തി ദിവസം',
      features: ['ഞങ്ങളുടെ sample library-യിലെ ഡിസൈൻ, നിങ്ങളുടെ നിറങ്ങളിൽ', 'എല്ലാ ഫോണിലും നന്നായി പ്രവർത്തിക്കും', 'WhatsApp, കോൾ, enquiry ബട്ടണുകൾ', 'Google Maps, കട തുറക്കുന്ന സമയം', 'നിങ്ങൾ text-ഉം ഫോട്ടോകളും അയച്ചാൽ ഞങ്ങൾ ചേർത്തുതരും', '1 റൗണ്ട് മാറ്റങ്ങൾ'] },
    starterplus: { tag: 'ശുപാർശ ചെയ്യുന്നത്', best: 'റെസ്റ്റോറന്റ്, ക്ലിനിക്, ബുട്ടീക്ക്, ലോക്കൽ സർവീസുകൾ', pages: '8 പേജ് വരെ', days: '7 പ്രവൃത്തി ദിവസം',
      features: ['Starter-ലെ എല്ലാം', '3 ഡിസൈൻ സ്റ്റൈലുകളിൽ ഏതെങ്കിലും ഒന്ന്', 'മെനു, റേറ്റ് ലിസ്റ്റ് അല്ലെങ്കിൽ ഗാലറി പേജ്', 'ഹോം പേജിലെ text ഞങ്ങൾ എഴുതും', 'Google search-ന്റെ ബേസിക് setup', '2 റൗണ്ട് മാറ്റങ്ങൾ'] },
    starterpro: { best: 'കൂടുതൽ സർവീസുകളോ 2 ബ്രാഞ്ചുകളോ ഉള്ള ചെറിയ ബിസിനസുകൾ', pages: '12 പേജ് വരെ', days: '10 പ്രവൃത്തി ദിവസം',
      features: ['Starter Plus-ലെ എല്ലാം', 'എല്ലാ പേജിലെയും text ഞങ്ങൾ എഴുതും', 'Scroll animation', 'Offers, FAQ, reviews സെക്ഷനുകൾ', 'Google Analytics setup', '3 റൗണ്ട് മാറ്റങ്ങൾ'] },
    essential: { best: 'നന്നായി നടക്കുന്ന ബിസിനസുകൾ, സർവീസ് സ്ഥാപനങ്ങൾ', pages: '20 പേജ് വരെ', days: '15 പ്രവൃത്തി ദിവസം',
      features: ['Starter Pro-യിലെ എല്ലാം', 'നിങ്ങളുടെ ബിസിനസിനായി ഉണ്ടാക്കിയ ഡിസൈൻ', 'ഓരോ പ്രധാന സർവീസിനും പ്രത്യേക പേജ്', 'Search-ന് തയ്യാറായ page titles, sitemap', '3 റൗണ്ട് മാറ്റങ്ങൾ'] },
    growth: { tag: 'കൂടുതൽ പേജുകൾ', best: 'നിർമ്മാണ കമ്പനികൾ, ആശുപത്രികൾ, സ്കൂളുകൾ, പല സർവീസുകളുള്ള സ്ഥാപനങ്ങൾ', pages: '50 പേജ് വരെ', days: '15 പ്രവൃത്തി ദിവസം',
      features: ['Essential-ലെ എല്ലാം', 'Industry അല്ലെങ്കിൽ product-ന് പ്രത്യേക പേജുകൾ', 'Blog, FAQ, reviews', 'Careers അല്ലെങ്കിൽ offers പേജ്', 'ചിത്രങ്ങളുള്ള സെക്ഷനുകൾ, scroll animation'] },
    enterprise: { best: 'വലിയ ബ്രാൻഡുകൾ, ഗ്രൂപ്പുകൾ, പല സ്ഥലങ്ങളിലുള്ള ബിസിനസുകൾ', pages: '80+ പേജ്', days: 'Quotation-ൽ തീരുമാനിക്കും',
      features: ['Growth-ലെ എല്ലാം', 'Premium animated ഡിസൈൻ', 'Case studies, branch locations', 'Job openings ഉള്ള careers പേജ്', 'പല നഗരങ്ങളിലെ search മനസ്സിൽ കണ്ട് ഉണ്ടാക്കിയത്'] }
  },
  kits: {
    h: 'തയ്യാറായ Kits',
    lead: 'Plan-ഉം ആവശ്യമുള്ള add-ons-ഉം ഒരുമിച്ച്, ഒരു ഫിക്സഡ് വിലയിൽ.',
    incl: 'ഇതിൽ ഉള്ളത്',
    plan: n => `${n} plan`,
    worth: amt => `വേറെ വേറെ എടുത്താൽ ${amt}`,
    note: 'Kit-ലും hosting, domain, business email ഉൾപ്പെടുന്നില്ല. എല്ലാ വിലയും + 18% GST.',
    waKit: (n, amt) => `നമസ്കാരം THV, ${n}-നെ (${amt} + GST) കുറിച്ച് അറിയണം.`,
    items: {
      godigital: 'ആദ്യമായി online വരുന്ന ഏത് കടയ്ക്കും സർവീസിനും',
      shoponline: 'Online ആയി ഓർഡറും പേയ്മെന്റും വാങ്ങാൻ ആഗ്രഹിക്കുന്ന കടകൾ',
      clinickit: 'ക്ലിനിക്, ഡെന്റിസ്റ്റ്, ഫിസിയോ, ഡയഗ്നോസ്റ്റിക് സെന്റർ',
      restokit: 'റെസ്റ്റോറന്റ്, കഫേ, ബേക്കറി, ക്ലൗഡ് കിച്ചൻ',
      schoolkit: 'സ്കൂൾ, കോച്ചിങ് ക്ലാസ്, അക്കാദമി'
    }
  },
  addons: {
    h: 'Add-ons, അവയുടെ വില',
    lead: 'ആവശ്യമുണ്ടെങ്കിൽ മാത്രം എടുക്കൂ. എല്ലാ വിലയും + 18% GST.',
    groups: { 'Get found': 'Google-ൽ കാണപ്പെടാൻ', 'Sell and get paid': 'വിൽക്കാം, പേയ്മെന്റ് വാങ്ങാം', 'Grow and manage': 'ബിസിനസ് വളർത്താം, നോക്കിനടത്താം', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'സ്വയം മാറ്റാം (CMS)', 'Content and care': 'Content, പരിപാലനം' },
    units: { 'one-time': 'ഒറ്റത്തവണ', 'per year': 'ഓരോ വർഷവും', 'per page': 'ഓരോ പേജിനും' },
    setup: 'setup ചാർജ്',
    from: amt => `${amt} മുതൽ`,
    planBased: (s, b, unit) => `Starter plans-നൊപ്പം ${s}, Business plans-നൊപ്പം ${b}, ${unit}`,
    min: n => `${n} അല്ലെങ്കിൽ അതിനു മുകളിലുള്ള plan-നൊപ്പം`,
    items: {
      cms1: ['CMS Edit', 'നിങ്ങളുടെ ഇപ്പോഴത്തെ പേജുകളിലെ text, photos, വിലകൾ, offers, തുറക്കുന്ന സമയം എന്നിവ ഫോണിൽ നിന്ന് സ്വയം മാറ്റാം. 1 login, ഓരോ മാറ്റവും save ആകും, undo ചെയ്യാം.', 'CMS വാർഷിക ചാർജ് നിങ്ങളുടെ login, ഓരോ മാറ്റത്തിന്റെയും backup, updates എന്നിവയ്ക്കാണ്.'],
      cms2: ['CMS Publish', 'CMS Edit-ലെ എല്ലാം, കൂടാതെ തയ്യാറായ layouts വഴി blog posts, news, gallery albums, FAQs, job openings, offer pages എന്നിവ സ്വയം ചേർക്കാം. Draft, preview, പിന്നീട് publish. 3 logins.', 'CMS വാർഷിക ചാർജ് നിങ്ങളുടെ login, ഓരോ മാറ്റത്തിന്റെയും backup, updates എന്നിവയ്ക്കാണ്.'],
      cms3: ['CMS Catalogue', 'CMS Publish-ലെ എല്ലാം, കൂടാതെ categories, filters ഉള്ള നിങ്ങളുടെ product അല്ലെങ്കിൽ service catalogue, branches, രണ്ടാം ഭാഷ, Excel-ൽ നിന്ന് import, publish-ന് മുമ്പ് approval. Roles സഹിതം 10 logins.', 'CMS വാർഷിക ചാർജ് നിങ്ങളുടെ login, ഓരോ മാറ്റത്തിന്റെയും backup, updates എന്നിവയ്ക്കാണ്.'],
      pay: ['Payment gateway', 'നിങ്ങളുടെ website-ൽ UPI, കാർഡ്, നെറ്റ് ബാങ്കിങ് വഴി പേയ്മെന്റ്. Gateway അവരുടെ ഫീസ് വേറെ എടുക്കും, KYC നിർബന്ധമാണ്.'],
      domain: ['Domain പേര്', 'നിങ്ങളുടെ സ്വന്തം .com, .in അല്ലെങ്കിൽ മറ്റൊരു വിലാസം, നിങ്ങളുടെ പേരിൽ വാങ്ങും. പേര് ഒഴിവുണ്ടോ എന്നതിനെ ആശ്രയിച്ചിരിക്കും; premium പേരുകൾക്ക് വില കൂടും.'],
      host: ['Hosting, SSL', 'വേഗമുള്ളതും സുരക്ഷിതവുമായ hosting, പൂട്ടിന്റെ അടയാളത്തോടെ (https).'],
      email: ['Business email', 'you@yourbrand.com പോലുള്ള വിലാസങ്ങൾ. Setup ഞങ്ങൾ ചെയ്യും; mailbox-ന്റെ ചാർജ് provider അവരുടെ നിരക്കിൽ എടുക്കും.', 'Business email mailbox-ന്റെ ബിൽ email provider അവരുടെ നിരക്കിൽ വേറെ തരും.'],
      gbp: ['Google Business Profile', 'Google Search-ലും Maps-ലും നിങ്ങളുടെ listing ഉണ്ടാക്കുകയോ ശരിയാക്കുകയോ ചെയ്യും, ഫോട്ടോ, സമയം, കാറ്റഗറി എന്നിവ സഹിതം.'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business-ൽ 25 വരെ products അല്ലെങ്കിൽ services, നിങ്ങളുടെ website-മായി ബന്ധിപ്പിച്ച്.'],
      book: ['Online booking', 'Website-ൽ നിന്ന് appointment, ടേബിൾ അല്ലെങ്കിൽ സർവീസ് slot ബുക്ക് ചെയ്യാം, email, WhatsApp alert സഹിതം.'],
      shop: ['Online shop', '50 വരെ products, cart, checkout സഹിതം. ഇതിന് Payment gateway add-on നിർബന്ധമാണ്.'],
      write: ['Content എഴുത്ത്', 'നിങ്ങൾ text എഴുതാത്ത പേജുകൾക്ക് ഞങ്ങൾ എഴുതിത്തരും.'],
      lang: ['രണ്ടാമത്തെ ഭാഷ', 'നിങ്ങളുടെ പേജുകൾ ഹിന്ദിയിലോ മലയാളം പോലുള്ള ഒരു പ്രാദേശിക ഭാഷയിലോ.'],
      pages: ['Extra പേജുകൾ', 'Plan-ൽ ഉള്ളതിനേക്കാൾ കൂടുതൽ പേജുകൾ.'],
      seo: ['SEO setup', 'Google-നായി page titles, descriptions, sitemap, Search Console, ബിസിനസ് വിവരങ്ങൾ.'],
      crm: ['Leads Sheet-ലേക്കോ CRM-ലേക്കോ', 'ഓരോ enquiry-യും തനിയെ Google Sheets-ലോ നിങ്ങളുടെ CRM-ലോ സേവ് ആകും.'],
      logo: ['Logo, brand kit', '2 ഡിസൈനുകളോടെ പുതിയ logo, ഒപ്പം നിങ്ങളുടെ നിറങ്ങളും fonts-ഉം.'],
      amc: ['വാർഷിക maintenance', 'Updates, backup, വർഷത്തിൽ 12 വരെ ചെറിയ മാറ്റങ്ങൾ.'],
      reviews: ['Reviews booster', 'സന്തോഷമുള്ള ഉപഭോക്താക്കളോട് Google review ചോദിക്കുന്ന ഒരു QR കാർഡും WhatsApp മെസേജും, ഒപ്പം website-ൽ reviews സെക്ഷനും.'],
      bill: ['GST invoice, payment links', 'നിങ്ങളുടെ ഫോണിൽ നിന്ന് GST invoice-ഉം UPI payment link-ഉം അയയ്ക്കാം. Billing tool അവരുടെ ഫീസ് എടുത്തേക്കാം.', 'Billing, payment tools അവരുടെ ഫീസ് വേറെ എടുക്കും.'],
      crmlite: ['CRM Lite', 'എല്ലാ enquiry-കളും ഒരു pipeline-ൽ, stages, follow-up reminder, ഒറ്റ ടാപ്പിൽ WhatsApp സഹിതം. Free അല്ലെങ്കിൽ കുറഞ്ഞ ചെലവുള്ള CRM-ൽ setup.'],
      thvcrm: ['THV CRM', 'ഞങ്ങളുടെ സ്വന്തം CRM: quotes, invoices, ടീം roles, reports, നിങ്ങളുടെ industry-ക്ക് അനുസരിച്ച് set up. Essential plan, 10 users വരെ, വാർഷിക bill.'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API-ൽ auto-reply, order, booking updates, broadcast lists.', 'ഓരോ WhatsApp conversation-നും Meta വേറെ ചാർജ് എടുക്കും.'],
      bot: ['24x7 chat assistant', 'നിങ്ങളുടെ website-ൽ ഒരു chat assistant, നിങ്ങളുടെ സ്വന്തം വിവരങ്ങൾ വെച്ച് സാധാരണ ചോദ്യങ്ങൾക്ക് മറുപടി നൽകും, രാവും പകലും leads ശേഖരിക്കും.', 'Chat assistant-ന് ഓരോ മാസവും chats-ന്റെ എണ്ണം അനുസരിച്ച് usage ചാർജ് ഉണ്ട്.'],
      dash: ['Owner dashboard', 'ഒരൊറ്റ സ്ക്രീനിൽ visitors, enquiries, calls, WhatsApp clicks, top pages. Growth, Enterprise plans-നൊപ്പം free.'],
      app: ['Website-ൽ നിന്ന് Android app', 'നിങ്ങളുടെ website, Play Store-ൽ Android app ആയി, നിങ്ങളുടെ icon-ഉം push notifications-ഉം സഹിതം.', 'Google Play-യുടെ ഒറ്റത്തവണ USD 25 developer fee വേറെ ആണ്.'],
      appboth: ['Android, iOS app', 'നിങ്ങളുടെ website, Play Store-ലും App Store-ലും app ആയി, push notifications സഹിതം.', 'Apple വർഷം തോറും USD 99-ഉം Google Play ഒറ്റത്തവണ USD 25-ഉം developer fee എടുക്കും, ഇവ വേറെ ആണ്.'],
      appcustom: ['Custom app', 'Login, orders അല്ലെങ്കിൽ bookings, admin panel എന്നിവയുള്ള custom Android, iOS app. Scope-ഉം വിലയും quotation-ൽ തീരുമാനിക്കും.', amt => `Custom app ${amt} മുതൽ; കൃത്യമായ വില നിങ്ങളുടെ quotation-ൽ ഉണ്ടാകും.`]
    }
  },
  terms: {
    h: 'പേയ്മെന്റ് എങ്ങനെ',
    items: {
      '70% advance to start, 30% before go-live': 'ജോലി തുടങ്ങാൻ 70% advance, website live ആകുന്നതിന് മുമ്പ് ബാക്കി 30%',
      'The website goes live after full payment': 'മുഴുവൻ പേയ്മെന്റും കിട്ടിയ ശേഷം website live ആകും',
      'Prices are fixed and include no hidden charges': 'വില ഫിക്സഡ് ആണ്, ഒളിഞ്ഞിരിക്കുന്ന ചാർജ് ഇല്ല',
      'All prices are plus 18% GST': 'എല്ലാ വിലയ്ക്കും 18% GST വേറെ',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan-ന്റെ വിലയിൽ hosting, domain, business email, add-ons ഒന്നും ഉൾപ്പെടുന്നില്ല',
      'Work starts when we have your text and photos': 'നിങ്ങളുടെ text-ഉം ഫോട്ടോകളും കിട്ടിയാൽ ജോലി തുടങ്ങും',
      'Changes after go-live are charged separately': 'Website live ആയ ശേഷമുള്ള മാറ്റങ്ങൾക്ക് ചാർജ് വേറെയാണ്'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website നെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ',
    items: [
      ['അഹമ്മദാബാദിൽ ഒരു website ചെയ്യാൻ എത്ര ചെലവാകും?', (s, e, g, n) => `ഞങ്ങളുടെ വില ഫിക്സഡ് ആണ്, എല്ലാ ഉപഭോക്താക്കൾക്കും ഒരേ വില, അഹമ്മദാബാദിലായാലും ഇന്ത്യയിൽ എവിടെയായാലും. Starter plans ${s} മുതൽ തുടങ്ങുന്നു. മൂന്ന് business ലെവലുകൾ: Essential ${e}, Growth ${g}, Enterprise ${n}. എല്ലാ വിലയും + 18% GST.`],
      ['തയ്യാറാകാൻ എത്ര സമയം എടുക്കും?', (a, b, c) => `Starter plans ന് ${a} മുതൽ ${b} working days, Essential, Growth എന്നിവയ്ക്ക് ${c} working days എടുക്കും, നിങ്ങളുടെ advance, text, ഫോട്ടോകൾ കിട്ടുന്ന ദിവസം മുതൽ. Enterprise ന്റെ സമയം നിങ്ങളുടെ quotation ൽ തീരുമാനിക്കും.`],
      ['Domain ഉം hosting ഉം കിട്ടുമോ?', (d, hs, hb, em) => `ഇവയുടെ വില വേറെയാണ്, അതുകൊണ്ട് ആവശ്യമുള്ളതിന് മാത്രം പണം നൽകിയാൽ മതി. Domain വർഷം ${d} മുതൽ, നിങ്ങളുടെ പേരിൽ വാങ്ങും. SSL ഉള്ള hosting Starter plans ൽ വർഷം ${hs}, business plans ൽ വർഷം ${hb}. നിങ്ങൾക്ക് ഇപ്പോൾ തന്നെ domain അല്ലെങ്കിൽ hosting ഉണ്ടെങ്കിൽ, അത് തന്നെ തുടരാം. Business email setup ${em}; mailbox ന്റെ ബിൽ email provider നൽകും.`],
      ['എനിക്ക് സ്വയം website മാറ്റാൻ കഴിയുമോ?', (r1, r2, amc, k, c) => `അതെ, നിങ്ങൾ ആഗ്രഹിക്കുന്നെങ്കിൽ. CMS ഉണ്ടെങ്കിൽ, ${c} setup മുതൽ, നിങ്ങളുടെ ഫോണിൽ നിന്ന് text, photos, വിലകൾ, offers എന്നിവ സ്വയം മാറ്റാം. CMS ഇല്ലെങ്കിൽ ഞങ്ങളുടെ ടീം മാറ്റങ്ങൾ വരുത്തും: website live ആകുന്നതിന് മുമ്പ് നിങ്ങളുടെ plan ൽ ${r1} മുതൽ ${r2} rounds മാറ്റങ്ങൾ ഉണ്ട്, ${amc} വാർഷികം മുതൽ yearly maintenance ൽ updates, backups, വർഷം ${k} വരെ ചെറിയ മാറ്റങ്ങൾ എന്നിവ ലഭിക്കും.`],
      ['ഫോണിൽ ശരിയായി പ്രവർത്തിക്കുമോ?', 'അതെ. ഓരോ website ഉം ഓരോ ഫോണിലും പ്രവർത്തിക്കും, call, WhatsApp ബട്ടണുകളോടൊപ്പം. Live ആകുന്നതിന് മുമ്പ് ഒരാൾ ഓരോ പേജും ചെറിയ ഫോൺ, ടാബ്‌ലെറ്റ്, ലാപ്‌ടോപ്പ്, വലിയ സ്ക്രീൻ എന്നിവയിൽ പരിശോധിക്കും.'],
      ['Website എന്റെ ബിസിനസിനായി ഉണ്ടാക്കുന്നതാണോ, അതോ template ആണോ?', 'Starter plans ൽ ഞങ്ങളുടെ sample library യിലെ ഡിസൈൻ നിങ്ങളുടെ നിറങ്ങൾ, നിങ്ങളുടെ text, ഫോട്ടോകൾ എന്നിവ ചേർത്ത് ഒരുക്കും. Essential നും അതിന് മുകളിലുള്ള plans നും ഡിസൈൻ നിങ്ങളുടെ ബിസിനസിനായി ഉണ്ടാക്കും. രണ്ടിലും website കൈകൊണ്ട് ഉണ്ടാക്കുന്നതാണ്, ഓരോ പേജും നിങ്ങളുടെ ബിസിനസിനെക്കുറിച്ചാണ്.'],
      ['Essential, Growth, Enterprise എന്നാൽ എന്താണ്?', (e, g, n, s) => `ഇവ മൂന്ന് ലെവലുകളാണ്, ഇവയുടെ live sample കൾ ഈ പേജിൽ തുറക്കാം, ലളിതം മുതൽ premium വരെ: Essential ${e}, Growth ${g}, Enterprise ${n}, ഓരോന്നും + 18% GST. ${s} മുതൽ തുടങ്ങുന്ന Starter plans ൽ Essential ഡിസൈൻ കുറച്ച് പേജുകളോടെ വരും.`],
      ['ഞങ്ങളുടെ website എന്തുപയോഗിച്ചാണ് നിർമ്മിക്കുന്നത്?', 'ഓരോ website ഉം standard HTML, CSS, JavaScript എന്നിവയിലാണ് നിർമ്മിക്കുന്നത്, എല്ലാ browser നും ഇതിനകം മനസ്സിലാകുന്ന ഭാഷകൾ. Page builder ഇല്ല, തയ്യാറായ WordPress theme ഇല്ല, plugin ഇല്ല. അതിനാൽ website ഫോണിൽ വേഗത്തിൽ പ്രവർത്തിക്കും, സുരക്ഷിതമായി സൂക്ഷിക്കാൻ എളുപ്പം, builder ന് monthly fee ഇല്ല.'],
      ['website ഞങ്ങളുടേതായിരിക്കുമോ, പിന്നീട് മറ്റൊരു developer ക്ക് പണിയെടുക്കാമോ?', 'അതെ. Domain നിങ്ങളുടെ പേരിൽ വാങ്ങുന്നു, നിങ്ങളുടെ text, photos, logo നിങ്ങളുടേതാണ്. Website standard code ആണ്, ഒരു builder നോടോ ഞങ്ങളോടോ ബന്ധിച്ചിട്ടില്ല, അതിനാൽ നിങ്ങൾക്ക് അത് മാറ്റാം അല്ലെങ്കിൽ പിന്നീട് മറ്റൊരു developer നെക്കൊണ്ട് പണിയെടുപ്പിക്കാം.'],
      ['എന്റെ website സുരക്ഷിതമാണോ?', 'ഓരോ പേജിലും പൂട്ടിന്റെ ചിഹ്നം (https) ഉണ്ട്. Update ചെയ്യേണ്ട plugin ഇല്ലാത്തതിനാൽ തകരാനോ ആക്രമിക്കപ്പെടാനോ ഉള്ള സാധ്യത വളരെ കുറവ്. Website വേഗതയുള്ള, സുരക്ഷിതമായ hosting ൽ പ്രവർത്തിക്കുന്നു, yearly maintenance ൽ പതിവ് updates ഉം backups ഉം ലഭിക്കും.'],
      ['Google ഉം AI assistants ഉം എന്റെ website കണ്ടെത്തുമോ?', 'Starter Plus മുതൽ എല്ലാ plan ലും Google search setup ഉണ്ട്, business plans ൽ search ന് തയ്യാറായ page titles ഉം sitemap ഉം കൂടി. നിങ്ങളുടെ ബിസിനസ് വിവരങ്ങൾ Google ഉം AI assistants ഉം വ്യക്തമായി വായിക്കുന്ന രീതിയിൽ എഴുതുന്നു. Ranking ആർക്കും സത്യസന്ധമായി ഉറപ്പ് നൽകാനാവില്ല, ഞങ്ങൾ ഒരിക്കലും നൽകാറില്ല.'],
      ['login, dashboard അല്ലെങ്കിൽ CRM നിർമ്മിക്കാമോ?', 'അതെ. Customer login, dashboard, THV CRM പോലുള്ള web apps ന് ഞങ്ങൾ React ഉം Next.js ഉം ഉപയോഗിക്കുന്നു, വേഗതയുള്ള, modern web apps ന് വ്യാപകമായി ഉപയോഗിക്കുന്ന tools. THV CRM നിങ്ങളുടെ data ഇന്ത്യയിലെ servers ൽ സൂക്ഷിക്കുന്നു.'],
      ['ഇന്ത്യക്ക് പുറത്തുള്ള clients നൊപ്പം നിങ്ങൾ ജോലി ചെയ്യുമോ?', 'അതെ. ഇന്ത്യക്ക് പുറത്തുള്ള clients ന് വിലകൾ US dollars ൽ കാണിക്കുന്നു, renew ആകുന്ന എന്തിനും വർഷത്തിൽ ഒരിക്കൽ ബിൽ ചെയ്യുന്നു. വിലകൾ നിശ്ചിതമാണ്, എല്ലാ international client നും ഒന്നുതന്നെ. ജോലി online ആയി നടക്കുന്നു, calls നിങ്ങളുടെ time zone അനുസരിച്ച് ക്രമീകരിക്കുന്നു.'],
      ['ഇന്ത്യക്ക് പുറത്തുള്ള clients ന് GST ഉണ്ടോ?', 'ഇന്ത്യയിൽ നിന്ന് ഇന്ത്യക്ക് പുറത്തുള്ള client ന് നൽകുന്ന സേവനങ്ങൾ Indian GST law പ്രകാരം export ആണ്, law ലെ വ്യവസ്ഥകൾ പാലിച്ചാൽ zero-rated, bank അല്ലെങ്കിൽ approved payment service വഴി foreign currency യിൽ payment ഉൾപ്പെടെ. വ്യവസ്ഥകൾ പാലിച്ചില്ലെങ്കിൽ, ഉദാഹരണത്തിന് Indian account ൽ നിന്ന് രൂപയിൽ payment അല്ലെങ്കിൽ ഇന്ത്യയിലെ billing address, 18% GST ചേർക്കും. നിങ്ങളുടെ രാജ്യത്തെ നികുതികൾ, ഉദാഹരണത്തിന് VAT അല്ലെങ്കിൽ local GST, നിങ്ങൾ തന്നെ കൈകാര്യം ചെയ്യും. അന്തിമ നികുതി നിങ്ങളുടെ proposal ലും invoice ലും കാണിക്കും.'],
      ['ഇന്ത്യയിലെ clients ന് GST എങ്ങനെ?', 'ഓരോ വിലയ്ക്കും 18% GST: Gujarat നുള്ളിലെ clients ന് 9% CGST ഉം 9% SGST ഉം, മറ്റ് സംസ്ഥാനങ്ങളിലെ clients ന് 18% IGST. ഇത് ഓരോ proposal ലും GST invoice ലും കാണിക്കും.'],
      ['ഇന്ത്യക്ക് പുറത്തുള്ള clients എങ്ങനെ payment ചെയ്യും?', 'International bank transfer വഴി, അല്ലെങ്കിൽ proposal നൊപ്പം അയയ്ക്കുന്ന international payment option വഴി. Payment US dollars ൽ, renew ആകുന്ന എന്തിനും വർഷത്തിൽ ഒരിക്കൽ ബിൽ ചെയ്യും.']
    ]
  },
  cta: {
    h: 'നിങ്ങളുടെ website-നെ കുറിച്ച് സംസാരിക്കാം',
    p: 'WhatsApp-ൽ മെസേജ് അയയ്ക്കൂ. ഞങ്ങളുടെ ടീം English, ഹിന്ദി, ഗുജറാത്തി എന്നീ ഭാഷകളിലാണ് മറുപടി തരുന്നത്. മുഴുവൻ കണക്ക് വേണമെങ്കിൽ detailed quote form പൂരിപ്പിക്കൂ, അതിൽ plan-ഉം add-ons-ഉം തിരഞ്ഞെടുത്താൽ GST ഉൾപ്പെടെ total കാണാം.',
    wa: 'WhatsApp-ൽ സംസാരിക്കാം',
    quote: 'Detailed quote വാങ്ങൂ',
    quoteNote: 'Quote form English-ൽ ആണ്.'
  },
  foot: 'Privacy, Terms, Disclaimer പേജുകൾ English-ൽ ആണ്.'
};
