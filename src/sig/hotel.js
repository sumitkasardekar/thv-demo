module.exports = {
 look: { motif: 'arcs', shape: 'soft', divider: 'curve', v: 1 },
 sig: {
  type: 'compare', kick: 'Rooms and halls', title: 'Pick the room or hall that fits your trip',
  sub: 'All rooms are in our restored haveli near Lake Pichola. Rates shown are for December weekdays.',
  rows: ['Bed or capacity', 'View', 'Size', 'Breakfast', 'Rooftop dinner', 'Best for', 'Price'],
  cols: [
   { name: 'Deluxe room', price: '₹4,800 a night', vals: ['Queen bed, 2 guests', 'Garden', '220 sq ft', 'yes', 'no', 'Couples on a short trip', '₹4,800 a night'] },
   { name: 'Lake view room', price: '₹7,200 a night', tag: 'Most chosen', vals: ['King bed, 2 guests', 'Lake and hills', '260 sq ft', 'yes', 'no', 'Sunset from your window seat', '₹7,200 a night'] },
   { name: 'Heritage suite', price: '₹12,500 a night', vals: ['King bed and sitting room, 3 guests', 'Lake and City Palace', '450 sq ft', 'yes', 'yes', 'Honeymoons and anniversaries', '₹12,500 a night'] },
   { name: 'Banquet hall', price: '₹1,350 a plate', vals: ['Up to 400 guests', 'Indoor with courtyard', '6,000 sq ft', 'no', 'no', 'Weddings and conferences', 'From ₹1,350 a plate'] }
  ],
  note: 'Sample rates for this demo website. Taxes extra. Peak season and wedding dates are priced on request.',
  cta: 'Check dates'
 }
};
