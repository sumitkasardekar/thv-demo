// Marathi strings for mr/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Marathi a shop owner in Pune or Mumbai uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'mr',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'किंमत', inr: 'भारतीय रुपये', usd: 'अमेरिकी डॉलर', show: 'किंमत दाखवा', note: 'Export साठी Indian GST नियम लागू होतात. टॅक्स नोट पाहा.', link: 'टॅक्स नोट', noteReady: 'भारताबाहेरील clients साठी Indian GST नाही (LUT अंतर्गत export).', boxH: 'टॅक्स नोट', boxSum: 'भारताबाहेरील clients: टॅक्स', line: 'ही सामान्य माहिती आहे, टॅक्स सल्ला नाही.', oneTime: 'एकदाच भरायची किंमत.' },
  name: 'मराठी',
  title: 'Sample websites आणि किंमती · The Harsmit Ventures',
  desc: n => `${n} प्रकारच्या बिझनेसच्या sample websites बघा. फिक्स किंमत, ₹4,999 + GST पासून. Domain, hosting सारख्या add-ons च्या किंमतीही स्पष्ट आहेत.`,
  langLabel: 'भाषा',
  nav: [['#samples', 'Samples'], ['#prices', 'किंमती'], ['#addons', 'Add-ons'], ['#terms', 'पेमेंट'], ['index.html#quote', 'Quote घ्या']],
  talk: 'बोला',
  waTalk: 'नमस्कार THV, मला माझ्या बिझनेसच्या website बद्दल बोलायचं आहे.',
  waMain: 'नमस्कार THV, मी तुमचं मराठी पेज पाहिलं. मला माझ्या बिझनेससाठी website हवी आहे.',

  hero: {
    kick: (n, from) => `${n} प्रकारचे बिझनेस · 3 डिझाइन स्टाइल · ${from} पासून`,
    h1: 'तुमच्या बिझनेससाठी बनवलेली website. Generate केलेली नाही.',
    line: 'तुमचे शब्द, तुमचे फोटो, तुमचा बिझनेस. माणसे लिहितात, डिझाइन करतात आणि तपासतात.',
    p: from => `THV संपूर्ण भारतातील लहान आणि वाढणाऱ्या बिझनेससाठी website बनवते, दुकाने आणि क्लिनिकपासून शाळा आणि कारखान्यांपर्यंत. फिक्स किंमती, ${from} + GST पासून. तुमचा बिझनेस निवडा आणि live sample उघडा.`,
    prices: 'किंमती बघा'
  },
  pick: {
    h: 'तुमच्या बिझनेसचं sample निवडा',
    cat: 'कॅटेगरी', all: 'सगळ्या कॅटेगरी', ind: 'तुमचा बिझनेस', lvl: 'लेव्हल',
    go: 'Sample website उघडा',
    note: 'Sample websites English मध्ये आहेत. तुमची स्वतःची website मराठी, English किंवा दोन्ही भाषांमध्ये बनू शकते.'
  },
  groups: {
    'Online shops': 'ऑनलाइन दुकाने',
    'Retail': 'दुकानं आणि शोरूम', 'Healthcare': 'हेल्थकेअर आणि दवाखाने', 'Food & Hospitality': 'खाणंपिणं, हॉटेल आणि कॅफे',
    'Property': 'प्रॉपर्टी आणि बांधकाम', 'Professional': 'प्रोफेशनल सर्विसेस', 'Education': 'शिक्षण आणि ट्रेनिंग',
    'Lifestyle': 'लाइफस्टाइल आणि फिटनेस', 'Industry & B2B': 'कारखाने आणि B2B', 'Services': 'सर्विसेस',
    'Technology & Startups': 'तंत्रज्ञान आणि स्टार्टअप',
    'Creators & Personal Brands': 'क्रिएटर आणि पर्सनल ब्रँड',
    'Media & Entertainment': 'मीडिया आणि मनोरंजन',
    'Travel & Tourism': 'प्रवास आणि पर्यटन',
    'Agriculture': 'शेती',
    'Automotive': 'वाहने आणि ऑटोमोबाइल',
    'Events & Communities': 'इव्हेंट आणि कम्युनिटी'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'साड्या, ऑनलाइन', shopspices: 'मसाले, ऑनलाइन', shophandicraft: 'हस्तकला, ऑनलाइन', shopkids: 'लहान मुलांच्या वस्तू, ऑनलाइन',
    appliances: 'AC, RO चं दुकान', electronics: 'मोबाईलचं दुकान', grocery: 'किराणा', fashion: 'कपडे', jewellery: 'दागिने, सोनार',
    furniture: 'फर्निचर', optical: 'चष्म्याचं दुकान', pharmacy: 'मेडिकल', hardware: 'हार्डवेअर', bakery: 'मिठाई आणि बेकरी',
    autodealer: 'कार, बाईक शोरूम', buildmat: 'टाइल्स, प्लाय', autoparts: 'ऑटो पार्ट्स, टायर', gifts: 'खेळणी, स्टेशनरी',
    clinic: 'डॉक्टरांचा दवाखाना', dental: 'दातांचा दवाखाना', diagnostics: 'लॅब', hospital: 'हॉस्पिटल', physio: 'फिजिओ',
    petcare: 'प्राण्यांचा दवाखाना', ayurveda: 'आयुर्वेद', ivf: 'IVF, मॅटर्निटी', eyehospital: 'डोळ्यांचं हॉस्पिटल', skinclinic: 'स्किन, केस',
    homecare: 'होम नर्सिंग', restaurant: 'रेस्टॉरंट', hotel: 'लॉज, बँक्वेट हॉल', catering: 'केटरिंग', cloudkitchen: 'डबा सर्विस',
    homeservices: 'प्लंबर, इलेक्ट्रिशियन', florist: 'फुलांचे दुकान', homeopathy: 'होमिओपॅथी', dietician: 'आहारतज्ज्ञ',
    resort: 'रिसॉर्ट, होमस्टे', realestate: 'बिल्डर', interiors: 'इंटिरियर', construction: 'ठेकेदार', architect: 'आर्किटेक्ट',
    pg: 'हॉस्टेल, PG', ca: 'CA, टॅक्स', legal: 'वकील', insurance: 'विमा', loans: 'लोन', recruitment: 'नोकरी, HR',
    coaching: 'क्लासेस', school: 'शाळा', college: 'कॉलेज', studyabroad: 'परदेशात शिक्षण', academy: 'संगीत, डान्स', driving: 'ड्रायव्हिंग स्कूल',
    salon: 'सलून, पार्लर', gym: 'जिम', photography: 'फोटो स्टुडिओ', yoga: 'योगा', textile: 'कापड उद्योग', solar: 'सोलर',
    gems: 'हिरे', security: 'सिक्युरिटी गार्ड', logistics: 'ट्रान्सपोर्ट', packers: 'पॅकर्स मूव्हर्स', cleaning: 'साफसफाई',
    pestcontrol: 'पेस्ट कंट्रोल', travel: 'ट्रॅव्हल एजन्सी', auto: 'गॅरेज', events: 'लग्न, इव्हेंट', ngo: 'NGO, ट्रस्ट', temple: 'मंदिर ट्रस्ट',
    laundry: 'लॉन्ड्री, ड्राय क्लीन', cctv: 'CCTV', courier: 'कुरियर', printing: 'प्रिंटिंग', pumps: 'पंप, बोअरवेल', lifts: 'लिफ्ट',
    turf: 'टर्फ, बॉक्स क्रिकेट', library: 'अभ्यासिका, लायब्ररी', bridal: 'ब्रायडल मेकअप, मेहंदी', taxi: 'टॅक्सी, भाड्याची गाडी',
    ceramics: 'टाइल्स, सॅनिटरीवेअर', dyes: 'डाय, केमिकल', cnc: 'CNC जॉब वर्क', brass: 'पितळी पार्ट्स', glass: 'काच, ॲल्युमिनियम खिडकी'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'आमच्याकडून तुम्हाला कधीच मिळणार नाही: फालतू text, खोटे फोटो किंवा chatbot',
    h: 'तुम्हाला काय मिळते',
    items: [
      ['फालतू text नाही', 'प्रत्येक ओळ तुमचा बिझनेस, तुमच्या सर्व्हिस आणि तुमच्या शहराबद्दल आहे.'],
      ['खोटे फोटो नाहीत', 'तुमचे स्वतःचे फोटो किंवा खरे licensed फोटो. AI ने बनवलेले चेहरे किंवा प्रॉडक्ट कधीच नाहीत.'],
      ['हाताने बनवलेली', 'Drag-and-drop template नाही, म्हणून वेगवान आणि स्वच्छ.'],
      ['एक माणूस तपासतो', 'लहान फोनपासून TV पर्यंत, प्रत्येक स्क्रीनवर, live होण्याआधी.'],
      ['खरी टीम, जिला तुम्ही फोन करू शकता', 'तुम्ही THV शी बोलता, chatbot शी नाही.']
    ],
    stepsH: 'आम्ही तुमची website कशी बनवतो',
    steps: [
      ['आम्ही तुमचा बिझनेस समजून घेतो', 'तुमच्या सर्व्हिस, ग्राहक, किंमती आणि शहराबद्दल एक कॉल.'],
      ['आम्ही तुमचे शब्द लिहितो', 'तुम्ही सांगितलेल्या गोष्टींवरून स्पष्ट, सोपा text, तुमच्यासोबत तपासून.'],
      ['आम्ही डिझाइन करून बनवतो', 'हाताने, तुमचे फोटो, रंग आणि ब्रँड यांच्यानुसार.'],
      ['आम्ही प्रत्येक स्क्रीनवर तपासतो', 'लहान फोन, टॅबलेट, लॅपटॉप आणि मोठे TV, एकेक करून.'],
      ['Live होण्याआधी तुम्ही मंजुरी देता', 'आधी तुम्ही पूर्ण website बघता आणि बदल सांगता.']
    ],
    dairy: 'डेअरी, दूध', oilmill: 'तेल गिरणी', flourmill: 'पीठ, तांदूळ, डाळ गिरणी', masala: 'मसाले',
    fasteners: 'नट बोल्ट', valves: 'व्हॉल्व्ह, पाइप फिटिंग', panels: 'इलेक्ट्रिक पॅनल', peb: 'स्टील शेड, गोदाम'
  },
  sampleBox: {
    kick: 'नवीन',
    h: 'हिंदी sample website बघा',
    p: 'DailyBasket Supermart, एका काल्पनिक किराणा दुकानाची sample website, पूर्ण हिंदीमध्ये. बघा, तुमच्या ग्राहकांना त्यांच्या भाषेत website कशी वाटेल.',
    btn: 'हिंदी sample website बघा'
  },
  levels: {
    h: '3 लेव्हल, तुमच्या गरजेनुसार',
    lead: 'प्रत्येक बिझनेससाठी तीन sample websites आहेत. बिझनेस जितका मोठा, तितकी जास्त पेजेस आणि फीचर्स.',
    from: ' पासून',
    starterNote: from => `Starter plans (${from} पासून) मध्ये हेच डिझाइन कमी पेजेससह मिळतं.`,
    open: 'हा लेव्हल उघडा',
    items: {
      basic: { pages: '20 पेजेसपर्यंत', blurb: 'स्वच्छ, फास्ट website, ज्यामुळे ग्राहक तुम्हाला शोधू शकतील आणि थेट संपर्क करू शकतील.',
        features: ['साधं आणि स्वच्छ डिझाइन', 'Enquiry form आणि WhatsApp बटण', 'एका टॅपमध्ये कॉल आणि Google Maps', 'Google setup आणि analytics', 'प्रत्येक फोनवर नीट चालते'] },
      mid: { pages: '50 पेजेसपर्यंत', blurb: 'जास्त पेजेस, animation आणि विश्वास वाढवणारे सेक्शन असलेली मोठी website.',
        features: ['Essential मधलं सगळं', 'Scroll animation आणि चित्रांचे सेक्शन', 'Industry किंवा product ची वेगळी पेजेस', 'FAQ, blog आणि reviews सेक्शन', 'Careers किंवा offers पेज'] },
      enterprise: { pages: '80+ पेजेस', blurb: 'Premium website, जी तुमच्या बिझनेसला बाजारातल्या मोठ्या नावांसारखं दाखवते.',
        features: ['Growth मधलं सगळं', 'Premium animated डिझाइन', 'Case studies आणि branch locations', 'Job openings सह careers पेज', 'अनेक भागांतल्या search चा विचार करून बनवलेली'] }
    }
  },
  pricing: {
    h: 'सरळ आणि फिक्स किंमती',
    lead: 'जी किंमत दिसते, तेवढेच पैसे द्यायचे. कोणताही लपलेला चार्ज नाही, घासाघीस नाही: प्रत्येक ग्राहकासाठी एकच किंमत. Add-ons घ्यायचे की नाही, ते तुम्ही ठरवा.',
    exclB: 'Plan च्या किंमतीत फक्त डिझाइन आणि website बनवणं येतं.',
    excl: 'Hosting, domain, business email, payment gateway आणि बाकीचे add-ons यात येत नाहीत, त्यांचा चार्ज वेगळा आहे. खाली बघा.',
    smallH: 'छोट्या बिझनेससाठी plans', smallP: 'कॅफे, रेस्टॉरंट, सलून, दुकानं आणि लोकल सर्विसेससाठी, जे बऱ्याचदा पहिल्यांदाच online येत आहेत.',
    bigH: 'Business plans', bigP: 'जम बसलेले बिझनेस, कारखाने, हॉस्पिटल, शाळा आणि ब्रँडसाठी, ज्यांना जास्त पेजेस आणि खास डिझाइन हवं आहे.',
    withGst: amt => `18% GST सह ${amt}`,
    planExcl: 'यात hosting, domain, business email किंवा दुसरे add-ons येत नाहीत.',
    ask: 'WhatsApp वर विचारा',
    waPlan: (n, amt) => `नमस्कार THV, मला ${n} plan (${amt} + GST) बद्दल माहिती हवी आहे.`
  },
  plans: {
    starter: { best: 'कॅफे, सलून, डबा सर्विस, शिकवणी आणि छोटी दुकानं', pages: '6 पेजेसपर्यंत', days: '7 कामाचे दिवस',
      features: ['आमच्या sample library मधलं डिझाइन, तुमच्या रंगांमध्ये', 'प्रत्येक फोनवर नीट चालते', 'WhatsApp, कॉल आणि enquiry बटण', 'Google Maps आणि दुकान उघडण्याची वेळ', 'तुम्ही text आणि फोटो पाठवा, आम्ही लावून देऊ', 'बदलांचा 1 राउंड'] },
    starterplus: { tag: 'सुचवलेला', best: 'रेस्टॉरंट, दवाखाने, बुटीक आणि लोकल सर्विसेस', pages: '8 पेजेसपर्यंत', days: '7 कामाचे दिवस',
      features: ['Starter मधलं सगळं', '3 पैकी कोणतीही डिझाइन स्टाइल', 'मेन्यू, रेट लिस्ट किंवा गॅलरी पेज', 'होम पेजचा text आम्ही लिहू', 'Google search चा बेसिक setup', 'बदलांचे 2 राउंड'] },
    starterpro: { best: 'जास्त सर्विसेस किंवा 2 ब्रँच असलेले छोटे बिझनेस', pages: '12 पेजेसपर्यंत', days: '10 कामाचे दिवस',
      features: ['Starter Plus मधलं सगळं', 'प्रत्येक पेजचा text आम्ही लिहू', 'Scroll animation', 'Offers, FAQ आणि reviews सेक्शन', 'Google Analytics setup', 'बदलांचे 3 राउंड'] },
    essential: { best: 'जम बसलेले बिझनेस आणि सर्विस फर्म', pages: '20 पेजेसपर्यंत', days: '15 कामाचे दिवस',
      features: ['Starter Pro मधलं सगळं', 'तुमच्या बिझनेससाठी बनवलेलं डिझाइन', 'प्रत्येक मुख्य सर्विसचं वेगळं पेज', 'Search साठी तयार page titles आणि sitemap', 'बदलांचे 3 राउंड'] },
    growth: { tag: 'जास्त पेजेस', best: 'मॅन्युफॅक्चरर, हॉस्पिटल, शाळा आणि अनेक सर्विसेस असलेल्या फर्म', pages: '50 पेजेसपर्यंत', days: '15 कामाचे दिवस',
      features: ['Essential मधलं सगळं', 'Industry किंवा product ची वेगळी पेजेस', 'Blog, FAQ आणि reviews', 'Careers किंवा offers पेज', 'चित्रांचे सेक्शन आणि scroll animation'] },
    enterprise: { best: 'मोठे ब्रँड, ग्रुप आणि अनेक ठिकाणी पसरलेले बिझनेस', pages: '80+ पेजेस', days: 'Quotation मध्ये ठरेल',
      features: ['Growth मधलं सगळं', 'Premium animated डिझाइन', 'Case studies आणि branch locations', 'Job openings सह careers पेज', 'अनेक शहरांतल्या search चा विचार करून बनवलेली'] }
  },
  kits: {
    h: 'तयार Kits',
    lead: 'Plan आणि गरजेचे add-ons एकत्र, एका फिक्स किंमतीत.',
    incl: 'यात काय आहे',
    plan: n => `${n} plan`,
    worth: amt => `वेगवेगळं घेतलं तर ${amt}`,
    note: 'Kit मध्येही hosting, domain आणि business email येत नाहीत. सगळ्या किंमती + 18% GST.',
    waKit: (n, amt) => `नमस्कार THV, मला ${n} (${amt} + GST) बद्दल माहिती हवी आहे.`,
    items: {
      godigital: 'पहिल्यांदा online येणारं कोणतंही दुकान किंवा सर्विस',
      shoponline: 'Online ऑर्डर आणि पेमेंट घ्यायचं असलेली दुकानं',
      clinickit: 'दवाखाने, डेंटिस्ट, फिजिओ आणि डायग्नोस्टिक सेंटर',
      restokit: 'रेस्टॉरंट, कॅफे, बेकरी आणि क्लाउड किचन',
      schoolkit: 'शाळा, क्लासेस आणि अकॅडमी'
    }
  },
  addons: {
    h: 'Add-ons आणि त्यांच्या किंमती',
    lead: 'गरज असेल तरच घ्या. सगळ्या किंमती + 18% GST.',
    groups: { 'Get found': 'Google वर दिसा', 'Sell and get paid': 'विका आणि पेमेंट घ्या', 'Grow and manage': 'बिझनेस वाढवा आणि सांभाळा', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'स्वतः बदला (CMS)', 'Content and care': 'Content आणि देखभाल' },
    units: { 'one-time': 'एकदाच', 'per year': 'दरवर्षी', 'per page': 'प्रति पेज' },
    setup: 'setup चार्ज',
    from: amt => `${amt} पासून सुरू`,
    planBased: (s, b, unit) => `Starter plans सोबत ${s}, Business plans सोबत ${b}, ${unit}`,
    min: n => `${n} किंवा त्यापेक्षा वरच्या plan सोबत`,
    items: {
      cms1: ['CMS Edit', 'तुमच्या सध्याच्या पेजवरचा text, photos, किंमती, offers आणि वेळा तुमच्या फोनवरून स्वतः बदला. 1 login, प्रत्येक बदल save आणि undo करता येतो.', 'CMS चा वार्षिक चार्ज तुमचा login, प्रत्येक बदलाचा backup आणि updates यासाठी आहे.'],
      cms2: ['CMS Publish', 'CMS Edit मधले सर्व, शिवाय blog posts, news, gallery albums, FAQs, job openings आणि offer pages तयार layouts मधून स्वतः जोडा. Draft, preview आणि नंतरच्या तारखेला publish. 3 logins.', 'CMS चा वार्षिक चार्ज तुमचा login, प्रत्येक बदलाचा backup आणि updates यासाठी आहे.'],
      cms3: ['CMS Catalogue', 'CMS Publish मधले सर्व, शिवाय categories आणि filters सह तुमचा product किंवा service catalogue, branches, दुसरी भाषा, Excel मधून import आणि publish आधी approval. Roles सह 10 logins.', 'CMS चा वार्षिक चार्ज तुमचा login, प्रत्येक बदलाचा backup आणि updates यासाठी आहे.'],
      pay: ['Payment gateway', 'तुमच्या website वर UPI, कार्ड आणि नेट बँकिंगने पेमेंट. Gateway त्याची फी वेगळी घेतो आणि KYC लागतं.'],
      domain: ['Domain नाव', 'तुमचा स्वतःचा .com, .in किंवा दुसरा पत्ता, तुमच्या नावावर घेतला जाईल. नाव उपलब्ध असण्यावर अवलंबून; premium नावं महाग असतात.'],
      host: ['Hosting आणि SSL', 'फास्ट आणि सुरक्षित hosting, कुलपाच्या चिन्हासह (https).'],
      email: ['Business email', 'you@yourbrand.com सारखे पत्ते. Setup आम्ही करू; mailbox चा चार्ज provider त्याच्या रेटने घेतो.', 'Business email च्या mailbox चं बिल email provider त्याच्या रेटने वेगळं देतो.'],
      gbp: ['Google Business Profile', 'Google Search आणि Maps वर तुमची listing बनवणं किंवा दुरुस्त करणं, फोटो, वेळ आणि कॅटेगरीसह.'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business वर 25 पर्यंत products किंवा services, तुमच्या website ला जोडलेले.'],
      book: ['Online booking', 'Website वरून appointment, टेबल किंवा सर्विस slot बुक करता येईल, email आणि WhatsApp alert सह.'],
      shop: ['Online shop', '50 पर्यंत products, cart आणि checkout सह. यासाठी Payment gateway add-on लागतो.'],
      write: ['Content लिहिणं', 'ज्या पेजेसचा text तुम्ही लिहिला नाही, तो आम्ही लिहू.'],
      lang: ['दुसरी भाषा', 'तुमच्या पेजेसचं मराठी, हिंदी किंवा दुसऱ्या लोकल भाषेत वर्जन.'],
      pages: ['Extra पेजेस', 'Plan मध्ये जितकी पेजेस आहेत, त्यापेक्षा जास्त पेजेस.'],
      seo: ['SEO setup', 'Google साठी page titles, descriptions, sitemap, Search Console आणि बिझनेसची माहिती.'],
      crm: ['Leads Sheet किंवा CRM मध्ये', 'प्रत्येक enquiry आपोआप Google Sheets किंवा तुमच्या CRM मध्ये सेव्ह होईल.'],
      logo: ['Logo आणि brand kit', '2 डिझाइनसह नवीन logo, आणि तुमचे रंग आणि fonts.'],
      amc: ['वार्षिक maintenance', 'Updates, backup आणि वर्षात 12 पर्यंत छोटे बदल.'],
      reviews: ['Reviews booster', 'एक QR कार्ड आणि WhatsApp मेसेज, जो खूश ग्राहकांकडून Google review मागतो, सोबत website वर reviews सेक्शन.'],
      bill: ['GST invoice आणि payment links', 'तुमच्या फोनवरून GST invoice आणि UPI payment link पाठवा. Billing tool त्याची फी घेऊ शकतो.', 'Billing आणि payment tools त्यांची फी वेगळी घेतात.'],
      crmlite: ['CRM Lite', 'प्रत्येक enquiry एका pipeline मध्ये, stages, follow-up reminder आणि एका टॅपमध्ये WhatsApp सह. Free किंवा कमी खर्चाच्या CRM वर setup.'],
      thvcrm: ['THV CRM', 'आमचं स्वतःचं CRM: quotes, invoices, टीमचे roles आणि reports, तुमच्या industry नुसार set up. Essential plan, 10 users पर्यंत, वार्षिक bill.'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API वर auto-reply, order आणि booking updates, आणि broadcast lists.', 'Meta प्रत्येक WhatsApp conversation चा चार्ज वेगळा घेतो.'],
      bot: ['24x7 chat assistant', 'तुमच्या website वर chat assistant, जो तुमच्याच माहितीवरून नेहमीच्या प्रश्नांची उत्तरं देतो आणि दिवसरात्र leads गोळा करतो.', 'Chat assistant चा दर महिन्याला chats नुसार usage चार्ज लागतो.'],
      dash: ['Owner dashboard', 'एकाच स्क्रीनवर visitors, enquiries, calls, WhatsApp clicks आणि top pages. Growth आणि Enterprise सोबत free.'],
      app: ['Website पासून Android app', 'तुमची website, Play Store वर Android app म्हणून, तुमच्या icon आणि push notifications सह.', 'Google Play ची one-time USD 25 developer fee वेगळी लागते.'],
      appboth: ['Android आणि iOS app', 'तुमची website, Play Store आणि App Store वर app म्हणून, push notifications सह.', 'Apple दरवर्षी USD 99 आणि Google Play one-time USD 25 developer fee घेतात, या वेगळ्या लागतात.'],
      appcustom: ['Custom app', 'Login, orders किंवा bookings आणि admin panel असलेलं custom Android आणि iOS app. Scope आणि किंमत quotation मध्ये ठरेल.', amt => `Custom app ${amt} पासून सुरू; नक्की किंमत तुमच्या quotation मध्ये असेल.`]
    }
  },
  terms: {
    h: 'पेमेंट कसं होतं',
    items: {
      '70% advance to start, 30% before go-live': 'काम सुरू करण्यासाठी 70% advance, website live होण्याआधी बाकीचे 30%',
      'The website goes live after full payment': 'पूर्ण पेमेंट झाल्यावर website live होते',
      'Prices are fixed and include no hidden charges': 'किंमती फिक्स आहेत, कोणताही लपलेला चार्ज नाही',
      'All prices are plus 18% GST': 'सगळ्या किंमतींवर 18% GST वेगळा',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan च्या किंमतीत hosting, domain, business email किंवा कोणताही add-on येत नाही',
      'Work starts when we have your text and photos': 'तुमचा text आणि फोटो मिळाल्यावर काम सुरू होतं',
      'Changes after go-live are charged separately': 'Website live झाल्यानंतरच्या बदलांचा चार्ज वेगळा आहे'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website बद्दल प्रश्न',
    items: [
      ['अहमदाबादमध्ये website बनवायला किती खर्च येतो?', (s, e, g, n) => `आमच्या किंमती फिक्स आहेत आणि प्रत्येक ग्राहकासाठी सारख्याच, अहमदाबादमध्ये किंवा भारतात कुठेही. Starter plans ${s} पासून सुरू होतात. तीन business लेव्हल आहेत: Essential ${e}, Growth ${g} आणि Enterprise ${n}. सर्व किंमती + 18% GST आहेत.`],
      ['Website बनायला किती वेळ लागतो?', (a, b, c) => `Starter plans ला ${a} ते ${b} working days आणि Essential व Growth ला ${c} working days लागतात, तुमचा advance, text आणि फोटो मिळाल्यापासून. Enterprise ची वेळ तुमच्या quotation मध्ये ठरते.`],
      ['Domain आणि hosting मिळते का?', (d, hs, hb, em) => `यांच्या किंमती वेगळ्या आहेत, म्हणजे तुम्ही फक्त गरजेच्या गोष्टींचे पैसे देता. Domain वर्षाला ${d} पासून, तुमच्या नावावर घेतले जाते. SSL सह hosting Starter plans वर वर्षाला ${hs} आणि business plans वर वर्षाला ${hb} आहे. तुमच्याकडे आधीच domain किंवा hosting असेल तर तेच चालू राहील. Business email setup ${em} आहे; mailbox चे बिल email provider देतो.`],
      ['मी स्वतः website बदलू शकतो का?', (r1, r2, amc, k, c) => `हो, तुम्हाला हवे असल्यास. CMS सह, ${c} setup पासून, तुम्ही तुमच्या फोनवरून text, photos, किंमती आणि offers स्वतः बदलू शकता. CMS शिवाय बदल आमची टीम करते: website live होण्यापूर्वी तुमच्या plan मध्ये ${r1} ते ${r2} rounds चे बदल आहेत, आणि ${amc} वार्षिक पासून yearly maintenance मध्ये updates, backups आणि वर्षात ${k} पर्यंत छोटे बदल मिळतात.`],
      ['Website फोनवर नीट चालेल का?', 'हो. प्रत्येक website प्रत्येक फोनवर चालते, call आणि WhatsApp बटणांसह. Live होण्याआधी एक माणूस प्रत्येक पेज लहान फोन, टॅबलेट, लॅपटॉप आणि मोठ्या स्क्रीनवर तपासतो.'],
      ['Website माझ्या बिझनेससाठी बनते की template असते?', 'Starter plans मध्ये आमच्या sample library मधले डिझाइन तुमचे रंग, तुमचा text आणि फोटो वापरून लावले जाते. Essential आणि त्यावरच्या plans मध्ये डिझाइन तुमच्या बिझनेससाठी बनवले जाते. दोन्हीमध्ये website हाताने बनते आणि प्रत्येक पेज तुमच्या बिझनेसबद्दल असते.'],
      ['Essential, Growth आणि Enterprise म्हणजे काय?', (e, g, n, s) => `हे तीन लेव्हल आहेत ज्यांचे live sample तुम्ही या पेजवर उघडू शकता, साध्यापासून premium पर्यंत: Essential ${e}, Growth ${g} आणि Enterprise ${n}, प्रत्येकी + 18% GST. ${s} पासून सुरू होणाऱ्या Starter plans मध्ये Essential डिझाइन कमी पेजसह असते.`],
      ['तुम्ही आमची website कशाने बनवता?', 'आम्ही प्रत्येक website standard HTML, CSS आणि JavaScript मध्ये बनवतो, ज्या भाषा प्रत्येक browser आधीच समजतो. कोणताही page builder नाही, तयार WordPress theme नाही आणि plugin नाही. त्यामुळे website फोनवर वेगाने चालते, सुरक्षित ठेवणे सोपे जाते आणि builder ची monthly fee लागत नाही.'],
      ['website आमची असेल का, आणि नंतर दुसरा developer त्यावर काम करू शकतो का?', 'हो. Domain तुमच्या नावावर घेतले जाते, आणि तुमचा text, photos आणि logo तुमचेच असतात. Website standard code आहे, कोणत्याही builder ला किंवा आम्हाला बांधलेली नाही, त्यामुळे तुम्ही ती हलवू शकता किंवा नंतर दुसऱ्या developer कडून काम करून घेऊ शकता.'],
      ['माझी website सुरक्षित आहे का?', 'प्रत्येक पेजवर कुलपाचे चिन्ह (https) असते. Update करायला plugin नसल्यामुळे बिघडण्याची किंवा हल्ल्याची शक्यता खूप कमी असते. Website वेगवान आणि सुरक्षित hosting वर चालते, आणि yearly maintenance मध्ये नियमित updates आणि backups मिळतात.'],
      ['Google आणि AI assistants माझी website शोधू शकतील का?', 'Starter Plus पासून प्रत्येक plan मध्ये Google search setup आहे, आणि business plans मध्ये search साठी तयार page titles आणि sitemap सुद्धा. तुमच्या व्यवसायाची माहिती अशी लिहिली जाते की Google आणि AI assistants ती स्पष्ट वाचू शकतील. Ranking चे वचन कोणीही प्रामाणिकपणे देऊ शकत नाही, आणि आम्ही कधीच देत नाही.'],
      ['तुम्ही login, dashboard किंवा CRM बनवू शकता का?', 'हो. Customer login, dashboard आणि THV CRM सारख्या web apps साठी आम्ही React आणि Next.js वापरतो, जे वेगवान आणि modern web apps साठी मोठ्या प्रमाणात वापरले जाणारे tools आहेत. THV CRM तुमचा data भारतातील servers वर ठेवतो.'],
      ['तुम्ही भारताबाहेरच्या clients सोबत काम करता का?', 'हो. भारताबाहेरच्या clients साठी दर US dollars मध्ये दिसतात, आणि जे काही renew होते त्याचे बिल वर्षातून एकदा येते. दर ठरलेले आहेत आणि प्रत्येक international client साठी सारखे आहेत. काम online होते, आणि calls तुमच्या time zone नुसार ठरवले जातात.'],
      ['भारताबाहेरच्या clients कडून GST घेतला जातो का?', 'भारतातून भारताबाहेरच्या client ला दिलेल्या सेवा Indian GST law नुसार export मानल्या जातात, आणि law च्या अटी पूर्ण झाल्यास zero-rated असतात, ज्यात bank किंवा approved payment service मार्फत foreign currency मध्ये payment समाविष्ट आहे. अटी पूर्ण न झाल्यास, जसे Indian account मधून रुपयांत payment किंवा भारतातील billing address, 18% GST जोडला जातो. तुमच्या देशातील कर, जसे VAT किंवा local GST, तुम्ही स्वतः हाताळता. अंतिम कर तुमच्या proposal आणि invoice वर दिसतो.'],
      ['भारतातील clients साठी GST कसा लागतो?', 'प्रत्येक दर + 18% GST आहे: Gujarat मधील clients साठी 9% CGST आणि 9% SGST, इतर राज्यांतील clients साठी 18% IGST. तो प्रत्येक proposal आणि GST invoice वर दिसतो.'],
      ['भारताबाहेरचे clients payment कसे करतात?', 'International bank transfer ने, किंवा proposal सोबत पाठवलेल्या international payment option ने. Payment US dollars मध्ये होते, आणि जे काही renew होते त्याचे बिल वर्षातून एकदा येते.']
    ]
  },
  cta: {
    h: 'तुमच्या website बद्दल बोलूया',
    p: 'WhatsApp वर English, हिंदी किंवा गुजरातीमध्ये मेसेज करा, आमची टीम याच भाषांमध्ये उत्तर देते. पूर्ण हिशोब हवा असेल तर detailed quote form भरा, त्यात plan आणि add-ons निवडल्यावर GST सह total दिसतो.',
    wa: 'WhatsApp वर बोला',
    quote: 'Detailed quote घ्या',
    quoteNote: 'Quote form English मध्ये आहे.'
  },
  foot: 'Privacy, Terms आणि Disclaimer पेजेस English मध्ये आहेत.'
};
