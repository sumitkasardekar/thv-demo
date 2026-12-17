module.exports = {
 look: { motif: 'chevron', shape: 'round', divider: 'slant', v: 0 },
 sig: {
  type: 'calc', kick: 'EMI calculator', title: 'What will my monthly EMI be?',
  sub: 'Enter the amount, an interest rate and the tenure to see the EMI. The lender sets your actual rate.',
  points: ['We explain the rate each lender offers you', 'Compare loan options side by side', 'See the EMI and total cost before you choose'],
  inputs: [
   { id: 'rate', label: 'Interest rate you enter', kind: 'range', min: 6, max: 24, step: 0.5, value: 10, unit: '% a year' },
   { id: 'amount', label: 'Loan amount', kind: 'range', min: 100000, max: 10000000, step: 100000, value: 2500000, pre: '₹' },
   { id: 'years', label: 'Tenure', kind: 'range', min: 1, max: 30, step: 1, value: 15, unit: 'years' }
  ],
  outputs: [
   { label: 'Monthly EMI', expr: 'Math.round(amount * (rate / 1200) * Math.pow(1 + rate / 1200, years * 12) / (Math.pow(1 + rate / 1200, years * 12) - 1))', fmt: 'inr', big: true },
   { label: 'Total interest', expr: 'Math.max(0, o[0] * years * 12 - amount)', fmt: 'inr' },
   { label: 'Total you pay', expr: 'amount + o[1]', fmt: 'inr' }
  ],
  note: 'Estimate only. The lender decides the final rate, amount and tenure based on your income, credit score and documents.',
  cta: 'Talk to an advisor'
 }
};
