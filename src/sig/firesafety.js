module.exports = {
 look: { motif: 'tri', shape: 'sharp', divider: 'slant', v: 1 },
 sig: {
  type: 'calc', kick: 'Extinguisher planner', title: 'How many extinguishers does my site need?',
  sub: 'Enter your floor area, floors and the type of site. See a rough count and cost for portable extinguishers.',
  points: ['Site survey by our engineer', 'Supply, fitting and service tags', 'Refilling on site every year'],
  inputs: [
   { id: 'area', label: 'Floor area per floor', kind: 'range', min: 1000, max: 50000, step: 500, value: 8000, unit: 'sq ft' },
   { id: 'floors', label: 'Floors', kind: 'range', min: 1, max: 20, step: 1, value: 3 },
   { id: 'risk', label: 'Type of site', kind: 'chips', options: [['Office or school', 1], ['Shop or warehouse', 2], ['Factory', 3]], value: 1 }
  ],
  outputs: [
   { label: 'Extinguishers needed', expr: 'Math.max(2, Math.ceil(area / [0, 2000, 1500, 1000][risk])) * floors', fmt: 'num', big: true },
   { label: 'Fire alarm detectors', expr: 'Math.ceil(area / 600) * floors', fmt: 'num' },
   { label: 'Extinguishers supplied and fitted', expr: 'o[0] * [0, 2600, 2900, 3400][risk]', fmt: 'inr' },
   { label: 'Yearly refilling and checks', expr: 'o[0] * 450', fmt: 'inr' }
  ],
  note: 'Sample tool for this demo website. A rough guide only. The right number depends on your site layout, local fire rules and the survey.',
  cta: 'Book a site survey'
 }
};
