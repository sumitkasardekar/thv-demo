module.exports = {
 look: { motif: 'tri', shape: 'round', divider: 'zigzag' },
 sig: {
  type: 'menu', kick: 'Service rate card', title: 'Know the price before the technician comes',
  sub: 'Starting prices for Ranchi. The technician confirms the final price after checking, and work starts only when you agree.',
  tabs: ['Plumber', 'Electrician', 'Carpenter', 'AC'],
  items: [
   ['Tap or mixer repair', 'Leak fix or washer change, per tap.', '₹199', 0],
   ['Blocked drain cleaning', 'Kitchen sink, wash basin or bathroom drain.', '₹349 onwards', 0, 'Popular'],
   ['Flush tank repair', 'Fix leaks and replace the fitting kit if needed.', '₹299 onwards', 0],
   ['Fan repair or fitting', 'Ceiling or wall fan, per fan.', '₹249', 1],
   ['Switchboard repair', 'Change switches or sockets, per board.', '₹199 onwards', 1],
   ['Wiring fault check', 'Find and fix tripping or short circuits.', '₹399 onwards', 1],
   ['Door lock fitting', 'Fit a new lock or repair an old one.', '₹299', 2],
   ['Wardrobe or bed repair', 'Hinges, channels and loose joints fixed.', '₹449 onwards', 2],
   ['Split AC wet service', 'Indoor and outdoor unit cleaned with water jet.', '₹599', 3, 'Summer pick'],
   ['AC gas top-up', 'Leak check and gas filling for split or window AC.', '₹2,499 onwards', 3]
  ],
  cta: 'Book selected services'
 }
};
