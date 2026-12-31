// Urdu strings for ur/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Urdu (Perso-Arabic script) a shop owner uses. The page is right-to-left. Brand and plan names stay in Latin script.
module.exports = {
  code: 'ur',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'قیمت', inr: 'بھارتی روپے', usd: 'امریکی ڈالر', show: 'قیمت دکھائیں', note: 'Export کے لیے Indian GST قوانین لاگو ہوتے ہیں۔ ٹیکس نوٹ دیکھیں۔', link: 'ٹیکس نوٹ', noteReady: 'بھارت سے باہر کے clients کے لیے Indian GST نہیں (LUT کے تحت export)۔', boxH: 'ٹیکس نوٹ', boxSum: 'بھارت سے باہر کے clients: ٹیکس', line: 'یہ عام معلومات ہے، ٹیکس مشورہ نہیں۔', oneTime: 'ایک بار کی قیمت۔' },
  name: 'اردو',
  dir: 'rtl',
  title: 'Sample websites اور قیمتیں · The Harsmit Ventures',
  desc: n => `${n} طرح کے کاروبار کی sample websites دیکھیں۔ فکس قیمت، ₹4,999 + GST سے۔ Domain، hosting، payment gateway جیسے add-ons کی قیمتیں بھی صاف لکھی ہیں۔`,
  langLabel: 'زبان',
  nav: [['#samples', 'Samples'], ['#prices', 'قیمتیں'], ['#addons', 'Add-ons'], ['#terms', 'ادائیگی'], ['index.html#quote', 'Quote لیں']],
  talk: 'بات کریں',
  waTalk: 'السلام علیکم THV، مجھے اپنے کاروبار کی website کے بارے میں بات کرنی ہے۔',
  waMain: 'السلام علیکم THV، میں نے آپ کا اردو پیج دیکھا۔ مجھے اپنے کاروبار کے لیے website چاہیے۔',

  hero: {
    kick: (n, from) => `${n} طرح کے کاروبار · 3 ڈیزائن اسٹائل · ${from} سے`,
    h1: 'آپ کے کاروبار کے لیے بنی website۔ Generate کی ہوئی نہیں۔',
    line: 'آپ کے الفاظ، آپ کی تصویریں، آپ کا کاروبار۔ لوگ لکھتے ہیں، ڈیزائن کرتے ہیں اور جانچتے ہیں۔',
    p: from => `THV پورے بھارت میں چھوٹے اور بڑھتے کاروبار کے لیے website بناتا ہے، دکان اور کلینک سے لے کر اسکول اور فیکٹری تک۔ فکس قیمتیں، ${from} + GST سے۔ اپنا کاروبار چنیے اور live sample کھولیے۔`,
    prices: 'قیمتیں دیکھیں'
  },
  pick: {
    h: 'اپنے کاروبار کا sample چنیں',
    cat: 'کیٹیگری', all: 'سبھی کیٹیگری', ind: 'آپ کا کاروبار', lvl: 'لیول',
    go: 'Sample website کھولیں',
    note: 'Sample websites English میں ہیں۔ آپ کی اپنی website اردو، English یا دونوں زبانوں میں بن سکتی ہے۔'
  },
  groups: {
    'Online shops': 'آن لائن دکانیں',
    'Retail': 'دکانیں اور شوروم', 'Healthcare': 'ہیلتھ کیئر اور کلینک', 'Food & Hospitality': 'کھانا، ہوٹل اور کیفے',
    'Property': 'پراپرٹی اور کنسٹرکشن', 'Professional': 'پروفیشنل سروسز', 'Education': 'پڑھائی اور ٹریننگ',
    'Lifestyle': 'لائف اسٹائل اور فٹنس', 'Industry & B2B': 'فیکٹری اور B2B', 'Services': 'سروسز',
    'Technology & Startups': 'ٹیکنالوجی اور اسٹارٹ اپ',
    'Creators & Personal Brands': 'کریئیٹر اور پرسنل برانڈ',
    'Media & Entertainment': 'میڈیا اور تفریح',
    'Travel & Tourism': 'سفر اور سیاحت',
    'Agriculture': 'زراعت',
    'Automotive': 'گاڑیاں اور آٹوموبائل',
    'Events & Communities': 'ایونٹس اور کمیونٹیز'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'ساڑیاں، آن لائن', shopspices: 'مسالے، آن لائن', shophandicraft: 'دستکاری، آن لائن', shopkids: 'بچوں کا سامان، آن لائن',
    appliances: 'AC، RO کی دکان', electronics: 'موبائل کی دکان', grocery: 'کرانہ، پرچون', fashion: 'کپڑے', jewellery: 'زیورات، سنار',
    furniture: 'فرنیچر', optical: 'چشمے کی دکان', pharmacy: 'میڈیکل اسٹور', hardware: 'ہارڈویئر', bakery: 'مٹھائی اور بیکری',
    autodealer: 'کار، بائیک شوروم', buildmat: 'ٹائلز، پلائی', autoparts: 'آٹو پارٹس، ٹائر', gifts: 'کھلونے، اسٹیشنری',
    clinic: 'ڈاکٹر کا کلینک', dental: 'دانتوں کا کلینک', diagnostics: 'لیب', hospital: 'اسپتال', physio: 'فزیو',
    petcare: 'جانوروں کا کلینک', ayurveda: 'آیوروید، یونانی', ivf: 'IVF، زچگی', eyehospital: 'آنکھوں کا اسپتال', skinclinic: 'جلد، بال',
    homecare: 'گھر پر نرسنگ', restaurant: 'ریسٹورنٹ', hotel: 'ہوٹل، بینکوئٹ', catering: 'کیٹرنگ', cloudkitchen: 'ٹفن سروس',
    homeservices: 'پلمبر، الیکٹریشن', florist: 'پھولوں کی دکان', homeopathy: 'ہومیوپیتھی', dietician: 'ڈائٹیشین',
    resort: 'ریزورٹ، ہوم اسٹے', realestate: 'بلڈر', interiors: 'انٹیریئر', construction: 'ٹھیکیدار', architect: 'آرکیٹیکٹ',
    pg: 'ہاسٹل، PG', ca: 'CA، ٹیکس', legal: 'وکیل', insurance: 'بیمہ', loans: 'لون، قرض', recruitment: 'نوکری، HR',
    coaching: 'کوچنگ کلاس', school: 'اسکول', college: 'کالج', studyabroad: 'بیرون ملک پڑھائی', academy: 'موسیقی، ڈانس', driving: 'ڈرائیونگ اسکول',
    salon: 'سیلون، پارلر', gym: 'جم', photography: 'فوٹو اسٹوڈیو', yoga: 'یوگا', textile: 'کپڑے کی صنعت', solar: 'سولر',
    gems: 'ہیرے، جواہرات', security: 'سیکیورٹی گارڈ', logistics: 'ٹرانسپورٹ', packers: 'پیکرز موورز', cleaning: 'صفائی',
    pestcontrol: 'پیسٹ کنٹرول', travel: 'ٹریول ایجنسی', auto: 'گیراج', events: 'شادی، تقریبات', ngo: 'NGO، ٹرسٹ', temple: 'مندر، مسجد ٹرسٹ',
    laundry: 'لانڈری، ڈرائی کلین', cctv: 'CCTV', courier: 'کوریئر', printing: 'پرنٹنگ', pumps: 'پمپ، بورویل', lifts: 'لفٹ',
    turf: 'ٹرف، باکس کرکٹ', library: 'لائبریری، اسٹڈی روم', bridal: 'دلہن میک اپ، مہندی', taxi: 'ٹیکسی، کرائے کی گاڑی',
    ceramics: 'ٹائلز، سینیٹری ویئر', dyes: 'ڈائی، کیمیکل', cnc: 'CNC جاب ورک', brass: 'پیتل کے پارٹس', glass: 'شیشہ، ایلومینیم کھڑکی'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'ہم سے آپ کو کبھی نہیں ملے گا: فالتو text، نقلی تصویریں یا chatbot',
    h: 'آپ کو کیا ملتا ہے',
    items: [
      ['فالتو text نہیں', 'ہر لائن آپ کے کاروبار، آپ کی سروس اور آپ کے شہر کے بارے میں ہے۔'],
      ['نقلی تصویریں نہیں', 'آپ کی اپنی تصویریں یا اصلی licensed تصویریں۔ AI سے بنے چہرے یا پروڈکٹ کبھی نہیں۔'],
      ['ہاتھ سے بنی', 'Drag-and-drop template نہیں، اس لیے تیز اور صاف۔'],
      ['ایک انسان جانچتا ہے', 'چھوٹے فون سے لے کر TV تک، ہر اسکرین پر، live ہونے سے پہلے۔'],
      ['اصلی ٹیم، جسے آپ فون کر سکیں', 'آپ THV سے بات کرتے ہیں، chatbot سے نہیں۔']
    ],
    stepsH: 'ہم آپ کی website کیسے بناتے ہیں',
    steps: [
      ['ہم آپ کا کاروبار سمجھتے ہیں', 'آپ کی سروس، گاہک، قیمتیں اور شہر کے بارے میں ایک کال۔'],
      ['ہم آپ کے الفاظ لکھتے ہیں', 'آپ کی بتائی باتوں سے صاف، آسان text، آپ کے ساتھ جانچ کر۔'],
      ['ہم ڈیزائن کر کے بناتے ہیں', 'ہاتھ سے، آپ کی تصویروں، رنگوں اور برانڈ کے حساب سے۔'],
      ['ہم ہر اسکرین پر جانچتے ہیں', 'چھوٹے فون، ٹیبلٹ، لیپ ٹاپ اور بڑے TV، ایک ایک کر کے۔'],
      ['Live ہونے سے پہلے آپ منظوری دیتے ہیں', 'پہلے آپ پوری website دیکھتے ہیں اور تبدیلیاں بتاتے ہیں۔']
    ],
    dairy: 'ڈیری، دودھ', oilmill: 'تیل مل', flourmill: 'آٹا، چاول، دال مل', masala: 'مسالے',
    fasteners: 'نٹ بولٹ', valves: 'والو، پائپ فٹنگ', panels: 'الیکٹرک پینل', peb: 'اسٹیل شیڈ، گودام'
  },
  sampleBox: {
    kick: 'نیا',
    h: 'ہندی sample website دیکھیں',
    p: 'DailyBasket Supermart، ایک فرضی کرانہ دکان کی sample website، پوری ہندی میں۔ دیکھیے، آپ کے گاہکوں کو اپنی زبان میں website کیسی لگے گی۔',
    btn: 'ہندی sample website دیکھیں'
  },
  levels: {
    h: '3 لیول، آپ کی ضرورت کے حساب سے',
    lead: 'ہر کاروبار کے لیے تین sample websites ہیں۔ جتنا بڑا کاروبار، اتنے زیادہ پیج اور فیچر۔',
    from: ' سے',
    starterNote: from => `Starter plans (${from} سے) میں یہی ڈیزائن کم پیج کے ساتھ ملتا ہے۔`,
    open: 'یہ لیول کھولیں',
    items: {
      basic: { pages: '20 پیج تک', blurb: 'صاف ستھری، تیز website، جس سے گاہک آپ کو ڈھونڈ سکیں اور سیدھے رابطہ کر سکیں۔',
        features: ['سادہ اور صاف ڈیزائن', 'Enquiry form اور WhatsApp بٹن', 'ایک ٹیپ میں کال اور Google Maps', 'Google setup اور analytics', 'ہر فون پر ٹھیک چلتی ہے'] },
      mid: { pages: '50 پیج تک', blurb: 'زیادہ پیج، animation اور بھروسہ بڑھانے والے سیکشن والی بڑی website۔',
        features: ['Essential کی ساری چیزیں', 'Scroll animation اور تصویروں والے سیکشن', 'Industry یا product کے الگ پیج', 'FAQ، blog اور reviews سیکشن', 'Careers یا offers پیج'] },
      enterprise: { pages: '80+ پیج', blurb: 'Premium website، جو آپ کے کاروبار کو بازار کے بڑے ناموں جیسا دکھائے۔',
        features: ['Growth کی ساری چیزیں', 'Premium animated ڈیزائن', 'Case studies اور branch locations', 'Job openings کے ساتھ careers پیج', 'کئی علاقوں کی search کو دھیان میں رکھ کر بنی'] }
    }
  },
  pricing: {
    h: 'سیدھی اور فکس قیمتیں',
    lead: 'جو قیمت دکھ رہی ہے، وہی دینی ہے۔ کوئی چھپا چارج نہیں، کوئی مول بھاؤ نہیں: ہر گاہک کے لیے ایک ہی قیمت۔ Add-ons لینا آپ کی مرضی ہے۔',
    exclB: 'Plan کی قیمت میں صرف ڈیزائن اور website بنانا شامل ہے۔',
    excl: 'Hosting، domain، business email، payment gateway اور باقی add-ons شامل نہیں ہیں، ان کا چارج الگ ہے۔ نیچے دیکھیں۔',
    smallH: 'چھوٹے کاروبار کے plans', smallP: 'کیفے، ریسٹورنٹ، سیلون، دکانوں اور لوکل سروسز کے لیے، جو اکثر پہلی بار online آ رہے ہیں۔',
    bigH: 'Business plans', bigP: 'جمے ہوئے کاروبار، فیکٹری، اسپتال، اسکول اور برانڈ کے لیے، جنہیں زیادہ پیج اور خاص ڈیزائن چاہیے۔',
    withGst: amt => `18% GST کے ساتھ ${amt}`,
    planExcl: 'اس میں hosting، domain، business email یا دوسرے add-ons شامل نہیں ہیں۔',
    ask: 'WhatsApp پر پوچھیں',
    waPlan: (n, amt) => `السلام علیکم THV، مجھے ${n} plan (${amt} + GST) کے بارے میں جاننا ہے۔`
  },
  plans: {
    starter: { best: 'کیفے، سیلون، ٹفن سروس، ٹیوشن اور چھوٹی دکانیں', pages: '6 پیج تک', days: '7 کام کے دن',
      features: ['ہماری sample library کا ڈیزائن، آپ کے رنگوں میں', 'ہر فون پر ٹھیک چلتی ہے', 'WhatsApp، کال اور enquiry بٹن', 'Google Maps اور دکان کھلنے کا وقت', 'آپ text اور فوٹو بھیجیے، ہم لگا دیں گے', 'تبدیلی کا 1 راؤنڈ'] },
    starterplus: { tag: 'تجویز کردہ', best: 'ریسٹورنٹ، کلینک، بوتیک اور لوکل سروسز', pages: '8 پیج تک', days: '7 کام کے دن',
      features: ['Starter کی ساری چیزیں', '3 میں سے کوئی بھی ڈیزائن اسٹائل', 'مینیو، ریٹ لسٹ یا گیلری پیج', 'ہوم پیج کا text ہم لکھیں گے', 'Google search کا بنیادی setup', 'تبدیلی کے 2 راؤنڈ'] },
    starterpro: { best: 'زیادہ سروس یا 2 برانچ والے چھوٹے کاروبار', pages: '12 پیج تک', days: '10 کام کے دن',
      features: ['Starter Plus کی ساری چیزیں', 'ہر پیج کا text ہم لکھیں گے', 'Scroll animation', 'Offers، FAQ اور reviews سیکشن', 'Google Analytics setup', 'تبدیلی کے 3 راؤنڈ'] },
    essential: { best: 'جمے ہوئے کاروبار اور سروس فرم', pages: '20 پیج تک', days: '15 کام کے دن',
      features: ['Starter Pro کی ساری چیزیں', 'آپ کے کاروبار کے لیے بنا ڈیزائن', 'ہر اہم سروس کا الگ پیج', 'Search کے لیے تیار page titles اور sitemap', 'تبدیلی کے 3 راؤنڈ'] },
    growth: { tag: 'زیادہ پیج', best: 'مینوفیکچرر، اسپتال، اسکول اور کئی سروس والی فرم', pages: '50 پیج تک', days: '15 کام کے دن',
      features: ['Essential کی ساری چیزیں', 'Industry یا product کے الگ پیج', 'Blog، FAQ اور reviews', 'Careers یا offers پیج', 'تصویروں والے سیکشن اور scroll animation'] },
    enterprise: { best: 'بڑے برانڈ، گروپ اور کئی جگہ پھیلے کاروبار', pages: '80+ پیج', days: 'Quotation میں طے ہوگا',
      features: ['Growth کی ساری چیزیں', 'Premium animated ڈیزائن', 'Case studies اور branch locations', 'Job openings کے ساتھ careers پیج', 'کئی شہروں کی search کو دھیان میں رکھ کر بنی'] }
  },
  kits: {
    h: 'تیار Kits',
    lead: 'Plan اور ضروری add-ons ایک ساتھ، ایک فکس قیمت میں۔',
    incl: 'اس میں شامل',
    plan: n => `${n} plan`,
    worth: amt => `الگ الگ لینے پر ${amt}`,
    note: 'Kit میں بھی hosting، domain اور business email شامل نہیں ہیں۔ سبھی قیمتیں + 18% GST۔',
    waKit: (n, amt) => `السلام علیکم THV، مجھے ${n} (${amt} + GST) کے بارے میں جاننا ہے۔`,
    items: {
      godigital: 'پہلی بار online آنے والی کوئی بھی دکان یا سروس',
      shoponline: 'Online آرڈر اور ادائیگی لینا چاہنے والی دکانیں',
      clinickit: 'کلینک، ڈینٹسٹ، فزیو اور ڈائیگناسٹک سینٹر',
      restokit: 'ریسٹورنٹ، کیفے، بیکری اور کلاؤڈ کچن',
      schoolkit: 'اسکول، کوچنگ کلاس اور اکیڈمی'
    }
  },
  addons: {
    h: 'Add-ons اور ان کی قیمتیں',
    lead: 'ضرورت ہو تو ہی لیجیے۔ سبھی قیمتیں + 18% GST۔',
    groups: { 'Get found': 'Google پر نظر آئیں', 'Sell and get paid': 'بیچیں اور ادائیگی لیں', 'Grow and manage': 'کاروبار بڑھائیں اور سنبھالیں', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'خود بدلیں (CMS)', 'Content and care': 'Content اور دیکھ بھال' },
    units: { 'one-time': 'ایک بار', 'per year': 'ہر سال', 'per page': 'فی پیج' },
    setup: 'setup چارج',
    from: amt => `${amt} سے شروع`,
    planBased: (s, b, unit) => `Starter plans کے ساتھ ${s}، Business plans کے ساتھ ${b}، ${unit}`,
    min: n => `${n} یا اس سے اوپر کے plan کے ساتھ`,
    items: {
      cms1: ['CMS Edit', 'اپنے موجودہ صفحات پر text، photos، قیمتیں، offers اور کھلنے کا وقت اپنے فون سے خود بدلیں۔ 1 login، ہر تبدیلی save اور undo ہو سکتی ہے۔', 'CMS کا سالانہ چارج آپ کے login، ہر تبدیلی کے backup اور updates کے لیے ہے۔'],
      cms2: ['CMS Publish', 'CMS Edit کی سب سہولتیں، ساتھ میں تیار layouts سے blog posts، news، gallery albums، FAQs، job openings اور offer pages خود شامل کریں۔ Draft، preview اور بعد کی تاریخ پر publish۔ 3 logins۔', 'CMS کا سالانہ چارج آپ کے login، ہر تبدیلی کے backup اور updates کے لیے ہے۔'],
      cms3: ['CMS Catalogue', 'CMS Publish کی سب سہولتیں، ساتھ میں categories اور filters والا آپ کا product یا service catalogue، branches، دوسری زبان، Excel سے import اور publish سے پہلے approval۔ Roles کے ساتھ 10 logins۔', 'CMS کا سالانہ چارج آپ کے login، ہر تبدیلی کے backup اور updates کے لیے ہے۔'],
      pay: ['Payment gateway', 'آپ کی website پر UPI، کارڈ اور نیٹ بینکنگ سے ادائیگی۔ Gateway اپنی فیس الگ لیتا ہے اور KYC ضروری ہے۔'],
      domain: ['Domain نام', 'آپ کا اپنا .com، .in یا دوسرا پتہ، آپ کے نام پر خریدا جائے گا۔ نام خالی ملنے پر منحصر؛ premium نام مہنگے ہوتے ہیں۔'],
      host: ['Hosting اور SSL', 'تیز اور محفوظ hosting، تالے کے نشان (https) کے ساتھ۔'],
      email: ['Business email', 'you@yourbrand.com جیسے پتے۔ Setup ہم کریں گے؛ mailbox کا چارج provider اپنے ریٹ پر لیتا ہے۔', 'Business email کے mailbox کا بل email provider اپنے ریٹ پر الگ سے دیتا ہے۔'],
      gbp: ['Google Business Profile', 'Google Search اور Maps پر آپ کی listing بنانا یا ٹھیک کرنا، فوٹو، وقت اور کیٹیگری کے ساتھ۔'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business پر 25 تک products یا services، آپ کی website سے جڑے ہوئے۔'],
      book: ['Online booking', 'Website سے appointment، ٹیبل یا سروس slot بک ہوں، email اور WhatsApp alert کے ساتھ۔'],
      shop: ['Online shop', '50 تک products، cart اور checkout کے ساتھ۔ اس کے لیے Payment gateway add-on ضروری ہے۔'],
      write: ['Content لکھنا', 'جن پیج کا text آپ نے نہیں لکھا، وہ ہم لکھیں گے۔'],
      lang: ['دوسری زبان', 'آپ کے پیج کا اردو، ہندی یا کسی لوکل زبان میں ورژن۔'],
      pages: ['Extra پیج', 'Plan میں جتنے پیج ہیں، اس سے زیادہ پیج۔'],
      seo: ['SEO setup', 'Google کے لیے page titles، descriptions، sitemap، Search Console اور کاروبار کی معلومات۔'],
      crm: ['Leads کو Sheet یا CRM میں', 'ہر enquiry اپنے آپ Google Sheets یا آپ کے CRM میں سیو ہو۔'],
      logo: ['Logo اور brand kit', '2 ڈیزائن کے ساتھ نیا logo، اور آپ کے رنگ اور fonts۔'],
      amc: ['سالانہ maintenance', 'Updates، backup اور سال میں 12 تک چھوٹی تبدیلیاں۔'],
      reviews: ['Reviews booster', 'ایک QR کارڈ اور WhatsApp میسج، جو خوش گاہکوں سے Google review مانگے، ساتھ میں website پر reviews سیکشن۔'],
      bill: ['GST invoice اور payment links', 'اپنے فون سے GST invoice اور UPI payment link بھیجیں۔ Billing tool اپنی فیس لے سکتا ہے۔', 'Billing اور payment tools اپنی فیس الگ لیتے ہیں۔'],
      crmlite: ['CRM Lite', 'ہر enquiry ایک pipeline میں، stages، follow-up reminder اور ایک ٹیپ میں WhatsApp کے ساتھ۔ Free یا کم خرچ والے CRM پر setup۔'],
      thvcrm: ['THV CRM', 'ہمارا اپنا CRM: quotes، invoices، ٹیم کے roles اور reports، آپ کی industry کے مطابق set up۔ Essential plan، 10 users تک، سالانہ bill۔'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API پر auto-reply، order اور booking updates، اور broadcast lists۔', 'Meta ہر WhatsApp conversation کا چارج الگ سے لیتا ہے۔'],
      bot: ['24x7 chat assistant', 'آپ کی website پر chat assistant، جو آپ کی اپنی معلومات سے عام سوالوں کے جواب دے اور دن رات leads جمع کرے۔', 'Chat assistant کا ہر مہینے chats کے حساب سے usage چارج لگتا ہے۔'],
      dash: ['Owner dashboard', 'ایک ہی اسکرین پر visitors، enquiries، calls، WhatsApp clicks اور top pages۔ Growth اور Enterprise کے ساتھ free۔'],
      app: ['Website سے Android app', 'آپ کی website، Play Store پر Android app کی شکل میں، آپ کے icon اور push notifications کے ساتھ۔', 'Google Play کی one-time USD 25 developer fee الگ سے لگتی ہے۔'],
      appboth: ['Android اور iOS app', 'آپ کی website، Play Store اور App Store پر app کی شکل میں، push notifications کے ساتھ۔', 'Apple ہر سال USD 99 اور Google Play one-time USD 25 developer fee لیتا ہے، یہ الگ سے لگتی ہیں۔'],
      appcustom: ['Custom app', 'Login، orders یا bookings اور admin panel والا custom Android اور iOS app۔ Scope اور قیمت quotation میں طے ہوں گے۔', amt => `Custom app ${amt} سے شروع؛ پکی قیمت آپ کی quotation میں ہوگی۔`]
    }
  },
  terms: {
    h: 'ادائیگی کیسے ہوتی ہے',
    items: {
      '70% advance to start, 30% before go-live': 'کام شروع کرنے کے لیے 70% advance، website live ہونے سے پہلے باقی 30%',
      'The website goes live after full payment': 'پوری ادائیگی ہونے کے بعد website live ہوتی ہے',
      'Prices are fixed and include no hidden charges': 'قیمتیں فکس ہیں، کوئی چھپا چارج نہیں',
      'All prices are plus 18% GST': 'سبھی قیمتوں پر 18% GST الگ سے',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan کی قیمت میں hosting، domain، business email یا کوئی add-on شامل نہیں ہے',
      'Work starts when we have your text and photos': 'آپ کا text اور فوٹو ملنے پر کام شروع ہوتا ہے',
      'Changes after go-live are charged separately': 'Website live ہونے کے بعد کی تبدیلیوں کا چارج الگ ہے'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website کے بارے میں سوال',
    items: [
      ['احمد آباد میں website بنوانے کا خرچ کتنا ہے؟', (s, e, g, n) => `ہماری قیمتیں فکس ہیں اور ہر گاہک کے لیے ایک جیسی ہیں، احمد آباد ہو یا بھارت میں کہیں بھی۔ Starter plans ${s} سے شروع ہوتے ہیں۔ تین business لیول ہیں: Essential ${e}، Growth ${g} اور Enterprise ${n}۔ سب قیمتیں + 18% GST ہیں۔`],
      ['Website بننے میں کتنا وقت لگتا ہے؟', (a, b, c) => `Starter plans میں ${a} سے ${b} working days اور Essential اور Growth میں ${c} working days لگتے ہیں، آپ کا advance، text اور تصویریں ملنے کے دن سے۔ Enterprise کا وقت آپ کے quotation میں طے ہوتا ہے۔`],
      ['کیا domain اور hosting ملتے ہیں؟', (d, hs, hb, em) => `ان کی قیمت الگ ہے، تاکہ آپ صرف ضرورت کی چیز کے پیسے دیں۔ Domain سالانہ ${d} سے، آپ کے نام پر خریدا جاتا ہے۔ SSL کے ساتھ hosting Starter plans پر سالانہ ${hs} اور business plans پر سالانہ ${hb} ہے۔ اگر آپ کے پاس پہلے سے domain یا hosting ہے تو وہی چلتا رہے گا۔ Business email setup ${em} ہے؛ mailbox کا بل email provider دیتا ہے۔`],
      ['کیا میں website خود بدل سکتا ہوں؟', (r1, r2, amc, k, c) => `جی ہاں، اگر آپ چاہیں۔ CMS کے ساتھ، ${c} setup سے، آپ اپنے فون سے text، photos، قیمتیں اور offers خود بدل سکتے ہیں۔ CMS کے بغیر تبدیلیاں ہماری ٹیم کرتی ہے: website live ہونے سے پہلے آپ کے plan میں ${r1} سے ${r2} rounds کی تبدیلیاں شامل ہیں، اور ${amc} سالانہ سے yearly maintenance میں updates، backups اور سال میں ${k} تک چھوٹی تبدیلیاں ملتی ہیں۔`],
      ['کیا website فون پر ٹھیک چلے گی؟', 'جی ہاں۔ ہر website ہر فون پر چلتی ہے، call اور WhatsApp بٹن کے ساتھ۔ Live ہونے سے پہلے ایک انسان ہر صفحہ چھوٹے فون، ٹیبلٹ، لیپ ٹاپ اور بڑی اسکرین پر جانچتا ہے۔'],
      ['Website میرے کاروبار کے لیے بنتی ہے یا template ہوتی ہے؟', 'Starter plans میں ہماری sample library کا ڈیزائن آپ کے رنگوں، آپ کے text اور تصویروں کے ساتھ لگایا جاتا ہے۔ Essential اور اس سے اوپر کے plans میں ڈیزائن آپ کے کاروبار کے لیے بنتا ہے۔ دونوں میں website ہاتھ سے بنتی ہے اور ہر صفحہ آپ کے کاروبار کے بارے میں ہوتا ہے۔'],
      ['Essential، Growth اور Enterprise کیا ہیں؟', (e, g, n, s) => `یہ تین لیول ہیں جن کے live sample آپ اس صفحے پر کھول سکتے ہیں، سادہ سے premium تک: Essential ${e}، Growth ${g} اور Enterprise ${n}، ہر ایک + 18% GST۔ ${s} سے شروع ہونے والے Starter plans میں Essential ڈیزائن کم صفحوں کے ساتھ آتا ہے۔`],
      ['آپ ہماری website کس چیز سے بناتے ہیں؟', 'ہم ہر website standard HTML، CSS اور JavaScript میں بناتے ہیں، وہی زبانیں جو ہر browser پہلے سے سمجھتا ہے۔ کوئی page builder نہیں، کوئی تیار WordPress theme نہیں اور کوئی plugin نہیں۔ اس لیے website فون پر تیز چلتی ہے، محفوظ رکھنا آسان ہے اور builder کی کوئی monthly fee نہیں۔'],
      ['کیا website ہماری ہوگی، اور بعد میں کوئی دوسرا developer اس پر کام کر سکتا ہے؟', 'جی ہاں۔ Domain آپ کے نام پر خریدا جاتا ہے، اور آپ کا text، photos اور logo آپ کے ہیں۔ Website standard code ہے جو کسی builder یا ہم سے بندھی نہیں، اس لیے آپ اسے کہیں بھی لے جا سکتے ہیں یا بعد میں کسی دوسرے developer سے کام کروا سکتے ہیں۔'],
      ['کیا میری website محفوظ ہے؟', 'ہر صفحے پر تالے کا نشان (https) ہوتا ہے۔ Update کرنے کے لیے کوئی plugin نہیں، اس لیے خراب ہونے یا حملے کا امکان بہت کم ہے۔ Website تیز اور محفوظ hosting پر چلتی ہے، اور yearly maintenance میں باقاعدہ updates اور backups ملتے ہیں۔'],
      ['کیا Google اور AI assistants میری website ڈھونڈ پائیں گے؟', 'Starter Plus سے ہر plan میں Google search setup ہے، اور business plans میں search کے لیے تیار page titles اور sitemap بھی۔ آپ کے کاروبار کی معلومات ایسے لکھی جاتی ہیں کہ Google اور AI assistants انہیں صاف پڑھ سکیں۔ Ranking کا وعدہ کوئی ایمانداری سے نہیں کر سکتا، اور ہم کبھی نہیں کرتے۔'],
      ['کیا آپ login، dashboard یا CRM بنا سکتے ہیں؟', 'جی ہاں۔ Customer login، dashboard اور THV CRM جیسی web apps کے لیے ہم React اور Next.js استعمال کرتے ہیں، جو تیز اور modern web apps کے لیے بہت استعمال ہونے والے tools ہیں۔ THV CRM آپ کا data بھارت کے servers پر رکھتا ہے۔'],
      ['کیا آپ بھارت سے باہر کے clients کے ساتھ کام کرتے ہیں؟', 'جی ہاں۔ بھارت سے باہر کے clients کے لیے قیمتیں US dollars میں دکھائی جاتی ہیں، اور جو بھی چیز renew ہوتی ہے اس کا بل سال میں ایک بار آتا ہے۔ قیمتیں طے شدہ ہیں اور ہر international client کے لیے ایک جیسی ہیں۔ کام online ہوتا ہے، اور calls آپ کے time zone کے حساب سے رکھی جاتی ہیں۔'],
      ['کیا بھارت سے باہر کے clients سے GST لیا جاتا ہے؟', 'بھارت سے بھارت کے باہر کے client کو دی گئی خدمات Indian GST law میں export مانی جاتی ہیں، اور law کی شرائط پوری ہونے پر zero-rated ہوتی ہیں، جن میں bank یا approved payment service کے ذریعے foreign currency میں payment شامل ہے۔ شرائط پوری نہ ہوں، جیسے Indian account سے روپے میں payment یا بھارت کا billing address، تو 18% GST جڑتا ہے۔ آپ کے ملک کے ٹیکس، جیسے VAT یا local GST، آپ خود سنبھالتے ہیں۔ آخری ٹیکس آپ کے proposal اور invoice پر دکھایا جاتا ہے۔'],
      ['بھارت کے clients کے لیے GST کیسے لگتا ہے؟', 'ہر قیمت + 18% GST ہے: Gujarat کے اندر کے clients کے لیے 9% CGST اور 9% SGST، دوسری ریاستوں کے clients کے لیے 18% IGST۔ یہ ہر proposal اور GST invoice پر دکھایا جاتا ہے۔'],
      ['بھارت سے باہر کے clients payment کیسے کرتے ہیں؟', 'International bank transfer سے، یا proposal کے ساتھ بھیجے گئے international payment option سے۔ Payment US dollars میں ہوتا ہے، اور جو بھی چیز renew ہوتی ہے اس کا بل سال میں ایک بار آتا ہے۔']
    ]
  },
  cta: {
    h: 'اپنی website کے بارے میں بات کریں',
    p: 'WhatsApp پر English، ہندی یا گجراتی میں میسج کیجیے، ہماری ٹیم انہی زبانوں میں جواب دیتی ہے۔ پورا حساب چاہیے تو detailed quote form بھریے، اس میں plan اور add-ons چن کر GST کے ساتھ total دکھتا ہے۔',
    wa: 'WhatsApp پر بات کریں',
    quote: 'Detailed quote لیں',
    quoteNote: 'Quote form English میں ہے۔'
  },
  foot: 'Privacy، Terms اور Disclaimer پیج English میں ہیں۔'
};
