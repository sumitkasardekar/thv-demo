module.exports = {
 look: { motif: 'arcs', shape: 'soft', divider: 'slant', v: 1 },
 sig: {
  type: 'quiz', kick: 'Programme finder', title: 'Which degree at Chamundi Valley suits me?',
  sub: 'Three questions about what you enjoy and what you studied in Class 12. We suggest a programme to look at first.',
  points: ['Covers BA, BSc, BCom, BBA and BCA', 'MCom and MSc options after your degree', 'Talk to a faculty member before you apply'],
  questions: [
   { q: 'What do you enjoy most?', options: [['Numbers, money and business news', 0], ['Experiments and how things work', 1], ['Reading, writing and current affairs', 2], ['Computers and building apps', 3]] },
   { q: 'Your Class 12 stream', options: [['Commerce', 0], ['Science with Biology or Maths', 1], ['Arts or Humanities', 2], ['Science with Computer Science', 3]] },
   { q: 'Your career goal', options: [['CA, banking or running a business', 0], ['Research, labs or teaching science', 1], ['Civil services, journalism or law', 2], ['Software jobs or data roles', 3]] }
  ],
  results: [
   ['BCom or BBA', 'Accounts, tax, finance and management. Pairs well with CA or CMA coaching, and leads to MCom with us.'],
   ['BSc', 'Physics, Chemistry, Maths, Biotech or Computer Science combinations, with well-equipped labs and an MSc path.'],
   ['BA', 'History, Economics, Political Science, Journalism and English. A strong base for UPSC and KPSC exams.'],
   ['BCA', 'Programming, databases and web development, with a final-year project and campus drives through our placement cell.']
  ],
  cta: 'Talk to admissions'
 }
};
