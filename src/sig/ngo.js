module.exports = {
 look: { motif: 'dots', shape: 'round', divider: 'wave', family: 'campus' },
 sig: {
  type: 'calc', kick: 'Your impact', title: 'See what your gift does in Bhopal',
  sub: 'Move the slider to a donation amount. See how many Poshan Thali meals or school kits it pays for, and the 80G tax you may save.',
  points: ['One hot meal at our learning centres costs ₹25', 'A school kit with bag, books and uniform costs ₹750', 'Receipts with 80G details sent by email'],
  inputs: [
   { id: 'amt', label: 'Donation amount', kind: 'range', min: 500, max: 100000, step: 500, value: 5000, pre: '₹' },
   { id: 'use', label: 'Use my gift for', kind: 'chips', options: [['Where needed most', 0], ['Poshan Thali meals', 1], ['Padho Bhopal kits', 2]], value: 0 }
  ],
  outputs: [
   { label: 'Hot meals for children', expr: 'use === 2 ? 0 : Math.floor(amt * (use === 1 ? 1 : 0.5) / 25)', fmt: 'num', big: true },
   { label: 'School kits', expr: 'use === 1 ? 0 : Math.floor(amt * (use === 2 ? 1 : 0.5) / 750)', fmt: 'num' },
   { label: 'Tax you may save under 80G', expr: 'Math.round(amt * 0.5 * 0.312)', fmt: 'inr' },
   { label: 'Your net cost', expr: 'amt - o[2]', fmt: 'inr' }
  ],
  note: '80G deduction of 50% applies to eligible donations under the old tax regime. Tax saving shown at the 30% slab with cess, an estimate only.',
  cta: 'Donate now'
 }
};
