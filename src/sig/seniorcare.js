module.exports = {
 look: { motif: 'leaf', shape: 'soft', divider: 'wave', v: 1 },
 sig: {
  type: 'compare', kick: 'Compare stays', title: 'Which stay suits your parent?',
  sub: 'All stays include meals, a nurse on duty round the clock and daily activities. Talk to us about care needs.',
  rows: ['Who it suits', 'Room', 'Meals and laundry', 'Help with daily tasks', 'Nurse on duty', 'Activities and outings', 'Sample fee'],
  cols: [
   { name: 'Day care', price: 'From ₹12,000 a month', vals: ['Elders at home with family at work', 'Rest room by day', 'Lunch and tea', 'yes', 'yes', 'yes', '₹12,000 a month'] },
   { name: 'Assisted living', price: 'From ₹32,000 a month', tag: 'Most chosen', vals: ['Elders who need daily help', 'Shared or private', 'yes', 'yes', 'yes', 'yes', '₹32,000 a month'] },
   { name: 'Short stay', price: 'From ₹1,500 a day', vals: ['After a hospital stay or family travel', 'Shared or private', 'yes', 'yes', 'yes', 'yes', '₹1,500 a day'] }
  ],
  note: 'Sample fees for this demo website. Medicines and doctor visits are extra.',
  cta: 'Book a visit'
 }
};
