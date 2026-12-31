module.exports = {
 look: { motif: 'tri', shape: 'soft', divider: 'slant', family: 'studio', v: 1 },
 sig: {
  type: 'menu', kick: 'Arena rates', title: 'Book a seat at the arena',
  sub: 'Gaming PCs, consoles and packages at our New Town arena. Add what you want and send one enquiry.',
  tabs: ['PC', 'Console', 'Packages'],
  items: [
   ['PC slot, 1 hour', 'High refresh rate monitor, mechanical keyboard and headset', '₹120', 0],
   ['PC slot, 3 hours', 'Same setup, better rate for long sessions', '₹320', 0, 'Value'],
   ['Night pass', 'Unlimited PC play from 8 pm to 11 pm', '₹299', 0],
   ['Console, 1 hour', 'Big screen and up to four controllers', '₹200', 1],
   ['Racing rig, 30 minutes', 'Wheel, pedals and seat for racing games', '₹180', 1, 'New'],
   ['Console party, 2 hours', 'Private screen for a group of four', '₹650', 1],
   ['Team bootcamp', 'Five PCs and a private room for four hours', '₹2,200', 2, 'Most booked'],
   ['Birthday party', 'Arena corner for 10 players, 3 hours, snacks', '₹4,500 onwards', 2],
   ['Stream room', 'Camera, mic and lights for one hour of streaming', '₹500', 2],
   ['Monthly pass', '30 hours of PC play across the month', '₹2,999', 2]
  ],
  cta: 'Send arena enquiry'
 }
};
