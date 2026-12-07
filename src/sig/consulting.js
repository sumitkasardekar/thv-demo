module.exports = {
 look: { motif: 'arcs', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'quiz', kick: 'Business health check', title: 'Where should your business focus first?',
  sub: 'Answer three quick questions. We point you to the area where a few months of work will pay back the most.',
  points: ['Based on 200+ projects with Mumbai businesses', 'Takes under a minute', 'Free 45-minute follow-up call at Andheri East'],
  questions: [
   { q: 'What stage is your business at?', options: [['Starting out, under 3 years', 3], ['Steady, growing slowly', 1], ['Growing fast, things feel stretched', 2], ['Family business, next generation joining', 0]] },
   { q: 'What is your biggest problem today?', options: [['Profits are thin even when sales are good', 0], ['Orders get delayed and work is redone', 1], ['Hard to hire and keep good people', 2], ['Need money or a plan for expansion', 3]] },
   { q: 'How big is your team?', options: [['Under 15 people', 3], ['15 to 50 people', 1], ['50 to 200 people', 2], ['Over 200 people', 0]] }
  ],
  results: [
   ['Costs and cash flow', 'Start with a cost review and a 13-week cash plan. Most clients find 5% to 12% savings in purchase, power and wastage within one quarter.'],
   ['Processes and systems', 'Map how an order moves from enquiry to delivery. Simple SOPs, checklists and a daily review meeting cut delays and rework.'],
   ['People and hiring', 'Set clear roles, a salary structure and a hiring process. Then fix reviews and training so good people stay.'],
   ['Growth plan and funding', 'Build a three-year plan and a bank-ready project report. We help you pick the right mix of loans, subsidies and investors.']
  ],
  cta: 'Book a free follow-up call'
 }
};
