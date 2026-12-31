// Kannada strings for kn/index.html. Prices always come from data.js; only words live here.
// Keep it simple, everyday Kannada a shop owner uses. Brand and plan names stay in Latin script.
module.exports = {
  code: 'kn',
  // ₹ / $ switch and the short tax line for clients outside India (src/usd.js). The full tax note box stays in English.
  usd: { prices: 'ಬೆಲೆ', inr: 'ಭಾರತೀಯ ರೂಪಾಯಿ', usd: 'ಅಮೆರಿಕನ್ ಡಾಲರ್', show: 'ಬೆಲೆ ತೋರಿಸಿ', note: 'Export ಗೆ Indian GST ನಿಯಮಗಳು ಅನ್ವಯಿಸುತ್ತವೆ. ಟ್ಯಾಕ್ಸ್ ನೋಟ್ ನೋಡಿ.', link: 'ಟ್ಯಾಕ್ಸ್ ನೋಟ್', noteReady: 'ಭಾರತದ ಹೊರಗಿನ clients ಗೆ Indian GST ಇಲ್ಲ (LUT ಅಡಿಯಲ್ಲಿ export).', boxH: 'ಟ್ಯಾಕ್ಸ್ ನೋಟ್', boxSum: 'ಭಾರತದ ಹೊರಗಿನ clients: ಟ್ಯಾಕ್ಸ್', line: 'ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ, ಟ್ಯಾಕ್ಸ್ ಸಲಹೆ ಅಲ್ಲ.', oneTime: 'ಒಂದು ಬಾರಿಯ ಬೆಲೆ.' },
  name: 'ಕನ್ನಡ',
  title: 'Sample websites ಮತ್ತು ಬೆಲೆಗಳು · The Harsmit Ventures',
  desc: n => `${n} ಬಗೆಯ ಬಿಸಿನೆಸ್‌ಗಳ sample websites ನೋಡಿ. ಫಿಕ್ಸ್ ಬೆಲೆ, ₹4,999 + GST ಇಂದ. Domain, hosting ಮುಂತಾದ add-ons ಬೆಲೆಗಳೂ ಸ್ಪಷ್ಟವಾಗಿವೆ.`,
  langLabel: 'ಭಾಷೆ',
  nav: [['#samples', 'Samples'], ['#prices', 'ಬೆಲೆ'], ['#addons', 'Add-ons'], ['#terms', 'ಪೇಮೆಂಟ್'], ['index.html#quote', 'Quote ಪಡೆಯಿರಿ']],
  talk: 'ಮಾತನಾಡಿ',
  waTalk: 'ನಮಸ್ಕಾರ THV, ನನ್ನ ಬಿಸಿನೆಸ್‌ನ website ಬಗ್ಗೆ ಮಾತನಾಡಬೇಕು.',
  waMain: 'ನಮಸ್ಕಾರ THV, ನಿಮ್ಮ ಕನ್ನಡ ಪೇಜ್ ನೋಡಿದೆ. ನನ್ನ ಬಿಸಿನೆಸ್‌ಗೆ ಒಂದು website ಬೇಕು.',

  hero: {
    kick: (n, from) => `${n} ಬಗೆಯ ಬಿಸಿನೆಸ್ · 3 ಡಿಸೈನ್ ಸ್ಟೈಲ್ · ${from} ಇಂದ`,
    h1: 'ನಿಮ್ಮ ಬಿಸಿನೆಸ್‌ಗಾಗಿ ಮಾಡಿದ website. Generate ಮಾಡಿದ್ದಲ್ಲ.',
    line: 'ನಿಮ್ಮ ಮಾತುಗಳು, ನಿಮ್ಮ ಫೋಟೋಗಳು, ನಿಮ್ಮ ಬಿಸಿನೆಸ್. ಮನುಷ್ಯರೇ ಬರೆಯುತ್ತಾರೆ, ಡಿಸೈನ್ ಮಾಡುತ್ತಾರೆ ಮತ್ತು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.',
    p: from => `THV ಭಾರತದಾದ್ಯಂತ ಸಣ್ಣ ಮತ್ತು ಬೆಳೆಯುತ್ತಿರುವ ಬಿಸಿನೆಸ್‌ಗಳಿಗೆ website ಮಾಡುತ್ತದೆ, ಅಂಗಡಿ ಮತ್ತು ಕ್ಲಿನಿಕ್‌ಗಳಿಂದ ಶಾಲೆ ಮತ್ತು ಫ್ಯಾಕ್ಟರಿಗಳವರೆಗೆ. ಫಿಕ್ಸ್ ಬೆಲೆಗಳು, ${from} + GST ಇಂದ. ನಿಮ್ಮ ಬಿಸಿನೆಸ್ ಆರಿಸಿ live sample ತೆರೆಯಿರಿ.`,
    prices: 'ಬೆಲೆಗಳನ್ನು ನೋಡಿ'
  },
  pick: {
    h: 'ನಿಮ್ಮ ಬಿಸಿನೆಸ್‌ನ sample ಆರಿಸಿ',
    cat: 'ಕ್ಯಾಟಗರಿ', all: 'ಎಲ್ಲಾ ಕ್ಯಾಟಗರಿ', ind: 'ನಿಮ್ಮ ಬಿಸಿನೆಸ್', lvl: 'ಲೆವೆಲ್',
    go: 'Sample website ತೆರೆಯಿರಿ',
    note: 'Sample websites English ನಲ್ಲಿವೆ. ನಿಮ್ಮ ಸ್ವಂತ website ಅನ್ನು ಕನ್ನಡ, English ಅಥವಾ ಎರಡೂ ಭಾಷೆಗಳಲ್ಲಿ ಮಾಡಬಹುದು.'
  },
  groups: {
    'Online shops': 'ಆನ್‌ಲೈನ್ ಅಂಗಡಿಗಳು',
    'Retail': 'ಅಂಗಡಿಗಳು ಮತ್ತು ಶೋರೂಮ್', 'Healthcare': 'ಹೆಲ್ತ್‌ಕೇರ್ ಮತ್ತು ಕ್ಲಿನಿಕ್', 'Food & Hospitality': 'ಊಟ, ಹೋಟೆಲ್ ಮತ್ತು ಕೆಫೆ',
    'Property': 'ಪ್ರಾಪರ್ಟಿ ಮತ್ತು ಕನ್ಸ್ಟ್ರಕ್ಷನ್', 'Professional': 'ಪ್ರೊಫೆಷನಲ್ ಸರ್ವೀಸ್', 'Education': 'ಓದು ಮತ್ತು ಟ್ರೇನಿಂಗ್',
    'Lifestyle': 'ಲೈಫ್‌ಸ್ಟೈಲ್ ಮತ್ತು ಫಿಟ್ನೆಸ್', 'Industry & B2B': 'ಫ್ಯಾಕ್ಟರಿ ಮತ್ತು B2B', 'Services': 'ಸರ್ವೀಸ್‌ಗಳು',
    'Technology & Startups': 'ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಸ್ಟಾರ್ಟ್‌ಅಪ್',
    'Creators & Personal Brands': 'ಕ್ರಿಯೇಟರ್ ಮತ್ತು ಪರ್ಸನಲ್ ಬ್ರ್ಯಾಂಡ್',
    'Media & Entertainment': 'ಮೀಡಿಯಾ ಮತ್ತು ಮನರಂಜನೆ',
    'Travel & Tourism': 'ಪ್ರವಾಸ ಮತ್ತು ಪ್ರವಾಸೋದ್ಯಮ',
    'Agriculture': 'ಕೃಷಿ',
    'Automotive': 'ವಾಹನಗಳು ಮತ್ತು ಆಟೋಮೊಬೈಲ್',
    'Events & Communities': 'ಈವೆಂಟ್ಸ್ ಮತ್ತು ಸಮುದಾಯಗಳು'
  },
  // Short everyday word shown after the English industry name, only where it helps.
  gloss: {
    shopsarees: 'ಸೀರೆ, ಆನ್‌ಲೈನ್', shopspices: 'ಮಸಾಲೆ, ಆನ್‌ಲೈನ್', shophandicraft: 'ಕರಕುಶಲ, ಆನ್‌ಲೈನ್', shopkids: 'ಮಕ್ಕಳ ವಸ್ತುಗಳು, ಆನ್‌ಲೈನ್',
    appliances: 'AC, RO ಅಂಗಡಿ', electronics: 'ಮೊಬೈಲ್ ಅಂಗಡಿ', grocery: 'ದಿನಸಿ ಅಂಗಡಿ', fashion: 'ಬಟ್ಟೆ ಅಂಗಡಿ', jewellery: 'ಚಿನ್ನದ ಅಂಗಡಿ',
    furniture: 'ಫರ್ನಿಚರ್', optical: 'ಕನ್ನಡಕದ ಅಂಗಡಿ', pharmacy: 'ಮೆಡಿಕಲ್ ಸ್ಟೋರ್', hardware: 'ಹಾರ್ಡ್‌ವೇರ್', bakery: 'ಸ್ವೀಟ್ಸ್ ಮತ್ತು ಬೇಕರಿ',
    autodealer: 'ಕಾರ್, ಬೈಕ್ ಶೋರೂಮ್', buildmat: 'ಟೈಲ್ಸ್, ಪ್ಲೈವುಡ್', autoparts: 'ಆಟೋ ಪಾರ್ಟ್ಸ್, ಟೈರ್', gifts: 'ಆಟಿಕೆ, ಸ್ಟೇಷನರಿ',
    clinic: 'ಡಾಕ್ಟರ್ ಕ್ಲಿನಿಕ್', dental: 'ಹಲ್ಲಿನ ಕ್ಲಿನಿಕ್', diagnostics: 'ಲ್ಯಾಬ್', hospital: 'ಆಸ್ಪತ್ರೆ', physio: 'ಫಿಸಿಯೋ',
    petcare: 'ಪಶು ಕ್ಲಿನಿಕ್', ayurveda: 'ಆಯುರ್ವೇದ', ivf: 'IVF, ಹೆರಿಗೆ ಆಸ್ಪತ್ರೆ', eyehospital: 'ಕಣ್ಣಿನ ಆಸ್ಪತ್ರೆ', skinclinic: 'ಸ್ಕಿನ್, ಹೇರ್',
    homecare: 'ಹೋಮ್ ನರ್ಸಿಂಗ್', restaurant: 'ಹೋಟೆಲ್, ರೆಸ್ಟೋರೆಂಟ್', hotel: 'ಲಾಡ್ಜ್, ಕಲ್ಯಾಣ ಮಂಟಪ', catering: 'ಕೇಟರಿಂಗ್', cloudkitchen: 'ಟಿಫಿನ್ ಸರ್ವೀಸ್',
    homeservices: 'ಪ್ಲಂಬರ್, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್', florist: 'ಹೂವಿನ ಅಂಗಡಿ', homeopathy: 'ಹೋಮಿಯೋಪತಿ', dietician: 'ಡಯಟೀಷಿಯನ್',
    resort: 'ರೆಸಾರ್ಟ್, ಹೋಮ್‌ಸ್ಟೇ', realestate: 'ಬಿಲ್ಡರ್', interiors: 'ಇಂಟೀರಿಯರ್', construction: 'ಕಾಂಟ್ರಾಕ್ಟರ್', architect: 'ಆರ್ಕಿಟೆಕ್ಟ್',
    pg: 'ಹಾಸ್ಟೆಲ್, PG', ca: 'CA, ಟ್ಯಾಕ್ಸ್', legal: 'ವಕೀಲರು', insurance: 'ವಿಮೆ', loans: 'ಸಾಲ', recruitment: 'ಉದ್ಯೋಗ, HR',
    coaching: 'ಕೋಚಿಂಗ್ ಕ್ಲಾಸ್', school: 'ಶಾಲೆ', college: 'ಕಾಲೇಜು', studyabroad: 'ವಿದೇಶದಲ್ಲಿ ಓದು', academy: 'ಸಂಗೀತ, ಡ್ಯಾನ್ಸ್', driving: 'ಡ್ರೈವಿಂಗ್ ಸ್ಕೂಲ್',
    salon: 'ಸಲೂನ್, ಪಾರ್ಲರ್', gym: 'ಜಿಮ್', photography: 'ಫೋಟೋ ಸ್ಟುಡಿಯೋ', yoga: 'ಯೋಗ', textile: 'ಬಟ್ಟೆ ಉದ್ಯಮ', solar: 'ಸೋಲಾರ್',
    gems: 'ವಜ್ರ', security: 'ಸೆಕ್ಯೂರಿಟಿ ಗಾರ್ಡ್', logistics: 'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟ್', packers: 'ಪ್ಯಾಕರ್ಸ್ ಮೂವರ್ಸ್', cleaning: 'ಕ್ಲೀನಿಂಗ್',
    pestcontrol: 'ಪೆಸ್ಟ್ ಕಂಟ್ರೋಲ್', travel: 'ಟ್ರಾವೆಲ್ ಏಜೆನ್ಸಿ', auto: 'ಗ್ಯಾರೇಜ್', events: 'ಮದುವೆ, ಇವೆಂಟ್', ngo: 'NGO, ಟ್ರಸ್ಟ್', temple: 'ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟ್',
    laundry: 'ಲಾಂಡ್ರಿ, ಡ್ರೈ ಕ್ಲೀನ್', cctv: 'CCTV', courier: 'ಕೊರಿಯರ್', printing: 'ಪ್ರಿಂಟಿಂಗ್', pumps: 'ಪಂಪ್, ಬೋರ್‌ವೆಲ್', lifts: 'ಲಿಫ್ಟ್',
    turf: 'ಟರ್ಫ್, ಬಾಕ್ಸ್ ಕ್ರಿಕೆಟ್', library: 'ಲೈಬ್ರರಿ, ಸ್ಟಡಿ ರೂಮ್', bridal: 'ಮದುವೆ ಮೇಕಪ್, ಮೆಹಂದಿ', taxi: 'ಟ್ಯಾಕ್ಸಿ, ಬಾಡಿಗೆ ಕಾರು',
    ceramics: 'ಟೈಲ್ಸ್, ಸ್ಯಾನಿಟರಿವೇರ್', dyes: 'ಡೈ, ಕೆಮಿಕಲ್', cnc: 'CNC ಜಾಬ್ ವರ್ಕ್', brass: 'ಹಿತ್ತಾಳೆ ಪಾರ್ಟ್ಸ್', glass: 'ಗಾಜು, ಅಲ್ಯೂಮಿನಿಯಂ ಕಿಟಕಿ'
  },
  // Made for your business, not generated. Say only what is true of the result and the people.
  made: {
    kick: 'ನಮ್ಮಿಂದ ನಿಮಗೆ ಎಂದಿಗೂ ಸಿಗದವು: ಅರ್ಥವಿಲ್ಲದ text, ನಕಲಿ ಫೋಟೋಗಳು ಅಥವಾ chatbot',
    h: 'ನಿಮಗೆ ಏನು ಸಿಗುತ್ತದೆ',
    items: [
      ['ಅರ್ಥವಿಲ್ಲದ text ಇಲ್ಲ', 'ಪ್ರತಿ ಸಾಲೂ ನಿಮ್ಮ ಬಿಸಿನೆಸ್, ನಿಮ್ಮ ಸರ್ವಿಸ್ ಮತ್ತು ನಿಮ್ಮ ಊರಿನ ಬಗ್ಗೆ.'],
      ['ನಕಲಿ ಫೋಟೋಗಳಿಲ್ಲ', 'ನಿಮ್ಮದೇ ಫೋಟೋಗಳು ಅಥವಾ ನಿಜವಾದ licensed ಫೋಟೋಗಳು. AI ಮಾಡಿದ ಮುಖಗಳು ಅಥವಾ ಪ್ರಾಡಕ್ಟ್‌ಗಳು ಎಂದಿಗೂ ಇಲ್ಲ.'],
      ['ಕೈಯಿಂದ ಮಾಡಿದ್ದು', 'Drag-and-drop template ಅಲ್ಲ, ಹಾಗಾಗಿ ವೇಗವಾಗಿ ಮತ್ತು ಸ್ವಚ್ಛವಾಗಿ ಇರುತ್ತದೆ.'],
      ['ಒಬ್ಬ ವ್ಯಕ್ತಿ ಪರಿಶೀಲಿಸುತ್ತಾರೆ', 'ಸಣ್ಣ ಫೋನ್‌ನಿಂದ TV ವರೆಗೆ, ಪ್ರತಿ ಸ್ಕ್ರೀನ್‌ನಲ್ಲೂ, live ಆಗುವ ಮೊದಲು.'],
      ['ನೀವು ಕರೆ ಮಾಡಬಹುದಾದ ನಿಜವಾದ ಟೀಮ್', 'ನೀವು THV ಜೊತೆ ಮಾತನಾಡುತ್ತೀರಿ, chatbot ಜೊತೆ ಅಲ್ಲ.']
    ],
    stepsH: 'ನಿಮ್ಮ website ಅನ್ನು ನಾವು ಹೇಗೆ ಮಾಡುತ್ತೇವೆ',
    steps: [
      ['ನಿಮ್ಮ ಬಿಸಿನೆಸ್ ಬಗ್ಗೆ ಕೇಳುತ್ತೇವೆ', 'ನಿಮ್ಮ ಸರ್ವಿಸ್, ಗ್ರಾಹಕರು, ಬೆಲೆಗಳು ಮತ್ತು ಊರಿನ ಬಗ್ಗೆ ಒಂದು ಕರೆ.'],
      ['ನಿಮ್ಮ ಮಾತುಗಳನ್ನು ಬರೆಯುತ್ತೇವೆ', 'ನೀವು ಹೇಳಿದ್ದರಿಂದ ಸ್ಪಷ್ಟ, ಸರಳ text, ನಿಮ್ಮ ಜೊತೆ ಪರಿಶೀಲಿಸಿ.'],
      ['ಡಿಸೈನ್ ಮಾಡಿ ತಯಾರಿಸುತ್ತೇವೆ', 'ಕೈಯಿಂದ, ನಿಮ್ಮ ಫೋಟೋಗಳು, ಬಣ್ಣಗಳು ಮತ್ತು ಬ್ರ್ಯಾಂಡ್‌ಗೆ ತಕ್ಕಂತೆ.'],
      ['ಪ್ರತಿ ಸ್ಕ್ರೀನ್‌ನಲ್ಲೂ ಪರಿಶೀಲಿಸುತ್ತೇವೆ', 'ಸಣ್ಣ ಫೋನ್, ಟ್ಯಾಬ್ಲೆಟ್, ಲ್ಯಾಪ್‌ಟಾಪ್ ಮತ್ತು ದೊಡ್ಡ TV, ಒಂದೊಂದಾಗಿ.'],
      ['Live ಆಗುವ ಮೊದಲು ನೀವು ಒಪ್ಪಿಗೆ ನೀಡುತ್ತೀರಿ', 'ಮೊದಲು ನೀವು ಪೂರ್ತಿ website ನೋಡಿ ಬದಲಾವಣೆಗಳನ್ನು ಹೇಳುತ್ತೀರಿ.']
    ],
    dairy: 'ಡೈರಿ, ಹಾಲು', oilmill: 'ಎಣ್ಣೆ ಗಾಣ', flourmill: 'ಹಿಟ್ಟು, ಅಕ್ಕಿ, ಬೇಳೆ ಗಿರಣಿ', masala: 'ಮಸಾಲೆ',
    fasteners: 'ನಟ್ ಬೋಲ್ಟ್', valves: 'ವಾಲ್ವ್, ಪೈಪ್ ಫಿಟ್ಟಿಂಗ್', panels: 'ಎಲೆಕ್ಟ್ರಿಕ್ ಪ್ಯಾನೆಲ್', peb: 'ಸ್ಟೀಲ್ ಶೆಡ್, ಗೋದಾಮು'
  },
  sampleBox: {
    kick: 'ಹೊಸದು',
    h: 'ಹಿಂದಿ sample website ನೋಡಿ',
    p: 'DailyBasket Supermart, ಒಂದು ಕಾಲ್ಪನಿಕ ದಿನಸಿ ಅಂಗಡಿಯ sample website, ಪೂರ್ತಿ ಹಿಂದಿಯಲ್ಲಿ. ಗ್ರಾಹಕರಿಗೆ ಅವರ ಭಾಷೆಯಲ್ಲೇ website ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂದು ನೋಡಿ. ಕನ್ನಡದಲ್ಲೂ ಇದೇ ತರಹದ website ಮಾಡಬಹುದು.',
    btn: 'ಹಿಂದಿ sample website ನೋಡಿ'
  },
  levels: {
    h: '3 ಲೆವೆಲ್, ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ',
    lead: 'ಪ್ರತಿ ಬಿಸಿನೆಸ್‌ಗೆ ಮೂರು sample websites ಇವೆ. ಬಿಸಿನೆಸ್ ದೊಡ್ಡದಾದಷ್ಟು ಹೆಚ್ಚು ಪೇಜ್ ಮತ್ತು ಫೀಚರ್‌ಗಳು.',
    from: ' ಇಂದ',
    starterNote: from => `Starter plans (${from} ಇಂದ) ನಲ್ಲಿ ಇದೇ ಡಿಸೈನ್ ಕಡಿಮೆ ಪೇಜ್‌ಗಳೊಂದಿಗೆ ಸಿಗುತ್ತದೆ.`,
    open: 'ಈ ಲೆವೆಲ್ ತೆರೆಯಿರಿ',
    items: {
      basic: { pages: '20 ಪೇಜ್ ವರೆಗೆ', blurb: 'ಸರಳ, ವೇಗವಾದ website, ಗ್ರಾಹಕರು ನಿಮ್ಮನ್ನು ಹುಡುಕಿ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಲು.',
        features: ['ಸರಳ ಮತ್ತು ಸ್ವಚ್ಛ ಡಿಸೈನ್', 'Enquiry form ಮತ್ತು WhatsApp ಬಟನ್', 'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಕಾಲ್ ಮತ್ತು Google Maps', 'Google setup ಮತ್ತು analytics', 'ಎಲ್ಲಾ ಫೋನ್‌ಗಳಲ್ಲೂ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ'] },
      mid: { pages: '50 ಪೇಜ್ ವರೆಗೆ', blurb: 'ಹೆಚ್ಚು ಪೇಜ್, animation ಮತ್ತು ನಂಬಿಕೆ ಹೆಚ್ಚಿಸುವ ಸೆಕ್ಷನ್‌ಗಳಿರುವ ದೊಡ್ಡ website.',
        features: ['Essential ನ ಎಲ್ಲವೂ', 'Scroll animation ಮತ್ತು ಚಿತ್ರಗಳಿರುವ ಸೆಕ್ಷನ್‌ಗಳು', 'Industry ಅಥವಾ product ಗೆ ಬೇರೆ ಪೇಜ್', 'FAQ, blog ಮತ್ತು reviews ಸೆಕ್ಷನ್', 'Careers ಅಥವಾ offers ಪೇಜ್'] },
      enterprise: { pages: '80+ ಪೇಜ್', blurb: 'Premium website, ನಿಮ್ಮ ಬಿಸಿನೆಸ್ ಅನ್ನು ಮಾರುಕಟ್ಟೆಯ ದೊಡ್ಡ ಹೆಸರುಗಳ ತರಹ ತೋರಿಸುತ್ತದೆ.',
        features: ['Growth ನ ಎಲ್ಲವೂ', 'Premium animated ಡಿಸೈನ್', 'Case studies ಮತ್ತು branch locations', 'Job openings ಜೊತೆ careers ಪೇಜ್', 'ಹಲವು ಏರಿಯಾಗಳ search ಗಮನದಲ್ಲಿಟ್ಟು ಮಾಡಲಾಗಿದೆ'] }
    }
  },
  pricing: {
    h: 'ನೇರ ಮತ್ತು ಫಿಕ್ಸ್ ಬೆಲೆಗಳು',
    lead: 'ಕಾಣುವ ಬೆಲೆಯನ್ನೇ ಕೊಡಬೇಕು. ಯಾವುದೇ ಗುಪ್ತ ಚಾರ್ಜ್ ಇಲ್ಲ, ಚೌಕಾಸಿ ಇಲ್ಲ: ಎಲ್ಲಾ ಗ್ರಾಹಕರಿಗೂ ಒಂದೇ ಬೆಲೆ. Add-ons ತೆಗೆದುಕೊಳ್ಳುವುದು ನಿಮ್ಮ ಇಷ್ಟ.',
    exclB: 'Plan ಬೆಲೆಯಲ್ಲಿ ಡಿಸೈನ್ ಮತ್ತು website ಮಾಡುವುದು ಮಾತ್ರ ಸೇರಿದೆ.',
    excl: 'Hosting, domain, business email, payment gateway ಮತ್ತು ಬೇರೆ add-ons ಸೇರಿಲ್ಲ, ಅವುಗಳಿಗೆ ಬೇರೆ ಚಾರ್ಜ್ ಇದೆ. ಕೆಳಗೆ ನೋಡಿ.',
    smallH: 'ಸಣ್ಣ ಬಿಸಿನೆಸ್ plans', smallP: 'ಕೆಫೆ, ಹೋಟೆಲ್, ಸಲೂನ್, ಅಂಗಡಿಗಳು ಮತ್ತು ಲೋಕಲ್ ಸರ್ವೀಸ್‌ಗಳಿಗೆ, ಹಲವರು ಮೊದಲ ಬಾರಿ online ಬರುತ್ತಿರುವವರು.',
    bigH: 'Business plans', bigP: 'ನೆಲೆಯೂರಿದ ಬಿಸಿನೆಸ್, ಫ್ಯಾಕ್ಟರಿ, ಆಸ್ಪತ್ರೆ, ಶಾಲೆ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್‌ಗಳಿಗೆ, ಹೆಚ್ಚು ಪೇಜ್ ಮತ್ತು ವಿಶೇಷ ಡಿಸೈನ್ ಬೇಕಾದವರಿಗೆ.',
    withGst: amt => `18% GST ಸೇರಿ ${amt}`,
    planExcl: 'ಇದರಲ್ಲಿ hosting, domain, business email ಅಥವಾ ಬೇರೆ add-ons ಸೇರಿಲ್ಲ.',
    ask: 'WhatsApp ನಲ್ಲಿ ಕೇಳಿ',
    waPlan: (n, amt) => `ನಮಸ್ಕಾರ THV, ${n} plan (${amt} + GST) ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.`
  },
  plans: {
    starter: { best: 'ಕೆಫೆ, ಸಲೂನ್, ಟಿಫಿನ್ ಸರ್ವೀಸ್, ಟ್ಯೂಷನ್ ಮತ್ತು ಸಣ್ಣ ಅಂಗಡಿಗಳು', pages: '6 ಪೇಜ್ ವರೆಗೆ', days: '7 ಕೆಲಸದ ದಿನಗಳು',
      features: ['ನಮ್ಮ sample library ಯ ಡಿಸೈನ್, ನಿಮ್ಮ ಬಣ್ಣಗಳಲ್ಲಿ', 'ಎಲ್ಲಾ ಫೋನ್‌ಗಳಲ್ಲೂ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ', 'WhatsApp, ಕಾಲ್ ಮತ್ತು enquiry ಬಟನ್', 'Google Maps ಮತ್ತು ಅಂಗಡಿ ತೆರೆಯುವ ಸಮಯ', 'ನೀವು text ಮತ್ತು ಫೋಟೋ ಕಳಿಸಿ, ನಾವು ಹಾಕುತ್ತೇವೆ', 'ಬದಲಾವಣೆಯ 1 ರೌಂಡ್'] },
    starterplus: { tag: 'ಶಿಫಾರಸು ಮಾಡಿದ್ದು', best: 'ಹೋಟೆಲ್, ಕ್ಲಿನಿಕ್, ಬೊಟಿಕ್ ಮತ್ತು ಲೋಕಲ್ ಸರ್ವೀಸ್‌ಗಳು', pages: '8 ಪೇಜ್ ವರೆಗೆ', days: '7 ಕೆಲಸದ ದಿನಗಳು',
      features: ['Starter ನ ಎಲ್ಲವೂ', '3 ರಲ್ಲಿ ಯಾವುದೇ ಒಂದು ಡಿಸೈನ್ ಸ್ಟೈಲ್', 'ಮೆನು, ರೇಟ್ ಲಿಸ್ಟ್ ಅಥವಾ ಗ್ಯಾಲರಿ ಪೇಜ್', 'ಹೋಮ್ ಪೇಜ್ text ನಾವೇ ಬರೆಯುತ್ತೇವೆ', 'Google search ನ ಬೇಸಿಕ್ setup', 'ಬದಲಾವಣೆಯ 2 ರೌಂಡ್'] },
    starterpro: { best: 'ಹೆಚ್ಚು ಸರ್ವೀಸ್ ಅಥವಾ 2 ಬ್ರಾಂಚ್ ಇರುವ ಸಣ್ಣ ಬಿಸಿನೆಸ್', pages: '12 ಪೇಜ್ ವರೆಗೆ', days: '10 ಕೆಲಸದ ದಿನಗಳು',
      features: ['Starter Plus ನ ಎಲ್ಲವೂ', 'ಪ್ರತಿ ಪೇಜ್ text ನಾವೇ ಬರೆಯುತ್ತೇವೆ', 'Scroll animation', 'Offers, FAQ ಮತ್ತು reviews ಸೆಕ್ಷನ್', 'Google Analytics setup', 'ಬದಲಾವಣೆಯ 3 ರೌಂಡ್'] },
    essential: { best: 'ನೆಲೆಯೂರಿದ ಬಿಸಿನೆಸ್ ಮತ್ತು ಸರ್ವೀಸ್ ಫರ್ಮ್‌ಗಳು', pages: '20 ಪೇಜ್ ವರೆಗೆ', days: '15 ಕೆಲಸದ ದಿನಗಳು',
      features: ['Starter Pro ನ ಎಲ್ಲವೂ', 'ನಿಮ್ಮ ಬಿಸಿನೆಸ್‌ಗಾಗಿಯೇ ಮಾಡಿದ ಡಿಸೈನ್', 'ಪ್ರತಿ ಮುಖ್ಯ ಸರ್ವೀಸ್‌ಗೆ ಬೇರೆ ಪೇಜ್', 'Search ಗೆ ತಯಾರಾದ page titles ಮತ್ತು sitemap', 'ಬದಲಾವಣೆಯ 3 ರೌಂಡ್'] },
    growth: { tag: 'ಹೆಚ್ಚು ಪೇಜ್‌ಗಳು', best: 'ಮ್ಯಾನುಫ್ಯಾಕ್ಚರರ್, ಆಸ್ಪತ್ರೆ, ಶಾಲೆ ಮತ್ತು ಹಲವು ಸರ್ವೀಸ್ ಇರುವ ಫರ್ಮ್‌ಗಳು', pages: '50 ಪೇಜ್ ವರೆಗೆ', days: '15 ಕೆಲಸದ ದಿನಗಳು',
      features: ['Essential ನ ಎಲ್ಲವೂ', 'Industry ಅಥವಾ product ಗೆ ಬೇರೆ ಪೇಜ್', 'Blog, FAQ ಮತ್ತು reviews', 'Careers ಅಥವಾ offers ಪೇಜ್', 'ಚಿತ್ರಗಳಿರುವ ಸೆಕ್ಷನ್ ಮತ್ತು scroll animation'] },
    enterprise: { best: 'ದೊಡ್ಡ ಬ್ರ್ಯಾಂಡ್, ಗ್ರೂಪ್ ಮತ್ತು ಹಲವು ಕಡೆ ಇರುವ ಬಿಸಿನೆಸ್', pages: '80+ ಪೇಜ್', days: 'Quotation ನಲ್ಲಿ ತೀರ್ಮಾನ',
      features: ['Growth ನ ಎಲ್ಲವೂ', 'Premium animated ಡಿಸೈನ್', 'Case studies ಮತ್ತು branch locations', 'Job openings ಜೊತೆ careers ಪೇಜ್', 'ಹಲವು ಊರುಗಳ search ಗಮನದಲ್ಲಿಟ್ಟು ಮಾಡಲಾಗಿದೆ'] }
  },
  kits: {
    h: 'ರೆಡಿ Kits',
    lead: 'Plan ಮತ್ತು ಅಗತ್ಯವಾದ add-ons ಒಟ್ಟಿಗೆ, ಒಂದೇ ಫಿಕ್ಸ್ ಬೆಲೆಯಲ್ಲಿ.',
    incl: 'ಇದರಲ್ಲಿ ಸೇರಿರುವುದು',
    plan: n => `${n} plan`,
    worth: amt => `ಬೇರೆ ಬೇರೆಯಾಗಿ ತೆಗೆದುಕೊಂಡರೆ ${amt}`,
    note: 'Kit ನಲ್ಲೂ hosting, domain ಮತ್ತು business email ಸೇರಿಲ್ಲ. ಎಲ್ಲಾ ಬೆಲೆಗಳು + 18% GST.',
    waKit: (n, amt) => `ನಮಸ್ಕಾರ THV, ${n} (${amt} + GST) ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.`,
    items: {
      godigital: 'ಮೊದಲ ಬಾರಿ online ಬರುತ್ತಿರುವ ಯಾವುದೇ ಅಂಗಡಿ ಅಥವಾ ಸರ್ವೀಸ್',
      shoponline: 'Online ಆರ್ಡರ್ ಮತ್ತು ಪೇಮೆಂಟ್ ತೆಗೆದುಕೊಳ್ಳಲು ಬಯಸುವ ಅಂಗಡಿಗಳು',
      clinickit: 'ಕ್ಲಿನಿಕ್, ಡೆಂಟಿಸ್ಟ್, ಫಿಸಿಯೋ ಮತ್ತು ಡಯಾಗ್ನೋಸ್ಟಿಕ್ ಸೆಂಟರ್',
      restokit: 'ಹೋಟೆಲ್, ಕೆಫೆ, ಬೇಕರಿ ಮತ್ತು ಕ್ಲೌಡ್ ಕಿಚನ್',
      schoolkit: 'ಶಾಲೆ, ಕೋಚಿಂಗ್ ಕ್ಲಾಸ್ ಮತ್ತು ಅಕಾಡೆಮಿ'
    }
  },
  addons: {
    h: 'Add-ons ಮತ್ತು ಅವುಗಳ ಬೆಲೆ',
    lead: 'ಬೇಕಾದರೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ. ಎಲ್ಲಾ ಬೆಲೆಗಳು + 18% GST.',
    groups: { 'Get found': 'Google ನಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳಿ', 'Sell and get paid': 'ಮಾರಾಟ ಮಾಡಿ, ಪೇಮೆಂಟ್ ಪಡೆಯಿರಿ', 'Grow and manage': 'ಬಿಸಿನೆಸ್ ಬೆಳೆಸಿ ಮತ್ತು ನೋಡಿಕೊಳ್ಳಿ', 'Mobile apps': 'Mobile apps', 'Edit it yourself (CMS)': 'ನೀವೇ ಬದಲಿಸಿ (CMS)', 'Content and care': 'Content ಮತ್ತು ನಿರ್ವಹಣೆ' },
    units: { 'one-time': 'ಒಂದು ಬಾರಿ', 'per year': 'ಪ್ರತಿ ವರ್ಷ', 'per page': 'ಪ್ರತಿ ಪೇಜ್' },
    setup: 'setup ಚಾರ್ಜ್',
    from: amt => `${amt} ಇಂದ ಶುರು`,
    planBased: (s, b, unit) => `Starter plans ಜೊತೆ ${s}, Business plans ಜೊತೆ ${b}, ${unit}`,
    min: n => `${n} ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲಿನ plan ಜೊತೆ`,
    items: {
      cms1: ['CMS Edit', 'ನಿಮ್ಮ ಈಗಿನ ಪುಟಗಳಲ್ಲಿ text, photos, ಬೆಲೆಗಳು, offers ಮತ್ತು ತೆರೆಯುವ ಸಮಯವನ್ನು ನಿಮ್ಮ ಫೋನ್\u200cನಿಂದಲೇ ಬದಲಿಸಿ. 1 login, ಪ್ರತಿ ಬದಲಾವಣೆ save ಆಗುತ್ತದೆ, undo ಮಾಡಬಹುದು.', 'CMS ವಾರ್ಷಿಕ ಶುಲ್ಕ ನಿಮ್ಮ login, ಪ್ರತಿ ಬದಲಾವಣೆಯ backup ಮತ್ತು updates ಗಾಗಿ.'],
      cms2: ['CMS Publish', 'CMS Edit ನ ಎಲ್ಲವೂ, ಜೊತೆಗೆ ಸಿದ್ಧ layouts ಮೂಲಕ blog posts, news, gallery albums, FAQs, job openings ಮತ್ತು offer pages ನೀವೇ ಸೇರಿಸಿ. Draft, preview ಮತ್ತು ನಂತರ publish. 3 logins.', 'CMS ವಾರ್ಷಿಕ ಶುಲ್ಕ ನಿಮ್ಮ login, ಪ್ರತಿ ಬದಲಾವಣೆಯ backup ಮತ್ತು updates ಗಾಗಿ.'],
      cms3: ['CMS Catalogue', 'CMS Publish ನ ಎಲ್ಲವೂ, ಜೊತೆಗೆ categories ಮತ್ತು filters ಇರುವ ನಿಮ್ಮ product ಅಥವಾ service catalogue, branches, ಎರಡನೇ ಭಾಷೆ, Excel ನಿಂದ import ಮತ್ತು publish ಮೊದಲು approval. Roles ಜೊತೆ 10 logins.', 'CMS ವಾರ್ಷಿಕ ಶುಲ್ಕ ನಿಮ್ಮ login, ಪ್ರತಿ ಬದಲಾವಣೆಯ backup ಮತ್ತು updates ಗಾಗಿ.'],
      pay: ['Payment gateway', 'ನಿಮ್ಮ website ನಲ್ಲಿ UPI, ಕಾರ್ಡ್ ಮತ್ತು ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಪೇಮೆಂಟ್. Gateway ತನ್ನ ಫೀಸ್ ಬೇರೆಯಾಗಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, KYC ಬೇಕು.'],
      domain: ['Domain ಹೆಸರು', 'ನಿಮ್ಮದೇ .com, .in ಅಥವಾ ಬೇರೆ ವಿಳಾಸ, ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲೇ ಖರೀದಿಸಲಾಗುತ್ತದೆ. ಹೆಸರು ಖಾಲಿ ಸಿಗುವುದರ ಮೇಲೆ ಅವಲಂಬಿತ; premium ಹೆಸರುಗಳು ದುಬಾರಿ.'],
      host: ['Hosting ಮತ್ತು SSL', 'ವೇಗವಾದ ಮತ್ತು ಸುರಕ್ಷಿತ hosting, ಬೀಗದ ಗುರುತು (https) ಜೊತೆ.'],
      email: ['Business email', 'you@yourbrand.com ತರಹದ ವಿಳಾಸಗಳು. Setup ನಾವು ಮಾಡುತ್ತೇವೆ; mailbox ಚಾರ್ಜ್ ಅನ್ನು provider ತನ್ನ ರೇಟ್‌ನಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.', 'Business email mailbox ಬಿಲ್ ಅನ್ನು email provider ತನ್ನ ರೇಟ್‌ನಲ್ಲಿ ಬೇರೆಯಾಗಿ ಕೊಡುತ್ತದೆ.'],
      gbp: ['Google Business Profile', 'Google Search ಮತ್ತು Maps ನಲ್ಲಿ ನಿಮ್ಮ listing ಮಾಡುವುದು ಅಥವಾ ಸರಿಪಡಿಸುವುದು, ಫೋಟೋ, ಸಮಯ ಮತ್ತು ಕ್ಯಾಟಗರಿ ಜೊತೆ.'],
      wa: ['WhatsApp catalogue', 'WhatsApp Business ನಲ್ಲಿ 25 ವರೆಗೆ products ಅಥವಾ services, ನಿಮ್ಮ website ಜೊತೆ ಜೋಡಿಸಲಾಗಿದೆ.'],
      book: ['Online booking', 'Website ನಿಂದಲೇ appointment, ಟೇಬಲ್ ಅಥವಾ ಸರ್ವೀಸ್ slot ಬುಕ್ ಆಗುತ್ತದೆ, email ಮತ್ತು WhatsApp alert ಜೊತೆ.'],
      shop: ['Online shop', '50 ವರೆಗೆ products, cart ಮತ್ತು checkout ಜೊತೆ. ಇದಕ್ಕೆ Payment gateway add-on ಬೇಕು.'],
      write: ['Content ಬರೆಯುವುದು', 'ನೀವು text ಬರೆಯದ ಪೇಜ್‌ಗಳನ್ನು ನಾವು ಬರೆಯುತ್ತೇವೆ.'],
      lang: ['ಇನ್ನೊಂದು ಭಾಷೆ', 'ನಿಮ್ಮ ಪೇಜ್‌ಗಳ ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ಬೇರೆ ಲೋಕಲ್ ಭಾಷೆಯ ವರ್ಷನ್.'],
      pages: ['Extra ಪೇಜ್', 'Plan ನಲ್ಲಿ ಇರುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಪೇಜ್‌ಗಳು.'],
      seo: ['SEO setup', 'Google ಗಾಗಿ page titles, descriptions, sitemap, Search Console ಮತ್ತು ಬಿಸಿನೆಸ್ ಮಾಹಿತಿ.'],
      crm: ['Leads ಅನ್ನು Sheet ಅಥವಾ CRM ಗೆ', 'ಪ್ರತಿ enquiry ತಾನಾಗಿಯೇ Google Sheets ಅಥವಾ ನಿಮ್ಮ CRM ನಲ್ಲಿ ಸೇವ್ ಆಗುತ್ತದೆ.'],
      logo: ['Logo ಮತ್ತು brand kit', '2 ಡಿಸೈನ್ ಆಯ್ಕೆಗಳೊಂದಿಗೆ ಹೊಸ logo, ಜೊತೆಗೆ ನಿಮ್ಮ ಬಣ್ಣಗಳು ಮತ್ತು fonts.'],
      amc: ['ವಾರ್ಷಿಕ maintenance', 'Updates, backup ಮತ್ತು ವರ್ಷಕ್ಕೆ 12 ವರೆಗೆ ಸಣ್ಣ ಬದಲಾವಣೆಗಳು.'],
      reviews: ['Reviews booster', 'ಖುಷಿಯಾದ ಗ್ರಾಹಕರಿಂದ Google review ಕೇಳುವ ಒಂದು QR ಕಾರ್ಡ್ ಮತ್ತು WhatsApp ಮೆಸೇಜ್, ಜೊತೆಗೆ website ನಲ್ಲಿ reviews ಸೆಕ್ಷನ್.'],
      bill: ['GST invoice ಮತ್ತು payment links', 'ನಿಮ್ಮ ಫೋನ್‌ನಿಂದಲೇ GST invoice ಮತ್ತು UPI payment link ಕಳಿಸಿ. Billing tool ತನ್ನ ಫೀಸ್ ತೆಗೆದುಕೊಳ್ಳಬಹುದು.', 'Billing ಮತ್ತು payment tools ತಮ್ಮ ಫೀಸ್ ಬೇರೆಯಾಗಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.'],
      crmlite: ['CRM Lite', 'ಪ್ರತಿ enquiry ಒಂದು pipeline ನಲ್ಲಿ, stages, follow-up reminder ಮತ್ತು ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ WhatsApp ಜೊತೆ. Free ಅಥವಾ ಕಡಿಮೆ ಖರ್ಚಿನ CRM ನಲ್ಲಿ setup.'],
      thvcrm: ['THV CRM', 'ನಮ್ಮದೇ CRM: quotes, invoices, ಟೀಮ್ roles ಮತ್ತು reports, ನಿಮ್ಮ industry ಗೆ ತಕ್ಕಂತೆ set up. Essential plan, 10 users ವರೆಗೆ, ವಾರ್ಷಿಕ bill.'],
      waauto: ['WhatsApp automation', 'Official WhatsApp Business API ಮೇಲೆ auto-reply, order ಮತ್ತು booking updates, ಮತ್ತು broadcast lists.', 'Meta ಪ್ರತಿ WhatsApp conversation ಗೆ ಬೇರೆಯಾಗಿ ಚಾರ್ಜ್ ಮಾಡುತ್ತದೆ.'],
      bot: ['24x7 chat assistant', 'ನಿಮ್ಮ website ನಲ್ಲಿ chat assistant, ನಿಮ್ಮದೇ ಮಾಹಿತಿಯಿಂದ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಕೊಡುತ್ತದೆ ಮತ್ತು ಹಗಲು ರಾತ್ರಿ leads ಸಂಗ್ರಹಿಸುತ್ತದೆ.', 'Chat assistant ಗೆ ಪ್ರತಿ ತಿಂಗಳು chats ಲೆಕ್ಕದಲ್ಲಿ usage ಚಾರ್ಜ್ ಇರುತ್ತದೆ.'],
      dash: ['Owner dashboard', 'ಒಂದೇ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ visitors, enquiries, calls, WhatsApp clicks ಮತ್ತು top pages. Growth ಮತ್ತು Enterprise ಜೊತೆ free.'],
      app: ['Website ಇಂದ Android app', 'ನಿಮ್ಮ website, Play Store ನಲ್ಲಿ Android app ಆಗಿ, ನಿಮ್ಮ icon ಮತ್ತು push notifications ಜೊತೆ.', 'Google Play ನ one-time USD 25 developer fee ಬೇರೆಯಾಗಿ ಇರುತ್ತದೆ.'],
      appboth: ['Android ಮತ್ತು iOS app', 'ನಿಮ್ಮ website, Play Store ಮತ್ತು App Store ನಲ್ಲಿ app ಆಗಿ, push notifications ಜೊತೆ.', 'Apple ಪ್ರತಿ ವರ್ಷ USD 99 ಮತ್ತು Google Play one-time USD 25 developer fee ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ, ಇವು ಬೇರೆಯಾಗಿ ಇರುತ್ತವೆ.'],
      appcustom: ['Custom app', 'Login, orders ಅಥವಾ bookings ಮತ್ತು admin panel ಇರುವ custom Android ಮತ್ತು iOS app. Scope ಮತ್ತು ಬೆಲೆ quotation ನಲ್ಲಿ ತೀರ್ಮಾನ.', amt => `Custom app ${amt} ಇಂದ ಶುರು; ಪಕ್ಕಾ ಬೆಲೆ ನಿಮ್ಮ quotation ನಲ್ಲಿ ಇರುತ್ತದೆ.`]
    }
  },
  terms: {
    h: 'ಪೇಮೆಂಟ್ ಹೇಗೆ',
    items: {
      '70% advance to start, 30% before go-live': 'ಕೆಲಸ ಶುರು ಮಾಡಲು 70% advance, website live ಆಗುವ ಮೊದಲು ಉಳಿದ 30%',
      'The website goes live after full payment': 'ಪೂರ್ತಿ ಪೇಮೆಂಟ್ ಆದ ನಂತರ website live ಆಗುತ್ತದೆ',
      'Prices are fixed and include no hidden charges': 'ಬೆಲೆಗಳು ಫಿಕ್ಸ್, ಯಾವುದೇ ಗುಪ್ತ ಚಾರ್ಜ್ ಇಲ್ಲ',
      'All prices are plus 18% GST': 'ಎಲ್ಲಾ ಬೆಲೆಗಳ ಮೇಲೆ 18% GST ಬೇರೆ',
      'Plan prices do not include hosting, domain, business email or any add-on': 'Plan ಬೆಲೆಯಲ್ಲಿ hosting, domain, business email ಅಥವಾ ಯಾವುದೇ add-on ಸೇರಿಲ್ಲ',
      'Work starts when we have your text and photos': 'ನಿಮ್ಮ text ಮತ್ತು ಫೋಟೋ ಸಿಕ್ಕ ನಂತರ ಕೆಲಸ ಶುರು ಆಗುತ್ತದೆ',
      'Changes after go-live are charged separately': 'Website live ಆದ ನಂತರದ ಬದಲಾವಣೆಗಳಿಗೆ ಬೇರೆ ಚಾರ್ಜ್'
    }
  },
  // Visible FAQ and the FAQPage JSON-LD (src/websites-seo.js fills in prices and days from data.js). Only what is true.
  faq: {
    h: 'Website ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳು',
    items: [
      ['ಅಹಮದಾಬಾದ್‌ನಲ್ಲಿ website ಮಾಡಿಸಲು ಎಷ್ಟು ಖರ್ಚಾಗುತ್ತದೆ?', (s, e, g, n) => `ನಮ್ಮ ಬೆಲೆಗಳು ಫಿಕ್ಸ್, ಪ್ರತಿ ಗ್ರಾಹಕರಿಗೂ ಒಂದೇ, ಅಹಮದಾಬಾದ್‌ನಲ್ಲಾಗಲಿ ಭಾರತದ ಎಲ್ಲಾದರೂ ಆಗಲಿ. Starter plans ${s} ಇಂದ ಶುರು. ಮೂರು business ಲೆವೆಲ್‌ಗಳು: Essential ${e}, Growth ${g} ಮತ್ತು Enterprise ${n}. ಎಲ್ಲಾ ಬೆಲೆಗಳು + 18% GST.`],
      ['ತಯಾರಾಗಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?', (a, b, c) => `Starter plans ಗೆ ${a} ರಿಂದ ${b} working days, Essential ಮತ್ತು Growth ಗೆ ${c} working days ಬೇಕು, ನಿಮ್ಮ advance, text ಮತ್ತು ಫೋಟೋಗಳು ಸಿಕ್ಕ ದಿನದಿಂದ. Enterprise ಸಮಯವನ್ನು ನಿಮ್ಮ quotation ನಲ್ಲಿ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.`],
      ['Domain ಮತ್ತು hosting ಸಿಗುತ್ತದೆಯೇ?', (d, hs, hb, em) => `ಇವುಗಳ ಬೆಲೆ ಬೇರೆ, ಹಾಗಾಗಿ ನಿಮಗೆ ಬೇಕಾದದ್ದಕ್ಕೆ ಮಾತ್ರ ಹಣ ಕೊಡುತ್ತೀರಿ. Domain ವರ್ಷಕ್ಕೆ ${d} ಇಂದ, ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಖರೀದಿಸಲಾಗುತ್ತದೆ. SSL ಜೊತೆ hosting Starter plans ಗೆ ವರ್ಷಕ್ಕೆ ${hs}, business plans ಗೆ ವರ್ಷಕ್ಕೆ ${hb}. ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ domain ಅಥವಾ hosting ಇದ್ದರೆ, ಅದೇ ಮುಂದುವರಿಯುತ್ತದೆ. Business email setup ${em}; mailbox ಬಿಲ್ ಅನ್ನು email provider ಕೊಡುತ್ತಾರೆ.`],
      ['ನಾನೇ website ಬದಲಾಯಿಸಬಹುದೇ?', (r1, r2, amc, k, c) => `ಹೌದು, ನೀವು ಬಯಸಿದರೆ. CMS ಜೊತೆ, ${c} setup ನಿಂದ, ನಿಮ್ಮ ಫೋನ್‌ನಿಂದಲೇ text, photos, ಬೆಲೆಗಳು ಮತ್ತು offers ಅನ್ನು ನೀವೇ ಬದಲಿಸಬಹುದು. CMS ಇಲ್ಲದೆ ನಮ್ಮ ತಂಡ ಬದಲಾವಣೆ ಮಾಡುತ್ತದೆ: website live ಆಗುವ ಮೊದಲು ನಿಮ್ಮ plan ನಲ್ಲಿ ${r1} ರಿಂದ ${r2} rounds ಬದಲಾವಣೆಗಳಿವೆ, ${amc} ವಾರ್ಷಿಕದಿಂದ yearly maintenance ನಲ್ಲಿ updates, backups ಮತ್ತು ವರ್ಷಕ್ಕೆ ${k} ವರೆಗೆ ಸಣ್ಣ ಬದಲಾವಣೆಗಳಿವೆ.`],
      ['ಫೋನ್‌ನಲ್ಲಿ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ?', 'ಹೌದು. ಪ್ರತಿ website ಪ್ರತಿ ಫೋನ್‌ನಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ, call ಮತ್ತು WhatsApp ಬಟನ್‌ಗಳ ಜೊತೆ. Live ಆಗುವ ಮೊದಲು ಒಬ್ಬ ವ್ಯಕ್ತಿ ಪ್ರತಿ ಪೇಜ್ ಅನ್ನು ಸಣ್ಣ ಫೋನ್, ಟ್ಯಾಬ್ಲೆಟ್, ಲ್ಯಾಪ್‌ಟಾಪ್ ಮತ್ತು ದೊಡ್ಡ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸುತ್ತಾರೆ.'],
      ['Website ನನ್ನ ಬಿಸಿನೆಸ್‌ಗಾಗಿ ಮಾಡಲಾಗುತ್ತದೆಯೇ, ಅಥವಾ template ಆ?', 'Starter plans ನಲ್ಲಿ ನಮ್ಮ sample library ಯ ಡಿಸೈನ್ ಅನ್ನು ನಿಮ್ಮ ಬಣ್ಣಗಳು, ನಿಮ್ಮ text ಮತ್ತು ಫೋಟೋಗಳೊಂದಿಗೆ ಹೊಂದಿಸಲಾಗುತ್ತದೆ. Essential ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲಿನ plans ನಲ್ಲಿ ಡಿಸೈನ್ ನಿಮ್ಮ ಬಿಸಿನೆಸ್‌ಗಾಗಿ ಮಾಡಲಾಗುತ್ತದೆ. ಎರಡರಲ್ಲೂ website ಕೈಯಿಂದ ಮಾಡಲಾಗುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಪೇಜ್ ನಿಮ್ಮ ಬಿಸಿನೆಸ್ ಬಗ್ಗೆ ಇರುತ್ತದೆ.'],
      ['Essential, Growth ಮತ್ತು Enterprise ಎಂದರೇನು?', (e, g, n, s) => `ಇವು ಮೂರು ಲೆವೆಲ್‌ಗಳು, ಇವುಗಳ live sample ಗಳನ್ನು ಈ ಪೇಜ್‌ನಲ್ಲಿ ತೆರೆಯಬಹುದು, ಸರಳದಿಂದ premium ವರೆಗೆ: Essential ${e}, Growth ${g} ಮತ್ತು Enterprise ${n}, ಪ್ರತಿಯೊಂದೂ + 18% GST. ${s} ಇಂದ ಶುರುವಾಗುವ Starter plans ನಲ್ಲಿ Essential ಡಿಸೈನ್ ಕಡಿಮೆ ಪೇಜ್‌ಗಳೊಂದಿಗೆ ಇರುತ್ತದೆ.`],
      ['ನಮ್ಮ website ಅನ್ನು ಯಾವುದರಿಂದ ಮಾಡುತ್ತೀರಿ?', 'ಪ್ರತಿ website ಅನ್ನು standard HTML, CSS ಮತ್ತು JavaScript ನಲ್ಲಿ ಮಾಡುತ್ತೇವೆ, ಇವು ಪ್ರತಿ browser ಗೆ ಈಗಾಗಲೇ ಅರ್ಥವಾಗುವ ಭಾಷೆಗಳು. Page builder ಇಲ್ಲ, ಸಿದ್ಧ WordPress theme ಇಲ್ಲ, plugin ಇಲ್ಲ. ಹಾಗಾಗಿ website ಫೋನ್\u200cನಲ್ಲಿ ವೇಗವಾಗಿ ನಡೆಯುತ್ತದೆ, ಸುರಕ್ಷಿತವಾಗಿಡುವುದು ಸುಲಭ, builder ಗೆ monthly fee ಇಲ್ಲ.'],
      ['website ನಮ್ಮದಾಗಿರುತ್ತದೆಯೇ, ನಂತರ ಬೇರೆ developer ಕೆಲಸ ಮಾಡಬಹುದೇ?', 'ಹೌದು. Domain ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಖರೀದಿಸಲಾಗುತ್ತದೆ, ನಿಮ್ಮ text, photos ಮತ್ತು logo ನಿಮ್ಮವೇ. Website standard code, ಯಾವುದೇ builder ಗೆ ಅಥವಾ ನಮಗೆ ಕಟ್ಟಿಲ್ಲ, ಆದ್ದರಿಂದ ನೀವು ಅದನ್ನು ಸ್ಥಳಾಂತರಿಸಬಹುದು ಅಥವಾ ನಂತರ ಬೇರೆ developer ನಿಂದ ಕೆಲಸ ಮಾಡಿಸಬಹುದು.'],
      ['ನನ್ನ website ಸುರಕ್ಷಿತವೇ?', 'ಪ್ರತಿ ಪುಟದಲ್ಲಿ ಬೀಗದ ಗುರುತು (https) ಇರುತ್ತದೆ. Update ಮಾಡಬೇಕಾದ plugin ಇಲ್ಲದ ಕಾರಣ ಹಾಳಾಗುವ ಅಥವಾ ದಾಳಿಯ ಸಾಧ್ಯತೆ ತುಂಬಾ ಕಡಿಮೆ. Website ವೇಗದ, ಸುರಕ್ಷಿತ hosting ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ, yearly maintenance ನಲ್ಲಿ ನಿಯಮಿತ updates ಮತ್ತು backups ಇರುತ್ತವೆ.'],
      ['Google ಮತ್ತು AI assistants ನನ್ನ website ಹುಡುಕುತ್ತವೆಯೇ?', 'Starter Plus ನಿಂದ ಪ್ರತಿ plan ನಲ್ಲಿ Google search setup ಇದೆ, business plans ನಲ್ಲಿ search ಗೆ ಸಿದ್ಧ page titles ಮತ್ತು sitemap ಕೂಡ. ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿವರಗಳನ್ನು Google ಮತ್ತು AI assistants ಸ್ಪಷ್ಟವಾಗಿ ಓದುವಂತೆ ಬರೆಯಲಾಗುತ್ತದೆ. Ranking ಅನ್ನು ಯಾರೂ ಪ್ರಾಮಾಣಿಕವಾಗಿ ಭರವಸೆ ನೀಡಲಾರರು, ನಾವು ಎಂದೂ ನೀಡುವುದಿಲ್ಲ.'],
      ['login, dashboard ಅಥವಾ CRM ಮಾಡಬಲ್ಲಿರಾ?', 'ಹೌದು. Customer login, dashboard ಮತ್ತು THV CRM ನಂತಹ web apps ಗೆ React ಮತ್ತು Next.js ಬಳಸುತ್ತೇವೆ, ಇವು ವೇಗದ, modern web apps ಗೆ ವ್ಯಾಪಕವಾಗಿ ಬಳಸುವ tools. THV CRM ನಿಮ್ಮ data ಅನ್ನು ಭಾರತದ servers ನಲ್ಲಿ ಇಡುತ್ತದೆ.'],
      ['ಭಾರತದ ಹೊರಗಿನ clients ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತೀರಾ?', 'ಹೌದು. ಭಾರತದ ಹೊರಗಿನ clients ಗೆ ಬೆಲೆಗಳು US dollars ನಲ್ಲಿ ಕಾಣುತ್ತವೆ, ಮತ್ತು renew ಆಗುವ ಯಾವುದಕ್ಕೂ ವರ್ಷಕ್ಕೆ ಒಮ್ಮೆ ಬಿಲ್ ಆಗುತ್ತದೆ. ಬೆಲೆಗಳು ನಿಗದಿತ ಮತ್ತು ಪ್ರತಿ international client ಗೆ ಒಂದೇ. ಕೆಲಸ online ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ, ಮತ್ತು calls ನಿಮ್ಮ time zone ಗೆ ತಕ್ಕಂತೆ ನಿಗದಿಯಾಗುತ್ತವೆ.'],
      ['ಭಾರತದ ಹೊರಗಿನ clients ಗೆ GST ಇದೆಯೇ?', 'ಭಾರತದಿಂದ ಭಾರತದ ಹೊರಗಿನ client ಗೆ ನೀಡುವ ಸೇವೆಗಳು Indian GST law ಪ್ರಕಾರ export, ಮತ್ತು law ನ ಷರತ್ತುಗಳು ಪೂರೈಸಿದಾಗ zero-rated, ಇದರಲ್ಲಿ bank ಅಥವಾ approved payment service ಮೂಲಕ foreign currency ಯಲ್ಲಿ payment ಸೇರಿದೆ. ಷರತ್ತುಗಳು ಪೂರೈಸದಿದ್ದರೆ, ಉದಾಹರಣೆಗೆ Indian account ನಿಂದ ರೂಪಾಯಿಯಲ್ಲಿ payment ಅಥವಾ ಭಾರತದ billing address, 18% GST ಸೇರುತ್ತದೆ. ನಿಮ್ಮ ದೇಶದ ತೆರಿಗೆಗಳು, ಉದಾಹರಣೆಗೆ VAT ಅಥವಾ local GST, ನೀವೇ ನೋಡಿಕೊಳ್ಳುತ್ತೀರಿ. ಅಂತಿಮ ತೆರಿಗೆ ನಿಮ್ಮ proposal ಮತ್ತು invoice ನಲ್ಲಿ ಕಾಣುತ್ತದೆ.'],
      ['ಭಾರತದ clients ಗೆ GST ಹೇಗೆ?', 'ಪ್ರತಿ ಬೆಲೆಗೆ 18% GST: Gujarat ಒಳಗಿನ clients ಗೆ 9% CGST ಮತ್ತು 9% SGST, ಬೇರೆ ರಾಜ್ಯಗಳ clients ಗೆ 18% IGST. ಇದು ಪ್ರತಿ proposal ಮತ್ತು GST invoice ನಲ್ಲಿ ಕಾಣುತ್ತದೆ.'],
      ['ಭಾರತದ ಹೊರಗಿನ clients ಹೇಗೆ payment ಮಾಡುತ್ತಾರೆ?', 'International bank transfer ಮೂಲಕ, ಅಥವಾ proposal ಜೊತೆ ಕಳುಹಿಸುವ international payment option ಮೂಲಕ. Payment US dollars ನಲ್ಲಿ, ಮತ್ತು renew ಆಗುವ ಯಾವುದಕ್ಕೂ ವರ್ಷಕ್ಕೆ ಒಮ್ಮೆ ಬಿಲ್ ಆಗುತ್ತದೆ.']
    ]
  },
  cta: {
    h: 'ನಿಮ್ಮ website ಬಗ್ಗೆ ಮಾತನಾಡಿ',
    p: 'WhatsApp ನಲ್ಲಿ ಮೆಸೇಜ್ ಮಾಡಿ, ನಮ್ಮ ಟೀಮ್ English, ಹಿಂದಿ ಅಥವಾ ಗುಜರಾತಿಯಲ್ಲಿ ಉತ್ತರಿಸುತ್ತದೆ. ಪೂರ್ತಿ ಲೆಕ್ಕ ಬೇಕಿದ್ದರೆ detailed quote form ತುಂಬಿ, ಅದರಲ್ಲಿ plan ಮತ್ತು add-ons ಆರಿಸಿದರೆ GST ಸೇರಿ total ಕಾಣುತ್ತದೆ.',
    wa: 'WhatsApp ನಲ್ಲಿ ಮಾತನಾಡಿ',
    quote: 'Detailed quote ಪಡೆಯಿರಿ',
    quoteNote: 'Quote form English ನಲ್ಲಿದೆ.'
  },
  foot: 'Privacy, Terms ಮತ್ತು Disclaimer ಪೇಜ್‌ಗಳು English ನಲ್ಲಿವೆ.'
};
