module.exports = {
 look: { motif: 'grid', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'track', kick: 'Application status', title: 'Where is my trademark application?',
  sub: 'Clients get a reference number from us. Enter it to see which stage the application is at and what happens next.',
  points: ['Written update from us at every stage', 'Deadlines for replies tracked by our team'],
  label: 'Reference number', sample: 'MIP-TM-20417', placeholder: 'e.g. MIP-TM-20417',
  stages: [
   ['Search and opinion', 'Register searched in class 30. Opinion shared on 4 March.', 'done'],
   ['Filed', 'Application filed with the Registry. Receipt sent on WhatsApp.', 'done'],
   ['Examination', 'Examination report received. Our reply was filed on 2 August.', 'done'],
   ['Advertised in journal', 'Published in the trade marks journal. Open for opposition for 4 months.', 'now'],
   ['Decision by the Registry', 'If no one opposes, the Registry decides on registration.', 'next']
  ],
  note: 'Sample tracker for this demo website. Stages and dates are examples. No one can promise registration; the Registry decides.',
  cta: 'Ask about my application'
 }
};
