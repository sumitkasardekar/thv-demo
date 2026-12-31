module.exports = {
 look: { motif: 'waves', shape: 'pill', divider: 'wave', v: 1 },
 sig: {
  type: 'calc', kick: 'Painting cost estimate', title: 'What will it cost to paint my home?',
  sub: 'Pick your home size, the paint quality and whether walls need fresh putty. See a rough cost for interiors.',
  points: ['Paint, putty, primer and labour included', 'Furniture covered and moved by our team', 'Exact quote after a free site visit'],
  inputs: [
   { id: 'bhk', label: 'Home size', kind: 'select', options: [['1 BHK', 1], ['2 BHK', 2], ['3 BHK', 3], ['4 BHK', 4]], value: 2 },
   { id: 'grade', label: 'Paint quality', kind: 'chips', options: [['Economy', 1], ['Premium', 2], ['Luxury', 3]], value: 2 },
   { id: 'putty', label: 'Wall condition', kind: 'chips', options: [['Touch-up only', 0], ['Full putty', 1]], value: 0 }
  ],
  outputs: [
   { label: 'Paintable area', expr: '[0, 1300, 2200, 3100, 4000][bhk]', fmt: 'num', unit: 'sq ft' },
   { label: 'Paint and labour', expr: 'o[0] * [0, 14, 19, 26][grade]', fmt: 'inr' },
   { label: 'Putty work', expr: 'putty ? o[0] * 8 : o[0] * 2', fmt: 'inr' },
   { label: 'Approx. total before GST', expr: 'o[1] + o[2]', fmt: 'inr', big: true },
   { label: 'Working days', expr: 'Math.ceil(bhk * 2 + putty * 2)', fmt: 'num' }
  ],
  note: 'Sample tool for this demo website. Rates are examples. Damp walls, ceiling height and paint brand change the price.',
  cta: 'Book a free site visit'
 }
};
