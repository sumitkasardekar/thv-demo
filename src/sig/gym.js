module.exports = {
 look: { motif: 'stripes', shape: 'sharp', divider: 'zigzag', family: 'industrial', v: 0 },
 sig: {
  type: 'calc', kick: 'BMI and calorie check', title: 'Where am I starting from?',
  sub: 'Enter your height, weight, goal and how active you are. See your BMI, daily calories and protein target to start with.',
  points: ['Uses Asian BMI cut-offs, which suit Indian bodies better', 'Your coach fine-tunes this in the first week', 'Free body assessment at Baner or Kothrud'],
  inputs: [
   { id: 'height', label: 'Height', kind: 'range', min: 140, max: 200, step: 1, value: 168, unit: 'cm' },
   { id: 'weight', label: 'Weight', kind: 'range', min: 40, max: 140, step: 1, value: 72, unit: 'kg' },
   { id: 'goal', label: 'Goal', kind: 'chips', options: [['Lose', -1], ['Maintain', 0], ['Gain', 1]], value: -1 },
   { id: 'activity', label: 'How active are you?', kind: 'select', options: [['Desk job, little exercise', 1.2], ['Light exercise 1 to 3 days', 1.375], ['Exercise 3 to 5 days', 1.55], ['Hard training 6 days', 1.725]], value: 1.375 }
  ],
  outputs: [
   { label: 'Your BMI', expr: 'Math.round(weight / Math.pow(height / 100, 2) * 10) / 10', fmt: 'dec' },
   { label: 'BMI category', expr: 'o[0] < 18.5 ? "Underweight" : o[0] < 23 ? "Healthy range" : o[0] < 25 ? "Overweight" : "Obese range"', fmt: 'text' },
   { label: 'Calories per day', expr: 'Math.max(1200, Math.round(((10 * weight + 6.25 * height - 150 - 78) * activity + goal * 400) / 10) * 10)', fmt: 'num', unit: 'kcal', big: true },
   { label: 'Protein per day', expr: 'Math.round(weight * (goal === 1 ? 1.8 : goal === -1 ? 1.6 : 1.2))', fmt: 'num', unit: 'g' }
  ],
  note: 'General guidance for healthy adults, not medical advice. Check with your doctor if you have a health condition.',
  cta: 'Book a free assessment'
 }
};
