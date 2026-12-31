// Odia strings for or/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Odia a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'or',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'ଦାମ', inr: 'ଭାରତୀୟ ଟଙ୍କା', usd: 'ଆମେରିକୀୟ ଡଲାର', show: 'ଦାମ ଦେଖାନ୍ତୁ', note: 'Export ପାଇଁ Indian GST ନିୟମ ଲାଗୁ ହୁଏ। ଟ୍ୟାକ୍ସ ନୋଟ ଦେଖନ୍ତୁ।', link: 'ଟ୍ୟାକ୍ସ ନୋଟ', noteReady: 'ଭାରତ ବାହାରର clients ଙ୍କ ପାଇଁ Indian GST ନାହିଁ (LUT ଅଧୀନରେ export)।', boxH: 'ଟ୍ୟାକ୍ସ ନୋଟ', boxSum: 'ଭାରତ ବାହାରର clients: ଟ୍ୟାକ୍ସ', line: 'ଏହା ସାଧାରଣ ସୂଚନା, ଟ୍ୟାକ୍ସ ପରାମର୍ଶ ନୁହେଁ।', oneTime: 'ଥରକର ଦାମ।' },
  name: 'ଓଡ଼ିଆ',
  title: 'Sample websites ଓ ଦାମ · The Harsmit Ventures',
  desc: n => `${n} ପ୍ରକାରର ବ୍ୟବସାୟର sample websites ଦେଖନ୍ତୁ। ଫିକ୍ସ ଦାମ, ₹4,999 + GSTରୁ। Domain, hosting, payment gateway ଭଳି add-onsର ଦାମ ମଧ୍ୟ ସ୍ପଷ୍ଟ ଲେଖାଅଛି।`,
  langLabel: 'ଭାଷା',
  nav: [['#samples', 'Samples'], ['#prices', 'ଦାମ'], ['#addons', 'Add-ons'], ['#terms', 'ପେମେଣ୍ଟ'], ['index.html#quote', 'Quote ନିଅନ୍ତୁ']],
  talk: 'କଥା ହୁଅନ୍ତୁ',
  waTalk: 'ନମସ୍କାର THV, ମୁଁ ମୋ ବ୍ୟବସାୟର website ବିଷୟରେ କଥା ହେବାକୁ ଚାହୁଁଛି।',
  waMain: 'ନମସ୍କାର THV, ମୁଁ ଆପଣଙ୍କ ଓଡ଼ିଆ ପେଜ ଦେଖିଲି। ମୋ ବ୍ୟବସାୟ ପାଇଁ ଗୋଟିଏ website ଦରକାର।',

  hero: {
    kick: (n, from) => `${n} ପ୍ରକାରର ବ୍ୟବସାୟ · 3ଟି ଡିଜାଇନ ଷ୍ଟାଇଲ · ${from}ରୁ`,
    h1: 'ଆପଣଙ୍କ ବ୍ୟବସାୟ ପାଇଁ ତିଆରି website। Generate କରାଯାଇଥିବା ନୁହେଁ।',
    line: 'ଆପଣଙ୍କ କଥା, ଆପଣଙ୍କ ଫଟୋ, ଆପଣଙ୍କ ବ୍ୟବସାୟ। ମଣିଷ ଲେଖନ୍ତି, ଡିଜାଇନ କରନ୍ତି ଓ ଯାଞ୍ଚ କରନ୍ତି।',
    p: from => `THV ସାରା ଭାରତରେ ଛୋଟ ଓ ବଢ଼ୁଥିବା ବ୍ୟବସାୟ ପାଇଁ website ତିଆରି କରେ, ଦୋକାନ ଓ କ୍ଲିନିକରୁ ସ୍କୁଲ ଓ କାରଖାନା ପର୍ଯ୍ୟନ୍ତ। ଫିକ୍ସ ଦାମ, ${from} + GSTରୁ। ଆପଣଙ୍କ ବ୍ୟବସାୟ ବାଛି live sample ଖୋଲନ୍ତୁ।`,
    prices: 'ଦାମ ଦେଖନ୍ତୁ'
  },
  pick: {
    h: 'ଆପଣଙ୍କ ବ୍ୟବସାୟର sample ବାଛନ୍ତୁ',
    cat: 'କ୍ୟାଟେଗୋରୀ', all: 'ସବୁ କ୍ୟାଟେଗୋରୀ', ind: 'ଆପଣଙ୍କ ବ୍ୟବସାୟ', lvl: 'ଲେଭେଲ',
    go: 'Sample website ଖୋଲନ୍ତୁ',
    note: 'Sample websites Englishରେ ଅଛି। ଆପଣଙ୍କ ନିଜ website ଓଡ଼ିଆ, English କିମ୍ବା ଦୁଇ ଭାଷାରେ ତିଆରି ହୋଇପାରିବ।'
  },
  groups: {
    'Online shops': 'ଅନଲାଇନ ଦୋକାନ',
    'Retail': 'ଦୋକାନ ଓ ଶୋରୁମ', 'Healthcare': 'ସ୍ୱାସ୍ଥ୍ୟ ଓ କ୍ଲିନିକ', 'Food & Hospitality': 'ଖାଦ୍ୟ, ହୋଟେଲ ଓ କାଫେ',
    'Property': 'ପ୍ରପର୍ଟି ଓ କନଷ୍ଟ୍ରକସନ', 'Professional': 'ପ୍ରଫେସନାଲ ସେବା', 'Education': 'ପଢ଼ାପଢ଼ି ଓ ଟ୍ରେନିଂ',
    'Lifestyle': 'ଲାଇଫଷ୍ଟାଇଲ ଓ ଫିଟନେସ', 'Industry & B2B': 'କାରଖାନା ଓ B2B', 'Services': 'ସେବା',
    'Technology & Startups': 'ଟେକ୍ନୋଲୋଜି ଓ ଷ୍ଟାର୍ଟଅପ୍',
    'Creators & Personal Brands': 'କ୍ରିଏଟର ଓ ପର୍ସନାଲ ବ୍ରାଣ୍ଡ',
    'Media & Entertainment': 'ମିଡିଆ ଓ ମନୋରଞ୍ଜନ',
    'Travel & Tourism': 'ଭ୍ରମଣ ଓ ପର୍ଯ୍ୟଟନ',
    'Agriculture': 'କୃଷି',
    'Automotive': 'ଗାଡ଼ି ଓ ଅଟୋମୋବାଇଲ',
    'Events & Communities': 'ଇଭେଣ୍ଟ ଓ କମ୍ୟୁନିଟି'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'ଶାଢ଼ୀ, ଅନଲାଇନ', shopspices: 'ମସଲା, ଅନଲାଇନ', shophandicraft: 'ହସ୍ତଶିଳ୍ପ, ଅନଲାଇନ', shopkids: 'ପିଲାଙ୍କ ଜିନିଷ, ଅନଲାଇନ',
    appliances: 'AC, RO ଦୋକାନ', electronics: 'ମୋବାଇଲ ଦୋକାନ', grocery: 'ମୁଦି ଦୋକାନ', fashion: 'ଲୁଗାପଟା', jewellery: 'ଗହଣା ଦୋକାନ',
    furniture: 'ଫର୍ଣ୍ଣିଚର', optical: 'ଚଷମା ଦୋକାନ', pharmacy: 'ଔଷଧ ଦୋକାନ', hardware: 'ହାର୍ଡୱେର', bakery: 'ମିଠା ଓ ବେକେରୀ',
    autodealer: 'କାର, ବାଇକ ଶୋରୁମ', buildmat: 'ଟାଇଲ୍ସ, ପ୍ଲାଇ', autoparts: 'ଅଟୋ ପାର୍ଟସ, ଟାୟାର', gifts: 'ଖେଳନା, ଷ୍ଟେସନାରୀ',
    clinic: 'ଡାକ୍ତରଙ୍କ କ୍ଲିନିକ', dental: 'ଦାନ୍ତ କ୍ଲିନିକ', diagnostics: 'ଲ୍ୟାବ', hospital: 'ଡାକ୍ତରଖାନା', physio: 'ଫିଜିଓ',
    petcare: 'ପଶୁ କ୍ଲିନିକ', ayurveda: 'ଆୟୁର୍ବେଦ', ivf: 'IVF, ମାଟର୍ନିଟି', eyehospital: 'ଆଖି ଡାକ୍ତରଖାନା', skinclinic: 'ସ୍କିନ, ହେୟାର',
    homecare: 'ହୋମ ନର୍ସିଂ', restaurant: 'ରେଷ୍ଟୁରାଣ୍ଟ', hotel: 'ହୋଟେଲ, ମଣ୍ଡପ', catering: 'କ୍ୟାଟରିଂ', cloudkitchen: 'ଟିଫିନ ସର୍ଭିସ',
    homeservices: 'ପ୍ଲମ୍ବର, ଇଲେକ୍ଟ୍ରିସିଆନ', florist: 'ଫୁଲ ଦୋକାନ', homeopathy: 'ହୋମିଓପାଥି', dietician: 'ଡାଏଟିସିଆନ',
    resort: 'ରିସର୍ଟ, ହୋମଷ୍ଟେ', realestate: 'ବିଲଡର', interiors: 'ଇଣ୍ଟେରିୟର', construction: 'ଠିକାଦାର', architect: 'ଆର୍କିଟେକ୍ଟ',
    pg: 'ହଷ୍ଟେଲ, PG', ca: 'CA, ଟ୍ୟାକ୍ସ', legal: 'ଓକିଲ', insurance: 'ବୀମା', loans: 'ଲୋନ', recruitment: 'ଚାକିରି, HR',
    coaching: 'କୋଚିଂ କ୍ଲାସ', school: 'ସ୍କୁଲ', college: 'କଲେଜ', studyabroad: 'ବିଦେଶରେ ପଢ଼ା', academy: 'ସଙ୍ଗୀତ, ନାଚ', driving: 'ଡ୍ରାଇଭିଂ ସ୍କୁଲ',
    salon: 'ସେଲୁନ, ପାର୍ଲର', gym: 'ଜିମ', photography: 'ଫଟୋ ଷ୍ଟୁଡିଓ', yoga: 'ଯୋଗ', textile: 'ଲୁଗା କାରଖାନା', solar: 'ସୋଲାର',
    gems: 'ହୀରା', security: 'ସିକ୍ୟୁରିଟି ଗାର୍ଡ', logistics: 'ଟ୍ରାନ୍ସପୋର୍ଟ', packers: 'ପ୍ୟାକର୍ସ ମୁଭର୍ସ', cleaning: 'ସଫେଇ',
    pestcontrol: 'ପେଷ୍ଟ କଣ୍ଟ୍ରୋଲ', travel: 'ଟ୍ରାଭେଲ ଏଜେନ୍ସି', auto: 'ଗ୍ୟାରେଜ', events: 'ବାହାଘର, ଇଭେଣ୍ଟ', ngo: 'NGO, ଟ୍ରଷ୍ଟ', temple: 'ମନ୍ଦିର ଟ୍ରଷ୍ଟ',
    laundry: 'ଲଣ୍ଡ୍ରି, ଡ୍ରାଇ କ୍ଲିନ', cctv: 'CCTV', courier: 'କୁରିଅର', printing: 'ପ୍ରିଣ୍ଟିଂ', pumps: 'ପମ୍ପ, ବୋରୱେଲ', lifts: 'ଲିଫ୍ଟ',
    turf: 'ଟର୍ଫ, ବକ୍ସ କ୍ରିକେଟ', library: 'ଲାଇବ୍ରେରୀ, ପଢ଼ା ଘର', bridal: 'ବ୍ରାଇଡାଲ ମେକଅପ, ମେହେନ୍ଦି', taxi: 'ଟ୍ୟାକ୍ସି, ଭଡ଼ା ଗାଡ଼ି',
    ceramics: 'ଟାଇଲ୍ସ, ସାନିଟାରୀୱେର', dyes: 'ଡାଇ, କେମିକାଲ', cnc: 'CNC ଜବ ୱର୍କ', brass: 'ପିତ୍ତଳ ପାର୍ଟସ', glass: 'କାଚ, ଆଲୁମିନିୟମ ଝରକା'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'ଆମଠାରୁ ଆପଣ କେବେ ପାଇବେ ନାହିଁ: ଅର୍ଥହୀନ text, ନକଲି ଫଟୋ କିମ୍ବା chatbot',
    h: 'ଆପଣ କଣ ପାଇବେ',
    items: [
      ['ଅର୍ଥହୀନ text ନାହିଁ', 'ପ୍ରତ୍ୟେକ ଲାଇନ ଆପଣଙ୍କ ବ୍ୟବସାୟ, ଆପଣଙ୍କ ସେବା ଓ ଆପଣଙ୍କ ସହର ବିଷୟରେ।'],
      ['ନକଲି ଫଟୋ ନାହିଁ', 'ଆପଣଙ୍କ ନିଜ ଫଟୋ ବା ପ୍ରକୃତ licensed ଫଟୋ। AI ତିଆରି ଚେହେରା ବା ପ୍ରଡକ୍ଟ କେବେ ନୁହେଁ।'],
      ['ହାତରେ ତିଆରି', 'Drag-and-drop template ନୁହେଁ, ତେଣୁ ଶୀଘ୍ର ଓ ସଫା।'],
      ['ଜଣେ ମଣିଷ ଯାଞ୍ଚ କରନ୍ତି', 'ଛୋଟ ଫୋନରୁ TV ପର୍ଯ୍ୟନ୍ତ, ପ୍ରତ୍ୟେକ ସ୍କ୍ରିନରେ, live ହେବା ପୂର୍ବରୁ।'],
      ['ପ୍ରକୃତ ଟିମ, ଯାହାଙ୍କୁ ଆପଣ ଫୋନ କରିପାରିବେ', 'ଆପଣ THV ସହ କଥା ହୁଅନ୍ତି, chatbot ସହ ନୁହେଁ।']
    ],
    stepsH: 'ଆମେ ଆପଣଙ୍କ website କିପରି ତିଆରି କରୁ',
    steps: [
      ['ଆମେ ଆପଣଙ୍କ ବ୍ୟବସାୟ ବିଷୟରେ ଶୁଣୁ', 'ଆପଣଙ୍କ ସେବା, ଗ୍ରାହକ, ଦାମ ଓ ସହର ବିଷୟରେ ଗୋଟିଏ କଲ।'],
      ['ଆମେ ଆପଣଙ୍କ କଥା ଲେଖୁ', 'ଆପଣ ଯାହା କହନ୍ତି ସେଥିରୁ ସ୍ପଷ୍ଟ, ସରଳ text, ଆପଣଙ୍କ ସହ ଯାଞ୍ଚ କରି।'],
      ['ଆମେ ଡିଜାଇନ କରି ତିଆରି କରୁ', 'ହାତରେ, ଆପଣଙ୍କ ଫଟୋ, ରଙ୍ଗ ଓ ବ୍ରାଣ୍ଡ ଅନୁସାରେ।'],
      ['ଆମେ ପ୍ରତ୍ୟେକ ସ୍କ୍ରିନରେ ଯାଞ୍ଚ କରୁ', 'ଛୋଟ ଫୋନ, ଟାବଲେଟ, ଲାପଟପ ଓ ବଡ TV, ଗୋଟିଏ ଗୋଟିଏ କରି।'],
      ['Live ହେବା ପୂର୍ବରୁ ଆପଣ ଅନୁମୋଦନ ଦିଅନ୍ତି', 'ପ୍ରଥମେ ଆପଣ ପୂରା website ଦେଖନ୍ତି ଓ ପରିବର୍ତ୍ତନ କହନ୍ତି।']
    ],
    dairy: 'ଡେରି, କ୍ଷୀର', oilmill: 'ତେଲ ମିଲ', flourmill: 'ଅଟା, ଚାଉଳ, ଡାଲି ମିଲ', masala: 'ମସଲା',
    fasteners: 'ନଟ୍ ବୋଲ୍ଟ', valves: 'ଭାଲଭ, ପାଇପ ଫିଟିଂ', panels: 'ଇଲେକ୍ଟ୍ରିକ ପ୍ୟାନେଲ', peb: 'ଷ୍ଟିଲ ସେଡ, ଗୋଦାମ'
  },
  sampleBox: {
    kick: 'ନୂଆ',
    h: 'ହିନ୍ଦୀ sample website ଦେଖନ୍ତୁ',
    p: 'DailyBasket Supermart, ଗୋଟିଏ କାଳ୍ପନିକ ମୁଦି ଦୋକାନର sample website, ପୂରା ହିନ୍ଦୀରେ। ଦେଖନ୍ତୁ, ଗ୍ରାହକଙ୍କୁ ନିଜ ଭାଷାରେ website କେମିତି ଲାଗେ। ଓଡ଼ିଆରେ ମଧ୍ୟ ଏମିତି website ତିଆରି ହୋଇପାରିବ।',
    btn: 'ହିନ୍ଦୀ sample website ଦେଖନ୍ତୁ'
  },
  levels: {
    h: '3ଟି ଲେଭେଲ, ଆପଣଙ୍କ ଦରକାର ଅନୁସାରେ',
    lead: 'ପ୍ରତ୍ୟେକ ବ୍ୟବସାୟ ପାଇଁ ତିନୋଟି sample website ଅଛି। ବ୍ୟବସାୟ ଯେତେ ବଡ଼, ପେଜ ଓ ଫିଚର ସେତେ ଅଧିକ।',
    from: 'ରୁ',
    starterNote: from => `Starter plans (${from}ରୁ)ରେ ଏହି ଡିଜାଇନ କମ ପେଜ ସହିତ ମିଳେ।`,
    open: 'ଏହି ଲେଭେଲ ଖୋଲନ୍ତୁ',
    items: {
      basic: { pages: '20 ପେଜ ପର୍ଯ୍ୟନ୍ତ', blurb: 'ସଫା, ଦ୍ରୁତ website, ଯାହା ଦ୍ୱାରା ଗ୍ରାହକ ଆପଣଙ୍କୁ ଖୋଜିପାରିବେ ଓ ସିଧା ଯୋଗାଯୋଗ କରିପାରିବେ।',
        features: ['ସରଳ ଓ ସଫା ଡିଜାଇନ', 'Enquiry form ଓ WhatsApp ବଟନ', 'ଗୋଟିଏ ଟ୍ୟାପରେ କଲ ଓ Google Maps', 'Google setup ଓ analytics', 'ସବୁ ଫୋନରେ ଠିକ ଚାଲେ'] },
      mid: { pages: '50 ପେଜ ପର୍ଯ୍ୟନ୍ତ', blurb: 'ଅଧିକ ପେଜ, animation ଓ ଭରସା ବଢ଼ାଉଥିବା ସେକ୍ସନ ସହିତ ବଡ଼ website।',
        features: ['Essentialର ସବୁ ଜିନିଷ', 'Scroll animation ଓ ଚିତ୍ର ଥିବା ସେକ୍ସନ', 'Industry କିମ୍ବା productର ଅଲଗା ପେଜ', 'FAQ, blog ଓ reviews ସେକ୍ସନ', 'Careers କିମ୍ବା offers ପେଜ'] },
      enterprise: { pages: '80+ ପେଜ', blurb: 'Premium website, ଯାହା ଆପଣଙ୍କ ବ୍ୟବସାୟକୁ ବଜାରର ବଡ଼ ନାମ ପରି ଦେଖାଏ।',
        features: ['Growthର ସବୁ ଜିନିଷ', 'Premium animated ଡିଜାଇନ', 'Case studies ଓ branch locations', 'Job openings ସହିତ careers ପେଜ', 'ଅନେକ ଅଞ୍ଚଳର searchକୁ ଧ୍ୟାନରେ ରଖି ତିଆରି'] }
    }
  },
  pricing: {
    h: 'ସିଧା ଓ ଫିକ୍ସ ଦାମ',
    lead: 'ଯେଉଁ ଦାମ ଦେଖାଯାଉଛି, ସେତିକି ଦେବାକୁ ହେବ। କୌଣସି ଲୁଚା ଚାର୍ଜ ନାହିଁ, କୌଣସି ଦରଦାମ ନାହିଁ: ସବୁ ଗ୍ରାହକଙ୍କ ପାଇଁ ଗୋଟିଏ ଦାମ। Add-ons ନେବା ଆପଣଙ୍କ ଇଚ୍ଛା।',
    exclB: 'Plan ଦାମରେ କେବଳ ଡିଜାଇନ ଓ website ତିଆରି ସାମିଲ।',
    excl: 'Hosting, domain, business email, payment gateway ଓ ବାକି add-ons ସାମିଲ ନୁହେଁ, ସେଗୁଡ଼ିକର ଚାର୍ଜ ଅଲଗା। ତଳେ ଦେଖନ୍ତୁ।',
    smallH: 'ଛୋଟ ବ୍ୟବସାୟ ପାଇଁ plans', smallP: 'କାଫେ, ରେଷ୍ଟୁରାଣ୍ଟ, ସେଲୁନ, ଦୋକାନ ଓ ସ୍ଥାନୀୟ ସେବା ପାଇଁ, ଯେଉଁମାନେ ଅନେକ ସମୟରେ ପ୍ରଥମ ଥର online ଆସୁଛନ୍ତି।',
    bigH: 'Business plans', bigP: 'ପ୍ରତିଷ୍ଠିତ ବ୍ୟବସାୟ, କାରଖାନା, ଡାକ୍ତରଖାନା, ସ୍କୁଲ ଓ ବ୍ରାଣ୍ଡ ପାଇଁ, ଯେଉଁମାନଙ୍କୁ ଅଧିକ ପେଜ ଓ ବିଶେଷ ଡିଜାଇନ ଦରକାର।',
    withGst: amt => `18% GST ସହିତ ${amt}`,
    planExcl: 'ଏଥିରେ hosting, domain, business email କିମ୍ବା ଅନ୍ୟ add-ons ସାମିଲ ନୁହେଁ।',
    ask: 'WhatsAppରେ ପଚାରନ୍ତୁ',
    waPlan: (n, amt) => `ନମସ୍କାର THV, ମୁଁ ${n} plan (${amt} + GST) ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।`
  },
  plans: {
    starter: { best: 'କାଫେ, ସେଲୁନ, ଟିଫିନ ସର୍ଭିସ, ଟ୍ୟୁସନ ଓ ଛୋଟ ଦୋକାନ', pages: '6 ପେଜ ପର୍ଯ୍ୟନ୍ତ', days: '7 କାମ ଦିନ',
      features: ['ଆମ sample libraryର ଡିଜାଇନ, ଆପଣଙ୍କ ରଙ୍ଗରେ', 'ସବୁ ଫୋନରେ ଠିକ ଚାଲେ', 'WhatsApp, କଲ ଓ enquiry ବଟନ', 'Google Maps ଓ ଦୋକାନ ଖୋଲା ରହିବା ସମୟ', 'ଆପଣ text ଓ ଫଟୋ ପଠାନ୍ତୁ, ଆମେ ଲଗାଇଦେବୁ', 'ବଦଳର 1 ରାଉଣ୍ଡ'] },
    starterplus: { tag: 'ସୁପାରିଶ କରାଯାଇଥିବା', best: 'ରେଷ୍ଟୁରାଣ୍ଟ, କ୍ଲିନିକ, ବୁଟିକ ଓ ସ୍ଥାନୀୟ ସେବା', pages: '8 ପେଜ ପର୍ଯ୍ୟନ୍ତ', days: '7 କାମ ଦିନ',
      features: ['Starterର ସବୁ ଜିନିଷ', '3ଟି ଡିଜାଇନ ଷ୍ଟାଇଲରୁ ଯେକୌଣସି ଗୋଟିଏ', 'ମେନୁ, ରେଟ ଲିଷ୍ଟ କିମ୍ବା ଗ୍ୟାଲେରୀ ପେଜ', 'ହୋମ ପେଜର text ଆମେ ଲେଖିବୁ', 'Google searchର ମୂଳ setup', 'ବଦଳର 2 ରାଉଣ୍ଡ'] },
    starterpro: { best: 'ଅଧିକ ସେବା କିମ୍ବା 2ଟି ବ୍ରାଞ୍ଚ ଥିବା ଛୋଟ ବ୍ୟବସାୟ', pages: '12 ପେଜ ପର୍ଯ୍ୟନ୍ତ', days: '10 କାମ ଦିନ',
      features: ['Starter Plusର ସବୁ ଜିନିଷ', 'ପ୍ରତ୍ୟେକ ପେଜର text ଆମେ ଲେଖିବୁ', 'Scroll animation', 'Offers, FAQ ଓ reviews ସେକ୍ସନ', 'Google Analytics setup', 'ବଦଳର 3 ରାଉଣ୍ଡ'] },
    essential: { best: 'ପ୍ରତିଷ୍ଠିତ ବ୍ୟବସାୟ ଓ ସର୍ଭିସ ଫାର୍ମ', pages: '20 ପେଜ ପର୍ଯ୍ୟନ୍ତ', days: '15 କାମ ଦିନ',
      features: ['Starter Proର ସବୁ ଜିନିଷ', 'ଆପଣଙ୍କ ବ୍ୟବସାୟ ପାଇଁ ତିଆରି ଡିଜାଇନ', 'ପ୍ରତ୍ୟେକ ମୁଖ୍ୟ ସେବାର ଅଲଗା ପେଜ', 'Search ପାଇଁ ପ୍ରସ୍ତୁତ page titles ଓ sitemap', 'ବଦଳର 3 ରାଉଣ୍ଡ'] },
    growth: { tag: 'ଅଧିକ ପେଜ', best: 'ମାନୁଫାକଚରିଂ କମ୍ପାନୀ, ଡାକ୍ତରଖାନା, ସ୍କୁଲ ଓ ଅନେକ ସେବା ଥିବା ଫାର୍ମ', pages: '50 ପେଜ ପର୍ଯ୍ୟନ୍ତ', days: '15 କାମ ଦିନ',
      features: ['Essentialର ସବୁ ଜିନିଷ', 'Industry କିମ୍ବା productର ଅଲଗା ପେଜ', 'Blog, FAQ ଓ reviews', 'Careers କିମ୍ବା offers ପେଜ', 'ଚିତ୍ର ଥିବା ସେକ୍ସନ ଓ scroll animation'] },
    enterprise: { best: 'ବଡ଼ ବ୍ରାଣ୍ଡ, ଗ୍ରୁପ ଓ ଅନେକ ଜାଗାରେ ବ୍ୟାପିଥିବା ବ୍ୟବସାୟ', pages: '80+ ପେଜ', days: 'Quotationରେ ସ୍ଥିର ହେବ',
      features: ['Growthର ସବୁ ଜିନିଷ', 'Premium animated ଡିଜାଇନ', 'Case studies ଓ branch locations', 'Job openings ସହିତ careers ପେଜ', 'ଅନେକ ସହରର searchକୁ ଧ୍ୟାନରେ ରଖି ତିଆରି'] }
  },
  kits: {
    h: 'ପ୍ରସ୍ତୁତ Kits',
    lead: 'Plan ଓ ଦରକାରୀ add-ons ଏକାଠି, ଗୋଟିଏ ଫିକ୍ସ ଦାମରେ।',
    incl: 'ଏଥିରେ ସାମିଲ',
    plan: n => `${n} plan`,
    worth: amt => `ଅଲଗା ଅଲଗା ନେଲେ ${amt}`,
    note: 'Kitରେ ମଧ୍ୟ hosting, domain ଓ business email ସାମିଲ ନୁହେଁ। ସବୁ ଦାମ + 18% GST।',
    waKit: (n, amt) => `ନମସ୍କାର THV, ମୁଁ ${n} (${amt} + GST) ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।`,
    items: {
      godigital: 'ପ୍ରଥମ ଥର online ଆସୁଥିବା ଯେକୌଣସି ଦୋକାନ କିମ୍ବା ସେବା',
      shoponline: 'Online ଅର୍ଡର ଓ ପେମେଣ୍ଟ ନେବାକୁ ଚାହୁଁଥିବା ଦୋକାନ',
      clinickit: 'କ୍ଲିନିକ, ଦାନ୍ତ ଡାକ୍ତର, ଫିଜିଓ ଓ ଡାଇଗ୍ନୋଷ୍ଟିକ ସେଣ୍ଟର',
      restokit: 'ରେଷ୍ଟୁରାଣ୍ଟ, କାଫେ, ବେକେରୀ ଓ କ୍ଲାଉଡ କିଚେନ',
      schoolkit: 'ସ୍କୁଲ, କୋଚିଂ କ୍ଲାସ ଓ ଏକାଡେମୀ'
    }
  },
  addons: {
    h: 'Add-ons ଓ ସେଗୁଡ଼ିକର ଦାମ',
    lead: 'ଦରକାର ହେଲେ ହିଁ ନିଅନ୍ତୁ। ସବୁ ଦାମ + 18% GST।',
    groups: { 'Get found': 'Googleରେ ଦେଖାଯାଆନ୍ତୁ', 'Sell and get paid': 'ବିକନ୍ତୁ ଓ ପେମେଣ୍ଟ ନିଅନ୍ତୁ', 'Grow and manage': 'ବ୍ୟବସାୟ ବଢ଼ାନ୍ତୁ ଓ ସମ୍ଭାଳନ୍ତୁ', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'ନିଜେ ବଦଳାନ୍ତୁ (CMS)', 'Content and care': 'Content ଓ ଦେଖାଶୁଣା' },
    units: { 'one-time': 'ଥରେ', 'per year': 'ପ୍ରତି ବର୍ଷ', 'per page': 'ପ୍ରତି ପେଜ' },
    setup: 'setup ଚାର୍ଜ',
    from: amt => `${amt}ରୁ ଆରମ୍ଭ`,
    planBased: (s, b, unit) => `Starter plans ସହିତ ${s}, Business plans ସହିତ ${b}, ${unit}`,
    min: n => `${n} କିମ୍ବା ତା ଉପର plan ସହିତ`,
    items: {
      cms1: ['CMS Edit', 'ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ପେଜରେ text, photos, ଦାମ, offers ଓ ଖୋଲିବା ସମୟ ନିଜ ଫୋନରୁ ନିଜେ ବଦଳାନ୍ତୁ। 1 login, ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନ save ଓ undo ହୋଇପାରିବ।', 'CMS ର ବାର୍ଷିକ ଚାର୍ଜ ଆପଣଙ୍କ login, ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନର backup ଓ updates ପାଇଁ।'],
      cms2: ['CMS Publish', 'CMS Edit ର ସବୁକିଛି, ସହିତ ପ୍ରସ୍ତୁତ layouts ରୁ blog posts, news, gallery albums, FAQs, job openings ଓ offer pages ନିଜେ ଯୋଡନ୍ତୁ। Draft, preview ଓ ପରେ publish। 3 logins।', 'CMS ର ବାର୍ଷିକ ଚାର୍ଜ ଆପଣଙ୍କ login, ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନର backup ଓ updates ପାଇଁ।'],
      cms3: ['CMS Catalogue', 'CMS Publish ର ସବୁକିଛି, ସହିତ categories ଓ filters ସହ ଆପଣଙ୍କ product ବା service catalogue, branches, ଦ୍ୱିତୀୟ ଭାଷା, Excel ରୁ import ଓ publish ପୂର୍ବରୁ approval। Roles ସହ 10 logins।', 'CMS ର ବାର୍ଷିକ ଚାର୍ଜ ଆପଣଙ୍କ login, ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନର backup ଓ updates ପାଇଁ।'],
      pay: ['Payment gateway', 'ଆପଣଙ୍କ websiteରେ UPI, କାର୍ଡ ଓ ନେଟ ବ୍ୟାଙ୍କିଂରେ ପେମେଣ୍ଟ। Gateway ନିଜ ଫି ଅଲଗା ନିଏ ଏବଂ KYC ଦରକାର।'],
      domain: ['Domain ନାମ', 'ଆପଣଙ୍କ ନିଜ .com, .in କିମ୍ବା ଅନ୍ୟ ଠିକଣା, ଆପଣଙ୍କ ନାମରେ କିଣାଯିବ। ନାମ ଖାଲି ମିଳିବା ଉପରେ ନିର୍ଭର; premium ନାମର ଦାମ ଅଧିକ।'],
      host: ['Hosting ଓ SSL', 'ଦ୍ରୁତ ଓ ସୁରକ୍ଷିତ hosting, ତାଲା ଚିହ୍ନ (https) ସହିତ।'],
      email: ['Business email', 'you@yourbrand.com ପରି ଠିକଣା। Setup ଆମେ କରିବୁ; mailboxର ଚାର୍ଜ provider ନିଜ ରେଟରେ ନିଏ।', 'Business email mailboxର ବିଲ email provider ନିଜ ରେଟରେ ଅଲଗା ଦିଏ।'],
      gbp: ['Google Business Profile', 'Google Search ଓ Mapsରେ ଆପଣଙ୍କ listing ତିଆରି କରିବା କିମ୍ବା ଠିକ କରିବା, ଫଟୋ, ସମୟ ଓ କ୍ୟାଟେଗୋରୀ ସହିତ।'],
      wa: ['WhatsApp catalogue', 'WhatsApp Businessରେ 25 ପର୍ଯ୍ୟନ୍ତ products କିମ୍ବା services, ଆପଣଙ୍କ website ସହିତ ଯୋଡ଼ା।'],
      book: ['Online booking', 'Websiteରୁ appointment, ଟେବୁଲ କିମ୍ବା ସର୍ଭିସ slot ବୁକ ହେବ, email ଓ WhatsApp alert ସହିତ।'],
      shop: ['Online shop', '50 ପର୍ଯ୍ୟନ୍ତ products, cart ଓ checkout ସହିତ। ଏଥିପାଇଁ Payment gateway add-on ଦରକାର।'],
      write: ['Content ଲେଖା', 'ଯେଉଁ ପେଜର text ଆପଣ ଲେଖିନାହାନ୍ତି, ତାହା ଆମେ ଲେଖିବୁ।'],
      lang: ['ଦ୍ୱିତୀୟ ଭାଷା', 'ଆପଣଙ୍କ ପେଜର ଓଡ଼ିଆ, ହିନ୍ଦୀ କିମ୍ବା ଅନ୍ୟ ସ୍ଥାନୀୟ ଭାଷାରେ ସଂସ୍କରଣ।'],
      pages: ['Extra ପେଜ', 'Planରେ ଯେତେ ପେଜ ଅଛି, ତାଠାରୁ ଅଧିକ ପେଜ।'],
      seo: ['SEO setup', 'Google ପାଇଁ page titles, descriptions, sitemap, Search Console ଓ ବ୍ୟବସାୟର ତଥ୍ୟ।'],
      crm: ['Leads Sheet କିମ୍ବା CRMକୁ', 'ପ୍ରତ୍ୟେକ enquiry ନିଜେ ନିଜେ Google Sheets କିମ୍ବା ଆପଣଙ୍କ CRMରେ ସେଭ ହେବ।'],
      logo: ['Logo ଓ brand kit', '2ଟି ଡିଜାଇନ ସହିତ ନୂଆ logo, ଏବଂ ଆପଣଙ୍କ ରଙ୍ଗ ଓ fonts।'],
      amc: ['ବାର୍ଷିକ maintenance', 'Updates, backup ଓ ବର୍ଷକୁ 12 ପର୍ଯ୍ୟନ୍ତ ଛୋଟ ବଦଳ।'],
      reviews: ['Reviews booster', 'ଗୋଟିଏ QR କାର୍ଡ ଓ WhatsApp ମେସେଜ, ଯାହା ଖୁସି ଗ୍ରାହକଙ୍କୁ Google review ଦେବାକୁ ଅନୁରୋଧ କରେ, ସାଙ୍ଗରେ websiteରେ reviews ସେକ୍ସନ।'],
      bill: ['GST invoice ଓ payment links', 'ନିଜ ଫୋନରୁ GST invoice ଓ UPI payment link ପଠାନ୍ତୁ। Billing tool ନିଜ ଫି ନେଇପାରେ।', 'Billing ଓ payment tools ନିଜ ଫି ଅଲଗା ନିଅନ୍ତି।'],
      crmlite: ['CRM Lite', 'ପ୍ରତ୍ୟେକ enquiry ଗୋଟିଏ pipelineରେ, stages, follow-up reminder ଓ ଗୋଟିଏ ଟ୍ୟାପରେ WhatsApp ସହିତ। Free କିମ୍ବା କମ ଖର୍ଚ୍ଚର CRMରେ setup।'],
      thvcrm: ['THV CRM', 'ଆମର ନିଜସ୍ୱ CRM: quotes, invoices, ଟିମର roles ଓ reports, ଆପଣଙ୍କ industry ଅନୁସାରେ set up। Essential plan, 10 users ପର୍ଯ୍ୟନ୍ତ, ବାର୍ଷିକ bill।'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business APIରେ auto-reply, order ଓ booking updates, ଏବଂ broadcast lists।', 'Meta ପ୍ରତ୍ୟେକ WhatsApp conversation ପାଇଁ ଅଲଗା ଚାର୍ଜ ନିଏ।'],
      bot: ['24x7 chat assistant', 'ଆପଣଙ୍କ websiteରେ chat assistant, ଯାହା ଆପଣଙ୍କ ନିଜ ତଥ୍ୟରୁ ସାଧାରଣ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଏ ଓ ଦିନରାତି leads ସଂଗ୍ରହ କରେ।', 'Chat assistant ପାଇଁ ପ୍ରତି ମାସ chats ଅନୁସାରେ usage ଚାର୍ଜ ଲାଗେ।'],
      dash: ['Owner dashboard', 'ଗୋଟିଏ ସ୍କ୍ରିନରେ visitors, enquiries, calls, WhatsApp clicks ଓ top pages। Growth ଓ Enterprise ସହିତ free।'],
      app: ['Websiteରୁ Android app', 'ଆପଣଙ୍କ website, Play Storeରେ Android app ଭାବେ, ଆପଣଙ୍କ icon ଓ push notifications ସହିତ।', 'Google Playର one-time USD 25 developer fee ଅଲଗା ଲାଗେ।'],
      appboth: ['Android ଓ iOS app', 'ଆପଣଙ୍କ website, Play Store ଓ App Storeରେ app ଭାବେ, push notifications ସହିତ।', 'Apple ପ୍ରତି ବର୍ଷ USD 99 ଏବଂ Google Play one-time USD 25 developer fee ନିଏ, ଏହା ଅଲଗା ଲାଗେ।'],
      appcustom: ['Custom app', 'Login, orders କିମ୍ବା bookings ଓ admin panel ଥିବା custom Android ଓ iOS app। Scope ଓ ଦାମ quotationରେ ସ୍ଥିର ହେବ।', amt => `Custom app ${amt}ରୁ ଆରମ୍ଭ; ପକ୍କା ଦାମ ଆପଣଙ୍କ quotationରେ ରହିବ।`]
    }
  },
  terms: {
    h: 'ପେମେଣ୍ଟ କେମିତି ହୁଏ',
    items: {
      '70% advance to start, 30% before go-live': 'କାମ ଆରମ୍ଭ ପାଇଁ 70% advance, website live ହେବା ଆଗରୁ ବାକି 30%',
      'The website goes live after full payment': 'ପୂରା ପେମେଣ୍ଟ ପରେ website live ହୁଏ',
      'Prices are fixed and include no hidden charges': 'ଦାମ ଫିକ୍ସ, କୌଣସି ଲୁଚା ଚାର୍ଜ ନାହିଁ',
      'All prices are plus 18% GST': 'ସବୁ ଦାମ ଉପରେ 18% GST ଅଲଗା',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan ଦାମରେ hosting, domain, business email କିମ୍ବା କୌଣସି add-on ସାମିଲ ନୁହେଁ',
      'Work starts when we have your text and photos': 'ଆପଣଙ୍କ text ଓ ଫଟୋ ମିଳିଲେ କାମ ଆରମ୍ଭ ହୁଏ',
      'Changes after go-live are charged separately': 'Website live ହେବା ପରେ ବଦଳର ଚାର୍ଜ ଅଲଗା'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website ବିଷୟରେ ପ୍ରଶ୍ନ',
    items: [
      ['ଅହମଦାବାଦରେ website ତିଆରି କରିବାକୁ କେତେ ଖର୍ଚ୍ଚ ହୁଏ?', (s, e, g, n) => `ଆମ ଦାମ ଫିକ୍ସ ଏବଂ ସବୁ ଗ୍ରାହକଙ୍କ ପାଇଁ ସମାନ, ଅହମଦାବାଦରେ ହେଉ କି ଭାରତର ଯେକୌଣସି ସ୍ଥାନରେ। Starter plans ${s}ରୁ ଆରମ୍ଭ। ତିନୋଟି business ଲେଭେଲ: Essential ${e}, Growth ${g} ଓ Enterprise ${n}। ସବୁ ଦାମ + 18% GST।`],
      ['ତିଆରି ହେବାକୁ କେତେ ସମୟ ଲାଗେ?', (a, b, c) => `Starter plansରେ ${a}ରୁ ${b} working days ଏବଂ Essential ଓ Growthରେ ${c} working days ଲାଗେ, ଆପଣଙ୍କ advance, text ଓ ଫଟୋ ମିଳିବା ଦିନଠାରୁ। Enterpriseର ସମୟ ଆପଣଙ୍କ quotationରେ ସ୍ଥିର ହୁଏ।`],
      ['Domain ଓ hosting ମିଳେ କି?', (d, hs, hb, em) => `ଏଗୁଡ଼ିକର ଦାମ ଅଲଗା, ଯାହାଫଳରେ ଆପଣ କେବଳ ଦରକାରୀ ଜିନିଷ ପାଇଁ ଦେବେ। Domain ବର୍ଷକୁ ${d}ରୁ, ଆପଣଙ୍କ ନାମରେ କିଣାଯାଏ। SSL ସହ hosting Starter plansରେ ବର୍ଷକୁ ${hs} ଏବଂ business plansରେ ବର୍ଷକୁ ${hb}। ଆପଣଙ୍କ ପାଖରେ ଆଗରୁ domain ବା hosting ଥିଲେ, ସେହିଟି ଚାଲିବ। Business email setup ${em}; mailboxର ବିଲ email provider ଦିଅନ୍ତି।`],
      ['ମୁଁ ନିଜେ website ବଦଳାଇପାରିବି କି?', (r1, r2, amc, k, c) => `ହଁ, ଯଦି ଆପଣ ଚାହାଁନ୍ତି। CMS ସହ, ${c} setup ଠାରୁ, ଆପଣ ନିଜ ଫୋନରୁ text, photos, ଦାମ ଓ offers ନିଜେ ବଦଳାଇପାରିବେ। CMS ବିନା ପରିବର୍ତ୍ତନ ଆମ ଟିମ କରେ: website live ହେବା ପୂର୍ବରୁ ଆପଣଙ୍କ plan ରେ ${r1} ରୁ ${r2} rounds ପରିବର୍ତ୍ତନ ଅଛି, ଓ ${amc} ବାର୍ଷିକ ଠାରୁ yearly maintenance ରେ updates, backups ଓ ବର୍ଷରେ ${k} ପର୍ଯ୍ୟନ୍ତ ଛୋଟ ପରିବର୍ତ୍ତନ ମିଳେ।`],
      ['ଫୋନରେ ଠିକ ଚାଲିବ କି?', 'ହଁ। ପ୍ରତ୍ୟେକ website ପ୍ରତ୍ୟେକ ଫୋନରେ ଚାଲେ, call ଓ WhatsApp ବଟନ ସହ। Live ହେବା ପୂର୍ବରୁ ଜଣେ ମଣିଷ ପ୍ରତ୍ୟେକ ପେଜକୁ ଛୋଟ ଫୋନ, ଟାବଲେଟ, ଲାପଟପ ଓ ବଡ ସ୍କ୍ରିନରେ ଯାଞ୍ଚ କରନ୍ତି।'],
      ['Website ମୋ ବ୍ୟବସାୟ ପାଇଁ ତିଆରି ହୁଏ, ନା template?', 'Starter plansରେ ଆମ sample libraryର ଡିଜାଇନକୁ ଆପଣଙ୍କ ରଙ୍ଗ, ଆପଣଙ୍କ text ଓ ଫଟୋ ସହ ସଜାଯାଏ। Essential ଓ ତା ଉପରର plansରେ ଡିଜାଇନ ଆପଣଙ୍କ ବ୍ୟବସାୟ ପାଇଁ ତିଆରି ହୁଏ। ଦୁଇଟିରେ website ହାତରେ ତିଆରି ହୁଏ ଏବଂ ପ୍ରତ୍ୟେକ ପେଜ ଆପଣଙ୍କ ବ୍ୟବସାୟ ବିଷୟରେ।'],
      ['Essential, Growth ଓ Enterprise କଣ?', (e, g, n, s) => `ଏଗୁଡ଼ିକ ତିନୋଟି ଲେଭେଲ, ଯାହାର live sample ଆପଣ ଏହି ପେଜରେ ଖୋଲିପାରିବେ, ସାଧାରଣରୁ premium ପର୍ଯ୍ୟନ୍ତ: Essential ${e}, Growth ${g} ଓ Enterprise ${n}, ପ୍ରତ୍ୟେକ + 18% GST। ${s}ରୁ ଆରମ୍ଭ Starter plansରେ Essential ଡିଜାଇନ କମ ପେଜ ସହ ଆସେ।`],
      ['ଆପଣ ଆମ website କେଉଁଥିରେ ତିଆରି କରନ୍ତି?', 'ଆମେ ପ୍ରତ୍ୟେକ website standard HTML, CSS ଓ JavaScript ରେ ତିଆରି କରୁ, ଯେଉଁ ଭାଷା ପ୍ରତ୍ୟେକ browser ଆଗରୁ ବୁଝେ। କୌଣସି page builder ନାହିଁ, ପ୍ରସ୍ତୁତ WordPress theme ନାହିଁ ଓ plugin ନାହିଁ। ତେଣୁ website ଫୋନରେ ଶୀଘ୍ର ଚାଲେ, ସୁରକ୍ଷିତ ରଖିବା ସହଜ ଓ builder ର monthly fee ନାହିଁ।'],
      ['website ଆମର ହେବ କି, ଓ ପରେ ଅନ୍ୟ developer କାମ କରିପାରିବେ କି?', 'ହଁ। Domain ଆପଣଙ୍କ ନାମରେ କିଣାଯାଏ, ଓ ଆପଣଙ୍କ text, photos ଓ logo ଆପଣଙ୍କର। Website standard code, କୌଣସି builder କିମ୍ବା ଆମ ସହ ବନ୍ଧା ନୁହେଁ, ତେଣୁ ଆପଣ ଏହାକୁ ଅନ୍ୟତ୍ର ନେଇପାରିବେ କିମ୍ବା ପରେ ଅନ୍ୟ developer ଙ୍କ ଦ୍ୱାରା କାମ କରାଇପାରିବେ।'],
      ['ମୋ website ସୁରକ୍ଷିତ କି?', 'ପ୍ରତ୍ୟେକ ପେଜରେ ତାଲା ଚିହ୍ନ (https) ଥାଏ। Update କରିବାକୁ plugin ନଥିବାରୁ ଭାଙ୍ଗିବା କିମ୍ବା ଆକ୍ରମଣର ସମ୍ଭାବନା ବହୁତ କମ୍। Website ଶୀଘ୍ର ଓ ସୁରକ୍ଷିତ hosting ରେ ଚାଲେ, ଓ yearly maintenance ରେ ନିୟମିତ updates ଓ backups ମିଳେ।'],
      ['Google ଓ AI assistants ମୋ website ଖୋଜିପାଇବେ କି?', 'Starter Plus ଠାରୁ ପ୍ରତ୍ୟେକ plan ରେ Google search setup ଅଛି, ଓ business plans ରେ search ପାଇଁ ପ୍ରସ୍ତୁତ page titles ଓ sitemap ମଧ୍ୟ। ଆପଣଙ୍କ ବ୍ୟବସାୟର ତଥ୍ୟ ଏପରି ଲେଖାଯାଏ ଯେ Google ଓ AI assistants ସ୍ପଷ୍ଟ ପଢିପାରିବେ। Ranking ର ପ୍ରତିଶ୍ରୁତି କେହି ସଚ୍ଚୋଟ ଭାବେ ଦେଇପାରିବେ ନାହିଁ, ଆମେ କେବେ ଦେଉନାହୁଁ।'],
      ['ଆପଣ login, dashboard କିମ୍ବା CRM ତିଆରି କରିପାରିବେ କି?', 'ହଁ। Customer login, dashboard ଓ THV CRM ଭଳି web apps ପାଇଁ ଆମେ React ଓ Next.js ବ୍ୟବହାର କରୁ, ଯାହା ଶୀଘ୍ର ଓ modern web apps ପାଇଁ ବହୁଳ ଭାବେ ବ୍ୟବହୃତ tools। THV CRM ଆପଣଙ୍କ data ଭାରତର servers ରେ ରଖେ।'],
      ['ଆପଣ ଭାରତ ବାହାରର clients ସହ କାମ କରନ୍ତି କି?', 'ହଁ। ଭାରତ ବାହାରର clients ପାଇଁ ଦାମ US dollars ରେ ଦେଖାଯାଏ, ଏବଂ ଯାହା କିଛି renew ହୁଏ ତାହାର ବିଲ୍ ବର୍ଷକୁ ଥରେ ହୁଏ। ଦାମ ସ୍ଥିର ଏବଂ ପ୍ରତ୍ୟେକ international client ପାଇଁ ସମାନ। କାମ online ରେ ହୁଏ, ଏବଂ calls ଆପଣଙ୍କ time zone ଅନୁସାରେ ସ୍ଥିର କରାଯାଏ।'],
      ['ଭାରତ ବାହାରର clients ଙ୍କଠାରୁ GST ନିଆଯାଏ କି?', 'ଭାରତରୁ ଭାରତ ବାହାରର client ଙ୍କୁ ଦିଆଯାଉଥିବା ସେବା Indian GST law ଅନୁସାରେ export, ଏବଂ law ର ସର୍ତ୍ତ ପୂରଣ ହେଲେ zero-rated, ଯେଉଁଥିରେ bank କିମ୍ବା approved payment service ମାଧ୍ୟମରେ foreign currency ରେ payment ଅନ୍ତର୍ଭୁକ୍ତ। ସର୍ତ୍ତ ପୂରଣ ନ ହେଲେ, ଯେପରି Indian account ରୁ ଟଙ୍କାରେ payment କିମ୍ବା ଭାରତର billing address, 18% GST ଯୋଗ ହୁଏ। ଆପଣଙ୍କ ଦେଶର ଟିକସ, ଯେପରି VAT କିମ୍ବା local GST, ଆପଣ ନିଜେ ଦେଖନ୍ତି। ଶେଷ ଟିକସ ଆପଣଙ୍କ proposal ଓ invoice ରେ ଦେଖାଯାଏ।'],
      ['ଭାରତର clients ଙ୍କ ପାଇଁ GST କିପରି ଲାଗେ?', 'ପ୍ରତ୍ୟେକ ଦାମ + 18% GST: Gujarat ଭିତରର clients ଙ୍କ ପାଇଁ 9% CGST ଓ 9% SGST, ଅନ୍ୟ ରାଜ୍ୟର clients ଙ୍କ ପାଇଁ 18% IGST। ଏହା ପ୍ରତ୍ୟେକ proposal ଓ GST invoice ରେ ଦେଖାଯାଏ।'],
      ['ଭାରତ ବାହାରର clients କିପରି payment କରନ୍ତି?', 'International bank transfer ରେ, କିମ୍ବା proposal ସହ ପଠାଯାଇଥିବା international payment option ରେ। Payment US dollars ରେ ହୁଏ, ଏବଂ ଯାହା କିଛି renew ହୁଏ ତାହାର ବିଲ୍ ବର୍ଷକୁ ଥରେ ହୁଏ।']
    ]
  },
  cta: {
    h: 'ଆପଣଙ୍କ website ବିଷୟରେ କଥା ହୁଅନ୍ତୁ',
    p: 'WhatsAppରେ ମେସେଜ କରନ୍ତୁ, ଆମ ଟିମ English, ହିନ୍ଦୀ କିମ୍ବା ଗୁଜରାଟୀରେ ଉତ୍ତର ଦିଏ। ପୂରା ହିସାବ ଦରକାର ହେଲେ detailed quote form ଭରନ୍ତୁ, ସେଥିରେ plan ଓ add-ons ବାଛିଲେ GST ସହିତ total ଦେଖାଯାଏ।',
    wa: 'WhatsAppରେ କଥା ହୁଅନ୍ତୁ',
    quote: 'Detailed quote ନିଅନ୍ତୁ',
    quoteNote: 'Quote form Englishରେ ଅଛି।'
  },
  foot: 'Privacy, Terms ଓ Disclaimer ପେଜ Englishରେ ଅଛି।'
};
