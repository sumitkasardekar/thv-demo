module.exports = {
 look: { motif: 'grid', shape: 'round', divider: 'slant' },
 sig: {
  type: 'compare', kick: 'Plans and pricing', title: 'Pick the plan that fits your shop',
  sub: 'All plans include GST billing, free updates and phone help in your language. Upgrade or add users any time.',
  rows: ['Users', 'Godowns', 'GST bills and e-way bills', 'Payment reminders on WhatsApp', 'Purchase and supplier dues', 'Route sales app', 'Custom bill format', 'Yearly price'],
  cols: [
   { name: 'Starter', price: '₹3,999 a year', vals: ['1', '1', 'yes', 'yes', 'no', 'no', 'no', '₹3,999'] },
   { name: 'Business', price: '₹8,999 a year', tag: 'Most chosen', vals: ['3', '2', 'yes', 'yes', 'yes', 'no', 'yes', '₹8,999'] },
   { name: 'Distributor', price: '₹17,999 a year', vals: ['10', '5', 'yes', 'yes', 'yes', 'yes', 'yes', '₹17,999'] }
  ],
  note: 'Sample prices for this demo website. GST extra.',
  cta: 'Start a free trial'
 }
};
