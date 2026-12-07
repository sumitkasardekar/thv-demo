module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Camera planner', title: 'How many cameras does your place need?',
  sub: 'Count the rooms, floors and outdoor points you want covered. We suggest cameras, recorder storage and an approximate fitted price.',
  points: ['2 MP HD cameras with night vision', 'Recording with H.265 compression', 'Free site visit in Aurangabad city'],
  inputs: [
   { id: 'rooms', label: 'Rooms or areas inside', kind: 'range', min: 1, max: 30, step: 1, value: 4 },
   { id: 'floors', label: 'Floors', kind: 'range', min: 1, max: 6, step: 1, value: 2 },
   { id: 'outdoor', label: 'Outdoor points', kind: 'range', min: 0, max: 20, step: 1, value: 2 },
   { id: 'rec', label: 'Keep recordings for', kind: 'chips', options: [['7 days', 7], ['15 days', 15], ['30 days', 30]], value: 15 }
  ],
  outputs: [
   { label: 'Cameras', expr: 'rooms + floors + outdoor', fmt: 'num', big: true },
   { label: 'Recorder', expr: 'o[0] <= 4 ? "4 channel NVR" : o[0] <= 8 ? "8 channel NVR" : o[0] <= 16 ? "16 channel NVR" : o[0] <= 32 ? "32 channel NVR" : "Two 32 channel NVRs"', fmt: 'text' },
   { label: 'Storage needed', expr: 'Math.ceil(o[0] * 20 * rec / 1000)', fmt: 'num', unit: 'TB' },
   { label: 'Approx. cost, fitted', expr: 'Math.round((o[0] * 3400 + (o[0] <= 4 ? 5500 : o[0] <= 8 ? 8000 : o[0] <= 16 ? 13500 : o[0] <= 32 ? 26000 : 52000) + o[2] * 4200 + 2500) / 500) * 500', fmt: 'inr' }
  ],
  note: 'Sample estimate before GST. Cabling over 30 m per camera and poles are extra. Final plan after a site visit.',
  cta: 'Book a site visit'
 }
};
