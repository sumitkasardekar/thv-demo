module.exports = {
 look: { motif: 'chevron', shape: 'sharp', divider: 'zigzag' },
 sig: {
  type: 'compare', kick: 'Special purpose machines', title: 'Three SPMs we build most often',
  sub: 'Built and tried out at our Thudiyalur assembly unit on your own component before dispatch. Fixtures are made to your part drawing.',
  rows: ['Operation', 'Spindles', 'Cycle time', 'Job size', 'Spindle motor', 'Control', 'Floor space', 'Delivery'],
  cols: [
   { name: 'SV-2D Twin drilling', price: 'From ₹6,50,000', vals: ['Drilling and tapping, two sides', '2, fixed centre', '25 to 40 seconds', 'Up to 250 x 200 mm', '2 x 3 HP', 'PLC with HMI', '2.2 x 1.6 m', '8 to 10 weeks'] },
   { name: 'SV-FC Facing and centering', price: 'From ₹9,80,000', tag: 'Most chosen', vals: ['Face both ends and centre drill shafts', '2, opposed, servo feed', '30 to 45 seconds', 'Shafts 20 to 80 mm dia, up to 600 mm long', '2 x 5 HP', 'PLC with servo slides', '3.0 x 1.4 m', '10 to 12 weeks'] },
   { name: 'SV-R6 Rotary indexing', price: 'From ₹18,50,000', vals: ['Drill, ream, tap on 6-station table', '4 to 6 heads', '12 to 20 seconds', 'Up to 150 x 150 mm', '4 x 3 HP', 'PLC, servo index table', '2.8 x 2.8 m', '14 to 16 weeks'] }
  ],
  cta: 'Send component drawing'
 }
};
