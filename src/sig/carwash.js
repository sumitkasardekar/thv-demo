module.exports = {
 look: { motif: 'bubbles', shape: 'round', divider: 'wave' },
 sig: {
  type: 'compare', kick: 'Wash packages', title: 'Pick the clean your car needs',
  sub: 'Prices for a sedan at our MVP Colony studio. Hatchbacks pay a little less, SUVs a little more.',
  rows: ['Foam wash and tyre shine', 'Interior vacuum', 'Dashboard and door pads cleaned', 'Seats and roof deep cleaned', 'Underbody wash', 'Machine paint polish', 'Time needed'],
  cols: [
   { name: 'Quick Foam', price: '₹499', vals: ['yes', 'yes', 'no', 'no', 'no', 'no', '45 minutes'] },
   { name: 'Full Clean', price: '₹1,299', tag: 'Most chosen', vals: ['yes', 'yes', 'yes', 'no', 'yes', 'no', '2 hours'] },
   { name: 'Deep Detail', price: '₹3,499', vals: ['yes', 'yes', 'yes', 'yes', 'yes', 'no', '4 hours'] },
   { name: 'Shine & Protect', price: '₹6,999', vals: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes', '1 day'] }
  ],
  note: 'Sample prices for this demo website, before GST. Very dirty interiors or pet hair may cost extra; we tell you before we start.',
  cta: 'Book a slot'
 }
};
