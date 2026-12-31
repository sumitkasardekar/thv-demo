module.exports = {
 look: { motif: 'bubbles', shape: 'round', divider: 'zigzag' },
 sig: {
  type: 'calc', kick: 'Food calculator', title: 'How much food does my pet need?',
  sub: 'Pick your pet and its weight to see a rough daily amount and how many bags last a month.',
  points: ['Monthly refill so you never run out', 'Ask your vet for advice on your own pet'],
  inputs: [
   { id: 'pet', label: 'Pet', kind: 'chips', options: [['Adult dog', 1], ['Puppy', 1.4], ['Adult cat', 0.7]], value: 1 },
   { id: 'weight', label: 'Weight', kind: 'range', min: 2, max: 45, step: 1, value: 15, unit: 'kg' },
   { id: 'activity', label: 'Activity', kind: 'chips', options: [['Calm', 0.85], ['Normal', 1], ['Very active', 1.2]], value: 1 }
  ],
  outputs: [
   { label: 'Food per day', expr: 'Math.round(28 * Math.pow(weight, 0.75) * pet * activity)', fmt: 'num', unit: 'g', big: true },
   { label: 'Food per month', expr: 'Math.round(o[0] * 30 / 100) / 10', fmt: 'dec', unit: 'kg' },
   { label: '3 kg bags a month', expr: 'Math.ceil(o[1] / 3)', fmt: 'num' },
   { label: 'Monthly food cost', expr: 'o[2] * 1299', fmt: 'inr' }
  ],
  note: 'Sample food calculator for this demo shop. Amounts are rough guides; follow the feeding chart on the bag and your vet.',
  cta: 'Set up a monthly refill'
 }
};
