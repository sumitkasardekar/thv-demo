// Gujarati strings for gu/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Gujarati a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'gu',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'કિંમત', inr: 'ભારતીય રૂપિયા', usd: 'અમેરિકન ડોલર', show: 'કિંમત બતાવો', note: 'Export માટે Indian GST નિયમો લાગુ પડે છે. ટેક્સ નોટ જુઓ.', link: 'ટેક્સ નોટ', noteReady: 'ભારત બહારના clients માટે Indian GST નથી (LUT હેઠળ export).', boxH: 'ટેક્સ નોટ', boxSum: 'ભારત બહારના clients: ટેક્સ', line: 'આ સામાન્ય માહિતી છે, ટેક્સ સલાહ નથી.', oneTime: 'એક વખતની કિંમત.' },
  name: 'ગુજરાતી',
  title: 'Sample websites અને ભાવ · The Harsmit Ventures',
  desc: n => `${n} જાતના બિઝનેસની sample websites જુઓ. ફિક્સ ભાવ, ₹4,999 + GSTથી. Domain, hosting, payment gateway જેવા add-onsના ભાવ પણ સાફ લખેલા છે.`,
  langLabel: 'ભાષા',
  nav: [['#samples', 'Samples'], ['#prices', 'ભાવ'], ['#addons', 'Add-ons'], ['#terms', 'પેમેન્ટ'], ['index.html#quote', 'Quote મેળવો']],
  talk: 'વાત કરો',
  waTalk: 'નમસ્તે THV, મારે મારા બિઝનેસની website વિશે વાત કરવી છે.',
  waMain: 'નમસ્તે THV, મેં તમારું ગુજરાતી પેજ જોયું. મારે મારા બિઝનેસ માટે website જોઈએ છે.',

  hero: {
    kick: (n, from) => `${n} જાતના બિઝનેસ · 3 ડિઝાઇન સ્ટાઇલ · ${from}થી`,
    h1: 'તમારા બિઝનેસ માટે બનાવેલી website. Generate કરેલી નહીં.',
    line: 'તમારા શબ્દો, તમારા ફોટા, તમારો બિઝનેસ. માણસો લખે છે, ડિઝાઇન કરે છે અને તપાસે છે.',
    p: from => `THV આખા ભારતમાં નાના અને વધતા બિઝનેસ માટે website બનાવે છે, દુકાન અને ક્લિનિકથી લઈને સ્કૂલ અને ફેક્ટરી સુધી. ફિક્સ ભાવ, ${from} + GSTથી. તમારો બિઝનેસ પસંદ કરો અને live sample ખોલો.`,
    prices: 'ભાવ જુઓ'
  },
  pick: {
    h: 'તમારા બિઝનેસનું sample પસંદ કરો',
    cat: 'કૅટેગરી', all: 'બધી કૅટેગરી', ind: 'તમારો બિઝનેસ', lvl: 'લેવલ',
    go: 'Sample website ખોલો',
    note: 'Sample websites English માં છે. તમારી પોતાની website ગુજરાતી, English કે બંને ભાષામાં બની શકે છે.'
  },
  groups: {
    'Online shops': 'ઓનલાઇન દુકાનો',
    'Retail': 'દુકાન અને શોરૂમ', 'Healthcare': 'હેલ્થકેર અને ક્લિનિક', 'Food & Hospitality': 'ખાણીપીણી, હોટલ અને કૅફે',
    'Property': 'પ્રોપર્ટી અને કન્સ્ટ્રક્શન', 'Professional': 'પ્રોફેશનલ સર્વિસ', 'Education': 'શિક્ષણ અને ટ્રેનિંગ',
    'Lifestyle': 'લાઇફસ્ટાઇલ અને ફિટનેસ', 'Industry & B2B': 'ફેક્ટરી અને B2B', 'Services': 'સર્વિસ',
    'Technology & Startups': 'ટેકનોલોજી અને સ્ટાર્ટઅપ',
    'Creators & Personal Brands': 'ક્રિએટર અને પર્સનલ બ્રાન્ડ',
    'Media & Entertainment': 'મીડિયા અને મનોરંજન',
    'Travel & Tourism': 'ટ્રાવેલ અને પ્રવાસન',
    'Agriculture': 'ખેતી',
    'Automotive': 'વાહનો અને ઓટોમોબાઇલ',
    'Events & Communities': 'ઇવેન્ટ અને કમ્યુનિટી'
  },
  gloss: {
    shopsarees: 'સાડી, ઓનલાઇન', shopspices: 'મસાલા, ઓનલાઇન', shophandicraft: 'હસ્તકલા, ઓનલાઇન', shopkids: 'બાળકોની વસ્તુઓ, ઓનલાઇન',
    appliances: 'AC, ROની દુકાન', electronics: 'મોબાઇલની દુકાન', grocery: 'કરિયાણું', fashion: 'કપડાં', jewellery: 'જ્વેલરી, સોની',
    furniture: 'ફર્નિચર', optical: 'ચશ્માંની દુકાન', pharmacy: 'મેડિકલ સ્ટોર', hardware: 'હાર્ડવેર', bakery: 'મીઠાઈ અને બેકરી',
    autodealer: 'કાર, બાઇક શોરૂમ', buildmat: 'ટાઇલ્સ, પ્લાય', autoparts: 'ઓટો પાર્ટ્સ, ટાયર', gifts: 'રમકડાં, સ્ટેશનરી',
    clinic: 'ડૉક્ટરનું દવાખાનું', dental: 'દાંતનું દવાખાનું', diagnostics: 'લેબ', hospital: 'હૉસ્પિટલ', physio: 'ફિઝિયો',
    petcare: 'પશુ દવાખાનું', ayurveda: 'આયુર્વેદ', ivf: 'IVF, મેટરનિટી', eyehospital: 'આંખની હૉસ્પિટલ', skinclinic: 'સ્કિન, હેર',
    homecare: 'હોમ નર્સિંગ', restaurant: 'રેસ્ટોરન્ટ', hotel: 'હોટલ, બેન્ક્વેટ', catering: 'કેટરિંગ', cloudkitchen: 'ટિફિન સર્વિસ',
    homeservices: 'પ્લમ્બર, ઇલેક્ટ્રિશિયન', florist: 'ફૂલની દુકાન', homeopathy: 'હોમિયોપેથી', dietician: 'ડાયેટિશિયન',
    resort: 'રિસોર્ટ, હોમસ્ટે', realestate: 'બિલ્ડર', interiors: 'ઇન્ટિરિયર', construction: 'કૉન્ટ્રાક્ટર', architect: 'આર્કિટેક્ટ',
    pg: 'હોસ્ટેલ, PG', ca: 'CA, ટેક્સ', legal: 'વકીલ', insurance: 'વીમો', loans: 'લોન', recruitment: 'નોકરી, HR',
    coaching: 'ટ્યુશન ક્લાસ', school: 'શાળા', college: 'કૉલેજ', studyabroad: 'વિદેશમાં ભણતર', academy: 'સંગીત, ડાન્સ', driving: 'ડ્રાઇવિંગ સ્કૂલ',
    salon: 'સલૂન, પાર્લર', gym: 'જિમ', photography: 'ફોટો સ્ટુડિયો', yoga: 'યોગ', textile: 'કાપડ ઉદ્યોગ', solar: 'સોલાર',
    gems: 'હીરા', security: 'સિક્યોરિટી ગાર્ડ', logistics: 'ટ્રાન્સપોર્ટ', packers: 'પેકર્સ મૂવર્સ', cleaning: 'સાફસફાઈ',
    pestcontrol: 'પેસ્ટ કંટ્રોલ', travel: 'ટ્રાવેલ્સ', auto: 'ગેરેજ', events: 'લગ્ન, ઇવેન્ટ', ngo: 'NGO, ટ્રસ્ટ', temple: 'મંદિર ટ્રસ્ટ',
    laundry: 'લોન્ડ્રી, ડ્રાય ક્લીન', cctv: 'CCTV', courier: 'કુરિયર', printing: 'પ્રિન્ટિંગ', pumps: 'પંપ, બોરવેલ', lifts: 'લિફ્ટ',
    turf: 'ટર્ફ, બોક્સ ક્રિકેટ', library: 'લાઇબ્રેરી, સ્ટડી રૂમ', bridal: 'બ્રાઇડલ મેકઅપ, મહેંદી', taxi: 'ટેક્સી, ભાડાની ગાડી',
    ceramics: 'ટાઇલ્સ, સેનિટરીવેર', dyes: 'ડાઇ, કેમિકલ', cnc: 'CNC જોબ વર્ક', brass: 'પિત્તળના પાર્ટ્સ', glass: 'કાચ, એલ્યુમિનિયમ બારી'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'અમારી પાસેથી તમને ક્યારેય નહીં મળે: નકામું text, નકલી ફોટા કે chatbot',
    h: 'તમને શું મળે છે',
    items: [
      ['નકામું text નહીં', 'દરેક લાઇન તમારા બિઝનેસ, તમારી સર્વિસ અને તમારા શહેર વિશે છે.'],
      ['નકલી ફોટા નહીં', 'તમારા પોતાના ફોટા અથવા સાચા licensed ફોટા. AI થી બનાવેલા ચહેરા કે પ્રોડક્ટ ક્યારેય નહીં.'],
      ['હાથે બનાવેલી', 'Drag-and-drop template નહીં, એટલે ઝડપી અને સાફ.'],
      ['એક માણસ તપાસે છે', 'નાના ફોનથી TV સુધી, દરેક સ્ક્રીન પર, live થતા પહેલા.'],
      ['સાચી ટીમ, જેને તમે ફોન કરી શકો', 'તમે THV સાથે વાત કરો છો, chatbot સાથે નહીં.']
    ],
    stepsH: 'અમે તમારી website કેવી રીતે બનાવીએ છીએ',
    steps: [
      ['અમે તમારો બિઝનેસ સમજીએ છીએ', 'તમારી સર્વિસ, ગ્રાહકો, ભાવ અને શહેર વિશે એક કોલ.'],
      ['અમે તમારા શબ્દો લખીએ છીએ', 'તમે કહો તેના પરથી સ્પષ્ટ, સરળ text, તમારી સાથે તપાસીને.'],
      ['અમે ડિઝાઇન કરીને બનાવીએ છીએ', 'હાથે, તમારા ફોટા, રંગો અને બ્રાન્ડ પ્રમાણે.'],
      ['અમે દરેક સ્ક્રીન પર તપાસીએ છીએ', 'નાના ફોન, ટેબ્લેટ, લેપટોપ અને મોટા TV, એક પછી એક.'],
      ['Live થતા પહેલા તમે મંજૂરી આપો છો', 'પહેલા તમે આખી website જુઓ છો અને ફેરફાર કહો છો.']
    ],
    dairy: 'ડેરી, દૂધ', oilmill: 'તેલ મિલ', flourmill: 'લોટ, ચોખા, દાળ મિલ', masala: 'મસાલા',
    fasteners: 'નટ બોલ્ટ', valves: 'વાલ્વ, પાઇપ ફિટિંગ', panels: 'ઇલેક્ટ્રિક પેનલ', peb: 'સ્ટીલ શેડ, ગોડાઉન'
  },
  sampleBox: {
    kick: 'નવું',
    h: 'હિન્દી sample website જુઓ',
    p: 'DailyBasket Supermart, એક કાલ્પનિક કરિયાણાની દુકાનની sample website, આખી હિન્દીમાં. જુઓ, તમારા ગ્રાહકોને પોતાની ભાષામાં website કેવી લાગશે. ગુજરાતીમાં પણ આવી જ website બને છે.',
    btn: 'હિન્દી sample website જુઓ'
  },
  levels: {
    h: '3 લેવલ, તમારી જરૂર પ્રમાણે',
    lead: 'દરેક બિઝનેસ માટે ત્રણ sample websites છે. જેટલો મોટો બિઝનેસ, એટલાં વધુ પેજ અને ફીચર.',
    from: 'થી',
    starterNote: from => `Starter plans (${from}થી)માં આ જ ડિઝાઇન ઓછાં પેજ સાથે મળે છે.`,
    open: 'આ લેવલ ખોલો',
    items: {
      basic: { pages: '20 પેજ સુધી', blurb: 'સાફ અને ઝડપી website, જેથી ગ્રાહકો તમને શોધી શકે અને સીધો સંપર્ક કરી શકે.',
        features: ['સાદી અને સાફ ડિઝાઇન', 'Enquiry form અને WhatsApp બટન', 'એક ટૅપમાં કૉલ અને Google Maps', 'Google setup અને analytics', 'દરેક ફોન પર બરાબર ચાલે'] },
      mid: { pages: '50 પેજ સુધી', blurb: 'વધુ પેજ, animation અને ભરોસો વધારતા સેક્શનવાળી મોટી website.',
        features: ['Essentialની બધી વસ્તુઓ', 'Scroll animation અને ચિત્રોવાળા સેક્શન', 'Industry કે product માટે અલગ પેજ', 'FAQ, blog અને reviews સેક્શન', 'Careers કે offers પેજ'] },
      enterprise: { pages: '80+ પેજ', blurb: 'Premium website, જે તમારા બિઝનેસને બજારના મોટા નામ જેવો દેખાડે.',
        features: ['Growthની બધી વસ્તુઓ', 'Premium animated ડિઝાઇન', 'Case studies અને branch locations', 'Job openings સાથે careers પેજ', 'ઘણા વિસ્તારોના searchને ધ્યાનમાં રાખીને બનેલી'] }
    }
  },
  pricing: {
    h: 'સીધા અને ફિક્સ ભાવ',
    lead: 'જે ભાવ દેખાય છે, એ જ ભરવાનો. કોઈ છુપો ચાર્જ નહીં, કોઈ ભાવતાલ નહીં: દરેક ગ્રાહક માટે એક જ ભાવ. Add-ons લેવા કે નહીં, એ તમારી મરજી.',
    exclB: 'Planના ભાવમાં ફક્ત ડિઝાઇન અને website બનાવવાનું કામ સામેલ છે.',
    excl: 'Hosting, domain, business email, payment gateway અને બીજા add-ons સામેલ નથી, તેનો ચાર્જ અલગ છે. નીચે જુઓ.',
    smallH: 'નાના બિઝનેસના plans', smallP: 'કૅફે, રેસ્ટોરન્ટ, સલૂન, દુકાનો અને લોકલ સર્વિસ માટે, જે ઘણી વાર પહેલી વાર online આવે છે.',
    bigH: 'Business plans', bigP: 'જામેલા બિઝનેસ, ફેક્ટરી, હૉસ્પિટલ, શાળા અને બ્રાન્ડ માટે, જેમને વધુ પેજ અને ખાસ ડિઝાઇન જોઈએ.',
    withGst: amt => `18% GST સાથે ${amt}`,
    planExcl: 'આમાં hosting, domain, business email કે બીજા add-ons સામેલ નથી.',
    ask: 'WhatsApp પર પૂછો',
    waPlan: (n, amt) => `નમસ્તે THV, મારે ${n} plan (${amt} + GST) વિશે જાણવું છે.`
  },
  plans: {
    starter: { best: 'કૅફે, સલૂન, ટિફિન સર્વિસ, ટ્યુશન અને નાની દુકાનો', pages: '6 પેજ સુધી', days: '7 કામકાજના દિવસ',
      features: ['અમારી sample libraryની ડિઝાઇન, તમારા રંગોમાં', 'દરેક ફોન પર બરાબર ચાલે', 'WhatsApp, કૉલ અને enquiry બટન', 'Google Maps અને દુકાન ખૂલવાનો સમય', 'તમે text અને ફોટા મોકલો, અમે મૂકી દઈશું', 'ફેરફારનો 1 રાઉન્ડ'] },
    starterplus: { tag: 'સૂચવેલ', best: 'રેસ્ટોરન્ટ, ક્લિનિક, બુટિક અને લોકલ સર્વિસ', pages: '8 પેજ સુધી', days: '7 કામકાજના દિવસ',
      features: ['Starterની બધી વસ્તુઓ', '3માંથી કોઈ પણ ડિઝાઇન સ્ટાઇલ', 'મેનુ, ભાવપત્રક કે ગેલેરી પેજ', 'હોમ પેજનું text અમે લખીશું', 'Google searchનું બેઝિક setup', 'ફેરફારના 2 રાઉન્ડ'] },
    starterpro: { best: 'વધુ સર્વિસ કે 2 બ્રાન્ચવાળા નાના બિઝનેસ', pages: '12 પેજ સુધી', days: '10 કામકાજના દિવસ',
      features: ['Starter Plusની બધી વસ્તુઓ', 'દરેક પેજનું text અમે લખીશું', 'Scroll animation', 'Offers, FAQ અને reviews સેક્શન', 'Google Analytics setup', 'ફેરફારના 3 રાઉન્ડ'] },
    essential: { best: 'જામેલા બિઝનેસ અને સર્વિસ ફર્મ', pages: '20 પેજ સુધી', days: '15 કામકાજના દિવસ',
      features: ['Starter Proની બધી વસ્તુઓ', 'તમારા બિઝનેસ માટે બનાવેલી ડિઝાઇન', 'દરેક મુખ્ય સર્વિસનું અલગ પેજ', 'Search માટે તૈયાર page titles અને sitemap', 'ફેરફારના 3 રાઉન્ડ'] },
    growth: { tag: 'વધુ પેજ', best: 'મેન્યુફેક્ચરર, હૉસ્પિટલ, શાળા અને ઘણી સર્વિસવાળી ફર્મ', pages: '50 પેજ સુધી', days: '15 કામકાજના દિવસ',
      features: ['Essentialની બધી વસ્તુઓ', 'Industry કે product માટે અલગ પેજ', 'Blog, FAQ અને reviews', 'Careers કે offers પેજ', 'ચિત્રોવાળા સેક્શન અને scroll animation'] },
    enterprise: { best: 'મોટી બ્રાન્ડ, ગ્રુપ અને ઘણી જગ્યાએ ફેલાયેલા બિઝનેસ', pages: '80+ પેજ', days: 'Quotationમાં નક્કી થશે',
      features: ['Growthની બધી વસ્તુઓ', 'Premium animated ડિઝાઇન', 'Case studies અને branch locations', 'Job openings સાથે careers પેજ', 'ઘણાં શહેરોના searchને ધ્યાનમાં રાખીને બનેલી'] }
  },
  kits: {
    h: 'તૈયાર Kits',
    lead: 'Plan અને જરૂરી add-ons એકસાથે, એક ફિક્સ ભાવમાં.',
    incl: 'આમાં સામેલ',
    plan: n => `${n} plan`,
    worth: amt => `અલગ અલગ લો તો ${amt}`,
    note: 'Kitમાં પણ hosting, domain અને business email સામેલ નથી. બધા ભાવ + 18% GST.',
    waKit: (n, amt) => `નમસ્તે THV, મારે ${n} (${amt} + GST) વિશે જાણવું છે.`,
    items: {
      godigital: 'પહેલી વાર online આવતી કોઈ પણ દુકાન કે સર્વિસ',
      shoponline: 'Online ઑર્ડર અને પેમેન્ટ લેવા માગતી દુકાનો',
      clinickit: 'ક્લિનિક, ડેન્ટિસ્ટ, ફિઝિયો અને ડાયગ્નોસ્ટિક સેન્ટર',
      restokit: 'રેસ્ટોરન્ટ, કૅફે, બેકરી અને ક્લાઉડ કિચન',
      schoolkit: 'શાળા, ટ્યુશન ક્લાસ અને એકેડેમી'
    }
  },
  addons: {
    h: 'Add-ons અને તેના ભાવ',
    lead: 'જરૂર હોય તો જ લો. બધા ભાવ + 18% GST.',
    groups: { 'Get found': 'Google પર દેખાઓ', 'Sell and get paid': 'વેચો અને પેમેન્ટ લો', 'Grow and manage': 'બિઝનેસ વધારો અને સંભાળો', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'જાતે બદલો (CMS)', 'Content and care': 'Content અને સંભાળ' },
    units: { 'one-time': 'એક વાર', 'per year': 'દર વર્ષે', 'per page': 'દર પેજ' },
    setup: 'setup ચાર્જ',
    from: amt => `${amt}થી શરૂ`,
    planBased: (s, b, unit) => `Starter plans સાથે ${s}, Business plans સાથે ${b}, ${unit}`,
    min: n => `${n} કે તેનાથી ઉપરના plan સાથે`,
    items: {
      cms1: ['CMS Edit', 'તમારા હાલના પેજ પર text, photos, ભાવ, offers અને સમય તમારા ફોનથી જાતે બદલો. 1 login, દરેક ફેરફાર save અને undo થઈ શકે.', 'CMSનો વાર્ષિક ચાર્જ તમારા login, દરેક ફેરફારના backup અને updates માટે છે.'],
      cms2: ['CMS Publish', 'CMS Editનું બધું, સાથે blog posts, news, gallery albums, FAQs, job openings અને offer pages તૈયાર layoutsથી જાતે ઉમેરો. Draft, preview અને પછીની તારીખે publish. 3 logins.', 'CMSનો વાર્ષિક ચાર્જ તમારા login, દરેક ફેરફારના backup અને updates માટે છે.'],
      cms3: ['CMS Catalogue', 'CMS Publishનું બધું, સાથે categories અને filters સાથે તમારો product કે service catalogue, branches, બીજી ભાષા, Excelથી import અને publish પહેલાં approval. Roles સાથે 10 logins.', 'CMSનો વાર્ષિક ચાર્જ તમારા login, દરેક ફેરફારના backup અને updates માટે છે.'],
      pay: ['Payment gateway', 'તમારી website પર UPI, કાર્ડ અને નેટ બેન્કિંગથી પેમેન્ટ. Gateway પોતાની ફી અલગથી લે છે અને KYC જરૂરી છે.'],
      domain: ['Domain નામ', 'તમારું પોતાનું .com, .in કે બીજું સરનામું, તમારા નામે ખરીદાશે. નામ ખાલી મળે તેના પર આધાર; premium નામ મોંઘાં હોય છે.'],
      host: ['Hosting અને SSL', 'ઝડપી અને સુરક્ષિત hosting, તાળાના નિશાન (https) સાથે.'],
      email: ['Business email', 'you@yourbrand.com જેવાં સરનામાં. Setup અમે કરીશું; mailboxનો ચાર્જ provider પોતાના ભાવે લે છે.', 'Business emailના mailboxનું બિલ email provider પોતાના ભાવે અલગથી આપે છે.'],
      gbp: ['Google Business Profile', 'Google Search અને Maps પર તમારું listing બનાવવું કે સુધારવું, ફોટા, સમય અને કૅટેગરી સાથે.'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business પર 25 સુધી products કે services, તમારી website સાથે જોડાયેલાં.'],
      book: ['Online booking', 'Website પરથી appointment, ટેબલ કે સર્વિસ slot બુક થાય, email અને WhatsApp alert સાથે.'],
      shop: ['Online shop', '50 સુધી products, cart અને checkout સાથે. આ માટે Payment gateway add-on જરૂરી છે.'],
      write: ['Content લખવું', 'જે પેજનું text તમે નથી લખ્યું, તે અમે લખીશું.'],
      lang: ['બીજી ભાષા', 'તમારાં પેજનું ગુજરાતી, હિન્દી કે બીજી લોકલ ભાષામાં વર્ઝન.'],
      pages: ['વધારાનાં પેજ', 'Planમાં છે તેના કરતાં વધુ પેજ.'],
      seo: ['SEO setup', 'Google માટે page titles, descriptions, sitemap, Search Console અને બિઝનેસની માહિતી.'],
      crm: ['Leads Sheet કે CRMમાં', 'દરેક enquiry આપમેળે Google Sheets કે તમારા CRMમાં સેવ થાય.'],
      logo: ['Logo અને brand kit', '2 ડિઝાઇન સાથે નવો logo, અને તમારા રંગ અને fonts.'],
      amc: ['વાર્ષિક maintenance', 'Updates, backup અને વર્ષમાં 12 સુધી નાના ફેરફાર.'],
      reviews: ['Reviews booster', 'QR કાર્ડ અને WhatsApp મેસેજ, જે ખુશ ગ્રાહકોને Google review આપવા કહે, સાથે website પર reviews સેક્શન.'],
      bill: ['GST invoice અને payment links', 'તમારા ફોનથી GST invoice અને UPI payment link મોકલો. Billing tool પોતાની ફી લઈ શકે છે.', 'Billing અને payment tools પોતાની ફી અલગથી લે છે.'],
      crmlite: ['CRM Lite', 'દરેક enquiry એક pipelineમાં, stages, follow-up reminder અને એક ટૅપમાં WhatsApp સાથે. Free કે ઓછા ખર્ચવાળા CRM પર setup.'],
      thvcrm: ['THV CRM', 'અમારું પોતાનું CRM: quotes, invoices, ટીમના roles અને reports, તમારી industry મુજબ set up. Essential plan, 10 users સુધી, વાર્ષિક bill.'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API પર auto-reply, order અને booking updates, અને broadcast lists.', 'Meta દરેક WhatsApp conversationનો ચાર્જ અલગથી લે છે.'],
      bot: ['24x7 chat assistant', 'તમારી website પર chat assistant, જે તમારી પોતાની માહિતીથી સામાન્ય સવાલોના જવાબ આપે અને દિવસ-રાત leads ભેગા કરે.', 'Chat assistantનો દર મહિને chats પ્રમાણે usage ચાર્જ લાગે છે.'],
      dash: ['Owner dashboard', 'એક જ સ્ક્રીન પર visitors, enquiries, calls, WhatsApp clicks અને top pages. Growth અને Enterprise સાથે free.'],
      app: ['Websiteમાંથી Android app', 'તમારી website, Play Store પર Android app તરીકે, તમારા icon અને push notifications સાથે.', 'Google Playની one-time USD 25 developer fee અલગથી લાગે છે.'],
      appboth: ['Android અને iOS app', 'તમારી website, Play Store અને App Store પર app તરીકે, push notifications સાથે.', 'Apple દર વર્ષે USD 99 અને Google Play one-time USD 25 developer fee લે છે, જે અલગથી લાગે છે.'],
      appcustom: ['Custom app', 'Login, orders કે bookings અને admin panelવાળી custom Android અને iOS app. Scope અને ભાવ quotationમાં નક્કી થશે.', amt => `Custom app ${amt}થી શરૂ; પાકો ભાવ તમારી quotationમાં હશે.`]
    }
  },
  terms: {
    h: 'પેમેન્ટ કેવી રીતે થાય છે',
    items: {
      '70% advance to start, 30% before go-live': 'કામ શરૂ કરવા 70% advance, website live થાય તે પહેલાં બાકીના 30%',
      'The website goes live after full payment': 'પૂરું પેમેન્ટ થયા પછી website live થાય છે',
      'Prices are fixed and include no hidden charges': 'ભાવ ફિક્સ છે, કોઈ છુપો ચાર્જ નથી',
      'All prices are plus 18% GST': 'બધા ભાવ પર 18% GST અલગથી',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Planના ભાવમાં hosting, domain, business email કે કોઈ add-on સામેલ નથી',
      'Work starts when we have your text and photos': 'તમારું text અને ફોટા મળે પછી કામ શરૂ થાય છે',
      'Changes after go-live are charged separately': 'Website live થયા પછીના ફેરફારનો ચાર્જ અલગ છે'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website વિશે સવાલ',
    items: [
      ['અમદાવાદમાં website બનાવવાનો ખર્ચ કેટલો થાય?', (s, e, g, n) => `અમારા ભાવ ફિક્સ છે અને દરેક ગ્રાહક માટે સરખા છે, અમદાવાદમાં કે ભારતમાં ગમે ત્યાં. Starter plans ${s}થી શરૂ થાય છે. ત્રણ business લેવલ છે: Essential ${e}, Growth ${g} અને Enterprise ${n}. બધા ભાવ + 18% GST છે.`],
      ['Website બનતા કેટલો સમય લાગે?', (a, b, c) => `Starter plansમાં ${a} થી ${b} working days અને Essential અને Growthમાં ${c} working days લાગે છે, તમારું advance, text અને ફોટા મળે ત્યારથી. Enterpriseનો સમય તમારા quotationમાં નક્કી થાય છે.`],
      ['શું domain અને hosting મળે છે?', (d, hs, hb, em) => `તેના ભાવ અલગ છે, જેથી તમે ફક્ત જરૂરી વસ્તુના પૈસા આપો. Domain વર્ષે ${d}થી, તમારા નામે લેવાય છે. SSL સાથે hosting Starter plans પર વર્ષે ${hs} અને business plans પર વર્ષે ${hb} છે. તમારી પાસે પહેલેથી domain કે hosting હોય તો એ જ ચાલુ રહેશે. Business email setup ${em} છે; mailboxનું બિલ email provider આપે છે.`],
      ['શું હું જાતે website બદલી શકું?', (r1, r2, amc, k, c) => `હા, જો તમે ઇચ્છો. CMS સાથે, ${c} setupથી, તમે તમારા ફોનથી text, photos, ભાવ અને offers જાતે બદલી શકો. CMS વિના ફેરફાર અમારી ટીમ કરે છે: website live થાય તે પહેલાં તમારા planમાં ${r1} થી ${r2} rounds ના ફેરફાર સામેલ છે, અને ${amc} વાર્ષિકથી yearly maintenanceમાં updates, backups અને વર્ષમાં ${k} સુધી નાના ફેરફાર મળે છે.`],
      ['શું website ફોન પર બરાબર ચાલશે?', 'હા. દરેક website દરેક ફોન પર ચાલે છે, call અને WhatsApp બટન સાથે. Live થતા પહેલા એક માણસ દરેક પેજ નાના ફોન, ટેબ્લેટ, લેપટોપ અને મોટી સ્ક્રીન પર તપાસે છે.'],
      ['Website મારા બિઝનેસ માટે બને છે કે template હોય છે?', 'Starter plansમાં અમારી sample libraryની ડિઝાઇન તમારા રંગો, તમારા text અને ફોટા સાથે ગોઠવાય છે. Essential અને તેનાથી ઉપરના plansમાં ડિઝાઇન તમારા બિઝનેસ માટે બને છે. બંનેમાં website હાથે બને છે અને દરેક પેજ તમારા બિઝનેસ વિશે હોય છે.'],
      ['Essential, Growth અને Enterprise એટલે શું?', (e, g, n, s) => `આ ત્રણ લેવલ છે જેના live sample તમે આ પેજ પર ખોલી શકો, સાદાથી premium સુધી: Essential ${e}, Growth ${g} અને Enterprise ${n}, દરેક + 18% GST. ${s}થી શરૂ થતા Starter plansમાં Essential ડિઝાઇન ઓછા પેજ સાથે હોય છે.`],
      ['તમે અમારી website શેનાથી બનાવો છો?', 'અમે દરેક website standard HTML, CSS અને JavaScriptમાં બનાવીએ છીએ, જે ભાષાઓ દરેક browser પહેલેથી સમજે છે. કોઈ page builder નહીં, કોઈ તૈયાર WordPress theme નહીં અને કોઈ plugin નહીં. તેથી website ફોન પર ઝડપથી ચાલે છે, સુરક્ષિત રાખવી સરળ રહે છે અને builderની કોઈ monthly fee નથી.'],
      ['શું website અમારી રહેશે, અને પછી બીજો developer તેના પર કામ કરી શકે?', 'હા. Domain તમારા નામે ખરીદાય છે, અને તમારો text, photos અને logo તમારા છે. Website standard code છે જે કોઈ builder કે અમારી સાથે બંધાયેલી નથી, તેથી તમે તેને ખસેડી શકો કે પછી બીજા developer પાસે કામ કરાવી શકો.'],
      ['શું મારી website સુરક્ષિત છે?', 'દરેક પેજ પર તાળાનું ચિહ્ન (https) હોય છે. Update કરવા માટે કોઈ plugin નથી, તેથી તૂટવાની કે હુમલાની શક્યતા ઘણી ઓછી છે. Website ઝડપી અને સુરક્ષિત hosting પર ચાલે છે, અને yearly maintenanceમાં નિયમિત updates અને backups મળે છે.'],
      ['શું Google અને AI assistants મારી website શોધી શકશે?', 'Starter Plusથી દરેક planમાં Google search setup છે, અને business plansમાં search માટે તૈયાર page titles અને sitemap પણ. તમારા બિઝનેસની માહિતી એવી રીતે લખાય છે કે Google અને AI assistants તેને સ્પષ્ટ વાંચી શકે. Rankingનું વચન કોઈ પ્રામાણિકપણે આપી શકે નહીં, અને અમે ક્યારેય આપતા નથી.'],
      ['શું તમે login, dashboard કે CRM બનાવી શકો?', 'હા. Customer login, dashboard અને THV CRM જેવી web apps માટે અમે React અને Next.js વાપરીએ છીએ, જે ઝડપી અને modern web apps માટે બહુ વપરાતા tools છે. THV CRM તમારો data ભારતના servers પર રાખે છે.'],
      ['શું તમે ભારત બહારના clients સાથે કામ કરો છો?', 'હા. ભારત બહારના clients માટે ભાવ US dollars માં દેખાય છે, અને જે પણ વસ્તુ renew થાય તેનું બિલ વર્ષમાં એક વાર આવે છે. ભાવ ફિક્સ છે અને દરેક international client માટે સરખા છે. કામ online થાય છે, અને calls તમારા time zone પ્રમાણે ગોઠવાય છે.'],
      ['શું ભારત બહારના clients પાસેથી GST લેવાય છે?', 'ભારતથી ભારત બહારના client ને અપાતી સેવાઓ Indian GST law મુજબ export ગણાય છે, અને law ની શરતો પૂરી થાય તો zero-rated છે, જેમાં bank કે approved payment service દ્વારા foreign currency માં payment સામેલ છે. શરતો પૂરી ન થાય, જેમ કે Indian account થી રૂપિયામાં payment કે ભારતનું billing address, તો 18% GST ઉમેરાય છે. તમારા દેશના ટેક્સ, જેમ કે VAT કે local GST, તમે જાતે સંભાળો છો. અંતિમ ટેક્સ તમારા proposal અને invoice પર દેખાય છે.'],
      ['ભારતના clients માટે GST કેવી રીતે લાગે છે?', 'દરેક ભાવ + 18% GST છે: Gujarat ની અંદરના clients માટે 9% CGST અને 9% SGST, બીજા રાજ્યોના clients માટે 18% IGST. તે દરેક proposal અને GST invoice પર દેખાય છે.'],
      ['ભારત બહારના clients payment કેવી રીતે કરે છે?', 'International bank transfer થી, કે proposal સાથે મોકલેલા international payment option થી. Payment US dollars માં થાય છે, અને જે પણ વસ્તુ renew થાય તેનું બિલ વર્ષમાં એક વાર આવે છે.']
    ]
  },
  cta: {
    h: 'તમારી website વિશે વાત કરો',
    p: 'WhatsApp પર ગુજરાતી, હિન્દી કે English માં મેસેજ કરો. પૂરો હિસાબ જોઈએ તો detailed quote form ભરો, તેમાં plan અને add-ons પસંદ કરીને GST સાથે total દેખાય છે.',
    wa: 'WhatsApp પર વાત કરો',
    quote: 'Detailed quote મેળવો',
    quoteNote: 'Quote form English માં છે.'
  },
  foot: 'Privacy, Terms અને Disclaimer પેજ English માં છે.'
};
