// Telugu strings for te/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Telugu a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'te',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'ధర', inr: 'భారత రూపాయలు', usd: 'అమెరికన్ డాలర్లు', show: 'ధరలు చూపించు', note: 'Export కు Indian GST నియమాలు వర్తిస్తాయి. టాక్స్ నోట్ చూడండి.', link: 'టాక్స్ నోట్', noteReady: 'భారతదేశం బయటి clients కు Indian GST లేదు (LUT కింద export).', boxH: 'టాక్స్ నోట్', boxSum: 'భారతదేశం బయటి clients: టాక్స్', line: 'ఇది సాధారణ సమాచారం, టాక్స్ సలహా కాదు.', oneTime: 'ఒక్కసారి ధర.' },
  name: 'తెలుగు',
  title: 'Sample websites మరియు ధరలు · The Harsmit Ventures',
  desc: n => `${n} రకాల బిజినెస్‌ల sample websites చూడండి. ఫిక్స్‌డ్ ధరలు, ₹4,999 + GST నుంచి. Domain, hosting లాంటి add-ons ధరలు కూడా స్పష్టంగా ఉన్నాయి.`,
  langLabel: 'భాష',
  nav: [['#samples', 'Samples'], ['#prices', 'ధరలు'], ['#addons', 'Add-ons'], ['#terms', 'పేమెంట్'], ['index.html#quote', 'Quote తీసుకోండి']],
  talk: 'మాట్లాడండి',
  waTalk: 'నమస్తే THV, నా బిజినెస్ website గురించి మాట్లాడాలి.',
  waMain: 'నమస్తే THV, మీ తెలుగు పేజీ చూశాను. నా బిజినెస్ కోసం website కావాలి.',

  hero: {
    kick: (n, from) => `${n} రకాల బిజినెస్‌లు · 3 డిజైన్ స్టైల్స్ · ${from} నుంచి`,
    h1: 'మీ బిజినెస్ కోసం తయారు చేసిన website. Generate చేసింది కాదు.',
    line: 'మీ మాటలు, మీ ఫోటోలు, మీ బిజినెస్. మనుషులే రాస్తారు, డిజైన్ చేస్తారు, చెక్ చేస్తారు.',
    p: from => `THV భారతదేశమంతటా చిన్న మరియు ఎదుగుతున్న బిజినెస్‌ల కోసం website లు తయారు చేస్తుంది, షాపులు, క్లినిక్‌ల నుంచి స్కూళ్లు, ఫ్యాక్టరీల వరకు. ఫిక్స్‌డ్ ధరలు, ${from} + GST నుంచి. మీ బిజినెస్ ఎంచుకుని live sample తెరవండి.`,
    prices: 'ధరలు చూడండి'
  },
  pick: {
    h: 'మీ బిజినెస్ sample ఎంచుకోండి',
    cat: 'కేటగిరీ', all: 'అన్ని కేటగిరీలు', ind: 'మీ బిజినెస్', lvl: 'లెవల్',
    go: 'Sample website తెరవండి',
    note: 'Sample websites English లో ఉన్నాయి. మీ సొంత website తెలుగు, English లేదా రెండు భాషల్లోనూ తయారు చేయవచ్చు.'
  },
  groups: {
    'Online shops': 'ఆన్‌లైన్ షాపులు',
    'Retail': 'షాపులు మరియు షోరూమ్‌లు', 'Healthcare': 'హెల్త్‌కేర్ మరియు క్లినిక్‌లు', 'Food & Hospitality': 'భోజనం, హోటళ్లు మరియు కేఫ్‌లు',
    'Property': 'ప్రాపర్టీ మరియు కన్‌స్ట్రక్షన్', 'Professional': 'ప్రొఫెషనల్ సర్వీసులు', 'Education': 'చదువు మరియు ట్రైనింగ్',
    'Lifestyle': 'లైఫ్‌స్టైల్ మరియు ఫిట్‌నెస్', 'Industry & B2B': 'ఫ్యాక్టరీ మరియు B2B', 'Services': 'సర్వీసులు',
    'Technology & Startups': 'టెక్నాలజీ మరియు స్టార్టప్',
    'Creators & Personal Brands': 'క్రియేటర్ మరియు పర్సనల్ బ్రాండ్',
    'Media & Entertainment': 'మీడియా మరియు వినోదం',
    'Travel & Tourism': 'ప్రయాణం మరియు పర్యాటకం',
    'Agriculture': 'వ్యవసాయం',
    'Automotive': 'వాహనాలు మరియు ఆటోమొబైల్',
    'Events & Communities': 'ఈవెంట్స్ మరియు కమ్యూనిటీలు'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'చీరలు, ఆన్‌లైన్', shopspices: 'మసాలాలు, ఆన్‌లైన్', shophandicraft: 'హస్తకళలు, ఆన్‌లైన్', shopkids: 'పిల్లల వస్తువులు, ఆన్‌లైన్',
    appliances: 'AC, RO షాపు', electronics: 'మొబైల్ షాపు', grocery: 'కిరాణా', fashion: 'బట్టలు', jewellery: 'నగలు, బంగారం షాపు',
    furniture: 'ఫర్నిచర్', optical: 'కళ్లద్దాల షాపు', pharmacy: 'మెడికల్ షాపు', hardware: 'హార్డ్‌వేర్', bakery: 'స్వీట్లు మరియు బేకరీ',
    autodealer: 'కార్, బైక్ షోరూమ్', buildmat: 'టైల్స్, ప్లైవుడ్', autoparts: 'ఆటో పార్ట్స్, టైర్లు', gifts: 'బొమ్మలు, స్టేషనరీ',
    clinic: 'డాక్టర్ క్లినిక్', dental: 'పళ్ల క్లినిక్', diagnostics: 'ల్యాబ్', hospital: 'ఆసుపత్రి', physio: 'ఫిజియో',
    petcare: 'జంతువుల క్లినిక్', ayurveda: 'ఆయుర్వేదం', ivf: 'IVF, మెటర్నిటీ', eyehospital: 'కంటి ఆసుపత్రి', skinclinic: 'స్కిన్, హెయిర్',
    homecare: 'హోమ్ నర్సింగ్', restaurant: 'రెస్టారెంట్', hotel: 'హోటల్, ఫంక్షన్ హాల్', catering: 'క్యాటరింగ్', cloudkitchen: 'టిఫిన్ సర్వీస్',
    homeservices: 'ప్లంబర్, ఎలక్ట్రీషియన్', florist: 'పూల దుకాణం', homeopathy: 'హోమియోపతి', dietician: 'డైటీషియన్',
    resort: 'రిసార్ట్, హోమ్‌స్టే', realestate: 'బిల్డర్', interiors: 'ఇంటీరియర్', construction: 'కాంట్రాక్టర్', architect: 'ఆర్కిటెక్ట్',
    pg: 'హాస్టల్, PG', ca: 'CA, ట్యాక్స్', legal: 'లాయర్', insurance: 'ఇన్సూరెన్స్', loans: 'లోన్లు', recruitment: 'ఉద్యోగాలు, HR',
    coaching: 'కోచింగ్ సెంటర్', school: 'స్కూల్', college: 'కాలేజీ', studyabroad: 'విదేశాల్లో చదువు', academy: 'సంగీతం, డాన్స్', driving: 'డ్రైవింగ్ స్కూల్',
    salon: 'సెలూన్, బ్యూటీ పార్లర్', gym: 'జిమ్', photography: 'ఫోటో స్టూడియో', yoga: 'యోగా', textile: 'బట్టల పరిశ్రమ', solar: 'సోలార్',
    gems: 'వజ్రాలు', security: 'సెక్యూరిటీ గార్డులు', logistics: 'ట్రాన్స్‌పోర్ట్', packers: 'ప్యాకర్స్ మూవర్స్', cleaning: 'క్లీనింగ్',
    pestcontrol: 'పెస్ట్ కంట్రోల్', travel: 'ట్రావెల్ ఏజెన్సీ', auto: 'గ్యారేజ్, మెకానిక్', events: 'పెళ్లిళ్లు, ఈవెంట్లు', ngo: 'NGO, ట్రస్ట్', temple: 'గుడి ట్రస్ట్',
    laundry: 'లాండ్రీ, డ్రై క్లీనింగ్', cctv: 'CCTV', courier: 'కొరియర్', printing: 'ప్రింటింగ్', pumps: 'పంపులు, బోర్‌వెల్', lifts: 'లిఫ్ట్',
    turf: 'టర్ఫ్, బాక్స్ క్రికెట్', library: 'లైబ్రరీ, స్టడీ రూమ్', bridal: 'పెళ్లి మేకప్, మెహందీ', taxi: 'టాక్సీ, అద్దె కారు',
    ceramics: 'టైల్స్, శానిటరీవేర్', dyes: 'డై, కెమికల్', cnc: 'CNC జాబ్ వర్క్', brass: 'ఇత్తడి పార్ట్స్', glass: 'గాజు, అల్యూమినియం కిటికీలు'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'మా దగ్గర మీకు ఎప్పుడూ దొరకనివి: పనికిరాని text, నకిలీ ఫోటోలు లేదా chatbot',
    h: 'మీకు ఏమి లభిస్తుంది',
    items: [
      ['పనికిరాని text ఉండదు', 'ప్రతి లైన్ మీ బిజినెస్, మీ సర్వీసులు, మీ ఊరి గురించే.'],
      ['నకిలీ ఫోటోలు ఉండవు', 'మీ సొంత ఫోటోలు లేదా నిజమైన licensed ఫోటోలు. AI తో చేసిన ముఖాలు లేదా ప్రోడక్ట్‌లు ఎప్పుడూ ఉండవు.'],
      ['చేతితో తయారు', 'Drag-and-drop template కాదు, అందుకే వేగంగా, శుభ్రంగా ఉంటుంది.'],
      ['ఒక మనిషి చెక్ చేస్తారు', 'చిన్న ఫోన్ నుంచి TV వరకు, ప్రతి స్క్రీన్ మీద, live అయ్యే ముందు.'],
      ['మీరు కాల్ చేయగల నిజమైన టీమ్', 'మీరు THV తో మాట్లాడతారు, chatbot తో కాదు.']
    ],
    stepsH: 'మీ website ని మేము ఎలా తయారు చేస్తాం',
    steps: [
      ['మీ బిజినెస్ గురించి వింటాం', 'మీ సర్వీసులు, కస్టమర్లు, ధరలు, ఊరి గురించి ఒక కాల్.'],
      ['మీ మాటలను రాస్తాం', 'మీరు చెప్పిన దాని నుంచి స్పష్టమైన, సులభమైన text, మీతో చెక్ చేసి.'],
      ['డిజైన్ చేసి తయారు చేస్తాం', 'చేతితో, మీ ఫోటోలు, రంగులు, బ్రాండ్‌కు తగ్గట్టు.'],
      ['ప్రతి స్క్రీన్ మీద చెక్ చేస్తాం', 'చిన్న ఫోన్లు, ట్యాబ్లెట్లు, ల్యాప్‌టాప్‌లు, పెద్ద TV లు, ఒక్కొక్కటిగా.'],
      ['Live కి ముందు మీరు ఓకే చెప్తారు', 'ముందు మీరు పూర్తి website చూసి మార్పులు చెప్తారు.']
    ],
    dairy: 'డెయిరీ, పాలు', oilmill: 'నూనె మిల్లు', flourmill: 'పిండి, బియ్యం, పప్పు మిల్లు', masala: 'మసాలా',
    fasteners: 'నట్ బోల్ట్', valves: 'వాల్వ్, పైప్ ఫిట్టింగ్', panels: 'ఎలక్ట్రిక్ ప్యానెల్', peb: 'స్టీల్ షెడ్, గోదాం'
  },
  sampleBox: {
    kick: 'కొత్తది',
    h: 'హిందీ sample website చూడండి',
    p: 'DailyBasket Supermart, ఒక కల్పిత కిరాణా షాపు sample website, పూర్తిగా హిందీలో ఉంది. కస్టమర్లకు వాళ్ల సొంత భాషలో website ఎలా ఉంటుందో చూడండి. మీ website తెలుగులో కూడా ఇలాగే తయారు చేయవచ్చు.',
    btn: 'హిందీ sample website చూడండి'
  },
  levels: {
    h: '3 లెవల్స్, మీ అవసరానికి తగ్గట్టు',
    lead: 'ప్రతి బిజినెస్‌కి మూడు sample websites ఉన్నాయి. బిజినెస్ ఎంత పెద్దదైతే, అన్ని ఎక్కువ పేజీలు మరియు ఫీచర్లు.',
    from: ' నుంచి',
    starterNote: from => `Starter plans (${from} నుంచి) లో ఇదే డిజైన్ తక్కువ పేజీలతో వస్తుంది.`,
    open: 'ఈ లెవల్ తెరవండి',
    items: {
      basic: { pages: '20 పేజీల వరకు', blurb: 'శుభ్రమైన, వేగమైన website, కస్టమర్లు మిమ్మల్ని వెతికి నేరుగా కాంటాక్ట్ చేయడానికి.',
        features: ['సింపుల్ మరియు శుభ్రమైన డిజైన్', 'Enquiry form మరియు WhatsApp బటన్', 'ఒక్క టాప్‌తో కాల్ మరియు Google Maps', 'Google setup మరియు analytics', 'ప్రతి ఫోన్‌లో సరిగ్గా పనిచేస్తుంది'] },
      mid: { pages: '50 పేజీల వరకు', blurb: 'ఎక్కువ పేజీలు, animation మరియు నమ్మకం పెంచే సెక్షన్లతో పెద్ద website.',
        features: ['Essential లో ఉన్నవన్నీ', 'Scroll animation మరియు బొమ్మలతో సెక్షన్లు', 'Industry లేదా product కోసం వేరే పేజీలు', 'FAQ, blog మరియు reviews సెక్షన్', 'Careers లేదా offers పేజీ'] },
      enterprise: { pages: '80+ పేజీలు', blurb: 'Premium website, మీ బిజినెస్‌ని మార్కెట్‌లో పెద్ద పేర్లలా చూపిస్తుంది.',
        features: ['Growth లో ఉన్నవన్నీ', 'Premium animated డిజైన్', 'Case studies మరియు branch locations', 'Job openings తో careers పేజీ', 'చాలా ఏరియాల search ని దృష్టిలో పెట్టుకుని తయారు చేసింది'] }
    }
  },
  pricing: {
    h: 'సూటిగా, ఫిక్స్‌డ్ ధరలు',
    lead: 'కనిపించే ధరే కట్టాలి. దాచిన ఛార్జీలు లేవు, బేరం లేదు: ప్రతి కస్టమర్‌కి ఒకటే ధర. Add-ons తీసుకోవడం మీ ఇష్టం.',
    exclB: 'Plan ధరలో డిజైన్ మరియు website తయారీ మాత్రమే ఉంటాయి.',
    excl: 'Hosting, domain, business email, payment gateway మరియు మిగతా add-ons ఇందులో లేవు, వాటికి ఛార్జ్ వేరే. కింద చూడండి.',
    smallH: 'చిన్న బిజినెస్‌ల plans', smallP: 'కేఫ్‌లు, రెస్టారెంట్లు, సెలూన్లు, షాపులు మరియు లోకల్ సర్వీసుల కోసం, చాలాసార్లు మొదటిసారి online కి వస్తున్నవాళ్లకి.',
    bigH: 'Business plans', bigP: 'స్థిరపడిన బిజినెస్‌లు, ఫ్యాక్టరీలు, ఆసుపత్రులు, స్కూళ్లు మరియు బ్రాండ్ల కోసం, ఎక్కువ పేజీలు మరియు ప్రత్యేక డిజైన్ కావాల్సినవాళ్లకి.',
    withGst: amt => `18% GST తో కలిపి ${amt}`,
    planExcl: 'ఇందులో hosting, domain, business email లేదా ఇతర add-ons లేవు.',
    ask: 'WhatsApp లో అడగండి',
    waPlan: (n, amt) => `నమస్తే THV, ${n} plan (${amt} + GST) గురించి తెలుసుకోవాలి.`
  },
  plans: {
    starter: { best: 'కేఫ్‌లు, సెలూన్లు, టిఫిన్ సర్వీసులు, ట్యూషన్లు మరియు చిన్న షాపులు', pages: '6 పేజీల వరకు', days: '7 పని దినాలు',
      features: ['మా sample library డిజైన్, మీ రంగుల్లో', 'ప్రతి ఫోన్‌లో సరిగ్గా పనిచేస్తుంది', 'WhatsApp, కాల్ మరియు enquiry బటన్లు', 'Google Maps మరియు షాపు టైమింగ్స్', 'మీరు text మరియు ఫోటోలు పంపండి, మేము పెడతాం', '1 రౌండ్ మార్పులు'] },
    starterplus: { tag: 'సిఫార్సు చేసినది', best: 'రెస్టారెంట్లు, క్లినిక్‌లు, బొటీక్‌లు మరియు లోకల్ సర్వీసులు', pages: '8 పేజీల వరకు', days: '7 పని దినాలు',
      features: ['Starter లో ఉన్నవన్నీ', '3 లో ఏదైనా ఒక డిజైన్ స్టైల్', 'మెనూ, రేట్ లిస్ట్ లేదా గ్యాలరీ పేజీ', 'హోమ్ పేజీ text మేమే రాస్తాం', 'Google search బేసిక్ setup', '2 రౌండ్ల మార్పులు'] },
    starterpro: { best: 'ఎక్కువ సర్వీసులు లేదా 2 బ్రాంచ్‌లు ఉన్న చిన్న బిజినెస్‌లు', pages: '12 పేజీల వరకు', days: '10 పని దినాలు',
      features: ['Starter Plus లో ఉన్నవన్నీ', 'ప్రతి పేజీ text మేమే రాస్తాం', 'Scroll animation', 'Offers, FAQ మరియు reviews సెక్షన్లు', 'Google Analytics setup', '3 రౌండ్ల మార్పులు'] },
    essential: { best: 'స్థిరపడిన బిజినెస్‌లు మరియు సర్వీస్ సంస్థలు', pages: '20 పేజీల వరకు', days: '15 పని దినాలు',
      features: ['Starter Pro లో ఉన్నవన్నీ', 'మీ బిజినెస్ కోసమే చేసిన డిజైన్', 'ప్రతి ముఖ్య సర్వీస్‌కి వేరే పేజీ', 'Search కోసం సిద్ధంగా page titles మరియు sitemap', '3 రౌండ్ల మార్పులు'] },
    growth: { tag: 'ఎక్కువ పేజీలు', best: 'తయారీదారులు, ఆసుపత్రులు, స్కూళ్లు మరియు చాలా సర్వీసులు ఉన్న సంస్థలు', pages: '50 పేజీల వరకు', days: '15 పని దినాలు',
      features: ['Essential లో ఉన్నవన్నీ', 'Industry లేదా product కోసం వేరే పేజీలు', 'Blog, FAQ మరియు reviews', 'Careers లేదా offers పేజీ', 'బొమ్మలతో సెక్షన్లు మరియు scroll animation'] },
    enterprise: { best: 'పెద్ద బ్రాండ్లు, గ్రూపులు మరియు చాలా చోట్ల ఉన్న బిజినెస్‌లు', pages: '80+ పేజీలు', days: 'Quotation లో నిర్ణయిస్తాం',
      features: ['Growth లో ఉన్నవన్నీ', 'Premium animated డిజైన్', 'Case studies మరియు branch locations', 'Job openings తో careers పేజీ', 'చాలా నగరాల search ని దృష్టిలో పెట్టుకుని తయారు చేసింది'] }
  },
  kits: {
    h: 'రెడీ Kits',
    lead: 'Plan మరియు అవసరమైన add-ons కలిపి, ఒకే ఫిక్స్‌డ్ ధరలో.',
    incl: 'ఇందులో ఉన్నవి',
    plan: n => `${n} plan`,
    worth: amt => `విడివిడిగా తీసుకుంటే ${amt}`,
    note: 'Kit లో కూడా hosting, domain మరియు business email లేవు. అన్ని ధరలు + 18% GST.',
    waKit: (n, amt) => `నమస్తే THV, ${n} (${amt} + GST) గురించి తెలుసుకోవాలి.`,
    items: {
      godigital: 'మొదటిసారి online కి వస్తున్న ఏ షాపు లేదా సర్వీస్ అయినా',
      shoponline: 'Online లో ఆర్డర్లు మరియు పేమెంట్లు తీసుకోవాలనుకునే షాపులు',
      clinickit: 'క్లినిక్‌లు, డెంటిస్టులు, ఫిజియోలు మరియు డయాగ్నస్టిక్ సెంటర్లు',
      restokit: 'రెస్టారెంట్లు, కేఫ్‌లు, బేకరీలు మరియు క్లౌడ్ కిచెన్లు',
      schoolkit: 'స్కూళ్లు, కోచింగ్ సెంటర్లు మరియు అకాడమీలు'
    }
  },
  addons: {
    h: 'Add-ons మరియు వాటి ధరలు',
    lead: 'అవసరమైతేనే తీసుకోండి. అన్ని ధరలు + 18% GST.',
    groups: { 'Get found': 'Google లో కనిపించండి', 'Sell and get paid': 'అమ్మండి, పేమెంట్ తీసుకోండి', 'Grow and manage': 'బిజినెస్ పెంచండి, చూసుకోండి', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'మీరే మార్చండి (CMS)', 'Content and care': 'Content మరియు మెయింటెనెన్స్' },
    units: { 'one-time': 'ఒక్కసారి', 'per year': 'ప్రతి సంవత్సరం', 'per page': 'ఒక్కో పేజీకి' },
    setup: 'setup ఛార్జ్',
    from: amt => `${amt} నుంచి మొదలు`,
    planBased: (s, b, unit) => `Starter plans తో ${s}, Business plans తో ${b}, ${unit}`,
    min: n => `${n} లేదా అంతకంటే పై plan తో`,
    items: {
      cms1: ['CMS Edit', 'మీ ప్రస్తుత పేజీలలో text, photos, ధరలు, offers మరియు తెరిచే సమయాన్ని మీ ఫోన్ నుండే మార్చండి. 1 login, ప్రతి మార్పు save అవుతుంది, undo చేయవచ్చు.', 'CMS వార్షిక ఛార్జ్ మీ login, ప్రతి మార్పు backup మరియు updates కోసం.'],
      cms2: ['CMS Publish', 'CMS Edit లోని అన్నీ, అదనంగా సిద్ధమైన layouts తో blog posts, news, gallery albums, FAQs, job openings మరియు offer pages మీరే జోడించండి. Draft, preview మరియు తర్వాత publish. 3 logins.', 'CMS వార్షిక ఛార్జ్ మీ login, ప్రతి మార్పు backup మరియు updates కోసం.'],
      cms3: ['CMS Catalogue', 'CMS Publish లోని అన్నీ, అదనంగా categories మరియు filters తో మీ product లేదా service catalogue, branches, రెండో భాష, Excel నుండి import మరియు publish ముందు approval. Roles తో 10 logins.', 'CMS వార్షిక ఛార్జ్ మీ login, ప్రతి మార్పు backup మరియు updates కోసం.'],
      pay: ['Payment gateway', 'మీ website లో UPI, కార్డ్ మరియు నెట్ బ్యాంకింగ్‌తో పేమెంట్. Gateway తన ఫీజు వేరేగా తీసుకుంటుంది, KYC తప్పనిసరి.'],
      domain: ['Domain పేరు', 'మీ సొంత .com, .in లేదా ఇంకో అడ్రస్, మీ పేరు మీదే కొంటాం. పేరు ఖాళీగా దొరకడం మీద ఆధారపడి ఉంటుంది; premium పేర్లు ఖరీదు ఎక్కువ.'],
      host: ['Hosting మరియు SSL', 'వేగమైన, సురక్షితమైన hosting, తాళం గుర్తు (https) తో.'],
      email: ['Business email', 'you@yourbrand.com లాంటి అడ్రస్‌లు. Setup మేము చేస్తాం; mailbox ఛార్జ్ provider తన రేటులో తీసుకుంటుంది.', 'Business email mailbox బిల్లు email provider తన రేటులో వేరేగా ఇస్తుంది.'],
      gbp: ['Google Business Profile', 'Google Search మరియు Maps లో మీ listing తయారు చేయడం లేదా సరిచేయడం, ఫోటోలు, టైమింగ్స్ మరియు కేటగిరీతో.'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business లో 25 వరకు products లేదా services, మీ website తో కనెక్ట్ చేసి.'],
      book: ['Online booking', 'Website నుంచే appointment, టేబుల్ లేదా సర్వీస్ slot బుక్ చేయొచ్చు, email మరియు WhatsApp alert తో.'],
      shop: ['Online shop', '50 వరకు products, cart మరియు checkout తో. దీనికి Payment gateway add-on తప్పనిసరి.'],
      write: ['Content రాయడం', 'మీరు text రాయని పేజీలకు మేమే రాస్తాం.'],
      lang: ['ఇంకో భాష', 'మీ పేజీల తెలుగు, హిందీ లేదా ఇంకో లోకల్ భాష వెర్షన్.'],
      pages: ['Extra పేజీలు', 'Plan లో ఉన్న పేజీల కంటే ఎక్కువ పేజీలు.'],
      seo: ['SEO setup', 'Google కోసం page titles, descriptions, sitemap, Search Console మరియు బిజినెస్ వివరాలు.'],
      crm: ['Leads ని Sheet లేదా CRM లోకి', 'ప్రతి enquiry ఆటోమేటిక్‌గా Google Sheets లో లేదా మీ CRM లో సేవ్ అవుతుంది.'],
      logo: ['Logo మరియు brand kit', '2 డిజైన్లతో కొత్త logo, మీ రంగులు మరియు fonts.'],
      amc: ['సంవత్సర maintenance', 'Updates, backup మరియు సంవత్సరానికి 12 వరకు చిన్న మార్పులు.'],
      reviews: ['Reviews booster', 'ఒక QR కార్డ్ మరియు WhatsApp మెసేజ్, సంతోషంగా ఉన్న కస్టమర్లను Google review అడుగుతుంది, website లో reviews సెక్షన్ కూడా.'],
      bill: ['GST invoice మరియు payment links', 'మీ ఫోన్ నుంచే GST invoice మరియు UPI payment link పంపండి. Billing tool తన ఫీజు తీసుకోవచ్చు.', 'Billing మరియు payment tools తమ ఫీజు వేరేగా తీసుకుంటాయి.'],
      crmlite: ['CRM Lite', 'ప్రతి enquiry ఒక pipeline లో, stages, follow-up reminder మరియు ఒక్క టాప్‌తో WhatsApp తో. Free లేదా తక్కువ ఖర్చు CRM మీద setup.'],
      thvcrm: ['THV CRM', 'మా సొంత CRM: quotes, invoices, టీమ్ roles మరియు reports, మీ industry కి తగ్గట్టు set up. Essential plan, 10 users వరకు, ఏడాది bill.'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API మీద auto-reply, order మరియు booking updates, మరియు broadcast lists.', 'ప్రతి WhatsApp conversation కి Meta ఛార్జ్ వేరేగా తీసుకుంటుంది.'],
      bot: ['24x7 chat assistant', 'మీ website లో chat assistant, మీ సొంత సమాచారంతో మామూలు ప్రశ్నలకు జవాబులు ఇస్తుంది, రాత్రీ పగలూ leads సేకరిస్తుంది.', 'Chat assistant కి ప్రతి నెలా chats లెక్కన usage ఛార్జ్ ఉంటుంది.'],
      dash: ['Owner dashboard', 'ఒకే స్క్రీన్‌లో visitors, enquiries, calls, WhatsApp clicks మరియు top pages. Growth మరియు Enterprise తో free.'],
      app: ['Website నుంచి Android app', 'మీ website, Play Store లో Android app గా, మీ icon మరియు push notifications తో.', 'Google Play one-time USD 25 developer fee వేరేగా ఉంటుంది.'],
      appboth: ['Android మరియు iOS app', 'మీ website, Play Store మరియు App Store లో app గా, push notifications తో.', 'Apple ప్రతి సంవత్సరం USD 99 మరియు Google Play one-time USD 25 developer fee తీసుకుంటాయి, ఇవి వేరేగా ఉంటాయి.'],
      appcustom: ['Custom app', 'Login, orders లేదా bookings మరియు admin panel ఉన్న custom Android మరియు iOS app. Scope మరియు ధర quotation లో నిర్ణయిస్తాం.', amt => `Custom app ${amt} నుంచి మొదలు; ఖచ్చితమైన ధర మీ quotation లో ఉంటుంది.`]
    }
  },
  terms: {
    h: 'పేమెంట్ ఎలా జరుగుతుంది',
    items: {
      '70% advance to start, 30% before go-live': 'పని మొదలుపెట్టడానికి 70% advance, website live అయ్యే ముందు మిగతా 30%',
      'The website goes live after full payment': 'పూర్తి పేమెంట్ అయ్యాకే website live అవుతుంది',
      'Prices are fixed and include no hidden charges': 'ధరలు ఫిక్స్‌డ్, దాచిన ఛార్జీలు లేవు',
      'All prices are plus 18% GST': 'అన్ని ధరలపై 18% GST అదనం',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan ధరలో hosting, domain, business email లేదా ఏ add-on కూడా లేదు',
      'Work starts when we have your text and photos': 'మీ text మరియు ఫోటోలు అందాక పని మొదలవుతుంది',
      'Changes after go-live are charged separately': 'Website live అయ్యాక చేసే మార్పులకు ఛార్జ్ వేరే'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website గురించి ప్రశ్నలు',
    items: [
      ['అహ్మదాబాద్‌లో website చేయించడానికి ఎంత ఖర్చవుతుంది?', (s, e, g, n) => `మా ధరలు ఫిక్స్‌డ్, ప్రతి కస్టమర్‌కు ఒకటే, అహ్మదాబాద్‌లో అయినా భారతదేశంలో ఎక్కడైనా. Starter plans ${s} నుంచి మొదలవుతాయి. మూడు business లెవల్స్: Essential ${e}, Growth ${g}, Enterprise ${n}. అన్ని ధరలు + 18% GST.`],
      ['తయారవడానికి ఎంత సమయం పడుతుంది?', (a, b, c) => `Starter plans కు ${a} నుంచి ${b} working days, Essential మరియు Growth కు ${c} working days పడతాయి, మీ advance, text, ఫోటోలు అందిన రోజు నుంచి. Enterprise సమయం మీ quotation లో నిర్ణయిస్తాం.`],
      ['Domain మరియు hosting వస్తాయా?', (d, hs, hb, em) => `వీటి ధరలు వేరు, కాబట్టి మీకు అవసరమైన దానికే డబ్బు కడతారు. Domain సంవత్సరానికి ${d} నుంచి, మీ పేరు మీద కొంటాం. SSL తో hosting Starter plans కు సంవత్సరానికి ${hs}, business plans కు సంవత్సరానికి ${hb}. మీ దగ్గర ఇప్పటికే domain లేదా hosting ఉంటే, అదే కొనసాగుతుంది. Business email setup ${em}; mailbox బిల్లు email provider వేస్తారు.`],
      ['నేనే website మార్చుకోవచ్చా?', (r1, r2, amc, k, c) => `అవును, మీరు కోరుకుంటే. CMS తో, ${c} setup నుండి, మీ ఫోన్ నుండే text, photos, ధరలు మరియు offers మీరే మార్చవచ్చు. CMS లేకుండా మా టీమ్ మార్పులు చేస్తుంది: website live అయ్యే ముందు మీ plan లో ${r1} నుండి ${r2} rounds మార్పులు ఉన్నాయి, ${amc} వార్షికం నుండి yearly maintenance లో updates, backups మరియు సంవత్సరానికి ${k} వరకు చిన్న మార్పులు ఉంటాయి.`],
      ['ఫోన్‌లో బాగా పని చేస్తుందా?', 'అవును. ప్రతి website ప్రతి ఫోన్‌లో పని చేస్తుంది, call మరియు WhatsApp బటన్లతో. Live అయ్యే ముందు ఒక మనిషి ప్రతి పేజీని చిన్న ఫోన్, ట్యాబ్లెట్, ల్యాప్‌టాప్, పెద్ద స్క్రీన్ మీద చెక్ చేస్తారు.'],
      ['Website నా బిజినెస్ కోసం తయారవుతుందా, లేక template నా?', 'Starter plans లో మా sample library లోని డిజైన్‌ను మీ రంగులు, మీ text, ఫోటోలతో సెట్ చేస్తాం. Essential మరియు పైన plans లో డిజైన్ మీ బిజినెస్ కోసం తయారవుతుంది. రెండింటిలోనూ website చేతితో తయారవుతుంది, ప్రతి పేజీ మీ బిజినెస్ గురించే ఉంటుంది.'],
      ['Essential, Growth, Enterprise అంటే ఏమిటి?', (e, g, n, s) => `ఇవి మూడు లెవల్స్, వీటి live sample లను మీరు ఈ పేజీలో తెరవవచ్చు, సింపుల్ నుంచి premium వరకు: Essential ${e}, Growth ${g}, Enterprise ${n}, ప్రతిదీ + 18% GST. ${s} నుంచి మొదలయ్యే Starter plans లో Essential డిజైన్ తక్కువ పేజీలతో ఉంటుంది.`],
      ['మా website ని దేనితో తయారు చేస్తారు?', 'ప్రతి website ని standard HTML, CSS మరియు JavaScript లో తయారు చేస్తాము, ఇవి ప్రతి browser కి ఇప్పటికే అర్థమయ్యే భాషలు. Page builder లేదు, తయారైన WordPress theme లేదు, plugin లేదు. అందుకే website ఫోన్\u200cలో వేగంగా నడుస్తుంది, సురక్షితంగా ఉంచడం సులభం, builder కి monthly fee లేదు.'],
      ['website మాదే అవుతుందా, తర్వాత వేరే developer పని చేయగలరా?', 'అవును. Domain మీ పేరు మీద కొంటాము, మీ text, photos మరియు logo మీవే. Website standard code, ఏ builder కి గానీ మాకు గానీ కట్టుబడలేదు, కాబట్టి మీరు దాన్ని మార్చవచ్చు లేదా తర్వాత వేరే developer తో పని చేయించవచ్చు.'],
      ['నా website సురక్షితమేనా?', 'ప్రతి పేజీలో తాళం గుర్తు (https) ఉంటుంది. Update చేయాల్సిన plugin లేనందున పాడవడానికి లేదా దాడికి అవకాశం చాలా తక్కువ. Website వేగవంతమైన, సురక్షితమైన hosting పై నడుస్తుంది, yearly maintenance లో క్రమం తప్పని updates మరియు backups ఉంటాయి.'],
      ['Google మరియు AI assistants నా website ని కనుగొంటాయా?', 'Starter Plus నుండి ప్రతి plan లో Google search setup ఉంది, business plans లో search కి సిద్ధమైన page titles మరియు sitemap కూడా. మీ వ్యాపార వివరాలు Google మరియు AI assistants స్పష్టంగా చదివేలా రాస్తాము. Ranking ని ఎవరూ నిజాయితీగా హామీ ఇవ్వలేరు, మేము ఎప్పుడూ ఇవ్వము.'],
      ['login, dashboard లేదా CRM తయారు చేయగలరా?', 'అవును. Customer login, dashboard మరియు THV CRM వంటి web apps కోసం React మరియు Next.js వాడతాము, ఇవి వేగవంతమైన, modern web apps కోసం విస్తృతంగా వాడే tools. THV CRM మీ data ని భారతదేశంలోని servers లో ఉంచుతుంది.'],
      ['భారతదేశం బయట ఉన్న clients తో పని చేస్తారా?', 'అవును. భారతదేశం బయట ఉన్న clients కి ధరలు US dollars లో కనిపిస్తాయి, renew అయ్యే దేనికైనా సంవత్సరానికి ఒకసారి బిల్ చేస్తాము. ధరలు స్థిరమైనవి, ప్రతి international client కి ఒకటే. పని online లో జరుగుతుంది, calls మీ time zone కి తగ్గట్టు ఏర్పాటు చేస్తాము.'],
      ['భారతదేశం బయట ఉన్న clients కి GST ఉంటుందా?', 'భారతదేశం నుండి బయట ఉన్న client కి ఇచ్చే సేవలు Indian GST law ప్రకారం export, law లోని షరతులు నెరవేరితే zero-rated, bank లేదా approved payment service ద్వారా foreign currency లో payment తో సహా. షరతులు నెరవేరకపోతే, ఉదాహరణకు Indian account నుండి రూపాయల్లో payment లేదా భారతదేశంలో billing address, 18% GST కలుపుతాము. మీ దేశంలోని పన్నులు, ఉదాహరణకు VAT లేదా local GST, మీరే చూసుకుంటారు. చివరి పన్ను మీ proposal మరియు invoice లో కనిపిస్తుంది.'],
      ['భారతదేశంలోని clients కి GST ఎలా?', 'ప్రతి ధరకు 18% GST: Gujarat లోపలి clients కి 9% CGST మరియు 9% SGST, ఇతర రాష్ట్రాల clients కి 18% IGST. ఇది ప్రతి proposal మరియు GST invoice లో కనిపిస్తుంది.'],
      ['భారతదేశం బయట ఉన్న clients ఎలా payment చేస్తారు?', 'International bank transfer ద్వారా, లేదా proposal తో పంపే international payment option ద్వారా. Payment US dollars లో, renew అయ్యే దేనికైనా సంవత్సరానికి ఒకసారి బిల్ చేస్తాము.']
    ]
  },
  cta: {
    h: 'మీ website గురించి మాట్లాడండి',
    p: 'WhatsApp లో మెసేజ్ చేయండి, మా టీమ్ English, హిందీ లేదా గుజరాతీలో జవాబు ఇస్తుంది. పూర్తి లెక్క కావాలంటే detailed quote form నింపండి, అందులో plan మరియు add-ons ఎంచుకుంటే GST తో కలిపి total కనిపిస్తుంది.',
    wa: 'WhatsApp లో మాట్లాడండి',
    quote: 'Detailed quote తీసుకోండి',
    quoteNote: 'Quote form English లో ఉంది.'
  },
  foot: 'Privacy, Terms మరియు Disclaimer పేజీలు English లో ఉన్నాయి.'
};
