module.exports = {
 look: { motif: 'waves', shape: 'pill', divider: 'curve' },
 sig: {
  type: 'compare', kick: 'Country comparison', title: 'Canada, UK, Germany or Australia?',
  sub: 'The numbers students from Amritsar ask us about most, side by side. We match them to your marks, budget and test scores.',
  rows: ['Tuition per year', 'Living cost per year', 'Post-study work', 'Main intakes', 'Work during studies', 'English test'],
  cols: [
   { name: 'Canada', tag: 'Most asked', vals: ['CAD 18,000 to 35,000', 'About CAD 22,000 (₹13 lakh)', 'Up to 3 years, by course length', 'January, May, September', '24 hours a week', 'IELTS or PTE'] },
   { name: 'UK', vals: ['£15,000 to 26,000', '£12,000 to 16,000, more in London', '18 months to 2 years (Graduate route)', 'January, September', '20 hours a week', 'IELTS UKVI or PTE'] },
   { name: 'Germany', vals: ['Almost free at public universities, private €10,000 to 20,000', 'About €12,000 (blocked account)', '18 months to find a job', 'April, October', '140 full days a year', 'IELTS, plus German for many courses'] },
   { name: 'Australia', vals: ['AUD 25,000 to 45,000', 'About AUD 30,000', '2 to 3 years, by degree', 'February, July, November', '48 hours a fortnight', 'IELTS or PTE'] }
  ],
  note: 'Approximate figures for this demo website. Visa and fee rules change often, so we confirm the latest at your counselling session.',
  cta: 'Book free counselling'
 }
};
