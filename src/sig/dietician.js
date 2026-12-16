module.exports = {
 look: { motif: 'waves', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'compare', kick: 'Diet plans', title: 'Choose a plan that fits your routine',
  sub: 'Clinic and online plans from our Sector 50 clinic in Noida. Every plan uses home food and a qualified dietician.',
  rows: ['Consultations', 'Written meal plan', 'Plan updates', 'WhatsApp check-ins', 'Recipes and swap lists', 'Online option', 'Fee'],
  cols: [
   { name: 'Single consultation', price: '₹1,200', vals: ['1', 'yes', 'no', 'no', 'no', 'yes', '₹1,200'] },
   { name: '1 month plan', price: '₹3,500', tag: 'Most chosen', vals: ['2', 'yes', 'Once', 'Weekly', 'yes', 'yes', '₹3,500'] },
   { name: '3 month plan', price: '₹8,999', vals: ['4', 'yes', 'Every 2 weeks', 'Weekly', 'yes', 'yes', '₹8,999'] }
  ],
  note: 'Sample fees for this demo website. Diet plans support, and do not replace, your doctor’s advice. Results differ from person to person.',
  cta: 'Book a consultation'
 }
};
