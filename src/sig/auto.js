module.exports = {
 look: { motif: 'grid', shape: 'sharp', divider: 'zigzag' },
 sig: {
  type: 'track', kick: 'Service status', title: 'Is your car ready yet?',
  sub: 'Enter your car number to see where it is in our Gomti Nagar workshop. We also send updates on WhatsApp.',
  points: ['Photos of every part we replace', 'No work done without your approval', 'Free pick-up and drop in Lucknow'],
  label: 'Car number', sample: 'UP 32 KM 4471', placeholder: 'e.g. UP 32 KM 4471',
  stages: [
   ['Car received', 'Picked up from Aliganj at 9:10 am. 42,180 km on the meter.', 'done'],
   ['Inspection', 'Brake pads at 20%, AC cooling low, wiper blades worn. Report sent.', 'done'],
   ['Parts approved', 'You approved front brake pads and AC gas top-up. Estimate ₹6,850.', 'done'],
   ['Service', 'Oil, filters and brake work in progress on bay 4.', 'now'],
   ['Wash', 'Foam wash and interior vacuum.', 'next'],
   ['Ready', 'Expected by 5:30 pm today. Drop home or pick up from Vibhuti Khand.', 'next']
  ],
  cta: 'Call your service advisor'
 }
};
