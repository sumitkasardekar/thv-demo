// Hindi strings for hi/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Hindi a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'hi',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'दाम', inr: 'भारतीय रुपये', usd: 'अमेरिकी डॉलर', show: 'दाम इसमें दिखाएँ', note: 'Export के लिए Indian GST नियम लागू होते हैं। टैक्स नोट देखें।', link: 'टैक्स नोट', noteReady: 'भारत के बाहर के clients के लिए Indian GST नहीं (LUT के तहत export)।', boxH: 'टैक्स नोट', boxSum: 'भारत के बाहर के clients: टैक्स', line: 'यह सामान्य जानकारी है, टैक्स सलाह नहीं।', oneTime: 'एक बार का दाम।' },
  name: 'हिन्दी',
  title: 'Sample websites और दाम · The Harsmit Ventures',
  desc: n => `${n} तरह के बिज़नेस की sample websites देखें। फ़िक्स दाम, ₹4,999 + GST से। Domain, hosting, payment gateway जैसे add-ons के दाम भी साफ़ लिखे हैं।`,
  langLabel: 'भाषा',
  nav: [['#samples', 'Samples'], ['#prices', 'दाम'], ['#addons', 'Add-ons'], ['#terms', 'पेमेंट'], ['index.html#quote', 'Quote लें']],
  talk: 'बात करें',
  waTalk: 'नमस्ते THV, मुझे अपने बिज़नेस की website के बारे में बात करनी है।',
  waMain: 'नमस्ते THV, मैंने आपका हिन्दी पेज देखा। मुझे अपने बिज़नेस के लिए website चाहिए।',

  hero: {
    kick: (n, from) => `${n} तरह के बिज़नेस · 3 डिज़ाइन स्टाइल · ${from} से`,
    h1: 'आपके बिज़नेस के लिए बनी website। Generate की हुई नहीं।',
    line: 'आपके शब्द, आपकी फ़ोटो, आपका बिज़नेस। लोग लिखते हैं, डिज़ाइन करते हैं और जाँचते हैं।',
    p: from => `THV पूरे भारत में छोटे और बढ़ते बिज़नेस के लिए website बनाता है, दुकान और क्लिनिक से लेकर स्कूल और फ़ैक्ट्री तक। फ़िक्स दाम, ${from} + GST से। अपना बिज़नेस चुनिए और live sample खोलिए।`,
    prices: 'दाम देखें'
  },
  pick: {
    h: 'अपने बिज़नेस का sample चुनें',
    cat: 'कैटेगरी', all: 'सभी कैटेगरी', ind: 'आपका बिज़नेस', lvl: 'लेवल',
    go: 'Sample website खोलें',
    note: 'Sample websites English में हैं। आपकी अपनी website हिन्दी, English या दोनों भाषाओं में बन सकती है।'
  },
  groups: {
    'Online shops': 'ऑनलाइन दुकानें',
    'Retail': 'दुकानें और शोरूम', 'Healthcare': 'हेल्थकेयर और क्लिनिक', 'Food & Hospitality': 'खाना, होटल और कैफ़े',
    'Property': 'प्रॉपर्टी और कंस्ट्रक्शन', 'Professional': 'प्रोफ़ेशनल सर्विसेज़', 'Education': 'पढ़ाई और ट्रेनिंग',
    'Lifestyle': 'लाइफ़स्टाइल और फ़िटनेस', 'Industry & B2B': 'फ़ैक्ट्री और B2B', 'Services': 'सर्विसेज़',
    'Technology & Startups': 'टेक्नोलॉजी और स्टार्टअप',
    'Creators & Personal Brands': 'क्रिएटर और पर्सनल ब्रांड',
    'Media & Entertainment': 'मीडिया और एंटरटेनमेंट',
    'Travel & Tourism': 'ट्रैवल और टूरिज़्म',
    'Agriculture': 'खेती और कृषि',
    'Automotive': 'गाड़ियाँ और ऑटोमोबाइल',
    'Events & Communities': 'इवेंट और कम्युनिटी'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'साड़ी, ऑनलाइन', shopspices: 'मसाले, ऑनलाइन', shophandicraft: 'हस्तशिल्प, ऑनलाइन', shopkids: 'बच्चों का सामान, ऑनलाइन',
    appliances: 'AC, RO की दुकान', electronics: 'मोबाइल की दुकान', grocery: 'किराना', fashion: 'कपड़े', jewellery: 'ज्वेलरी, सुनार',
    furniture: 'फ़र्नीचर', optical: 'चश्मे की दुकान', pharmacy: 'मेडिकल स्टोर', hardware: 'हार्डवेयर', bakery: 'मिठाई और बेकरी',
    autodealer: 'कार, बाइक शोरूम', buildmat: 'टाइल्स, प्लाई', autoparts: 'ऑटो पार्ट्स, टायर', gifts: 'खिलौने, स्टेशनरी',
    clinic: 'डॉक्टर का क्लिनिक', dental: 'दाँतों का क्लिनिक', diagnostics: 'लैब', hospital: 'अस्पताल', physio: 'फ़िज़ियो',
    petcare: 'जानवरों का क्लिनिक', ayurveda: 'आयुर्वेद', ivf: 'IVF, मैटरनिटी', eyehospital: 'आँखों का अस्पताल', skinclinic: 'स्किन, हेयर',
    homecare: 'होम नर्सिंग', restaurant: 'रेस्टोरेंट', hotel: 'होटल, बैंक्वेट', catering: 'कैटरिंग', cloudkitchen: 'टिफ़िन सर्विस',
    homeservices: 'प्लंबर, इलेक्ट्रीशियन', florist: 'फूलों की दुकान', homeopathy: 'होम्योपैथी', dietician: 'डाइटीशियन',
    resort: 'रिज़ॉर्ट, होमस्टे', realestate: 'बिल्डर', interiors: 'इंटीरियर', construction: 'ठेकेदार', architect: 'आर्किटेक्ट',
    pg: 'हॉस्टल, PG', ca: 'CA, टैक्स', legal: 'वकील', insurance: 'बीमा', loans: 'लोन', recruitment: 'नौकरी, HR',
    coaching: 'कोचिंग क्लास', school: 'स्कूल', college: 'कॉलेज', studyabroad: 'विदेश में पढ़ाई', academy: 'संगीत, डांस', driving: 'ड्राइविंग स्कूल',
    salon: 'सैलून, पार्लर', gym: 'जिम', photography: 'फ़ोटो स्टूडियो', yoga: 'योग', textile: 'कपड़ा उद्योग', solar: 'सोलर',
    gems: 'हीरे', security: 'सिक्योरिटी गार्ड', logistics: 'ट्रांसपोर्ट', packers: 'पैकर्स मूवर्स', cleaning: 'साफ़-सफ़ाई',
    pestcontrol: 'पेस्ट कंट्रोल', travel: 'ट्रैवल एजेंसी', auto: 'गैराज', events: 'शादी, इवेंट', ngo: 'NGO, ट्रस्ट', temple: 'मंदिर ट्रस्ट',
    laundry: 'लॉन्ड्री, ड्राई क्लीन', cctv: 'CCTV', courier: 'कूरियर', printing: 'प्रिंटिंग', pumps: 'पंप, बोरवेल', lifts: 'लिफ़्ट',
    turf: 'टर्फ, बॉक्स क्रिकेट', library: 'लाइब्रेरी, स्टडी रूम', bridal: 'ब्राइडल मेकअप, मेहंदी', taxi: 'टैक्सी, किराए की गाड़ी',
    ceramics: 'टाइल्स, सैनिटरीवेयर', dyes: 'डाई, केमिकल', cnc: 'CNC जॉब वर्क', brass: 'पीतल के पार्ट्स', glass: 'काँच, एल्युमिनियम खिड़की'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'हमसे आपको कभी नहीं मिलेगा: फ़ालतू text, नकली फ़ोटो या chatbot',
    h: 'आपको क्या मिलता है',
    items: [
      ['फ़ालतू text नहीं', 'हर लाइन आपके बिज़नेस, आपकी सर्विस और आपके शहर के बारे में है।'],
      ['नकली फ़ोटो नहीं', 'आपकी अपनी फ़ोटो या असली licensed फ़ोटो। AI से बने चेहरे या प्रोडक्ट कभी नहीं।'],
      ['हाथ से बनी website', 'Drag-and-drop template नहीं, इसलिए तेज़ और साफ़।'],
      ['एक इंसान जाँचता है', 'छोटे फ़ोन से लेकर TV तक, हर स्क्रीन पर, live होने से पहले।'],
      ['असली टीम, जिसे आप फ़ोन कर सकें', 'आप THV से बात करते हैं, chatbot से नहीं।']
    ],
    stepsH: 'हम आपकी website कैसे बनाते हैं',
    steps: [
      ['हम आपका बिज़नेस समझते हैं', 'आपकी सर्विस, ग्राहक, दाम और शहर के बारे में एक कॉल।'],
      ['हम आपके शब्द लिखते हैं', 'आपकी बताई बातों से साफ़, आसान text, आपके साथ जाँचकर।'],
      ['हम डिज़ाइन करके बनाते हैं', 'हाथ से, आपकी फ़ोटो, रंग और ब्रांड के हिसाब से।'],
      ['हम हर स्क्रीन पर जाँचते हैं', 'छोटे फ़ोन, टैबलेट, लैपटॉप और बड़े TV, एक एक करके।'],
      ['Live होने से पहले आप मंज़ूरी देते हैं', 'पहले आप पूरी website देखते हैं और बदलाव बताते हैं।']
    ],
    dairy: 'डेयरी, दूध', oilmill: 'तेल मिल', flourmill: 'आटा, चावल, दाल मिल', masala: 'मसाले',
    fasteners: 'नट बोल्ट', valves: 'वाल्व, पाइप फिटिंग', panels: 'इलेक्ट्रिक पैनल', peb: 'स्टील शेड, गोदाम'
  },
  sampleBox: {
    kick: 'नया',
    h: 'हिन्दी sample website देखें',
    p: 'DailyBasket Supermart, एक काल्पनिक किराना दुकान की sample website, पूरी हिन्दी में। देखिए, आपके ग्राहकों को अपनी भाषा में website कैसी लगेगी।',
    btn: 'हिन्दी sample website देखें'
  },
  levels: {
    h: '3 लेवल, आपकी ज़रूरत के हिसाब से',
    lead: 'हर बिज़नेस के लिए तीन sample websites हैं। जितना बड़ा बिज़नेस, उतने ज़्यादा पेज और फ़ीचर।',
    from: ' से',
    starterNote: from => `Starter plans (${from} से) में यही डिज़ाइन कम पेज के साथ मिलता है।`,
    open: 'यह लेवल खोलें',
    items: {
      basic: { pages: '20 पेज तक', blurb: 'साफ़-सुथरी, तेज़ website, जिससे ग्राहक आपको ढूँढ सकें और सीधे संपर्क कर सकें।',
        features: ['सादा और साफ़ डिज़ाइन', 'Enquiry form और WhatsApp बटन', 'एक टैप में कॉल और Google Maps', 'Google setup और analytics', 'हर फ़ोन पर ठीक चलती है'] },
      mid: { pages: '50 पेज तक', blurb: 'ज़्यादा पेज, animation और भरोसा बढ़ाने वाले सेक्शन वाली बड़ी website।',
        features: ['Essential की सारी चीज़ें', 'Scroll animation और चित्रों वाले सेक्शन', 'Industry या product के अलग पेज', 'FAQ, blog और reviews सेक्शन', 'Careers या offers पेज'] },
      enterprise: { pages: '80+ पेज', blurb: 'Premium website, जो आपके बिज़नेस को बाज़ार के बड़े नाम जैसा दिखाए।',
        features: ['Growth की सारी चीज़ें', 'Premium animated डिज़ाइन', 'Case studies और branch locations', 'Job openings के साथ careers पेज', 'कई इलाक़ों के search को ध्यान में रखकर बनी'] }
    }
  },
  pricing: {
    h: 'सीधे और फ़िक्स दाम',
    lead: 'जो दाम दिख रहा है, वही देना है। कोई छुपा चार्ज नहीं, कोई मोलभाव नहीं: हर ग्राहक के लिए एक ही दाम। Add-ons लेना आपकी मर्ज़ी है।',
    exclB: 'Plan के दाम में सिर्फ़ डिज़ाइन और website बनाना शामिल है।',
    excl: 'Hosting, domain, business email, payment gateway और बाक़ी add-ons शामिल नहीं हैं, इनका चार्ज अलग है। नीचे देखें।',
    smallH: 'छोटे बिज़नेस के plans', smallP: 'कैफ़े, रेस्टोरेंट, सैलून, दुकानें और लोकल सर्विसेज़ के लिए, जो कई बार पहली बार online आ रहे हैं।',
    bigH: 'Business plans', bigP: 'जमे हुए बिज़नेस, फ़ैक्ट्री, अस्पताल, स्कूल और ब्रांड के लिए, जिन्हें ज़्यादा पेज और ख़ास डिज़ाइन चाहिए।',
    withGst: amt => `18% GST के साथ ${amt}`,
    planExcl: 'इसमें hosting, domain, business email या दूसरे add-ons शामिल नहीं हैं।',
    ask: 'WhatsApp पर पूछें',
    waPlan: (n, amt) => `नमस्ते THV, मुझे ${n} plan (${amt} + GST) के बारे में जानना है।`
  },
  plans: {
    starter: { best: 'कैफ़े, सैलून, टिफ़िन सर्विस, ट्यूशन और छोटी दुकानें', pages: '6 पेज तक', days: '7 कामकाजी दिन',
      features: ['हमारी sample library का डिज़ाइन, आपके रंगों में', 'हर फ़ोन पर ठीक चलती है', 'WhatsApp, कॉल और enquiry बटन', 'Google Maps और दुकान खुलने का समय', 'आप text और फ़ोटो भेजिए, हम लगा देंगे', 'बदलाव का 1 राउंड'] },
    starterplus: { tag: 'सुझाया गया', best: 'रेस्टोरेंट, क्लिनिक, बुटीक और लोकल सर्विसेज़', pages: '8 पेज तक', days: '7 कामकाजी दिन',
      features: ['Starter की सारी चीज़ें', '3 में से कोई भी डिज़ाइन स्टाइल', 'मेन्यू, रेट लिस्ट या गैलरी पेज', 'होम पेज का text हम लिखेंगे', 'Google search का बेसिक setup', 'बदलाव के 2 राउंड'] },
    starterpro: { best: 'ज़्यादा सर्विस या 2 ब्रांच वाले छोटे बिज़नेस', pages: '12 पेज तक', days: '10 कामकाजी दिन',
      features: ['Starter Plus की सारी चीज़ें', 'हर पेज का text हम लिखेंगे', 'Scroll animation', 'Offers, FAQ और reviews सेक्शन', 'Google Analytics setup', 'बदलाव के 3 राउंड'] },
    essential: { best: 'जमे हुए बिज़नेस और सर्विस फ़र्म', pages: '20 पेज तक', days: '15 कामकाजी दिन',
      features: ['Starter Pro की सारी चीज़ें', 'आपके बिज़नेस के लिए बना डिज़ाइन', 'हर मुख्य सर्विस का अलग पेज', 'Search के लिए तैयार page titles और sitemap', 'बदलाव के 3 राउंड'] },
    growth: { tag: 'ज़्यादा पेज', best: 'मैन्युफ़ैक्चरर, अस्पताल, स्कूल और कई सर्विस वाली फ़र्म', pages: '50 पेज तक', days: '15 कामकाजी दिन',
      features: ['Essential की सारी चीज़ें', 'Industry या product के अलग पेज', 'Blog, FAQ और reviews', 'Careers या offers पेज', 'चित्रों वाले सेक्शन और scroll animation'] },
    enterprise: { best: 'बड़े ब्रांड, ग्रुप और कई जगह फैले बिज़नेस', pages: '80+ पेज', days: 'Quotation में तय होगा',
      features: ['Growth की सारी चीज़ें', 'Premium animated डिज़ाइन', 'Case studies और branch locations', 'Job openings के साथ careers पेज', 'कई शहरों के search को ध्यान में रखकर बनी'] }
  },
  kits: {
    h: 'तैयार Kits',
    lead: 'Plan और ज़रूरी add-ons एक साथ, एक फ़िक्स दाम में।',
    incl: 'इसमें शामिल',
    plan: n => `${n} plan`,
    worth: amt => `अलग-अलग लेने पर ${amt}`,
    note: 'Kit में भी hosting, domain और business email शामिल नहीं हैं। सभी दाम + 18% GST।',
    waKit: (n, amt) => `नमस्ते THV, मुझे ${n} (${amt} + GST) के बारे में जानना है।`,
    items: {
      godigital: 'पहली बार online आने वाली कोई भी दुकान या सर्विस',
      shoponline: 'Online ऑर्डर और पेमेंट लेना चाहने वाली दुकानें',
      clinickit: 'क्लिनिक, डेंटिस्ट, फ़िज़ियो और डायग्नोस्टिक सेंटर',
      restokit: 'रेस्टोरेंट, कैफ़े, बेकरी और क्लाउड किचन',
      schoolkit: 'स्कूल, कोचिंग क्लास और एकेडमी'
    }
  },
  addons: {
    h: 'Add-ons और उनके दाम',
    lead: 'ज़रूरत हो तो ही लीजिए। सभी दाम + 18% GST।',
    groups: { 'Get found': 'Google पर दिखें', 'Sell and get paid': 'बेचें और पेमेंट लें', 'Grow and manage': 'बिज़नेस बढ़ाएँ और संभालें', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'ख़ुद बदलें (CMS)', 'Content and care': 'Content और देखभाल' },
    units: { 'one-time': 'एक बार', 'per year': 'हर साल', 'per page': 'प्रति पेज' },
    setup: 'setup चार्ज',
    from: amt => `${amt} से शुरू`,
    planBased: (s, b, unit) => `Starter plans के साथ ${s}, Business plans के साथ ${b}, ${unit}`,
    min: n => `${n} या उससे ऊपर के plan के साथ`,
    items: {
      cms1: ['CMS Edit', 'अपने मौजूदा पेजों पर text, photos, दाम, offers और खुलने का समय अपने फ़ोन से ख़ुद बदलें। 1 login, हर बदलाव save और undo हो सकता है।', 'CMS का सालाना चार्ज आपके login, हर बदलाव के backup और updates के लिए है।'],
      cms2: ['CMS Publish', 'CMS Edit की सारी सुविधाएँ, साथ में blog posts, news, gallery albums, FAQs, job openings और offer pages तैयार layouts से ख़ुद जोड़ें। Draft, preview और बाद की तारीख़ पर publish। 3 logins।', 'CMS का सालाना चार्ज आपके login, हर बदलाव के backup और updates के लिए है।'],
      cms3: ['CMS Catalogue', 'CMS Publish की सारी सुविधाएँ, साथ में categories और filters वाला अपना product या service catalogue, branches, दूसरी भाषा, Excel से import और publish से पहले approval। Roles के साथ 10 logins।', 'CMS का सालाना चार्ज आपके login, हर बदलाव के backup और updates के लिए है।'],
      pay: ['Payment gateway', 'आपकी website पर UPI, कार्ड और नेट बैंकिंग से पेमेंट। Gateway अपनी फ़ीस अलग लेता है और KYC ज़रूरी है।'],
      domain: ['Domain नाम', 'आपका अपना .com, .in या दूसरा पता, आपके नाम पर ख़रीदा जाएगा। नाम ख़ाली मिलने पर निर्भर; premium नाम महँगे होते हैं।'],
      host: ['Hosting और SSL', 'तेज़ और सुरक्षित hosting, ताले के निशान (https) के साथ।'],
      email: ['Business email', 'you@yourbrand.com जैसे पते। Setup हम करेंगे; mailbox का चार्ज provider अपने रेट पर लेता है।', 'Business email के mailbox का बिल email provider अपने रेट पर अलग से देता है।'],
      gbp: ['Google Business Profile', 'Google Search और Maps पर आपकी listing बनाना या ठीक करना, फ़ोटो, समय और कैटेगरी के साथ।'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business पर 25 तक products या services, आपकी website से जुड़े हुए।'],
      book: ['Online booking', 'Website से appointment, टेबल या सर्विस slot बुक हों, email और WhatsApp alert के साथ।'],
      shop: ['Online shop', '50 तक products, cart और checkout के साथ। इसके लिए Payment gateway add-on ज़रूरी है।'],
      write: ['Content लिखना', 'जिन पेज का text आपने नहीं लिखा, वो हम लिखेंगे।'],
      lang: ['दूसरी भाषा', 'आपके पेज का हिन्दी या किसी लोकल भाषा में वर्शन।'],
      pages: ['Extra पेज', 'Plan में जितने पेज हैं, उससे ज़्यादा पेज।'],
      seo: ['SEO setup', 'Google के लिए page titles, descriptions, sitemap, Search Console और बिज़नेस की जानकारी।'],
      crm: ['Leads को Sheet या CRM में', 'हर enquiry अपने-आप Google Sheets या आपके CRM में सेव हो।'],
      logo: ['Logo और brand kit', '2 डिज़ाइन के साथ नया logo, और आपके रंग और fonts।'],
      amc: ['सालाना maintenance', 'Updates, backup और साल में 12 तक छोटे बदलाव।'],
      reviews: ['Reviews booster', 'एक QR कार्ड और WhatsApp मैसेज, जो ख़ुश ग्राहकों से Google review माँगे, साथ में website पर reviews सेक्शन।'],
      bill: ['GST invoice और payment links', 'अपने फ़ोन से GST invoice और UPI payment link भेजें। Billing tool अपनी फ़ीस ले सकता है।', 'Billing और payment tools अपनी फ़ीस अलग लेते हैं।'],
      crmlite: ['CRM Lite', 'हर enquiry एक pipeline में, stages, follow-up reminder और एक टैप में WhatsApp के साथ। Free या कम ख़र्च वाले CRM पर setup।'],
      thvcrm: ['THV CRM', 'हमारा अपना CRM: quotes, invoices, टीम के roles और reports, आपकी industry के हिसाब से set up। Essential plan, 10 users तक, सालाना bill।'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API पर auto-reply, order और booking updates, और broadcast lists।', 'Meta हर WhatsApp conversation का चार्ज अलग से लेता है।'],
      bot: ['24x7 chat assistant', 'आपकी website पर chat assistant, जो आपकी अपनी जानकारी से आम सवालों के जवाब दे और दिन-रात leads इकट्ठा करे।', 'Chat assistant का हर महीने chats के हिसाब से usage चार्ज लगता है।'],
      dash: ['Owner dashboard', 'एक ही स्क्रीन पर visitors, enquiries, calls, WhatsApp clicks और top pages। Growth और Enterprise के साथ free।'],
      app: ['Website से Android app', 'आपकी website, Play Store पर Android app के रूप में, आपके icon और push notifications के साथ।', 'Google Play की one-time USD 25 developer fee अलग से लगती है।'],
      appboth: ['Android और iOS app', 'आपकी website, Play Store और App Store पर app के रूप में, push notifications के साथ।', 'Apple हर साल USD 99 और Google Play one-time USD 25 developer fee लेता है, ये अलग से लगती हैं।'],
      appcustom: ['Custom app', 'Login, orders या bookings और admin panel वाला custom Android और iOS app। Scope और दाम quotation में तय होंगे।', amt => `Custom app ${amt} से शुरू; पक्का दाम आपकी quotation में होगा।`]
    }
  },
  terms: {
    h: 'पेमेंट कैसे होता है',
    items: {
      '70% advance to start, 30% before go-live': 'काम शुरू करने के लिए 70% advance, website live होने से पहले बाक़ी 30%',
      'The website goes live after full payment': 'पूरा पेमेंट होने के बाद website live होती है',
      'Prices are fixed and include no hidden charges': 'दाम फ़िक्स हैं, कोई छुपा चार्ज नहीं',
      'All prices are plus 18% GST': 'सभी दामों पर 18% GST अलग से',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan के दाम में hosting, domain, business email या कोई add-on शामिल नहीं है',
      'Work starts when we have your text and photos': 'आपका text और फ़ोटो मिलने पर काम शुरू होता है',
      'Changes after go-live are charged separately': 'Website live होने के बाद के बदलाव का चार्ज अलग है'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website से जुड़े सवाल',
    items: [
      ['अहमदाबाद में website बनवाने में कितना खर्च होता है?', (s, e, g, n) => `हमारे दाम फ़िक्स हैं और हर ग्राहक के लिए एक जैसे हैं, अहमदाबाद हो या भारत में कहीं भी। Starter plans ${s} से शुरू होते हैं। तीन business लेवल हैं: Essential ${e}, Growth ${g} और Enterprise ${n}। सभी दाम + 18% GST हैं।`],
      ['Website बनने में कितना समय लगता है?', (a, b, c) => `Starter plans में ${a} से ${b} working days और Essential व Growth में ${c} working days लगते हैं, आपका advance, text और फ़ोटो मिलने के दिन से। Enterprise का समय आपके quotation में तय होता है।`],
      ['क्या domain और hosting मिलते हैं?', (d, hs, hb, em) => `इनके दाम अलग हैं, ताकि आप सिर्फ़ ज़रूरत की चीज़ के पैसे दें। Domain ${d} प्रति साल से शुरू, आपके नाम पर खरीदा जाता है। SSL के साथ hosting Starter plans पर ${hs} प्रति साल और business plans पर ${hb} प्रति साल है। अगर आपके पास पहले से domain या hosting है, तो वही चलता रहेगा। Business email setup ${em} है; mailbox का बिल email provider देता है।`],
      ['क्या मैं website खुद बदल सकता हूँ?', (r1, r2, amc, k, c) => `हाँ, अगर आप चाहें। CMS के साथ, ${c} setup से, आप अपने फ़ोन से text, photos, दाम और offers ख़ुद बदल सकते हैं। CMS के बिना बदलाव हमारी टीम करती है: website live होने से पहले आपके plan में ${r1} से ${r2} rounds के बदलाव शामिल हैं, और ${amc} सालाना से yearly maintenance में updates, backups और साल में ${k} तक छोटे बदलाव मिलते हैं।`],
      ['क्या website फ़ोन पर ठीक चलेगी?', 'हाँ। हर website हर फ़ोन पर चलती है, call और WhatsApp बटन के साथ। Live होने से पहले एक इंसान हर पेज को छोटे फ़ोन, टैबलेट, लैपटॉप और बड़ी स्क्रीन पर जाँचता है।'],
      ['Website मेरे बिज़नेस के लिए बनती है या template होती है?', 'Starter plans में हमारी sample library का डिज़ाइन आपके रंग, आपके text और फ़ोटो के साथ लगाया जाता है। Essential और उससे ऊपर के plans में डिज़ाइन आपके बिज़नेस के लिए बनता है। दोनों में website हाथ से बनती है और हर पेज आपके बिज़नेस के बारे में होता है।'],
      ['Essential, Growth और Enterprise क्या हैं?', (e, g, n, s) => `ये तीन लेवल हैं जिनकी live sample आप इस पेज पर खोल सकते हैं, सादे से premium तक: Essential ${e}, Growth ${g} और Enterprise ${n}, सभी + 18% GST। ${s} से शुरू होने वाले Starter plans में Essential डिज़ाइन कम पेजों के साथ आता है।`],
      ['आप हमारी website किससे बनाते हैं?', 'हम हर website standard HTML, CSS और JavaScript में बनाते हैं, वही भाषाएँ जो हर browser पहले से समझता है। कोई page builder नहीं, कोई तैयार WordPress theme नहीं और कोई plugin नहीं। इससे website फ़ोन पर तेज़ चलती है, सुरक्षित रखना आसान होता है और builder की कोई monthly fee नहीं लगती।'],
      ['क्या website हमारी होगी, और बाद में कोई दूसरा developer उस पर काम कर सकता है?', 'हाँ। Domain आपके नाम पर ख़रीदा जाता है, और आपका text, photos और logo आपके हैं। Website standard code है जो किसी builder या हमसे बंधी नहीं है, इसलिए आप उसे कहीं भी ले जा सकते हैं या बाद में किसी दूसरे developer से काम करवा सकते हैं।'],
      ['क्या मेरी website सुरक्षित है?', 'हर पेज पर ताले का निशान (https) होता है। Update करने के लिए कोई plugin नहीं, इसलिए टूटने या हमले की गुंजाइश बहुत कम है। Website तेज़ और सुरक्षित hosting पर चलती है, और yearly maintenance में नियमित updates और backups मिलते हैं।'],
      ['क्या Google और AI assistants मेरी website ढूँढ पाएँगे?', 'Starter Plus से हर plan में Google search setup है, और business plans में search के लिए तैयार page titles और sitemap भी। आपके बिज़नेस की जानकारी ऐसे लिखी जाती है कि Google और AI assistants उसे साफ़ पढ़ सकें। Ranking का वादा कोई ईमानदारी से नहीं कर सकता, और हम कभी नहीं करते।'],
      ['क्या आप login, dashboard या CRM बना सकते हैं?', 'हाँ। Customer login, dashboard और THV CRM जैसे web apps के लिए हम React और Next.js इस्तेमाल करते हैं, जो तेज़ और modern web apps के लिए बहुत इस्तेमाल होने वाले tools हैं। THV CRM आपका data भारत के servers पर रखता है।'],
      ['क्या आप भारत के बाहर के clients के साथ काम करते हैं?', 'हाँ। भारत के बाहर के clients के लिए दाम US dollars में दिखते हैं, और जो भी चीज़ renew होती है उसका बिल साल में एक बार आता है। दाम फ़िक्स हैं और हर international client के लिए एक जैसे हैं। काम online होता है, और calls आपके time zone के हिसाब से तय होती हैं।'],
      ['क्या भारत के बाहर के clients से GST लिया जाता है?', 'भारत से भारत के बाहर के client को दी गई सेवाएँ Indian GST law में export मानी जाती हैं, और law की शर्तें पूरी होने पर zero-rated होती हैं, जिनमें bank या approved payment service से foreign currency में payment शामिल है। शर्तें पूरी न हों, जैसे Indian account से रुपये में payment या भारत का billing address, तो 18% GST जुड़ता है। आपके देश के टैक्स, जैसे VAT या local GST, आप ख़ुद संभालते हैं। आख़िरी टैक्स आपके proposal और invoice पर दिखता है।'],
      ['भारत के clients के लिए GST कैसे लगता है?', 'हर दाम + 18% GST है: Gujarat के अंदर के clients के लिए 9% CGST और 9% SGST, दूसरे राज्यों के clients के लिए 18% IGST। यह हर proposal और GST invoice पर दिखता है।'],
      ['भारत के बाहर के clients payment कैसे करते हैं?', 'International bank transfer से, या proposal के साथ भेजे गए international payment option से। Payment US dollars में होता है, और जो भी चीज़ renew होती है उसका बिल साल में एक बार आता है।']
    ]
  },
  cta: {
    h: 'अपनी website के बारे में बात करें',
    p: 'WhatsApp पर हिन्दी, गुजराती या English में मैसेज कीजिए। पूरा हिसाब चाहिए तो detailed quote form भरिए, उसमें plan और add-ons चुनकर GST के साथ total दिखता है।',
    wa: 'WhatsApp पर बात करें',
    quote: 'Detailed quote लें',
    quoteNote: 'Quote form English में है।'
  },
  foot: 'Privacy, Terms और Disclaimer पेज English में हैं।'
};
