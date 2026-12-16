module.exports = {
 look: { motif: 'plus', shape: 'sharp', divider: 'none' },
 sig: {
  type: 'track', kick: 'Job status', title: 'Where is your job on our shop floor?',
  sub: 'Enter your Sutrak job number to see each step, from drawing review to dispatch from Chakan MIDC.',
  points: ['Status updated by the shift supervisor', 'Inspection report shared before dispatch', 'One planner for each customer'],
  label: 'Job number', sample: 'JW-2417', placeholder: 'e.g. JW-2417',
  stages: [
   ['Drawing reviewed', 'Spindle, SS 410, 1,200 pieces. Drawing and tolerances checked on 02 Dec.', 'done'],
   ['Material in', 'Bright bar received with mill test report, 05 Dec.', 'done'],
   ['First article approved', 'Dimension report sent and approved by your quality team on 08 Dec.', 'done'],
   ['In production', '720 of 1,200 done on CNC cell 3. In-process checks every hour.', 'now'],
   ['Final inspection', 'Lot check and report planned for 13 Dec.', 'next'],
   ['Dispatch', 'Packed in VCI bags and crates, delivery to your Bhosari gate on 14 Dec.', 'next']
  ],
  cta: 'Talk to your planner'
 }
};
