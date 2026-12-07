module.exports = {
 look: { motif: 'spark', shape: 'soft', divider: 'zigzag' },
 sig: {
  type: 'calc', kick: 'Cable size helper', title: 'Which copper cable size does your load need?',
  sub: 'Enter the load and cable run. We work out the current, check voltage drop within 3% and suggest a Sariska copper cable size.',
  points: ['Current at 0.9 power factor single phase, 0.85 three phase', 'Ratings for PVC copper cable laid in air', 'Our Bhiwadi team can check your full load list'],
  inputs: [
   { id: 'kw', label: 'Connected load', kind: 'range', min: 1, max: 100, step: 0.5, value: 7.5, unit: 'kW' },
   { id: 'dist', label: 'Cable run', kind: 'range', min: 5, max: 300, step: 5, value: 40, unit: 'm' },
   { id: 'phase', label: 'Supply', kind: 'chips', options: [['Single phase', 1], ['Three phase', 3]], value: 3 }
  ],
  outputs: [
   { label: 'Current', expr: 'phase === 1 ? kw * 1000 / (230 * 0.9) : kw * 1000 / (1.732 * 415 * 0.85)', fmt: 'dec', unit: 'A' },
   { label: 'Size for 3% voltage drop', expr: '(phase === 1 ? 2 : 1.732) * dist * o[0] * 0.0178 / (0.03 * (phase === 1 ? 230 : 415))', fmt: 'dec', unit: 'sq mm' },
   { label: 'Suggested copper size', expr: '[1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300].find((s, k) => [17, 24, 32, 41, 57, 76, 101, 125, 151, 192, 232, 269, 300, 341, 400, 458][k] >= o[0] && s >= o[1]) || 300', fmt: 'dec', unit: 'sq mm', big: true },
   { label: 'Voltage drop at this size', expr: '(phase === 1 ? 2 : 1.732) * dist * o[0] * 0.0178 / o[2] / (phase === 1 ? 230 : 415) * 100', fmt: 'dec', unit: '%' },
   { label: 'Cable to ask for', expr: 'o[3] > 3 ? "Parallel runs or aluminium cable needed, talk to us" : (phase === 1 ? "2 core " : o[2] >= 25 ? "3.5 core " : "4 core ") + o[2] + " sq mm copper, " + (o[2] <= 6 ? "flexible or house wire" : "armoured LT cable")', fmt: 'text' }
  ],
  note: 'Guide only. Final cable size, protection and earthing must be decided by a licensed electrician as per IS 732 and site conditions.',
  cta: 'Ask for cable rates'
 }
};
