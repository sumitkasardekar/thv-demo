module.exports = {
 look: { motif: 'waves', shape: 'round', divider: 'curve', v: 1 },
 sig: {
  type: 'calc', kick: 'AC tonnage finder', title: 'Which AC size does your room need?',
  sub: 'Tell us the room size, how much sun it gets and how many people use it. We suggest the tonnage and show the likely bill.',
  points: ['Sized for Jaipur summers that cross 45°C', 'Free site visit before you buy', 'Same-day installation in most areas'],
  inputs: [
   { id: 'area', label: 'Room size', kind: 'range', min: 80, max: 600, step: 10, value: 150, unit: 'sq ft' },
   { id: 'sun', label: 'Sunlight in the room', kind: 'chips', options: [['Shaded', 0], ['Some sun', 1], ['Top floor, full sun', 2]], value: 1 },
   { id: 'people', label: 'People usually in the room', kind: 'range', min: 1, max: 8, step: 1, value: 2 }
  ],
  outputs: [
   { label: 'Suggested AC size', expr: 'Math.max(1, Math.ceil((area / 130 * (1 + sun * 0.12) + Math.max(0, people - 2) * 0.1) * 2) / 2)', fmt: 'dec', unit: 'ton' },
   { label: 'AC type we suggest', expr: "o[0] <= 1 ? 'Window AC or 1 ton inverter split' : o[0] <= 2 ? o[0] + ' ton 5-star inverter split' : 'Two split units or a cassette AC'", fmt: 'text' },
   { label: 'Approx. price with installation', expr: 'Math.round(o[0] * 26000 + 3500 + (o[0] > 2 ? 6000 : 0))', fmt: 'inr' },
   { label: 'Units used a month (8 hours a day)', expr: 'Math.round(o[0] * 0.8 * 8 * 30)', fmt: 'num', unit: 'units' },
   { label: 'Monthly power cost', expr: 'Math.round(o[3] * 7)', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Power cost uses about ₹7 a unit and an inverter AC at 24°C. Our technician confirms the size at site.',
  cta: 'Book a free site visit'
 }
};
