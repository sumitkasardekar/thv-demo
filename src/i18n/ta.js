// Tamil strings for ta/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Tamil a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'ta',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'விலை', inr: 'இந்திய ரூபாய்', usd: 'அமெரிக்க டாலர்', show: 'விலையைக் காட்டு', note: 'Export க்கு Indian GST விதிகள் பொருந்தும். டாக்ஸ் நோட் பாருங்கள்.', link: 'டாக்ஸ் நோட்', noteReady: 'இந்தியாவுக்கு வெளியே உள்ள clients க்கு Indian GST இல்லை (LUT கீழ் export).', boxH: 'டாக்ஸ் நோட்', boxSum: 'இந்தியாவுக்கு வெளியே உள்ள clients: டாக்ஸ்', line: 'இது பொதுவான தகவல், டாக்ஸ் ஆலோசனை அல்ல.', oneTime: 'ஒருமுறை விலை.' },
  name: 'தமிழ்',
  title: 'Sample websites மற்றும் விலைகள் · The Harsmit Ventures',
  desc: n => `${n} வகையான பிசினஸ்களுக்கான sample websites பாருங்கள். நிலையான விலை, ₹4,999 + GST முதல். Domain, hosting போன்ற add-ons விலைகளும் தெளிவாக உள்ளன.`,
  langLabel: 'மொழி',
  nav: [['#samples', 'Samples'], ['#prices', 'விலை'], ['#addons', 'Add-ons'], ['#terms', 'பணம் செலுத்துதல்'], ['index.html#quote', 'Quote பெறுங்கள்']],
  talk: 'பேசுங்கள்',
  waTalk: 'வணக்கம் THV, என் பிசினஸ் website பற்றி பேச வேண்டும்.',
  waMain: 'வணக்கம் THV, உங்கள் தமிழ் பக்கத்தைப் பார்த்தேன். என் பிசினஸுக்கு ஒரு website வேண்டும்.',

  hero: {
    kick: (n, from) => `${n} வகையான பிசினஸ் · 3 டிசைன் ஸ்டைல் · ${from} முதல்`,
    h1: 'உங்கள் பிசினஸுக்காக உருவாக்கிய website. Generate செய்தது அல்ல.',
    line: 'உங்கள் வார்த்தைகள், உங்கள் போட்டோக்கள், உங்கள் பிசினஸ். மனிதர்கள் எழுதி, டிசைன் செய்து, சரிபார்க்கிறார்கள்.',
    p: from => `THV இந்தியா முழுவதும் சிறிய மற்றும் வளரும் பிசினஸ்களுக்கு website உருவாக்குகிறது, கடைகள், கிளினிக்குகள் முதல் பள்ளிகள், தொழிற்சாலைகள் வரை. நிலையான விலைகள், ${from} + GST முதல். உங்கள் பிசினஸைத் தேர்ந்தெடுத்து live sample ஐத் திறங்கள்.`,
    prices: 'விலைகளைப் பாருங்கள்'
  },
  pick: {
    h: 'உங்கள் பிசினஸுக்கான sample-ஐத் தேர்ந்தெடுங்கள்',
    cat: 'வகை', all: 'எல்லா வகைகளும்', ind: 'உங்கள் பிசினஸ்', lvl: 'லெவல்',
    go: 'Sample website-ஐத் திறக்கவும்',
    note: 'Sample websites English-ல் உள்ளன. உங்கள் சொந்த website தமிழ், English அல்லது இரண்டு மொழிகளிலும் தயாரிக்கலாம்.'
  },
  groups: {
    'Online shops': 'ஆன்லைன் கடைகள்',
    'Retail': 'கடைகள் மற்றும் ஷோரூம்கள்', 'Healthcare': 'மருத்துவம் மற்றும் கிளினிக்', 'Food & Hospitality': 'உணவு, ஹோட்டல் மற்றும் கஃபே',
    'Property': 'சொத்து மற்றும் கட்டுமானம்', 'Professional': 'தொழில்முறை சேவைகள்', 'Education': 'படிப்பு மற்றும் பயிற்சி',
    'Lifestyle': 'லைஃப்ஸ்டைல் மற்றும் ஃபிட்னஸ்', 'Industry & B2B': 'தொழிற்சாலை மற்றும் B2B', 'Services': 'சேவைகள்',
    'Technology & Startups': 'தொழில்நுட்பம் மற்றும் ஸ்டார்ட்அப்',
    'Creators & Personal Brands': 'கிரியேட்டர் மற்றும் பர்சனல் பிராண்ட்',
    'Media & Entertainment': 'மீடியா மற்றும் பொழுதுபோக்கு',
    'Travel & Tourism': 'பயணம் மற்றும் சுற்றுலா',
    'Agriculture': 'விவசாயம்',
    'Automotive': 'வாகனங்கள் மற்றும் ஆட்டோமொபைல்',
    'Events & Communities': 'நிகழ்ச்சிகள் மற்றும் சமூகங்கள்'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'புடவைகள், ஆன்லைன்', shopspices: 'மசாலா, ஆன்லைன்', shophandicraft: 'கைவினைப் பொருட்கள், ஆன்லைன்', shopkids: 'குழந்தைப் பொருட்கள், ஆன்லைன்',
    appliances: 'AC, RO கடை', electronics: 'மொபைல் கடை', grocery: 'மளிகைக் கடை', fashion: 'துணிக்கடை', jewellery: 'நகைக்கடை',
    furniture: 'ஃபர்னிச்சர்', optical: 'கண்ணாடிக் கடை', pharmacy: 'மெடிக்கல் ஷாப்', hardware: 'ஹார்டுவேர்', bakery: 'ஸ்வீட்ஸ் மற்றும் பேக்கரி',
    autodealer: 'கார், பைக் ஷோரூம்', buildmat: 'டைல்ஸ், பிளைவுட்', autoparts: 'ஆட்டோ பார்ட்ஸ், டயர்', gifts: 'பொம்மைகள், ஸ்டேஷனரி',
    clinic: 'டாக்டர் கிளினிக்', dental: 'பல் கிளினிக்', diagnostics: 'லேப்', hospital: 'மருத்துவமனை', physio: 'பிசியோ',
    petcare: 'கால்நடை கிளினிக்', ayurveda: 'ஆயுர்வேதம்', ivf: 'IVF, பிரசவம்', eyehospital: 'கண் மருத்துவமனை', skinclinic: 'தோல், முடி',
    homecare: 'வீட்டில் நர்சிங்', restaurant: 'உணவகம்', hotel: 'ஹோட்டல், மண்டபம்', catering: 'கேட்டரிங்', cloudkitchen: 'டிஃபன் சர்வீஸ்',
    homeservices: 'பிளம்பர், எலக்ட்ரீஷியன்', florist: 'பூக்கடை', homeopathy: 'ஹோமியோபதி', dietician: 'டயட்டீஷியன்',
    resort: 'ரிசார்ட், ஹோம்ஸ்டே', realestate: 'பில்டர்', interiors: 'இன்டீரியர்', construction: 'கான்ட்ராக்டர்', architect: 'ஆர்கிடெக்ட்',
    pg: 'ஹாஸ்டல், PG', ca: 'CA, வரி', legal: 'வக்கீல்', insurance: 'காப்பீடு', loans: 'லோன்', recruitment: 'வேலைவாய்ப்பு, HR',
    coaching: 'கோச்சிங் கிளாஸ்', school: 'பள்ளி', college: 'கல்லூரி', studyabroad: 'வெளிநாட்டுப் படிப்பு', academy: 'இசை, நடனம்', driving: 'டிரைவிங் ஸ்கூல்',
    salon: 'சலூன், பியூட்டி பார்லர்', gym: 'ஜிம்', photography: 'போட்டோ ஸ்டுடியோ', yoga: 'யோகா', textile: 'ஜவுளித் தொழில்', solar: 'சோலார்',
    gems: 'வைரம்', security: 'செக்யூரிட்டி', logistics: 'டிரான்ஸ்போர்ட்', packers: 'பேக்கர்ஸ் மூவர்ஸ்', cleaning: 'சுத்தம் செய்தல்',
    pestcontrol: 'பூச்சி கட்டுப்பாடு', travel: 'டிராவல்ஸ்', auto: 'வொர்க்ஷாப்', events: 'கல்யாணம், நிகழ்ச்சிகள்', ngo: 'NGO, அறக்கட்டளை', temple: 'கோயில் அறக்கட்டளை',
    laundry: 'லாண்டரி, டிரை கிளீனிங்', cctv: 'CCTV', courier: 'கூரியர்', printing: 'பிரிண்டிங்', pumps: 'பம்ப், போர்வெல்', lifts: 'லிஃப்ட்',
    turf: 'டர்ஃப், பாக்ஸ் கிரிக்கெட்', library: 'நூலகம், படிப்பு அறை', bridal: 'மணப்பெண் அலங்காரம், மருதாணி', taxi: 'டாக்சி, வாடகை கார்',
    ceramics: 'டைல்ஸ், சானிட்டரிவேர்', dyes: 'டை, கெமிக்கல்', cnc: 'CNC ஜாப் வொர்க்', brass: 'பித்தளை பாகங்கள்', glass: 'கண்ணாடி, அலுமினியம் ஜன்னல்'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'எங்களிடம் உங்களுக்கு ஒருபோதும் கிடைக்காதவை: வெற்று text, போலி போட்டோக்கள், chatbot',
    h: 'உங்களுக்கு என்ன கிடைக்கும்',
    items: [
      ['வெற்று text இல்லை', 'ஒவ்வொரு வரியும் உங்கள் பிசினஸ், உங்கள் சேவைகள், உங்கள் ஊர் பற்றியது.'],
      ['போலி போட்டோக்கள் இல்லை', 'உங்கள் சொந்த போட்டோக்கள் அல்லது உண்மையான licensed போட்டோக்கள். AI உருவாக்கிய முகங்களோ பொருட்களோ ஒருபோதும் இல்லை.'],
      ['கையால் உருவாக்கியது', 'Drag-and-drop template அல்ல, அதனால் வேகமாகவும் சுத்தமாகவும் இருக்கும்.'],
      ['ஒரு மனிதர் சரிபார்க்கிறார்', 'சிறிய போன் முதல் TV வரை, ஒவ்வொரு ஸ்கிரீனிலும், live ஆகும் முன்.'],
      ['நீங்கள் அழைக்கக்கூடிய உண்மையான டீம்', 'நீங்கள் THV உடன் பேசுகிறீர்கள், chatbot உடன் அல்ல.']
    ],
    stepsH: 'உங்கள் website-ஐ நாங்கள் எப்படி உருவாக்குகிறோம்',
    steps: [
      ['உங்கள் பிசினஸைக் கேட்டு அறிகிறோம்', 'உங்கள் சேவைகள், வாடிக்கையாளர்கள், விலைகள், ஊர் பற்றி ஒரு கால்.'],
      ['உங்கள் வார்த்தைகளை எழுதுகிறோம்', 'நீங்கள் சொல்வதிலிருந்து தெளிவான, எளிய text, உங்களுடன் சரிபார்த்து.'],
      ['டிசைன் செய்து உருவாக்குகிறோம்', 'கையால், உங்கள் போட்டோக்கள், நிறங்கள், பிராண்டுக்கு ஏற்ப.'],
      ['ஒவ்வொரு ஸ்கிரீனிலும் சரிபார்க்கிறோம்', 'சிறிய போன், டேப்லெட், லேப்டாப், பெரிய TV, ஒவ்வொன்றாக.'],
      ['Live ஆகும் முன் நீங்கள் ஒப்புதல் தருகிறீர்கள்', 'முதலில் முழு website-ஐப் பார்த்து மாற்றங்களைச் சொல்கிறீர்கள்.']
    ],
    dairy: 'பால் பண்ணை', oilmill: 'எண்ணெய் ஆலை', flourmill: 'மாவு, அரிசி, பருப்பு ஆலை', masala: 'மசாலா',
    fasteners: 'நட் போல்ட்', valves: 'வால்வு, பைப் ஃபிட்டிங்', panels: 'மின் பேனல்', peb: 'ஸ்டீல் ஷெட், கிடங்கு'
  },
  sampleBox: {
    kick: 'புதியது',
    h: 'இந்தி sample website-ஐப் பாருங்கள்',
    p: 'DailyBasket Supermart, ஒரு கற்பனை மளிகைக் கடையின் sample website, முழுவதும் இந்தியில். வாடிக்கையாளர்களின் சொந்த மொழியில் website எப்படி இருக்கும் என்று பாருங்கள். தமிழிலும் இதே போன்ற website தயாரிக்கலாம்.',
    btn: 'இந்தி sample website-ஐப் பாருங்கள்'
  },
  levels: {
    h: '3 லெவல்கள், உங்கள் தேவைக்கு ஏற்ப',
    lead: 'ஒவ்வொரு பிசினஸுக்கும் மூன்று sample websites உள்ளன. பிசினஸ் பெரியதானால், பக்கங்களும் வசதிகளும் அதிகம்.',
    from: ' முதல்',
    starterNote: from => `Starter plans-ல் (${from} முதல்) இதே டிசைன் குறைவான பக்கங்களுடன் கிடைக்கும்.`,
    open: 'இந்த லெவலைத் திறக்கவும்',
    items: {
      basic: { pages: '20 பக்கங்கள் வரை', blurb: 'சுத்தமான, வேகமான website, வாடிக்கையாளர்கள் உங்களைக் கண்டுபிடித்து நேரடியாகத் தொடர்பு கொள்ள.',
        features: ['எளிமையான, சுத்தமான டிசைன்', 'Enquiry form மற்றும் WhatsApp பட்டன்', 'ஒரே டச்சில் கால் மற்றும் Google Maps', 'Google setup மற்றும் analytics', 'எல்லா போனிலும் சரியாக வேலை செய்யும்'] },
      mid: { pages: '50 பக்கங்கள் வரை', blurb: 'அதிக பக்கங்கள், animation மற்றும் நம்பிக்கை தரும் பகுதிகளுடன் பெரிய website.',
        features: ['Essential-ல் உள்ள அனைத்தும்', 'Scroll animation மற்றும் படங்களுடன் பகுதிகள்', 'Industry அல்லது product-க்கு தனிப் பக்கங்கள்', 'FAQ, blog மற்றும் reviews பகுதி', 'Careers அல்லது offers பக்கம்'] },
      enterprise: { pages: '80+ பக்கங்கள்', blurb: 'உங்கள் பிசினஸை சந்தையில் உள்ள பெரிய பெயர்களைப் போல காட்டும் Premium website.',
        features: ['Growth-ல் உள்ள அனைத்தும்', 'Premium animated டிசைன்', 'Case studies மற்றும் கிளை முகவரிகள்', 'Job openings உடன் careers பக்கம்', 'பல பகுதிகளின் search-ஐ மனதில் வைத்து உருவாக்கப்பட்டது'] }
    }
  },
  pricing: {
    h: 'நேரடியான, நிலையான விலைகள்',
    lead: 'காட்டப்படும் விலையைத்தான் செலுத்த வேண்டும். மறைமுகக் கட்டணம் இல்லை, பேரம் இல்லை: எல்லா வாடிக்கையாளருக்கும் ஒரே விலை. Add-ons எடுப்பது உங்கள் விருப்பம்.',
    exclB: 'Plan விலையில் டிசைன் மற்றும் website உருவாக்குவது மட்டுமே அடங்கும்.',
    excl: 'Hosting, domain, business email, payment gateway மற்றும் மற்ற add-ons சேர்க்கப்படவில்லை, அவற்றுக்கு தனிக் கட்டணம். கீழே பாருங்கள்.',
    smallH: 'சிறு பிசினஸ் plans', smallP: 'கஃபே, உணவகம், சலூன், கடைகள் மற்றும் உள்ளூர் சேவைகளுக்கு, பெரும்பாலும் முதல் முறையாக online வருபவர்களுக்கு.',
    bigH: 'Business plans', bigP: 'நிலைபெற்ற பிசினஸ், தொழிற்சாலை, மருத்துவமனை, பள்ளி மற்றும் பிராண்டுகளுக்கு, அதிக பக்கங்களும் தனி டிசைனும் தேவைப்படுபவர்களுக்கு.',
    withGst: amt => `18% GST உடன் ${amt}`,
    planExcl: 'இதில் hosting, domain, business email அல்லது மற்ற add-ons சேர்க்கப்படவில்லை.',
    ask: 'WhatsApp-ல் கேளுங்கள்',
    waPlan: (n, amt) => `வணக்கம் THV, ${n} plan (${amt} + GST) பற்றி தெரிந்துகொள்ள வேண்டும்.`
  },
  plans: {
    starter: { best: 'கஃபே, சலூன், டிஃபன் சர்வீஸ், டியூஷன் மற்றும் சிறிய கடைகள்', pages: '6 பக்கங்கள் வரை', days: '7 வேலை நாட்கள்',
      features: ['எங்கள் sample library டிசைன், உங்கள் நிறங்களில்', 'எல்லா போனிலும் சரியாக வேலை செய்யும்', 'WhatsApp, கால் மற்றும் enquiry பட்டன்கள்', 'Google Maps மற்றும் கடை திறக்கும் நேரம்', 'நீங்கள் text, போட்டோ அனுப்புங்கள், நாங்கள் சேர்க்கிறோம்', '1 சுற்று மாற்றங்கள்'] },
    starterplus: { tag: 'பரிந்துரைக்கப்பட்டது', best: 'உணவகம், கிளினிக், பொட்டிக் மற்றும் உள்ளூர் சேவைகள்', pages: '8 பக்கங்கள் வரை', days: '7 வேலை நாட்கள்',
      features: ['Starter-ல் உள்ள அனைத்தும்', '3 டிசைன் ஸ்டைல்களில் ஏதாவது ஒன்று', 'மெனு, விலைப் பட்டியல் அல்லது கேலரி பக்கம்', 'Home பக்க text-ஐ நாங்கள் எழுதுவோம்', 'அடிப்படை Google search setup', '2 சுற்று மாற்றங்கள்'] },
    starterpro: { best: 'அதிக சேவைகள் அல்லது 2 கிளைகள் உள்ள சிறு பிசினஸ்', pages: '12 பக்கங்கள் வரை', days: '10 வேலை நாட்கள்',
      features: ['Starter Plus-ல் உள்ள அனைத்தும்', 'ஒவ்வொரு பக்க text-ஐயும் நாங்கள் எழுதுவோம்', 'Scroll animation', 'Offers, FAQ மற்றும் reviews பகுதிகள்', 'Google Analytics setup', '3 சுற்று மாற்றங்கள்'] },
    essential: { best: 'நிலைபெற்ற பிசினஸ் மற்றும் சேவை நிறுவனங்கள்', pages: '20 பக்கங்கள் வரை', days: '15 வேலை நாட்கள்',
      features: ['Starter Pro-வில் உள்ள அனைத்தும்', 'உங்கள் பிசினஸுக்காக உருவாக்கிய டிசைன்', 'ஒவ்வொரு முக்கிய சேவைக்கும் தனிப் பக்கம்', 'Search-க்கு தயாரான page titles மற்றும் sitemap', '3 சுற்று மாற்றங்கள்'] },
    growth: { tag: 'அதிக பக்கங்கள்', best: 'உற்பத்தியாளர்கள், மருத்துவமனைகள், பள்ளிகள் மற்றும் பல சேவைகள் உள்ள நிறுவனங்கள்', pages: '50 பக்கங்கள் வரை', days: '15 வேலை நாட்கள்',
      features: ['Essential-ல் உள்ள அனைத்தும்', 'Industry அல்லது product-க்கு தனிப் பக்கங்கள்', 'Blog, FAQ மற்றும் reviews', 'Careers அல்லது offers பக்கம்', 'படங்களுடன் பகுதிகள் மற்றும் scroll animation'] },
    enterprise: { best: 'பெரிய பிராண்டுகள், குழுமங்கள் மற்றும் பல இடங்களில் உள்ள பிசினஸ்', pages: '80+ பக்கங்கள்', days: 'Quotation-ல் முடிவு செய்யப்படும்',
      features: ['Growth-ல் உள்ள அனைத்தும்', 'Premium animated டிசைன்', 'Case studies மற்றும் கிளை முகவரிகள்', 'Job openings உடன் careers பக்கம்', 'பல நகரங்களின் search-ஐ மனதில் வைத்து உருவாக்கப்பட்டது'] }
  },
  kits: {
    h: 'தயாரான Kits',
    lead: 'Plan மற்றும் தேவையான add-ons ஒன்றாக, ஒரே நிலையான விலையில்.',
    incl: 'இதில் அடங்கியவை',
    plan: n => `${n} plan`,
    worth: amt => `தனித்தனியாக வாங்கினால் ${amt}`,
    note: 'Kit-லும் hosting, domain மற்றும் business email சேர்க்கப்படவில்லை. எல்லா விலைகளும் + 18% GST.',
    waKit: (n, amt) => `வணக்கம் THV, ${n} (${amt} + GST) பற்றி தெரிந்துகொள்ள வேண்டும்.`,
    items: {
      godigital: 'முதல் முறையாக online வரும் எந்தக் கடை அல்லது சேவைக்கும்',
      shoponline: 'Online ஆர்டரும் பணமும் பெற விரும்பும் கடைகள்',
      clinickit: 'கிளினிக், பல் மருத்துவர், பிசியோ மற்றும் டயக்னாஸ்டிக் சென்டர்',
      restokit: 'உணவகம், கஃபே, பேக்கரி மற்றும் கிளவுட் கிச்சன்',
      schoolkit: 'பள்ளி, கோச்சிங் கிளாஸ் மற்றும் அகாடமி'
    }
  },
  addons: {
    h: 'Add-ons மற்றும் அவற்றின் விலைகள்',
    lead: 'தேவைப்பட்டால் மட்டும் எடுங்கள். எல்லா விலைகளும் + 18% GST.',
    groups: { 'Get found': 'Google-ல் தெரியுங்கள்', 'Sell and get paid': 'விற்பனை செய்து பணம் பெறுங்கள்', 'Grow and manage': 'பிசினஸை வளர்த்து நிர்வகியுங்கள்', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'நீங்களே மாற்றுங்கள் (CMS)', 'Content and care': 'Content மற்றும் பராமரிப்பு' },
    units: { 'one-time': 'ஒரு முறை', 'per year': 'ஒவ்வொரு வருடமும்', 'per page': 'ஒரு பக்கத்திற்கு' },
    setup: 'setup கட்டணம்',
    from: amt => `${amt} முதல்`,
    planBased: (s, b, unit) => `Starter plans உடன் ${s}, Business plans உடன் ${b}, ${unit}`,
    min: n => `${n} அல்லது அதற்கு மேலான plan உடன்`,
    items: {
      cms1: ['CMS Edit', 'உங்கள் தற்போதைய பக்கங்களில் text, photos, விலைகள், offers மற்றும் திறக்கும் நேரத்தை உங்கள் போனிலிருந்தே மாற்றுங்கள். 1 login, ஒவ்வொரு மாற்றமும் save ஆகும், undo செய்யலாம்.', 'CMS ஆண்டு கட்டணம் உங்கள் login, ஒவ்வொரு மாற்றத்தின் backup மற்றும் updates க்கானது.'],
      cms2: ['CMS Publish', 'CMS Edit இல் உள்ள அனைத்தும், கூடவே தயாரான layouts மூலம் blog posts, news, gallery albums, FAQs, job openings மற்றும் offer pages நீங்களே சேர்க்கலாம். Draft, preview மற்றும் பிறகு publish. 3 logins.', 'CMS ஆண்டு கட்டணம் உங்கள் login, ஒவ்வொரு மாற்றத்தின் backup மற்றும் updates க்கானது.'],
      cms3: ['CMS Catalogue', 'CMS Publish இல் உள்ள அனைத்தும், கூடவே categories மற்றும் filters உடன் உங்கள் product அல்லது service catalogue, branches, இரண்டாவது மொழி, Excel இலிருந்து import மற்றும் publish முன் approval. Roles உடன் 10 logins.', 'CMS ஆண்டு கட்டணம் உங்கள் login, ஒவ்வொரு மாற்றத்தின் backup மற்றும் updates க்கானது.'],
      pay: ['Payment gateway', 'உங்கள் website-ல் UPI, கார்டு மற்றும் நெட் பேங்கிங் மூலம் பணம் பெறலாம். Gateway தன் கட்டணத்தைத் தனியாக வசூலிக்கும், KYC அவசியம்.'],
      domain: ['Domain பெயர்', 'உங்கள் சொந்த .com, .in அல்லது வேறு முகவரி, உங்கள் பெயரில் வாங்கப்படும். பெயர் கிடைப்பதைப் பொறுத்தது; premium பெயர்களுக்கு விலை அதிகம்.'],
      host: ['Hosting மற்றும் SSL', 'வேகமான, பாதுகாப்பான hosting, பூட்டு அடையாளத்துடன் (https).'],
      email: ['Business email', 'you@yourbrand.com போன்ற முகவரிகள். Setup நாங்கள் செய்வோம்; mailbox கட்டணத்தை provider தன் விலையில் வசூலிக்கும்.', 'Business email mailbox-க்கான பில்லை email provider தன் விலையில் தனியாக அனுப்பும்.'],
      gbp: ['Google Business Profile', 'Google Search மற்றும் Maps-ல் உங்கள் listing-ஐ உருவாக்குதல் அல்லது சரிசெய்தல், போட்டோ, நேரம் மற்றும் வகையுடன்.'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business-ல் 25 வரை products அல்லது services, உங்கள் website உடன் இணைக்கப்பட்டது.'],
      book: ['Online booking', 'Website மூலம் appointment, டேபிள் அல்லது சேவை slot புக் செய்யலாம், email மற்றும் WhatsApp alert உடன்.'],
      shop: ['Online shop', '50 வரை products, cart மற்றும் checkout உடன். இதற்கு Payment gateway add-on அவசியம்.'],
      write: ['Content எழுதுதல்', 'நீங்கள் text எழுதாத பக்கங்களுக்கு நாங்கள் எழுதுவோம்.'],
      lang: ['இரண்டாவது மொழி', 'உங்கள் பக்கங்களின் இந்தி அல்லது வேறு உள்ளூர் மொழிப் பதிப்பு.'],
      pages: ['கூடுதல் பக்கங்கள்', 'Plan-ல் உள்ளதை விட அதிகமான பக்கங்கள்.'],
      seo: ['SEO setup', 'Google-க்கான page titles, descriptions, sitemap, Search Console மற்றும் பிசினஸ் விவரங்கள்.'],
      crm: ['Leads-ஐ Sheet அல்லது CRM-ல்', 'ஒவ்வொரு enquiry-யும் தானாக Google Sheets அல்லது உங்கள் CRM-ல் சேமிக்கப்படும்.'],
      logo: ['Logo மற்றும் brand kit', '2 டிசைன் தேர்வுகளுடன் புதிய logo, உங்கள் நிறங்கள் மற்றும் fonts உடன்.'],
      amc: ['வருடாந்திர maintenance', 'Updates, backup மற்றும் வருடத்திற்கு 12 வரை சிறிய மாற்றங்கள்.'],
      reviews: ['Reviews booster', 'மகிழ்ச்சியான வாடிக்கையாளர்களிடம் Google review கேட்கும் ஒரு QR கார்டு மற்றும் WhatsApp மெசேஜ், கூடவே website-ல் reviews பகுதி.'],
      bill: ['GST invoice மற்றும் payment links', 'உங்கள் போனிலிருந்தே GST invoice மற்றும் UPI payment link அனுப்புங்கள். Billing tool தன் கட்டணத்தை வசூலிக்கலாம்.', 'Billing மற்றும் payment tools தங்கள் கட்டணத்தைத் தனியாக வசூலிக்கும்.'],
      crmlite: ['CRM Lite', 'ஒவ்வொரு enquiry-யும் ஒரு pipeline-ல், stages, follow-up reminder மற்றும் ஒரே டச்சில் WhatsApp உடன். இலவச அல்லது குறைந்த செலவு CRM-ல் setup.'],
      thvcrm: ['THV CRM', 'எங்கள் சொந்த CRM: quotes, invoices, குழு roles மற்றும் reports, உங்கள் industry-க்கு ஏற்ப set up. Essential plan, 10 users வரை, ஆண்டு bill.'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API மூலம் auto-reply, order மற்றும் booking updates, மற்றும் broadcast lists.', 'ஒவ்வொரு WhatsApp conversation-க்கும் Meta தனியாகக் கட்டணம் வசூலிக்கும்.'],
      bot: ['24x7 chat assistant', 'உங்கள் website-ல் ஒரு chat assistant, உங்கள் சொந்த தகவல்களை வைத்து பொதுவான கேள்விகளுக்குப் பதில் சொல்லி, இரவு பகல் leads சேகரிக்கும்.', 'Chat assistant-க்கு மாதந்தோறும் chats எண்ணிக்கைக்கு ஏற்ப usage கட்டணம் உண்டு.'],
      dash: ['Owner dashboard', 'ஒரே ஸ்கிரீனில் visitors, enquiries, calls, WhatsApp clicks மற்றும் top pages. Growth மற்றும் Enterprise உடன் இலவசம்.'],
      app: ['Website-லிருந்து Android app', 'உங்கள் website, Play Store-ல் Android app ஆக, உங்கள் icon மற்றும் push notifications உடன்.', 'Google Play-யின் ஒரு முறை USD 25 developer fee தனியாக உண்டு.'],
      appboth: ['Android மற்றும் iOS app', 'உங்கள் website, Play Store மற்றும் App Store-ல் app ஆக, push notifications உடன்.', 'Apple ஒவ்வொரு வருடமும் USD 99, Google Play ஒரு முறை USD 25 developer fee வசூலிக்கும், இவை தனியாக.'],
      appcustom: ['Custom app', 'Login, orders அல்லது bookings மற்றும் admin panel உள்ள custom Android மற்றும் iOS app. Scope மற்றும் விலை quotation-ல் முடிவு செய்யப்படும்.', amt => `Custom app ${amt} முதல்; உறுதியான விலை உங்கள் quotation-ல் இருக்கும்.`]
    }
  },
  terms: {
    h: 'பணம் செலுத்தும் முறை',
    items: {
      '70% advance to start, 30% before go-live': 'வேலை தொடங்க 70% advance, website live ஆவதற்கு முன் மீதி 30%',
      'The website goes live after full payment': 'முழு பணமும் செலுத்திய பிறகு website live ஆகும்',
      'Prices are fixed and include no hidden charges': 'விலைகள் நிலையானவை, மறைமுகக் கட்டணம் இல்லை',
      'All prices are plus 18% GST': 'எல்லா விலைகளுக்கும் 18% GST தனியாக',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan விலையில் hosting, domain, business email அல்லது எந்த add-on-உம் சேர்க்கப்படவில்லை',
      'Work starts when we have your text and photos': 'உங்கள் text மற்றும் போட்டோக்கள் கிடைத்ததும் வேலை தொடங்கும்',
      'Changes after go-live are charged separately': 'Website live ஆன பிறகு செய்யும் மாற்றங்களுக்குத் தனிக் கட்டணம்'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website பற்றிய கேள்விகள்',
    items: [
      ['அகமதாபாத்தில் ஒரு website செய்ய எவ்வளவு செலவாகும்?', (s, e, g, n) => `எங்கள் விலைகள் நிலையானவை, எல்லா வாடிக்கையாளருக்கும் ஒரே விலை, அகமதாபாத்திலும் இந்தியாவில் எங்கும். Starter plans ${s} முதல் தொடங்குகின்றன. மூன்று business லெவல்கள்: Essential ${e}, Growth ${g}, Enterprise ${n}. எல்லா விலைகளும் + 18% GST.`],
      ['எவ்வளவு நாள் ஆகும்?', (a, b, c) => `Starter plans க்கு ${a} முதல் ${b} working days, Essential மற்றும் Growth க்கு ${c} working days ஆகும், உங்கள் advance, text, போட்டோக்கள் கிடைத்த நாளிலிருந்து. Enterprise நேரம் உங்கள் quotation இல் முடிவு செய்யப்படும்.`],
      ['Domain மற்றும் hosting கிடைக்குமா?', (d, hs, hb, em) => `இவற்றின் விலை தனி, அதனால் தேவையானதற்கு மட்டும் பணம் கொடுப்பீர்கள். Domain ஆண்டுக்கு ${d} முதல், உங்கள் பெயரில் வாங்கப்படும். SSL உடன் hosting Starter plans க்கு ஆண்டுக்கு ${hs}, business plans க்கு ஆண்டுக்கு ${hb}. உங்களிடம் ஏற்கனவே domain அல்லது hosting இருந்தால், அதையே தொடரலாம். Business email setup ${em}; mailbox கட்டணத்தை email provider வசூலிப்பார்.`],
      ['நானே website ஐ மாற்ற முடியுமா?', (r1, r2, amc, k, c) => `ஆம், நீங்கள் விரும்பினால். CMS உடன், ${c} setup முதல், உங்கள் போனிலிருந்தே text, photos, விலைகள் மற்றும் offers ஐ நீங்களே மாற்றலாம். CMS இல்லாமல் எங்கள் குழு மாற்றங்களைச் செய்கிறது: website live ஆவதற்கு முன் உங்கள் plan இல் ${r1} முதல் ${r2} rounds மாற்றங்கள் உண்டு, ${amc} ஆண்டு முதல் yearly maintenance இல் updates, backups மற்றும் ஆண்டுக்கு ${k} வரை சிறு மாற்றங்கள் உண்டு.`],
      ['போனில் சரியாக வேலை செய்யுமா?', 'ஆம். ஒவ்வொரு website உம் ஒவ்வொரு போனிலும் வேலை செய்யும், call மற்றும் WhatsApp பட்டன்களுடன். Live ஆகும் முன் ஒரு மனிதர் ஒவ்வொரு பக்கத்தையும் சிறிய போன், டேப்லெட், லேப்டாப், பெரிய ஸ்கிரீனில் சரிபார்க்கிறார்.'],
      ['Website என் பிசினஸுக்காக உருவாக்கப்படுகிறதா, அல்லது template ஆ?', 'Starter plans இல் எங்கள் sample library டிசைன் உங்கள் நிறங்கள், உங்கள் text, போட்டோக்களுடன் அமைக்கப்படும். Essential மற்றும் அதற்கு மேல் உள்ள plans இல் டிசைன் உங்கள் பிசினஸுக்காக உருவாக்கப்படும். இரண்டிலும் website கையால் உருவாக்கப்படுகிறது, ஒவ்வொரு பக்கமும் உங்கள் பிசினஸ் பற்றியது.'],
      ['Essential, Growth, Enterprise என்றால் என்ன?', (e, g, n, s) => `இவை மூன்று லெவல்கள், இவற்றின் live sample களை இந்தப் பக்கத்தில் திறக்கலாம், எளிமையிலிருந்து premium வரை: Essential ${e}, Growth ${g}, Enterprise ${n}, ஒவ்வொன்றும் + 18% GST. ${s} முதல் தொடங்கும் Starter plans இல் Essential டிசைன் குறைவான பக்கங்களுடன் வரும்.`],
      ['எங்கள் website ஐ எதைக் கொண்டு உருவாக்குகிறீர்கள்?', 'ஒவ்வொரு website ஐயும் standard HTML, CSS மற்றும் JavaScript இல் உருவாக்குகிறோம், இவை ஒவ்வொரு browser க்கும் ஏற்கனவே புரியும் மொழிகள். Page builder இல்லை, தயாரான WordPress theme இல்லை, plugin இல்லை. அதனால் website போனில் வேகமாக இயங்கும், பாதுகாப்பாக வைப்பது எளிது, builder க்கு monthly fee இல்லை.'],
      ['website எங்களுடையதாக இருக்குமா, பின்னர் வேறு developer வேலை செய்ய முடியுமா?', 'ஆம். Domain உங்கள் பெயரில் வாங்கப்படுகிறது, உங்கள் text, photos மற்றும் logo உங்களுடையவை. Website standard code, எந்த builder உடனோ எங்களுடனோ கட்டப்படவில்லை, எனவே அதை மாற்றலாம் அல்லது பின்னர் வேறு developer மூலம் வேலை செய்யலாம்.'],
      ['என் website பாதுகாப்பானதா?', 'ஒவ்வொரு பக்கத்திலும் பூட்டு குறி (https) உள்ளது. Update செய்ய plugin இல்லாததால் உடையவோ தாக்கப்படவோ வாய்ப்பு மிகக் குறைவு. Website வேகமான, பாதுகாப்பான hosting இல் இயங்குகிறது, yearly maintenance இல் வழக்கமான updates மற்றும் backups கிடைக்கும்.'],
      ['Google மற்றும் AI assistants என் website ஐக் கண்டுபிடிக்குமா?', 'Starter Plus முதல் ஒவ்வொரு plan இலும் Google search setup உள்ளது, business plans இல் search க்கு தயாரான page titles மற்றும் sitemap உம் உண்டு. உங்கள் வணிகத் தகவல் Google மற்றும் AI assistants தெளிவாகப் படிக்கும்படி எழுதப்படுகிறது. Ranking ஐ யாரும் நேர்மையாக உறுதியளிக்க முடியாது, நாங்கள் ஒருபோதும் அளிப்பதில்லை.'],
      ['login, dashboard அல்லது CRM உருவாக்க முடியுமா?', 'ஆம். Customer login, dashboard மற்றும் THV CRM போன்ற web apps க்கு React மற்றும் Next.js பயன்படுத்துகிறோம், இவை வேகமான, modern web apps க்கு பரவலாகப் பயன்படும் tools. THV CRM உங்கள் data வை இந்தியாவில் உள்ள servers இல் வைக்கிறது.'],
      ['இந்தியாவுக்கு வெளியே உள்ள clients உடன் வேலை செய்கிறீர்களா?', 'ஆம். இந்தியாவுக்கு வெளியே உள்ள clients க்கு விலைகள் US dollars இல் காட்டப்படும், renew ஆகும் எதற்கும் ஆண்டுக்கு ஒருமுறை பில் செய்யப்படும். விலைகள் நிலையானவை, ஒவ்வொரு international client க்கும் ஒரே விலை. வேலை online இல் நடக்கும், calls உங்கள் time zone க்கு ஏற்ப திட்டமிடப்படும்.'],
      ['இந்தியாவுக்கு வெளியே உள்ள clients க்கு GST உண்டா?', 'இந்தியாவிலிருந்து இந்தியாவுக்கு வெளியே உள்ள client க்கு வழங்கும் சேவைகள் Indian GST law படி export, law இன் நிபந்தனைகள் நிறைவேறும்போது zero-rated, bank அல்லது approved payment service மூலம் foreign currency இல் payment உட்பட. நிபந்தனைகள் நிறைவேறாவிட்டால், உதாரணமாக Indian account இலிருந்து ரூபாயில் payment அல்லது இந்தியாவில் billing address, 18% GST சேர்க்கப்படும். உங்கள் நாட்டின் வரிகள், உதாரணமாக VAT அல்லது local GST, நீங்களே கவனித்துக்கொள்வீர்கள். இறுதி வரி உங்கள் proposal மற்றும் invoice இல் காட்டப்படும்.'],
      ['இந்தியாவில் உள்ள clients க்கு GST எப்படி?', 'ஒவ்வொரு விலைக்கும் 18% GST: Gujarat க்குள் உள்ள clients க்கு 9% CGST மற்றும் 9% SGST, மற்ற மாநில clients க்கு 18% IGST. இது ஒவ்வொரு proposal மற்றும் GST invoice இல் காட்டப்படும்.'],
      ['இந்தியாவுக்கு வெளியே உள்ள clients எப்படி payment செய்கிறார்கள்?', 'International bank transfer மூலம், அல்லது proposal உடன் அனுப்பும் international payment option மூலம். Payment US dollars இல், renew ஆகும் எதற்கும் ஆண்டுக்கு ஒருமுறை பில் செய்யப்படும்.']
    ]
  },
  cta: {
    h: 'உங்கள் website பற்றி பேசுங்கள்',
    p: 'WhatsApp-ல் English, இந்தி அல்லது குஜராத்தியில் மெசேஜ் செய்யுங்கள், எங்கள் குழு இந்த மொழிகளில் பதில் சொல்லும். முழு கணக்கு வேண்டுமானால் detailed quote form நிரப்புங்கள், அதில் plan மற்றும் add-ons தேர்ந்தெடுத்தால் GST உடன் total தெரியும்.',
    wa: 'WhatsApp-ல் பேசுங்கள்',
    quote: 'Detailed quote பெறுங்கள்',
    quoteNote: 'Quote form English-ல் உள்ளது.'
  },
  foot: 'Privacy, Terms மற்றும் Disclaimer பக்கங்கள் English-ல் உள்ளன.'
};
