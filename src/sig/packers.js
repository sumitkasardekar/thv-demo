module.exports = {
 look: { motif: 'stripes', shape: 'soft', divider: 'wave' },
 sig: {
  type: 'calc', kick: 'Moving estimate', title: 'What will your move cost?',
  sub: 'Pick your home size, distance and floor. We show a ballpark price, team size and truck for a full pack and move.',
  points: ['Packing material, loading, transit and unpacking included', 'Same-day moves inside Bengaluru for 1 and 2 BHK', 'Transit cover on request'],
  inputs: [
   { id: 'bhk', label: 'Home size', kind: 'select', options: [['1 BHK', 1], ['2 BHK', 2], ['3 BHK', 3], ['4 BHK or villa', 4]], value: 2 },
   { id: 'dist', label: 'Distance', kind: 'range', min: 2, max: 2000, step: 1, value: 12, unit: 'km' },
   { id: 'floor', label: 'Floor and lift', kind: 'chips', options: [['Ground or lift', 0], ['1st or 2nd, no lift', 1], ['3rd and up, no lift', 2]], value: 0 },
   { id: 'car', label: 'Car transport', kind: 'select', options: [['No car', 0], ['Hatchback', 1], ['Sedan or SUV', 2]], value: 0 }
  ],
  outputs: [
   { label: 'Estimated cost', expr: 'Math.round(([9000, 14500, 21000, 29000][bhk - 1] + Math.max(0, dist - 40) * (bhk * 12 + 22) + floor * bhk * 1500 + (car === 0 ? 0 : dist <= 40 ? 2500 : (car === 1 ? 4500 : 6000) + dist * 5)) / 100) * 100', fmt: 'inr', big: true },
   { label: 'Team size', expr: 'bhk + 1 + (floor === 2 ? 1 : 0)', fmt: 'num', unit: 'people' },
   { label: 'Truck', expr: '["14 ft truck", "17 ft truck", "19 ft truck", "22 ft container"][bhk - 1] + (car > 0 && dist > 40 ? ", car on a separate carrier" : "")', fmt: 'text' },
   { label: 'Time on the road', expr: 'dist <= 40 ? "Same day" : Math.ceil(dist / 350) + 1 + " days"', fmt: 'text' }
  ],
  note: 'Ballpark estimate before GST. We confirm the price after a free video or home survey.',
  cta: 'Book a free survey'
 }
};
