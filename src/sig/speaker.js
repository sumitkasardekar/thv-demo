module.exports = {
 look: { motif: 'lines', shape: 'sharp', divider: 'none', family: 'editorial', v: 1 },
 sig: {
  type: 'schedule', kick: 'Upcoming talks', title: 'Where I am speaking next',
  sub: 'Open talks you can attend, plus dates still free for your event. Write in early for the conference season.',
  cols: ['Date', 'Event and city', 'Topic'],
  tabs: [
   { name: 'January', rows: [['10 Jan', 'Managers offsite, Indore', 'Calm Leadership'], ['18 Jan', 'Engineering college, Bhopal', 'Students and Stress'], ['25 Jan', 'Women in business meet, Indore', 'Women Leading']] },
   { name: 'February', rows: [['6 Feb', 'Pharma sales conference, Pune', 'Small Habits, Big Change'], ['14 Feb', 'Online workshop', 'Deep Work in a Busy Office'], ['22 Feb', 'Family business forum, Ujjain', 'Family Business Next Generation']] },
   { name: 'March', rows: [['8 Mar', 'Women\'s Day talk, Nagpur', 'Women Leading'], ['15 Mar', 'Book club evening, Indore', 'The Ten Minute Habit'], ['29 Mar', 'Open date', 'Available for your event']] }
  ],
  cta: 'Invite me to speak'
 }
};
