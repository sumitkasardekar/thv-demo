module.exports = {
 look: { motif: 'arcs', shape: 'pill', divider: 'curve' },
 sig: {
  type: 'quiz', kick: 'Where does it hurt?', title: 'Tell us about the pain, we suggest a starting plan',
  sub: 'Three quick questions. Your physiotherapist at Andheri West or Dadar confirms the plan at the first assessment.',
  points: ['One-on-one sessions, 45 minutes', 'Clinic or home visits', 'Written home exercise plan'],
  questions: [
   { q: 'Where is the pain?', options: [['Lower back or down the leg', 0], ['Neck or shoulder', 1], ['Knee, ankle or a sports injury', 2], ['After a surgery or fracture', 3]] },
   { q: 'How long has it been?', options: [['Less than 2 weeks', 2], ['2 weeks to 3 months', 1], ['More than 3 months', 0], ['Since my operation', 3]] },
   { q: 'What makes it worse?', options: [['Long hours at a desk or laptop', 1], ['Bending, lifting or long commutes', 0], ['Running, sport or stairs', 2], ['Walking or moving the joint after surgery', 3]] }
  ],
  results: [
   ['Back care programme', 'Assessment for slip disc or sciatica signs, pain relief in the first sessions, then core and hip strengthening. Usually 8 to 12 sessions.'],
   ['Neck and posture programme', 'Mobility work, manual therapy and desk setup advice for neck pain and frozen shoulder. Usually 6 to 10 sessions.'],
   ['Sports injury programme', 'Swelling control, strength and balance work, then a graded return to running or play. Usually 6 to 12 sessions.'],
   ['Post-surgery rehab', 'Works with your surgeon’s protocol for knee, hip or shoulder surgery and fractures. Clinic or home visits.']
  ],
  note: 'A starting suggestion only, not a diagnosis. Your physiotherapist decides the plan after assessment.',
  cta: 'Book a first assessment'
 }
};
