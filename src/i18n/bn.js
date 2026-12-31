// Bengali strings for bn/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Bengali a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'bn',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'দাম', inr: 'ভারতীয় টাকা', usd: 'মার্কিন ডলার', show: 'দাম দেখান', note: 'Export-এর জন্য Indian GST নিয়ম প্রযোজ্য। ট্যাক্স নোট দেখুন।', link: 'ট্যাক্স নোট', noteReady: 'ভারতের বাইরের clients-এর জন্য Indian GST নেই (LUT-এর অধীনে export)।', boxH: 'ট্যাক্স নোট', boxSum: 'ভারতের বাইরের clients: ট্যাক্স', line: 'এটি সাধারণ তথ্য, ট্যাক্স পরামর্শ নয়।', oneTime: 'এককালীন দাম।' },
  name: 'বাংলা',
  title: 'Sample websites আর দাম · The Harsmit Ventures',
  desc: n => `${n} রকমের ব্যবসার sample websites দেখুন। ফিক্সড দাম, ₹4,999 + GST থেকে। Domain, hosting, payment gateway এর মতো add-ons এর দামও পরিষ্কার লেখা আছে।`,
  langLabel: 'ভাষা',
  nav: [['#samples', 'Samples'], ['#prices', 'দাম'], ['#addons', 'Add-ons'], ['#terms', 'পেমেন্ট'], ['index.html#quote', 'Quote নিন']],
  talk: 'কথা বলুন',
  waTalk: 'নমস্কার THV, আমার ব্যবসার website নিয়ে কথা বলতে চাই।',
  waMain: 'নমস্কার THV, আমি আপনাদের বাংলা পেজ দেখলাম। আমার ব্যবসার জন্য একটা website চাই।',

  hero: {
    kick: (n, from) => `${n} রকমের ব্যবসা · 3টি ডিজাইন স্টাইল · ${from} থেকে`,
    h1: 'আপনার ব্যবসার জন্য তৈরি website। Generate করা নয়।',
    line: 'আপনার কথা, আপনার ছবি, আপনার ব্যবসা। মানুষ লেখেন, ডিজাইন করেন আর যাচাই করেন।',
    p: from => `THV সারা ভারতে ছোট ও বাড়তে থাকা ব্যবসার জন্য website বানায়, দোকান আর ক্লিনিক থেকে স্কুল আর কারখানা পর্যন্ত। ফিক্সড দাম, ${from} + GST থেকে। আপনার ব্যবসা বেছে live sample খুলুন।`,
    prices: 'দাম দেখুন'
  },
  pick: {
    h: 'আপনার ব্যবসার sample বেছে নিন',
    cat: 'ক্যাটাগরি', all: 'সব ক্যাটাগরি', ind: 'আপনার ব্যবসা', lvl: 'লেভেল',
    go: 'Sample website খুলুন',
    note: 'Sample websites English এ আছে। আপনার নিজের website বাংলা, English বা দুই ভাষাতেই বানানো যায়।'
  },
  groups: {
    'Online shops': 'অনলাইন দোকান',
    'Retail': 'দোকান আর শোরুম', 'Healthcare': 'চিকিৎসা আর ক্লিনিক', 'Food & Hospitality': 'খাবার, হোটেল আর ক্যাফে',
    'Property': 'প্রপার্টি আর কনস্ট্রাকশন', 'Professional': 'প্রফেশনাল সার্ভিস', 'Education': 'পড়াশোনা আর ট্রেনিং',
    'Lifestyle': 'লাইফস্টাইল আর ফিটনেস', 'Industry & B2B': 'কারখানা আর B2B', 'Services': 'সার্ভিস',
    'Technology & Startups': 'প্রযুক্তি ও স্টার্টআপ',
    'Creators & Personal Brands': 'ক্রিয়েটর ও পার্সোনাল ব্র্যান্ড',
    'Media & Entertainment': 'মিডিয়া ও বিনোদন',
    'Travel & Tourism': 'ভ্রমণ ও পর্যটন',
    'Agriculture': 'কৃষি',
    'Automotive': 'গাড়ি ও অটোমোবাইল',
    'Events & Communities': 'ইভেন্ট ও কমিউনিটি'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'শাড়ি, অনলাইন', shopspices: 'মশলা, অনলাইন', shophandicraft: 'হস্তশিল্প, অনলাইন', shopkids: 'শিশুদের জিনিস, অনলাইন',
    appliances: 'AC, RO এর দোকান', electronics: 'মোবাইলের দোকান', grocery: 'মুদির দোকান', fashion: 'জামাকাপড়', jewellery: 'গয়নার দোকান, স্যাকরা',
    furniture: 'ফার্নিচার', optical: 'চশমার দোকান', pharmacy: 'ওষুধের দোকান', hardware: 'হার্ডওয়্যার', bakery: 'মিষ্টির দোকান আর বেকারি',
    autodealer: 'গাড়ি, বাইকের শোরুম', buildmat: 'টাইলস, প্লাই', autoparts: 'গাড়ির পার্টস, টায়ার', gifts: 'খেলনা, স্টেশনারি',
    clinic: 'ডাক্তারখানা', dental: 'দাঁতের ডাক্তার', diagnostics: 'ল্যাব, প্যাথলজি', hospital: 'হাসপাতাল, নার্সিংহোম', physio: 'ফিজিওথেরাপি',
    petcare: 'পশু চিকিৎসা', ayurveda: 'আয়ুর্বেদ', ivf: 'IVF, প্রসূতি', eyehospital: 'চোখের হাসপাতাল', skinclinic: 'স্কিন, চুল',
    homecare: 'বাড়িতে নার্সিং', restaurant: 'রেস্টুরেন্ট', hotel: 'হোটেল, অনুষ্ঠান বাড়ি', catering: 'ক্যাটারিং', cloudkitchen: 'টিফিন সার্ভিস',
    homeservices: 'প্লাম্বার, ইলেকট্রিশিয়ান', florist: 'ফুলের দোকান', homeopathy: 'হোমিওপ্যাথি', dietician: 'ডায়েটিশিয়ান',
    resort: 'রিসর্ট, হোমস্টে', realestate: 'প্রোমোটার', interiors: 'ইন্টেরিয়র', construction: 'ঠিকাদার', architect: 'আর্কিটেক্ট',
    pg: 'মেস, PG', ca: 'CA, ট্যাক্স', legal: 'উকিল', insurance: 'বিমা', loans: 'লোন', recruitment: 'চাকরি, HR',
    coaching: 'কোচিং, টিউশন', school: 'স্কুল', college: 'কলেজ', studyabroad: 'বিদেশে পড়াশোনা', academy: 'গান, নাচের স্কুল', driving: 'ড্রাইভিং স্কুল',
    salon: 'সেলুন, পার্লার', gym: 'জিম', photography: 'ফটো স্টুডিও', yoga: 'যোগ ব্যায়াম', textile: 'কাপড়ের ব্যবসা', solar: 'সোলার',
    gems: 'হিরে, রত্ন', security: 'সিকিউরিটি গার্ড', logistics: 'ট্রান্সপোর্ট', packers: 'প্যাকার্স মুভার্স', cleaning: 'সাফাই',
    pestcontrol: 'পোকামাকড় দমন', travel: 'ট্রাভেল এজেন্সি', auto: 'গাড়ির গ্যারেজ', events: 'বিয়ে, অনুষ্ঠান', ngo: 'NGO, ট্রাস্ট', temple: 'মন্দির ট্রাস্ট',
    laundry: 'লন্ড্রি, ড্রাই ক্লিন', cctv: 'CCTV', courier: 'কুরিয়ার', printing: 'ছাপাখানা', pumps: 'পাম্প, টিউবওয়েল', lifts: 'লিফট',
    turf: 'টার্ফ, বক্স ক্রিকেট', library: 'লাইব্রেরি, স্টাডি রুম', bridal: 'ব্রাইডাল মেকআপ, মেহেন্দি', taxi: 'ট্যাক্সি, গাড়ি ভাড়া',
    ceramics: 'টাইলস, স্যানিটারিওয়্যার', dyes: 'রং, কেমিক্যাল', cnc: 'CNC জব ওয়ার্ক', brass: 'পিতলের পার্টস', glass: 'কাচ, অ্যালুমিনিয়াম জানালা'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'আমাদের কাছ থেকে কখনও পাবেন না: ফাঁকা কথার text, নকল ছবি বা chatbot',
    h: 'আপনি কী পাবেন',
    items: [
      ['ফাঁকা কথা নেই', 'প্রতিটি লাইন আপনার ব্যবসা, আপনার সার্ভিস আর আপনার শহর নিয়ে।'],
      ['নকল ছবি নেই', 'আপনার নিজের ছবি বা আসল licensed ছবি। AI দিয়ে বানানো মুখ বা প্রোডাক্ট কখনও নয়।'],
      ['হাতে তৈরি', 'Drag-and-drop template নয়, তাই দ্রুত আর পরিষ্কার।'],
      ['একজন মানুষ যাচাই করেন', 'ছোট ফোন থেকে TV পর্যন্ত, প্রতিটি স্ক্রিনে, live হওয়ার আগে।'],
      ['আসল টিম, যাদের ফোন করতে পারেন', 'আপনি THV এর সাথে কথা বলেন, chatbot এর সাথে নয়।']
    ],
    stepsH: 'আমরা কীভাবে আপনার website তৈরি করি',
    steps: [
      ['আমরা আপনার ব্যবসার কথা শুনি', 'আপনার সার্ভিস, ক্রেতা, দাম আর শহর নিয়ে একটি কল।'],
      ['আমরা আপনার কথা লিখি', 'আপনি যা বলেন তা থেকে পরিষ্কার, সহজ text, আপনার সাথে মিলিয়ে।'],
      ['আমরা ডিজাইন করে তৈরি করি', 'হাতে, আপনার ছবি, রং আর ব্র্যান্ড অনুযায়ী।'],
      ['আমরা প্রতিটি স্ক্রিনে যাচাই করি', 'ছোট ফোন, ট্যাবলেট, ল্যাপটপ আর বড় TV, একে একে।'],
      ['Live হওয়ার আগে আপনি অনুমোদন দেন', 'আগে আপনি পুরো website দেখেন আর পরিবর্তন বলেন।']
    ],
    dairy: 'ডেয়ারি, দুধ', oilmill: 'তেল কল', flourmill: 'আটা, চাল, ডাল কল', masala: 'মশলা',
    fasteners: 'নাট বোল্ট', valves: 'ভালভ, পাইপ ফিটিং', panels: 'ইলেকট্রিক প্যানেল', peb: 'স্টিল শেড, গুদাম'
  },
  sampleBox: {
    kick: 'নতুন',
    h: 'হিন্দি sample website দেখুন',
    p: 'DailyBasket Supermart, একটি কাল্পনিক মুদির দোকানের sample website, পুরোটা হিন্দিতে। দেখুন, নিজের ভাষায় website আপনার খদ্দেরদের কেমন লাগবে। বাংলাতেও এরকম website বানানো যায়।',
    btn: 'হিন্দি sample website দেখুন'
  },
  levels: {
    h: '3টি লেভেল, আপনার দরকার অনুযায়ী',
    lead: 'প্রতিটি ব্যবসার জন্য তিনটি sample website আছে। ব্যবসা যত বড়, পেজ আর ফিচার তত বেশি।',
    from: ' থেকে',
    starterNote: from => `Starter plans (${from} থেকে) এ এই একই ডিজাইন কম পেজ নিয়ে পাওয়া যায়।`,
    open: 'এই লেভেল খুলুন',
    items: {
      basic: { pages: '20 পেজ পর্যন্ত', blurb: 'পরিষ্কার, দ্রুত website, যাতে খদ্দেররা আপনাকে খুঁজে পান আর সরাসরি যোগাযোগ করতে পারেন।',
        features: ['সহজ আর পরিষ্কার ডিজাইন', 'Enquiry form আর WhatsApp বোতাম', 'এক টাচে ফোন আর Google Maps', 'Google setup আর analytics', 'সব ফোনে ঠিকঠাক চলে'] },
      mid: { pages: '50 পেজ পর্যন্ত', blurb: 'বেশি পেজ, animation আর ভরসা বাড়ানোর সেকশন সহ বড় website।',
        features: ['Essential এর সবকিছু', 'Scroll animation আর ছবি দেওয়া সেকশন', 'Industry বা product এর আলাদা পেজ', 'FAQ, blog আর reviews সেকশন', 'Careers বা offers পেজ'] },
      enterprise: { pages: '80+ পেজ', blurb: 'Premium website, যা আপনার ব্যবসাকে বাজারের বড় নামের মতো দেখায়।',
        features: ['Growth এর সবকিছু', 'Premium animated ডিজাইন', 'Case studies আর branch locations', 'Job openings সহ careers পেজ', 'অনেক এলাকার search মাথায় রেখে বানানো'] }
    }
  },
  pricing: {
    h: 'সোজা আর ফিক্সড দাম',
    lead: 'যে দাম দেখছেন, সেটাই দিতে হবে। কোনো লুকোনো চার্জ নেই, কোনো দরদাম নেই, সব খদ্দেরের জন্য একই দাম। Add-ons নেবেন কি না, সেটা আপনার ইচ্ছে।',
    exclB: 'Plan এর দামে শুধু ডিজাইন আর website বানানো ধরা আছে।',
    excl: 'Hosting, domain, business email, payment gateway আর বাকি add-ons এতে ধরা নেই, এগুলোর চার্জ আলাদা। নিচে দেখুন।',
    smallH: 'ছোট ব্যবসার plans', smallP: 'ক্যাফে, রেস্টুরেন্ট, সেলুন, দোকান আর লোকাল সার্ভিসের জন্য, যারা অনেক সময় প্রথমবার online আসছেন।',
    bigH: 'Business plans', bigP: 'জমে যাওয়া ব্যবসা, কারখানা, হাসপাতাল, স্কুল আর ব্র্যান্ডের জন্য, যাদের বেশি পেজ আর বিশেষ ডিজাইন দরকার।',
    withGst: amt => `18% GST সহ ${amt}`,
    planExcl: 'এতে hosting, domain, business email বা অন্য add-ons ধরা নেই।',
    ask: 'WhatsApp এ জিজ্ঞেস করুন',
    waPlan: (n, amt) => `নমস্কার THV, আমি ${n} plan (${amt} + GST) নিয়ে জানতে চাই।`
  },
  plans: {
    starter: { best: 'ক্যাফে, সেলুন, টিফিন সার্ভিস, টিউশন আর ছোট দোকান', pages: '6 পেজ পর্যন্ত', days: '7 কাজের দিন',
      features: ['আমাদের sample library থেকে ডিজাইন, আপনার রঙে', 'সব ফোনে ঠিকঠাক চলে', 'WhatsApp, ফোন আর enquiry বোতাম', 'Google Maps আর দোকান খোলার সময়', 'আপনি text আর ছবি পাঠান, আমরা বসিয়ে দেব', 'বদলের 1 রাউন্ড'] },
    starterplus: { tag: 'প্রস্তাবিত', best: 'রেস্টুরেন্ট, ক্লিনিক, বুটিক আর লোকাল সার্ভিস', pages: '8 পেজ পর্যন্ত', days: '7 কাজের দিন',
      features: ['Starter এর সবকিছু', '3টি ডিজাইন স্টাইলের যেকোনো একটি', 'মেনু, রেট লিস্ট বা গ্যালারি পেজ', 'হোম পেজের text আমরা লিখে দেব', 'Google search এর বেসিক setup', 'বদলের 2 রাউন্ড'] },
    starterpro: { best: 'বেশি সার্ভিস বা 2টি ব্রাঞ্চ আছে এমন ছোট ব্যবসা', pages: '12 পেজ পর্যন্ত', days: '10 কাজের দিন',
      features: ['Starter Plus এর সবকিছু', 'প্রতিটি পেজের text আমরা লিখে দেব', 'Scroll animation', 'Offers, FAQ আর reviews সেকশন', 'Google Analytics setup', 'বদলের 3 রাউন্ড'] },
    essential: { best: 'জমে যাওয়া ব্যবসা আর সার্ভিস ফার্ম', pages: '20 পেজ পর্যন্ত', days: '15 কাজের দিন',
      features: ['Starter Pro এর সবকিছু', 'আপনার ব্যবসার জন্য বানানো ডিজাইন', 'প্রতিটি মূল সার্ভিসের আলাদা পেজ', 'Search এর জন্য তৈরি page titles আর sitemap', 'বদলের 3 রাউন্ড'] },
    growth: { tag: 'আরও বেশি পেজ', best: 'ম্যানুফ্যাকচারার, হাসপাতাল, স্কুল আর অনেক সার্ভিসের ফার্ম', pages: '50 পেজ পর্যন্ত', days: '15 কাজের দিন',
      features: ['Essential এর সবকিছু', 'Industry বা product এর আলাদা পেজ', 'Blog, FAQ আর reviews', 'Careers বা offers পেজ', 'ছবি দেওয়া সেকশন আর scroll animation'] },
    enterprise: { best: 'বড় ব্র্যান্ড, গ্রুপ আর অনেক জায়গায় ছড়ানো ব্যবসা', pages: '80+ পেজ', days: 'Quotation এ ঠিক হবে',
      features: ['Growth এর সবকিছু', 'Premium animated ডিজাইন', 'Case studies আর branch locations', 'Job openings সহ careers পেজ', 'অনেক শহরের search মাথায় রেখে বানানো'] }
  },
  kits: {
    h: 'তৈরি Kits',
    lead: 'Plan আর দরকারি add-ons একসাথে, একটা ফিক্সড দামে।',
    incl: 'এতে আছে',
    plan: n => `${n} plan`,
    worth: amt => `আলাদা আলাদা নিলে ${amt}`,
    note: 'Kit এও hosting, domain আর business email ধরা নেই। সব দাম + 18% GST।',
    waKit: (n, amt) => `নমস্কার THV, আমি ${n} (${amt} + GST) নিয়ে জানতে চাই।`,
    items: {
      godigital: 'প্রথমবার online আসা যেকোনো দোকান বা সার্ভিস',
      shoponline: 'যে দোকানগুলো online অর্ডার আর পেমেন্ট নিতে চায়',
      clinickit: 'ক্লিনিক, দাঁতের ডাক্তার, ফিজিও আর ডায়াগনস্টিক সেন্টার',
      restokit: 'রেস্টুরেন্ট, ক্যাফে, বেকারি আর ক্লাউড কিচেন',
      schoolkit: 'স্কুল, কোচিং আর অ্যাকাডেমি'
    }
  },
  addons: {
    h: 'Add-ons আর তাদের দাম',
    lead: 'দরকার হলে তবেই নিন। সব দাম + 18% GST।',
    groups: { 'Get found': 'Google এ দেখা যান', 'Sell and get paid': 'বিক্রি করুন আর পেমেন্ট নিন', 'Grow and manage': 'ব্যবসা বাড়ান আর সামলান', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'নিজেই বদলান (CMS)', 'Content and care': 'Content আর দেখাশোনা' },
    units: { 'one-time': 'একবার', 'per year': 'প্রতি বছর', 'per page': 'প্রতি পেজ' },
    setup: 'setup চার্জ',
    from: amt => `${amt} থেকে শুরু`,
    planBased: (s, b, unit) => `Starter plans এর সাথে ${s}, Business plans এর সাথে ${b}, ${unit}`,
    min: n => `${n} বা তার উপরের plan এর সাথে`,
    items: {
      cms1: ['CMS Edit', 'আপনার এখনকার পেজে text, photos, দাম, offers আর খোলার সময় নিজের ফোন থেকে নিজেই বদলান। 1 login, প্রতিটি পরিবর্তন save আর undo করা যায়।', 'CMS এর বার্ষিক চার্জ আপনার login, প্রতিটি পরিবর্তনের backup আর updates এর জন্য।'],
      cms2: ['CMS Publish', 'CMS Edit এর সব কিছু, সাথে তৈরি layouts থেকে blog posts, news, gallery albums, FAQs, job openings আর offer pages নিজেই যোগ করুন। Draft, preview আর পরের তারিখে publish। 3 logins।', 'CMS এর বার্ষিক চার্জ আপনার login, প্রতিটি পরিবর্তনের backup আর updates এর জন্য।'],
      cms3: ['CMS Catalogue', 'CMS Publish এর সব কিছু, সাথে categories আর filters সহ আপনার product বা service catalogue, branches, দ্বিতীয় ভাষা, Excel থেকে import আর publish এর আগে approval। Roles সহ 10 logins।', 'CMS এর বার্ষিক চার্জ আপনার login, প্রতিটি পরিবর্তনের backup আর updates এর জন্য।'],
      pay: ['Payment gateway', 'আপনার website এ UPI, কার্ড আর নেট ব্যাংকিং দিয়ে পেমেন্ট। Gateway নিজের ফি আলাদা নেয় আর KYC লাগে।'],
      domain: ['Domain নাম', 'আপনার নিজের .com, .in বা অন্য ঠিকানা, আপনার নামে কেনা হবে। নামটা খালি পাওয়া গেলে তবেই; premium নামের দাম বেশি।'],
      host: ['Hosting আর SSL', 'দ্রুত আর সুরক্ষিত hosting, তালার চিহ্ন (https) সহ।'],
      email: ['Business email', 'you@yourbrand.com এর মতো ঠিকানা। Setup আমরা করব; mailbox এর চার্জ provider নিজের রেটে নেয়।', 'Business email এর mailbox এর বিল email provider নিজের রেটে আলাদা করে দেয়।'],
      gbp: ['Google Business Profile', 'Google Search আর Maps এ আপনার listing বানানো বা ঠিক করা, ছবি, খোলার সময় আর ক্যাটাগরি সহ।'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business এ 25টি পর্যন্ত products বা services, আপনার website এর সাথে যুক্ত।'],
      book: ['Online booking', 'Website থেকে appointment, টেবিল বা সার্ভিস slot বুক করা যাবে, email আর WhatsApp alert সহ।'],
      shop: ['Online shop', '50টি পর্যন্ত products, cart আর checkout সহ। এর জন্য Payment gateway add-on লাগবে।'],
      write: ['Content লেখা', 'যে পেজগুলোর text আপনি লেখেননি, সেগুলো আমরা লিখে দেব।'],
      lang: ['দ্বিতীয় ভাষা', 'আপনার পেজের হিন্দি বা কোনো আঞ্চলিক ভাষার ভার্সন।'],
      pages: ['Extra পেজ', 'Plan এ যত পেজ আছে, তার চেয়ে বেশি পেজ।'],
      seo: ['SEO setup', 'Google এর জন্য page titles, descriptions, sitemap, Search Console আর ব্যবসার তথ্য।'],
      crm: ['Leads যাবে Sheet বা CRM এ', 'প্রতিটি enquiry নিজে থেকেই Google Sheets বা আপনার CRM এ সেভ হবে।'],
      logo: ['Logo আর brand kit', '2টি ডিজাইন সহ নতুন logo, সাথে আপনার রঙ আর fonts।'],
      amc: ['বাৎসরিক maintenance', 'Updates, backup আর বছরে 12টি পর্যন্ত ছোট বদল।'],
      reviews: ['Reviews booster', 'একটা QR কার্ড আর WhatsApp মেসেজ, যা খুশি খদ্দেরদের কাছে Google review চায়, সাথে website এ reviews সেকশন।'],
      bill: ['GST invoice আর payment links', 'নিজের ফোন থেকে GST invoice আর UPI payment link পাঠান। Billing tool নিজের ফি নিতে পারে।', 'Billing আর payment tools নিজেদের ফি আলাদা নেয়।'],
      crmlite: ['CRM Lite', 'প্রতিটি enquiry একটা pipeline এ, stages, follow-up reminder আর এক টাচে WhatsApp সহ। Free বা কম খরচের CRM এ setup।'],
      thvcrm: ['THV CRM', 'আমাদের নিজস্ব CRM: quotes, invoices, টিমের roles আর reports, আপনার industry অনুযায়ী set up। Essential plan, 10 জন user পর্যন্ত, বছরে একবার bill।'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API তে auto-reply, order আর booking updates, আর broadcast lists।', 'Meta প্রতিটি WhatsApp conversation এর চার্জ আলাদা নেয়।'],
      bot: ['24x7 chat assistant', 'আপনার website এ chat assistant, যা আপনার নিজের তথ্য থেকে সাধারণ প্রশ্নের উত্তর দেয় আর দিনরাত leads জোগাড় করে।', 'Chat assistant এর প্রতি মাসে chats অনুযায়ী usage চার্জ লাগে।'],
      dash: ['Owner dashboard', 'একটাই স্ক্রিনে visitors, enquiries, calls, WhatsApp clicks আর top pages। Growth আর Enterprise এর সাথে free।'],
      app: ['Website থেকে Android app', 'আপনার website, Play Store এ Android app হিসেবে, আপনার icon আর push notifications সহ।', 'Google Play এর one-time USD 25 developer fee আলাদা লাগে।'],
      appboth: ['Android আর iOS app', 'আপনার website, Play Store আর App Store এ app হিসেবে, push notifications সহ।', 'Apple প্রতি বছর USD 99 আর Google Play one-time USD 25 developer fee নেয়, এগুলো আলাদা লাগে।'],
      appcustom: ['Custom app', 'Login, orders বা bookings আর admin panel সহ custom Android আর iOS app। Scope আর দাম quotation এ ঠিক হবে।', amt => `Custom app ${amt} থেকে শুরু; পাকা দাম আপনার quotation এ থাকবে।`]
    }
  },
  terms: {
    h: 'পেমেন্ট কীভাবে হয়',
    items: {
      '70% advance to start, 30% before go-live': 'কাজ শুরু করতে 70% advance, website live হওয়ার আগে বাকি 30%',
      'The website goes live after full payment': 'পুরো পেমেন্ট হওয়ার পর website live হয়',
      'Prices are fixed and include no hidden charges': 'দাম ফিক্সড, কোনো লুকোনো চার্জ নেই',
      'All prices are plus 18% GST': 'সব দামের উপর 18% GST আলাদা',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan এর দামে hosting, domain, business email বা কোনো add-on ধরা নেই',
      'Work starts when we have your text and photos': 'আপনার text আর ছবি পেলে তবেই কাজ শুরু হয়',
      'Changes after go-live are charged separately': 'Website live হওয়ার পরের বদলের চার্জ আলাদা'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website নিয়ে প্রশ্ন',
    items: [
      ['আহমেদাবাদে একটি website বানাতে কত খরচ?', (s, e, g, n) => `আমাদের দাম ফিক্সড এবং সব ক্রেতার জন্য একই, আহমেদাবাদে বা ভারতের যেকোনো জায়গায়। Starter plan শুরু ${s} থেকে। তিনটি business লেভেল: Essential ${e}, Growth ${g} আর Enterprise ${n}। সব দাম + 18% GST।`],
      ['তৈরি হতে কত সময় লাগে?', (a, b, c) => `Starter plan এ ${a} থেকে ${b} working day আর Essential ও Growth এ ${c} working day লাগে, আপনার advance, text আর ছবি পাওয়ার দিন থেকে। Enterprise এর সময় আপনার quotation এ ঠিক হয়।`],
      ['Domain আর hosting কি পাওয়া যায়?', (d, hs, hb, em) => `এগুলোর দাম আলাদা, যাতে আপনি শুধু দরকারি জিনিসের দাম দেন। Domain বছরে ${d} থেকে, আপনার নামে কেনা হয়। SSL সহ hosting Starter plan এ বছরে ${hs} আর business plan এ বছরে ${hb}। আপনার আগে থেকে domain বা hosting থাকলে সেটাই চলবে। Business email setup ${em}; mailbox এর বিল দেয় email provider।`],
      ['আমি কি নিজে website বদলাতে পারব?', (r1, r2, amc, k, c) => `হ্যাঁ, আপনি চাইলে। CMS থাকলে, ${c} setup থেকে, আপনি নিজের ফোন থেকে text, photos, দাম আর offers নিজেই বদলাতে পারেন। CMS ছাড়া পরিবর্তন আমাদের টিম করে: website live হওয়ার আগে আপনার plan এ ${r1} থেকে ${r2} rounds পরিবর্তন আছে, আর ${amc} বার্ষিক থেকে yearly maintenance এ updates, backups আর বছরে ${k} টা পর্যন্ত ছোট পরিবর্তন থাকে।`],
      ['ফোনে কি ঠিকমতো চলবে?', 'হ্যাঁ। প্রতিটি website সব ফোনে চলে, call আর WhatsApp বোতাম সহ। Live হওয়ার আগে একজন মানুষ প্রতিটি পেজ ছোট ফোন, ট্যাবলেট, ল্যাপটপ আর বড় স্ক্রিনে যাচাই করেন।'],
      ['Website কি আমার ব্যবসার জন্য তৈরি, না template?', 'Starter plan এ আমাদের sample library র একটি ডিজাইন আপনার রং, আপনার text আর ছবি দিয়ে সাজানো হয়। Essential আর তার ওপরের plan এ ডিজাইন আপনার ব্যবসার জন্য তৈরি হয়। দুটোতেই website হাতে তৈরি, আর প্রতিটি পেজ আপনার ব্যবসা নিয়ে।'],
      ['Essential, Growth আর Enterprise কী?', (e, g, n, s) => `এগুলো তিনটি লেভেল, যাদের live sample আপনি এই পেজে খুলতে পারেন, সাধারণ থেকে premium: Essential ${e}, Growth ${g} আর Enterprise ${n}, প্রতিটি + 18% GST। ${s} থেকে শুরু Starter plan এ Essential ডিজাইন কম পেজ সহ থাকে।`],
      ['আপনারা আমাদের website কী দিয়ে বানান?', 'আমরা প্রতিটি website standard HTML, CSS আর JavaScript এ বানাই, যে ভাষা প্রতিটি browser আগে থেকেই বোঝে। কোনো page builder নেই, তৈরি WordPress theme নেই, কোনো plugin নেই। তাই website ফোনে দ্রুত চলে, নিরাপদ রাখা সহজ, আর builder এর কোনো monthly fee নেই।'],
      ['website কি আমাদের হবে, আর পরে অন্য developer কি কাজ করতে পারবে?', 'হ্যাঁ। Domain আপনার নামে কেনা হয়, আর আপনার text, photos আর logo আপনারই। Website standard code, কোনো builder বা আমাদের সাথে বাঁধা নয়, তাই আপনি এটা সরাতে পারেন বা পরে অন্য developer কে দিয়ে কাজ করাতে পারেন।'],
      ['আমার website কি নিরাপদ?', 'প্রতিটি পেজে তালার চিহ্ন (https) থাকে। Update করার মতো কোনো plugin নেই, তাই ভাঙার বা আক্রমণের সুযোগ অনেক কম। Website দ্রুত আর নিরাপদ hosting এ চলে, আর yearly maintenance এ নিয়মিত updates আর backups থাকে।'],
      ['Google আর AI assistants কি আমার website খুঁজে পাবে?', 'Starter Plus থেকে প্রতিটি plan এ Google search setup আছে, আর business plans এ search এর জন্য তৈরি page titles আর sitemap ও। আপনার ব্যবসার তথ্য এমনভাবে লেখা হয় যাতে Google আর AI assistants পরিষ্কার পড়তে পারে। Ranking এর প্রতিশ্রুতি কেউ সৎভাবে দিতে পারে না, আর আমরা কখনো দিই না।'],
      ['আপনারা কি login, dashboard বা CRM বানাতে পারেন?', 'হ্যাঁ। Customer login, dashboard আর THV CRM এর মতো web apps এর জন্য আমরা React আর Next.js ব্যবহার করি, যা দ্রুত আর modern web apps এর জন্য ব্যাপকভাবে ব্যবহৃত tools। THV CRM আপনার data ভারতের servers এ রাখে।'],
      ['আপনারা কি ভারতের বাইরের clients এর সাথে কাজ করেন?', 'হ্যাঁ। ভারতের বাইরের clients এর জন্য দাম US dollars এ দেখানো হয়, আর যা কিছু renew হয় তার বিল বছরে একবার হয়। দাম নির্দিষ্ট আর প্রত্যেক international client এর জন্য একই। কাজ online এ হয়, আর calls আপনার time zone অনুযায়ী ঠিক করা হয়।'],
      ['ভারতের বাইরের clients এর থেকে কি GST নেওয়া হয়?', 'ভারত থেকে ভারতের বাইরের client কে দেওয়া পরিষেবা Indian GST law অনুযায়ী export, আর law এর শর্ত পূরণ হলে zero-rated, যার মধ্যে আছে bank বা approved payment service এর মাধ্যমে foreign currency তে payment। শর্ত পূরণ না হলে, যেমন Indian account থেকে টাকায় payment বা ভারতের billing address, 18% GST যোগ হয়। আপনার দেশের কর, যেমন VAT বা local GST, আপনি নিজে দেখেন। চূড়ান্ত কর আপনার proposal আর invoice এ দেখানো হয়।'],
      ['ভারতের clients এর জন্য GST কীভাবে নেওয়া হয়?', 'প্রতিটি দামের সাথে 18% GST: Gujarat এর মধ্যের clients এর জন্য 9% CGST আর 9% SGST, অন্য রাজ্যের clients এর জন্য 18% IGST। এটি প্রতিটি proposal আর GST invoice এ দেখানো হয়।'],
      ['ভারতের বাইরের clients কীভাবে payment করেন?', 'International bank transfer এ, বা proposal এর সাথে পাঠানো international payment option এ। Payment হয় US dollars এ, আর যা কিছু renew হয় তার বিল বছরে একবার হয়।']
    ]
  },
  cta: {
    h: 'আপনার website নিয়ে কথা বলুন',
    p: 'WhatsApp এ English, হিন্দি বা গুজরাটিতে মেসেজ করুন, আমাদের টিম এই ভাষাগুলোতেই উত্তর দেয়। পুরো হিসেব চাইলে detailed quote form ভরুন, সেখানে plan আর add-ons বেছে নিলে GST সহ total দেখা যায়।',
    wa: 'WhatsApp এ কথা বলুন',
    quote: 'Detailed quote নিন',
    quoteNote: 'Quote form English এ আছে।'
  },
  foot: 'Privacy, Terms আর Disclaimer পেজ English এ আছে।'
};
