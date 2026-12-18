module.exports = {
 look: { motif: 'chevron', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Shed cost estimator', title: 'What will your factory shed or warehouse cost?',
  sub: 'Enter the length, width and height of the building and pick its use. We show the floor area, a rough steel weight and a budget range for the steel building.',
  points: ['Rates from sheds we built around Nagpur this year', 'Includes frame, roof and wall sheets, erected', 'Free site survey before the final quote'],
  inputs: [
   { id: 'len', label: 'Building length', kind: 'range', min: 20, max: 200, step: 5, value: 60, unit: 'm' },
   { id: 'wid', label: 'Building width (span)', kind: 'range', min: 10, max: 60, step: 1, value: 30, unit: 'm' },
   { id: 'ht', label: 'Eave height', kind: 'chips', options: [['6 m', 6], ['8 m', 8], ['10 m', 10], ['12 m', 12]], value: 8 },
   { id: 'rate', label: 'Building use', kind: 'chips', options: [['Warehouse', 650], ['Factory with crane', 900], ['Cold store, insulated', 1500]], value: 650 }
  ],
  outputs: [
   { label: 'Floor area', expr: 'len * wid * 10.764', fmt: 'num', unit: 'sq ft' },
   { label: 'Approx. steel in the frame', expr: 'len * wid * (20 + wid * 0.45 + (ht - 6) * 1.5 + (rate === 900 ? 12 : 0)) / 1000', fmt: 'dec', unit: 't' },
   { label: 'Budget for the steel building', expr: 'Math.round(o[0] * rate * (1 + (ht - 8) * 0.03))', fmt: 'inr', big: true },
   { label: 'Works out to per sq ft', expr: 'o[2] / o[0]', fmt: 'inr' },
   { label: 'Time after foundation is ready', expr: 'o[0] < 15000 ? "About 6 to 8 weeks" : o[0] < 50000 ? "About 8 to 12 weeks" : "About 12 to 18 weeks"', fmt: 'text' }
  ],
  note: 'Budget estimate only, before GST. Civil work, floor, doors and electricals are extra. The final price depends on wind load, crane capacity and steel rates on the day.',
  cta: 'Book a free site survey'
 }
};
