module.exports = {
 look: { motif: 'bubbles', shape: 'round', divider: 'wave' },
 sig: {
  type: 'schedule', kick: 'A day at school', title: 'What does my child’s day look like?',
  sub: 'Our day starts at 8:30 am on Sahastradhara Road. Pick a section to see how the hours are spent, indoors and out.',
  cols: ['Time', 'Period', 'Notes'],
  tabs: [
   { name: 'Pre-primary', rows: [
    ['8:30 to 9:00 am', 'Circle time and prayer', 'Greetings, songs and the day’s weather'],
    ['9:00 to 10:00 am', 'Play-way learning', 'Letters, numbers and colours with blocks and cards'],
    ['10:00 to 10:30 am', 'Snack break', 'Healthy tiffin from home, eaten together'],
    ['10:30 to 11:30 am', 'Garden and sand play', 'Outdoors under the deodars, with a teacher for every 10 children'],
    ['11:30 am to 12:30 pm', 'Story, art and nap', 'Pick-up at 12:30 pm or move to day care']
   ] },
   { name: 'Primary', rows: [
    ['8:30 to 8:50 am', 'Assembly', 'Prayer, thought for the day and news'],
    ['8:50 am to 12:00 pm', 'English, Maths, EVS and Hindi', 'Four periods of 40 minutes with a short break'],
    ['12:00 to 12:40 pm', 'Lunch and play', 'Class teachers eat with the children'],
    ['12:40 to 2:00 pm', 'Art, music or sports', 'Rotates through the week'],
    ['2:00 to 2:30 pm', 'Reading hour', 'Library books, dispersal at 2:30 pm']
   ] },
   { name: 'Middle school', rows: [
    ['8:30 to 8:50 am', 'Assembly', 'Student-led on Fridays'],
    ['8:50 am to 12:10 pm', 'Science, Maths, English, Social Science', 'Five periods, labs twice a week'],
    ['12:10 to 12:50 pm', 'Lunch break', 'Hot lunch option from the school kitchen'],
    ['12:50 to 2:50 pm', 'Languages, computers and sports', 'Sanskrit or French from Class 6'],
    ['2:50 to 3:30 pm', 'Clubs', 'Nature club, robotics, theatre and chess']
   ] }
  ],
  cta: 'Book a school visit'
 }
};
