module.exports = {
 look: { motif: 'hex', shape: 'sharp', divider: 'zigzag', family: 'industrial' },
 sig: {
  type: 'quiz', kick: 'Quick security check', title: 'How exposed is your business?',
  sub: 'Four questions most attackers already know the answer to. See where you stand in under a minute.',
  questions: [
   { q: 'Do all staff use two-step login for email?', options: [['Yes, everyone', 0], ['Only some people', 1], ['No', 2]] },
   { q: 'When was your website or app last security tested?', options: [['In the last 12 months', 0], ['More than a year ago', 1], ['Never', 2]] },
   { q: 'Are backups kept offline or in a separate account?', options: [['Yes, and we test restoring them', 0], ['We have backups but never tested them', 1], ['Not sure', 2]] },
   { q: 'Has your team had training on scam emails and calls?', options: [['Yes, this year', 0], ['Once, long ago', 1], ['Never', 2]] }
  ],
  results: [
   ['Good habits in place', 'You have the basics covered. A yearly test and a practice phishing round will keep you sharp.'],
   ['Some gaps to close', 'A few common doors are open. A website test and a short staff session would close most of them quickly.'],
   ['High risk, act soon', 'Attackers look for exactly these gaps. Start with two-step login and tested backups this week, then book a full check.']
  ],
  points: ['Answers stay in your browser', 'Free 30 minute call to go through your result'],
  note: 'Sample tool for this demo website. This is a rough guide, not a security audit.',
  cta: 'Book a security check'
 }
};
