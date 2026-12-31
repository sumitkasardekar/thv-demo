module.exports = {
 look: { motif: 'stripes', shape: 'round', divider: 'zigzag' },
 sig: {
  type: 'schedule', kick: 'Truck route', title: 'Where to find the truck this week',
  sub: 'Both Chhattis Bites trucks park at these spots from 6 pm. Order ahead on WhatsApp and pick up without waiting.',
  cols: ['Day', 'Spot', 'Hours'],
  tabs: [
   { name: 'Truck 1', rows: [['Monday and Tuesday', 'Telibandha Talab, Marine Drive', '6 pm to 11 pm'], ['Wednesday and Thursday', 'Shankar Nagar Main Road', '6 pm to 11 pm'], ['Friday to Sunday', 'Telibandha Talab, Marine Drive', '5 pm to 11:30 pm']] },
   { name: 'Truck 2', rows: [['Monday to Wednesday', 'Pandri, near the cloth market', '6 pm to 10:30 pm'], ['Thursday and Friday', 'Naya Raipur, near the college gate', '12 noon to 4 pm'], ['Saturday and Sunday', 'Booked for events, check WhatsApp', 'As booked']] },
   { name: 'Event days', rows: [['Weekends in wedding season', 'Weddings and sangeet across Raipur', 'Booked in advance'], ['Weekdays', 'Office lunches and college fests', '12 noon to 4 pm']] }
  ],
  note: 'Sample route for this demo website. Spots can change for weather or events; the day\'s spot is posted on WhatsApp by 4 pm.',
  cta: 'Get the route on WhatsApp'
 }
};
