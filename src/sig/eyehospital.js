module.exports = {
 look: { motif: 'rings', shape: 'soft', divider: 'none', v: 0 },
 sig: {
  type: 'compare', kick: 'Vision correction options', title: 'LASIK, SMILE, ICL or glasses?',
  sub: 'How the common ways to correct power compare. A detailed eye test and corneal scan at Anna Nagar tells us which ones suit your eyes.',
  rows: ['Procedure time', 'Back to work', 'Suits', 'Thin cornea', 'Reversible', 'Price range (both eyes)'],
  cols: [
   { name: 'LASIK', tag: 'Most chosen', vals: ['About 15 minutes', '1 to 2 days', 'Power up to about -8, with cylinder', 'no', 'no', '₹35,000 to ₹70,000'] },
   { name: 'SMILE', vals: ['About 15 minutes', '2 to 3 days', 'Myopia with cylinder, active lifestyles', 'Sometimes', 'no', '₹90,000 to ₹1,30,000'] },
   { name: 'ICL', vals: ['About 30 minutes per eye', '3 to 5 days', 'High power, up to about -18', 'yes', 'yes', '₹1,20,000 to ₹1,80,000'] },
   { name: 'Glasses', vals: ['Same day', 'Same day', 'Everyone, any power', 'yes', 'yes', '₹1,500 to ₹15,000'] }
  ],
  note: 'Typical ranges only. Suitability and results depend on your eye test, and our doctor explains the options before you decide.',
  cta: 'Book a refractive check-up'
 }
};
