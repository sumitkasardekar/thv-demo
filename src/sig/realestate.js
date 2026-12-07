module.exports = {
 look: { motif: 'grid', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Home loan EMI', title: 'What will your monthly EMI be?',
  sub: 'Pick the flat price, your down payment and loan tenure. Our home loan desk then compares offers from partner banks for you.',
  points: ['2 BHK at Greenarc Heights from ₹62 lakh', '3 BHK at Greenarc Meadows from ₹1.1 crore', 'Partner bank loans on RERA-registered projects'],
  inputs: [
   { id: 'price', label: 'Flat price', kind: 'range', min: 30, max: 250, step: 5, value: 85, pre: '₹', unit: 'lakh' },
   { id: 'down', label: 'Down payment', kind: 'range', min: 10, max: 50, step: 5, value: 20, unit: '%' },
   { id: 'years', label: 'Loan tenure', kind: 'chips', options: [['15 years', 15], ['20 years', 20], ['25 years', 25]], value: 20 },
   { id: 'rate', label: 'Interest rate', kind: 'range', min: 7.5, max: 11, step: 0.1, value: 8.5, unit: '%' }
  ],
  outputs: [
   { label: 'Loan amount', expr: 'Math.round(price * 100000 * (1 - down / 100))', fmt: 'inr' },
   { label: 'Monthly EMI', expr: 'Math.round(o[0] * (rate / 1200) * Math.pow(1 + rate / 1200, years * 12) / (Math.pow(1 + rate / 1200, years * 12) - 1))', fmt: 'inr', big: true },
   { label: 'Total interest', expr: 'Math.max(0, o[1] * years * 12 - o[0])', fmt: 'inr' },
   { label: 'Down payment', expr: 'Math.round(price * 100000 * down / 100)', fmt: 'inr' }
  ],
  note: 'Estimate only. The final rate, EMI and loan amount depend on the bank and your eligibility.',
  cta: 'Talk to our home loan desk'
 }
};
