module.exports = {
 look: { motif: 'chevron', shape: 'sharp', divider: 'zigzag', family: 'shop' },
 sig: {
  type: 'calc', kick: 'Tractor loan EMI', title: 'What will your tractor instalment be?',
  sub: 'Pick a tractor price, your down payment and how you want to repay. Many farmers repay every six months after each harvest.',
  points: ['Help with papers for banks and NBFCs', 'Old tractor value can count as down payment', 'The lender decides on the loan and the rate'],
  inputs: [
   { id: 'price', label: 'Tractor on-road price', kind: 'range', min: 400000, max: 1400000, step: 10000, value: 780000, pre: '₹' },
   { id: 'down', label: 'Down payment', kind: 'range', min: 50000, max: 500000, step: 10000, value: 160000, pre: '₹' },
   { id: 'years', label: 'Loan period', kind: 'chips', options: [['3 years', 3], ['4 years', 4], ['5 years', 5]], value: 5 },
   { id: 'rate', label: 'Interest rate', kind: 'select', options: [['10% a year', 10], ['11.5% a year', 11.5], ['13% a year', 13]], value: 11.5 }
  ],
  outputs: [
   { label: 'Loan amount', expr: 'Math.max(0, price - down)', fmt: 'inr' },
   { label: 'Half-yearly instalment (after each harvest)', expr: 'Math.round(o[0] * (rate / 200) * Math.pow(1 + rate / 200, years * 2) / (Math.pow(1 + rate / 200, years * 2) - 1))', fmt: 'inr', big: true },
   { label: 'Or monthly EMI', expr: 'Math.round(o[0] * (rate / 1200) * Math.pow(1 + rate / 1200, years * 12) / (Math.pow(1 + rate / 1200, years * 12) - 1))', fmt: 'inr' },
   { label: 'Total interest (half-yearly plan)', expr: 'Math.max(0, o[1] * years * 2 - o[0])', fmt: 'inr' }
  ],
  note: 'This is an estimate for this demo website. The final loan amount, rate, fees and repayment plan are decided by the bank or NBFC.',
  cta: 'Get a quotation'
 }
};
