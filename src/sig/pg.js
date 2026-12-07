module.exports = {
 look: { motif: 'stripes', shape: 'round', divider: 'wave' },
 sig: {
  type: 'compare', kick: 'Room options', title: 'Compare rooms and rent before you visit',
  sub: 'Rooms at Madhurawada and MVP Colony, for men and women in separate buildings. Rent includes three meals a day.',
  rows: ['Meals', 'AC', 'Laundry', 'Wi-Fi', 'Housekeeping', 'Security deposit', 'Monthly rent'],
  cols: [
   { name: 'Single room', vals: ['3 meals a day', 'yes', 'Twice a week', 'yes', 'Daily', '₹15,000', '₹11,500 to ₹13,000'] },
   { name: 'Twin sharing', tag: 'Most chosen', vals: ['3 meals a day', 'AC or non-AC', 'Twice a week', 'yes', 'Daily', '₹10,000', '₹7,500 to ₹9,000'] },
   { name: 'Triple sharing', vals: ['3 meals a day', 'no', 'Once a week', 'yes', 'Alternate days', '₹8,000', '₹6,000 to ₹6,800'] }
  ],
  note: 'Rents vary by building and AC choice. Deposit is refundable with one month’s notice.',
  cta: 'Book a room visit'
 }
};
