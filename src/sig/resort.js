module.exports = {
 look: { motif: 'chevron', shape: 'round', divider: 'curve', family: 'estate' },
 sig: {
  type: 'calc', kick: 'Stay cost calculator', title: 'Plan your stay in the hills',
  sub: 'Choose the nights, guests, room and season. We show the room cost, meals and the full total.',
  points: ['Breakfast and dinner from our Himachali kitchen', 'Pickup from Shimla bus stand on request'],
  inputs: [
   { id: 'nights', label: 'Nights', kind: 'range', min: 1, max: 14, step: 1, value: 2 },
   { id: 'guests', label: 'Guests', kind: 'range', min: 1, max: 8, step: 1, value: 2 },
   { id: 'room', label: 'Stay type', kind: 'select', options: [['Homestay room, 2 guests', 2200], ['Valley cottage, 2 guests', 4800], ['Family cottage, 4 guests', 7500]], value: 4800 },
   { id: 'season', label: 'Season', kind: 'chips', options: [['Off season', 0.8], ['Regular', 1], ['Peak and snow', 1.35]], value: 1 }
  ],
  outputs: [
   { label: 'Rooms or cottages needed', expr: 'Math.ceil(guests / (room === 7500 ? 4 : 2))', fmt: 'num' },
   { label: 'Room cost', expr: 'Math.round(room * season * nights * o[0])', fmt: 'inr' },
   { label: 'Meals, breakfast and dinner', expr: 'guests * nights * 950', fmt: 'inr' },
   { label: 'Total for your stay', expr: 'o[1] + o[2]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Taxes extra. Christmas and New Year week are priced on request.',
  cta: 'Check availability'
 }
};
