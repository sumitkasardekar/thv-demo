module.exports = {
 look: { motif: 'leaf', shape: 'round', divider: 'curve', v: 1 },
 sig: {
  type: 'compare', kick: 'Care plans', title: 'Choose the right care at home',
  sub: 'Monthly plans across Mysuru. Every plan includes a verified caregiver and regular visits from a care manager.',
  rows: ['Hours at home', 'Who visits', 'Bathing and feeding', 'Medicines on time', 'Injections, dressings, catheter', 'Care manager visit', 'Replacement on leave', 'Monthly price'],
  cols: [
   { name: '12-hour attendant', price: '₹18,000 a month', vals: ['Day or night shift', 'Trained attendant', 'yes', 'yes', 'no', 'Every 2 weeks', 'yes', '₹16,000 to ₹20,000'] },
   { name: '24-hour attendant', price: '₹26,000 a month', tag: 'Most chosen', vals: ['Live-in, round the clock', 'Trained attendant', 'yes', 'yes', 'no', 'Every week', 'yes', '₹24,000 to ₹30,000'] },
   { name: 'Nurse visits', price: '₹9,000 a month', vals: ['Daily visit, about 1 hour', 'GNM or ANM nurse', 'no', 'Checked at each visit', 'yes', 'Every 2 weeks', 'yes', '₹7,500 to ₹12,000'] }
  ],
  note: 'Prices are typical for Mysuru and depend on the patient’s needs. We confirm after a free home assessment.',
  cta: 'Book a free home assessment'
 }
};
