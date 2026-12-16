module.exports = {
 look: { motif: 'rings', shape: 'round', divider: 'curve', v: 1 },
 sig: {
  type: 'calc', kick: 'Term cover calculator', title: 'How much life cover does my family need?',
  sub: 'Tell us your age, income, loans and dependents. We show a rough cover amount to discuss with an advisor.',
  points: ['Covers your income till about age 60, plus loans', 'Extra for each dependent, for school and college', 'We explain the options at our Naupada office'],
  inputs: [
   { id: 'age', label: 'Your age', kind: 'range', min: 20, max: 60, step: 1, value: 32, unit: 'years' },
   { id: 'income', label: 'Yearly income', kind: 'range', min: 300000, max: 5000000, step: 100000, value: 1000000, pre: '₹' },
   { id: 'loans', label: 'Loans outstanding', kind: 'range', min: 0, max: 10000000, step: 100000, value: 2000000, pre: '₹' },
   { id: 'deps', label: 'Dependents', kind: 'chips', options: [['None', 0], ['1', 1], ['2', 2], ['3 or more', 3]], value: 2 }
  ],
  outputs: [
   { label: 'Suggested cover', expr: 'Math.round((income * Math.min(20, Math.max(10, 60 - age)) + loans + deps * 500000) / 500000) * 500000', fmt: 'inr', big: true },
   { label: 'Years of income covered', expr: 'Math.min(20, Math.max(10, 60 - age))', fmt: 'num', unit: 'years' },
   { label: 'Loans and children covered', expr: 'loans + deps * 500000', fmt: 'inr' }
  ],
  note: 'Rough guide only. The insurer decides the cover and premium after its own checks.',
  cta: 'Talk to an advisor'
 }
};
