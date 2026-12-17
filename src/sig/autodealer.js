module.exports = {
 look: { motif: 'chevron', shape: 'sharp', divider: 'slant', v: 0 },
 sig: {
  type: 'calc', kick: 'Car loan EMI', title: 'What will your monthly EMI be?',
  sub: 'Set the on-road price, your down payment and tenure. We show the EMI and the interest you pay.',
  points: ['Loan paperwork help at our Industrial Area showroom', 'The bank decides on your loan, we help with the papers', 'Exchange value can count as down payment'],
  inputs: [
   { id: 'price', label: 'On-road price', kind: 'range', min: 400000, max: 2500000, step: 10000, value: 900000, pre: '₹' },
   { id: 'down', label: 'Down payment', kind: 'range', min: 0, max: 1000000, step: 10000, value: 200000, pre: '₹' },
   { id: 'years', label: 'Tenure', kind: 'chips', options: [['3 years', 3], ['5 years', 5], ['7 years', 7]], value: 5 },
   { id: 'rate', label: 'Interest rate', kind: 'select', options: [['8.75% a year', 8.75], ['9.25% a year', 9.25], ['9.75% a year', 9.75], ['10.5% a year', 10.5]], value: 9.25 }
  ],
  outputs: [
   { label: 'Loan amount', expr: 'Math.max(0, price - down)', fmt: 'inr' },
   { label: 'Monthly EMI', expr: 'Math.round(o[0] * (rate / 1200) * Math.pow(1 + rate / 1200, years * 12) / (Math.pow(1 + rate / 1200, years * 12) - 1))', fmt: 'inr', big: true },
   { label: 'Total interest', expr: 'Math.max(0, o[1] * years * 12 - o[0])', fmt: 'inr' },
   { label: 'Total you pay the bank', expr: 'o[0] + o[2]', fmt: 'inr' }
  ],
  note: 'This is an estimate for this demo website. The final rate, fees and EMI are decided by the bank.',
  cta: 'Check my loan offer'
 }
};
