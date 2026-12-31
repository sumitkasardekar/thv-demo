module.exports = {
 look: { motif: 'plus', shape: 'round', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Project estimator', title: 'What will my website cost?',
  sub: 'Pick the type of site, number of pages and extras. You get a ballpark price and timeline before we even talk.',
  points: ['Fixed quote after a free intro call', 'You own the domain, code and files', '30 days of free fixes after launch'],
  inputs: [
   { id: 'kind', label: 'Type of site', kind: 'chips', options: [['Business site', 1], ['Online store', 2], ['Landing page', 3]], value: 1 },
   { id: 'pages', label: 'Pages or product categories', kind: 'range', min: 1, max: 30, step: 1, value: 6 },
   { id: 'brand', label: 'Need a logo and brand kit too?', kind: 'chips', options: [['No', 0], ['Yes', 1]], value: 0 }
  ],
  outputs: [
   { label: 'Approx. price', expr: 'Math.round(((kind === 2 ? 70000 : kind === 3 ? 22000 : 30000) + pages * (kind === 2 ? 4000 : 5500) + brand * 35000) / 1000) * 1000', fmt: 'inr', big: true },
   { label: 'Time to launch', expr: 'Math.max(2, Math.ceil(pages / 3) + (kind === 2 ? 3 : 1) + brand * 2)', fmt: 'num', unit: 'weeks' },
   { label: 'Design rounds included', expr: 'kind === 3 ? 1 : 2', fmt: 'num' },
   { label: 'Optional care plan', expr: '3500', fmt: 'inr', unit: 'a month' }
  ],
  note: 'Ballpark estimate for this demo website. The final quote depends on the features we agree on.',
  cta: 'Start a project'
 }
};
