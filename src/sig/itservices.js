module.exports = {
 look: { motif: 'hex', shape: 'soft', divider: 'zigzag' },
 sig: {
  type: 'calc', kick: 'Project estimator', title: 'What will my app or software cost to build?',
  sub: 'Pick the size, platform and integrations. You get a ballpark cost, timeline and team size from our Madhapur team.',
  points: ['Design, build, testing and launch included', 'Fixed quote after a free one-hour scoping call', '3 months of free bug fixes after go-live'],
  inputs: [
   { id: 'screens', label: 'Screens or pages', kind: 'range', min: 3, max: 60, step: 1, value: 12 },
   { id: 'platform', label: 'Platform', kind: 'chips', options: [['Web', 1], ['Android', 2], ['Both', 3]], value: 1 },
   { id: 'integ', label: 'Integrations', kind: 'select', options: [['None', 0], ['Payment gateway', 1], ['Payments plus SMS and WhatsApp', 2], ['Tally, ERP or other software sync', 3]], value: 1 }
  ],
  outputs: [
   { label: 'Approx. project cost', expr: 'Math.round((50000 + screens * 18000 * (platform === 1 ? 1 : platform === 2 ? 1.15 : 1.9) + [0, 60000, 110000, 200000][integ]) / 5000) * 5000', fmt: 'inr', big: true },
   { label: 'Build time', expr: 'Math.max(4, Math.ceil(screens * (platform === 3 ? 1.4 : 1) / 2.5 + integ * 1.5 + 2))', fmt: 'num', unit: 'weeks' },
   { label: 'Team size', expr: 'Math.max(2, Math.min(7, Math.round(screens / 12) + (platform === 3 ? 2 : 1) + (integ > 1 ? 1 : 0)))', fmt: 'num', unit: 'people' },
   { label: 'Yearly maintenance (optional)', expr: 'Math.round(o[0] * 0.15 / 1000) * 1000', fmt: 'inr' }
  ],
  note: 'Ballpark estimate for this demo website. Final quote depends on the features we agree on in scoping.',
  cta: 'Book a scoping call'
 }
};
