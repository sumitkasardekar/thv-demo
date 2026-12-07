module.exports = {
 look: { motif: 'chevron', shape: 'round', divider: 'slant', v: 0 },
 sig: {
  type: 'calc', kick: 'EMI calculator', title: 'What will my monthly EMI be?',
  sub: 'Pick the loan type, amount and tenure. We use a typical rate from our bank and NBFC partners in Vijayawada.',
  points: ['Home loans from about 8.5% a year', 'Compare offers from 12 banks and NBFCs', 'No fee for the first meeting'],
  inputs: [
   { id: 'rate', label: 'Loan type', kind: 'select', options: [['Home loan', 8.5], ['Business loan', 14], ['Personal loan', 12]], value: 8.5 },
   { id: 'amount', label: 'Loan amount', kind: 'range', min: 100000, max: 10000000, step: 100000, value: 2500000, pre: '₹' },
   { id: 'years', label: 'Tenure', kind: 'range', min: 1, max: 30, step: 1, value: 15, unit: 'years' }
  ],
  outputs: [
   { label: 'Typical interest rate', expr: 'rate', fmt: 'dec', unit: '% a year' },
   { label: 'Monthly EMI', expr: 'Math.round(amount * (rate / 1200) * Math.pow(1 + rate / 1200, years * 12) / (Math.pow(1 + rate / 1200, years * 12) - 1))', fmt: 'inr', big: true },
   { label: 'Total interest', expr: 'Math.max(0, o[1] * years * 12 - amount)', fmt: 'inr' },
   { label: 'Total you pay', expr: 'amount + o[2]', fmt: 'inr' }
  ],
  note: 'Estimate only. The lender decides the final rate, amount and tenure based on your income, credit score and documents.',
  cta: 'Check my eligibility'
 }
};
