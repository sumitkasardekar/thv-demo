module.exports = {
 look: { motif: 'spark', shape: 'round', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Setup estimate', title: 'What will tent, chairs and sound cost?',
  sub: 'Move the slider and pick options to see a rough estimate for your function.',
  points: ['Final quote after a free venue visit', 'Setup and pack up by our own crew'],
  inputs: [
   { id: 'guests', label: 'Number of guests', kind: 'range', min: 50, max: 1500, step: 50, value: 400 },
   { id: 'tent', label: 'Tent type', kind: 'chips', options: [['Shamiyana', 45], ['Pagoda tents', 65], ['German hangar', 90]], value: 45 },
   { id: 'sound', label: 'Sound and lights', kind: 'chips', options: [['Basic', 8000], ['Wedding', 22000], ['Stage show', 45000]], value: 22000 }
  ],
  outputs: [
   { label: 'Tent area needed', expr: 'Math.round(guests * 12)', fmt: 'num', unit: 'sq ft' },
   { label: 'Chairs', expr: 'Math.round(guests * 0.7)', fmt: 'num' },
   { label: 'Tent cost', expr: 'o[0] * tent / 10', fmt: 'inr' },
   { label: 'Chairs and tables', expr: 'o[1] * 25 + Math.ceil(guests / 8) * 150', fmt: 'inr' },
   { label: 'Estimated total', expr: 'o[2] + o[3] + sound', fmt: 'inr', big: true }
  ],
  note: 'Sample estimate for this demo website. Real prices depend on the venue, date and items chosen.',
  cta: 'Get a quote for your date'
 }
};
