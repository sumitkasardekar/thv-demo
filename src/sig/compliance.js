module.exports = {
 look: { motif: 'dots', shape: 'round', divider: 'wave', v: 1 },
 sig: {
  type: 'compare', kick: 'Pick a structure', title: 'Proprietorship, LLP or private limited?',
  sub: 'The three most common ways to set up a small business, side by side. We explain which fits you on a free call.',
  rows: ['Owners', 'Separate legal identity', 'Owners\' personal liability', 'Raising investment', 'Yearly filings', 'Our setup fee'],
  cols: [
   { name: 'Proprietorship', price: 'From ₹2,999', vals: ['1', 'no', 'Not limited', 'Hard', 'Low', '₹2,999'] },
   { name: 'LLP', price: 'From ₹7,999', vals: ['2 or more partners', 'yes', 'Limited to agreed share', 'Limited', 'Medium', '₹7,999'] },
   { name: 'Private limited', price: 'From ₹9,999', tag: 'Most chosen by startups', vals: ['2 or more shareholders', 'yes', 'Limited to shares', 'Easier', 'Higher', '₹9,999'] }
  ],
  note: 'Sample fees for this demo website. Government fees and stamp duty extra. General information, not legal advice.',
  cta: 'Book a free first call'
 }
};
