module.exports = {
 look: { motif: 'leaf', shape: 'pill', divider: 'wave' },
 sig: {
  type: 'menu', kick: 'Scrap rates', title: 'What we collect and today\'s rates',
  sub: 'Add the materials you have and send them as one pickup request. Final weight and rate are confirmed at pickup.',
  tabs: ['E-waste', 'Paper and plastic', 'Metal'],
  items: [
   ['Desktop computers', 'Old desktops and towers, drives wiped', 'Rate on inspection', 0, 'Data-safe'],
   ['Laptops', 'Working or not working', 'Rate on inspection', 0],
   ['UPS and inverter batteries', 'Lead acid batteries', '₹65 a kg', 0],
   ['Office paper', 'Sorted white paper', '₹12 a kg', 1],
   ['Cardboard and cartons', 'Flattened boxes', '₹9 a kg', 1],
   ['Hard plastic', 'Drums, crates and chairs', '₹14 a kg', 1],
   ['Iron scrap', 'Mixed iron from sites and factories', '₹28 a kg', 2, 'Most collected'],
   ['Aluminium', 'Sections, utensils and cans', '₹120 a kg', 2],
   ['Copper wire', 'Stripped copper', '₹620 a kg', 2],
   ['Brass', 'Fittings and parts', '₹380 a kg', 2]
  ],
  note: 'Sample rates for this demo website. Rates change daily with the scrap market.',
  cta: 'Book a pickup'
 }
};
