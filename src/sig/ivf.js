module.exports = {
 look: { motif: 'rings', shape: 'round', divider: 'curve' },
 sig: {
  type: 'calc', kick: 'Pregnancy week tracker', title: 'Which week of pregnancy are you in?',
  sub: 'Enter the weeks since your last period and your usual cycle length. See your week, trimester and the next scan to plan with your doctor.',
  points: ['Counted from the first day of your last period', 'Adjusted for shorter or longer cycles', 'Scans booked at our MVP Colony hospital'],
  inputs: [
   { id: 'weeks', label: 'Weeks since your last period started', kind: 'range', min: 1, max: 40, step: 1, value: 8, unit: 'weeks' },
   { id: 'cycle', label: 'Usual cycle length', kind: 'select', options: [['21 to 24 days', 22], ['25 to 31 days', 28], ['32 to 35 days', 34]], value: 28 }
  ],
  outputs: [
   { label: 'You are in week', expr: 'Math.min(40, Math.max(1, Math.round(weeks + (28 - cycle) / 7)))', fmt: 'num', big: true },
   { label: 'Trimester', expr: "o[0] <= 13 ? 'First trimester' : o[0] <= 27 ? 'Second trimester' : 'Third trimester'", fmt: 'text' },
   { label: 'Weeks to go (about)', expr: 'Math.max(0, 40 - o[0])', fmt: 'num', unit: 'weeks' },
   { label: 'Next suggested scan', expr: "o[0] < 6 ? 'Early pregnancy scan, week 6 to 8' : o[0] < 11 ? 'NT scan, week 11 to 13' : o[0] < 18 ? 'Anomaly scan, week 18 to 22' : o[0] < 28 ? 'Growth scan, week 28 to 32' : o[0] < 36 ? 'Growth and position scan, week 36' : 'Regular check-ups till delivery'", fmt: 'text' }
  ],
  note: 'Guidance only, based on a typical 40-week pregnancy. Please consult your doctor for dates and scans.',
  cta: 'Book a pregnancy check-up'
 }
};
