module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'schedule', kick: 'OPD timings', title: 'When our doctors and physiotherapists are in',
  sub: 'Book a slot on call or WhatsApp to keep the wait short. Bring old X-rays and reports to your first visit.',
  cols: ['Days', 'Time', 'At'],
  tabs: [
   { name: 'Joints and fractures', rows: [['Monday to Saturday', '10 am to 2 pm', 'Boring Road clinic'], ['Monday, Wednesday, Friday', '5 pm to 8 pm', 'Boring Road clinic']] },
   { name: 'Spine clinic', rows: [['Tuesday and Thursday', '11 am to 3 pm', 'Boring Road clinic'], ['Saturday', '5 pm to 8 pm', 'Boring Road clinic']] },
   { name: 'Sports injuries', rows: [['Tuesday and Friday', '6 pm to 8:30 pm', 'Boring Road clinic'], ['Sunday', '9 am to 12 noon, by appointment', 'Boring Road clinic']] },
   { name: 'Physiotherapy', rows: [['Monday to Saturday', '7 am to 1 pm', 'Kankarbagh wing'], ['Monday to Saturday', '4 pm to 8 pm', 'Kankarbagh wing'], ['Home visits', 'On request', 'Within 8 km of the clinic']] },
   { name: 'X-ray', rows: [['Monday to Saturday', '9 am to 8:30 pm', 'Boring Road clinic'], ['Sunday', '9 am to 12 noon', 'Boring Road clinic']] }
  ],
  note: 'Sample timings for this demo website. For serious injuries or emergencies, call 112 or go to the nearest hospital emergency.',
  cta: 'Book a consultation'
 }
};
