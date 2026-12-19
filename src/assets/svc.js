/* THV service demos: CRM board (crm.html) and WhatsApp chat (whatsapp.html). All data here is sample data. Nothing is saved or sent. */
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function inr(n) {
    var s = String(Math.round(n)); if (s.length <= 3) return '₹' + s;
    return '₹' + s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3);
  }
  function short(n) {
    if (n >= 10000000) return '₹' + (n / 10000000).toFixed(n % 10000000 ? 2 : 0).replace(/\.?0+$/, '') + ' Cr';
    if (n >= 100000) return '₹' + (n / 100000).toFixed(2).replace(/\.?0+$/, '') + ' L';
    return inr(n);
  }
  function icon(name) { var i = el('i', 'bi ' + name); i.setAttribute('aria-hidden', 'true'); return i; }
  function waHref(text) { return 'https://wa.me/?text=' + encodeURIComponent(text); }
  function now() { var d = new Date(); return d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }); }

  /* ------------------------------------------------------------------ CRM */
  var SRC = {
    web: ['Website form', 'bi-window'], wa: ['WhatsApp', 'bi-whatsapp'], maps: ['Google Maps', 'bi-geo-alt'],
    call: ['Calls', 'bi-telephone'], walk: ['Walk-in', 'bi-shop']
  };
  var FU = { today: 'Today', tomorrow: 'Tomorrow', later: 'This week' };
  // Lead: [name, need, value, source, stage, follow-up, note]
  var CRM = {
    clinic: {
      stages: ['New enquiry', 'Called back', 'Appointment booked', 'Package shared', 'Visited', 'Not coming'],
      leads: [
        ['Asha Nair', 'Full body check-up', 2499, 'web', 0, 'today', 'Asked if fasting is needed before tests.'],
        ['Rohan Mehta', 'Diabetes review', 800, 'wa', 1, 'today', 'Wants an evening slot after 7 pm.'],
        ['Farida Shaikh', 'Child vaccination', 1500, 'call', 2, 'tomorrow', 'Bring the vaccination card.'],
        ['Gurpreet Kaur', 'Physiotherapy, 10 sessions', 6000, 'maps', 3, 'today', 'Knee pain. Comparing with another centre.'],
        ['Venkat Rao', 'Senior health check-up', 3499, 'wa', 2, 'later', 'Son will bring him on Saturday.'],
        ['Meera Pillai', 'Skin consultation', 700, 'web', 0, 'tomorrow', 'Asked which days the dermatologist visits.'],
        ['Sanjay Gupta', 'Home visit for father', 1200, 'call', 4, '', 'Monthly visit fixed.'],
        ['Lakshmi Iyer', 'Lab tests', 1800, 'walk', 4, '', 'Reports shared on WhatsApp.'],
        ['Arjun Das', 'BP check-up', 600, 'maps', 5, '', 'Moved to another city.'],
        ['Nisha Verma', "Women's health consultation", 900, 'wa', 1, 'later', 'Prefers a lady doctor.']
      ]
    },
    realestate: {
      stages: ['New lead', 'Contacted', 'Site visit booked', 'Price shared', 'Booked', 'Dropped'],
      leads: [
        ['Vikram Malhotra', '3 BHK, ready to move', 9500000, 'web', 0, 'today', 'Budget up to 1 crore. Needs home loan help.'],
        ['Pooja Agarwal', '2 BHK for parents', 6200000, 'maps', 1, 'today', 'Wants ground or first floor.'],
        ['Imran Qureshi', 'Shop on main road', 4500000, 'call', 2, 'tomorrow', 'Site visit Sunday 11 am.'],
        ['Kavita Joshi', '3 BHK, park facing', 11200000, 'wa', 3, 'today', 'Asked for payment plan and floor rise charges.'],
        ['Rahul Sinha', '2 BHK investment', 5800000, 'web', 0, 'later', 'NRI, prefers WhatsApp video call.'],
        ['Deepa Menon', '4 BHK duplex', 18500000, 'walk', 3, 'tomorrow', 'Second visit with family planned.'],
        ['Harish Chauhan', '2 BHK', 6400000, 'wa', 4, '', 'Booking amount received.'],
        ['Sneha Kulkarni', '3 BHK', 8900000, 'maps', 5, '', 'Chose a project closer to her office.'],
        ['Abdul Rahman', 'Plot, 200 sq yd', 7200000, 'call', 1, 'later', 'Interested in corner plots only.']
      ]
    },
    coaching: {
      stages: ['New enquiry', 'Counselled', 'Demo class booked', 'Fees shared', 'Enrolled', 'Not joining'],
      leads: [
        ['Aditya Sharma', 'JEE 2-year course', 145000, 'web', 0, 'today', 'Class 10 student, parent called.'],
        ['Ishita Bose', 'NEET crash course', 45000, 'wa', 1, 'today', 'Asked about hostel near the centre.'],
        ['Kunal Yadav', 'Class 11 maths', 38000, 'maps', 2, 'tomorrow', 'Demo class Saturday 4 pm.'],
        ['Sana Khan', 'NEET 1-year course', 98000, 'call', 3, 'today', 'Asked about scholarship test.'],
        ['Manish Patel', 'Foundation, class 9', 52000, 'walk', 2, 'later', 'Father wants to meet the faculty.'],
        ['Riya Desai', 'JEE weekend batch', 65000, 'web', 3, 'tomorrow', 'Wants instalment option.'],
        ['Tanvi Reddy', 'Class 12 physics', 30000, 'wa', 4, '', 'Joined the evening batch.'],
        ['Om Prakash', 'JEE 2-year course', 145000, 'maps', 5, '', 'Joined a school-integrated program.'],
        ['Neha Tiwari', 'NEET 2-year course', 155000, 'web', 0, 'later', 'Asked for past results page.'],
        ['Yash Jain', 'Class 10 science', 28000, 'call', 4, '', 'Fees paid in two parts.']
      ]
    },
    manufacturing: {
      stages: ['New RFQ', 'Contacted', 'Meeting or sample', 'Quotation sent', 'Order won', 'Lost'],
      leads: [
        ['Prakash Industries (sample)', '500 machined flanges', 420000, 'web', 0, 'today', 'Drawing received as PDF.'],
        ['Shah Auto Parts (sample)', 'Brackets, monthly supply', 1150000, 'call', 1, 'today', 'Needs PPAP documents.'],
        ['Nair Pumps (sample)', 'Impeller castings', 680000, 'maps', 2, 'tomorrow', 'Sample to be sent by courier.'],
        ['Bharat Agro Tools (sample)', 'Gear blanks', 350000, 'wa', 3, 'today', 'Asked for 45 day credit.'],
        ['Kapoor Engineering (sample)', 'Fabricated frames', 960000, 'web', 3, 'later', 'Comparing two quotes.'],
        ['Singh Tractors (sample)', 'Shafts, trial order', 210000, 'walk', 4, '', 'Trial order confirmed.'],
        ['Rao Valves (sample)', 'Valve bodies', 540000, 'call', 5, '', 'Price too high for them.'],
        ['Gupta Electricals (sample)', 'Sheet metal enclosures', 280000, 'web', 0, 'later', 'Found us on Google.']
      ]
    },
    retail: {
      stages: ['New enquiry', 'Contacted', 'Store visit booked', 'Quote sent', 'Purchased', 'Lost'],
      leads: [
        ['Ramesh Patil', '1.5 ton split AC', 42000, 'web', 0, 'today', 'Wants installation this week.'],
        ['Anita Saxena', 'Double door fridge', 36000, 'wa', 1, 'today', 'Asked about exchange offer.'],
        ['Joseph Thomas', 'RO water purifier', 14500, 'maps', 2, 'tomorrow', 'Coming Sunday morning.'],
        ['Priya Chatterjee', 'Washing machine', 28000, 'call', 3, 'today', 'Asked for EMI options.'],
        ['Mohit Bansal', '3 ACs for office', 126000, 'web', 3, 'tomorrow', 'Needs GST invoice.'],
        ['Shalini Rawat', 'Microwave oven', 11000, 'walk', 4, '', 'Bought the 25 L model.'],
        ['Suresh Naidu', 'Air cooler', 9500, 'wa', 5, '', 'Bought online.'],
        ['Fatima Ansari', 'AC service, 2 units', 1600, 'maps', 1, 'later', 'Prefers weekend visit.'],
        ['Karan Arora', 'Smart TV, 55 inch', 52000, 'web', 0, 'later', 'Checking wall mount cost.']
      ]
    },
    salon: {
      stages: ['New enquiry', 'Contacted', 'Trial booked', 'Package shared', 'Booked', 'Lost'],
      leads: [
        ['Simran Gill', 'Bridal package', 35000, 'wa', 3, 'today', 'Wedding in February. Wants a trial first.'],
        ['Ananya Rao', 'Hair spa', 1800, 'maps', 0, 'today', 'Asked for weekday offer.'],
        ['Divya Sood', 'Keratin treatment', 6500, 'web', 2, 'tomorrow', 'Trial Saturday 3 pm.'],
        ['Rajat Khanna', 'Grooming, monthly', 2500, 'call', 1, 'today', 'Wants a fixed Sunday slot.'],
        ['Mehak Arora', 'Party make-up', 4500, 'wa', 2, 'later', 'Event next Friday.'],
        ['Nandini Iyer', 'Facial package, 6 visits', 9000, 'walk', 4, '', 'Paid for the package.'],
        ['Tara Mukherjee', 'Hair colour', 3800, 'maps', 5, '', 'Went to a salon near her home.'],
        ['Zoya Siddiqui', 'Pre-bridal, 4 sessions', 15000, 'web', 0, 'later', 'Asked for photos of past work.']
      ]
    },
    insurance: {
      stages: ['New lead', 'Needs understood', 'Options shared', 'Documents', 'Done', 'Not now'],
      leads: [
        ['Ramesh Patel', 'Term plan for family', 18000, 'web', 0, 'today', 'Two children, wants cover till age 60.'],
        ['Sunita Desai', 'Health cover for parents', 32000, 'wa', 1, 'today', 'Father is 68. Asked about waiting periods.'],
        ['Karan Bhatia', 'Car insurance renewal', 14500, 'call', 2, 'tomorrow', 'Renewal due in 12 days.'],
        ['Anjali Rao', 'Home loan guidance', 45000, 'maps', 3, 'today', 'Salary documents pending.'],
        ['Mohit Jain', 'Business insurance for shop', 22000, 'walk', 1, 'later', 'Electronics shop, needs fire and theft cover.'],
        ['Fatima Khan', 'Child education plan', 50000, 'web', 2, 'tomorrow', 'Comparing three options.'],
        ['Dinesh Yadav', 'Health cover renewal', 16000, 'wa', 4, '', 'Renewed for one more year.'],
        ['Prakash Nair', 'Personal loan guidance', 25000, 'call', 5, '', 'Decided to wait till next year.'],
        ['Shalini Mehra', 'Two-wheeler insurance', 2800, 'web', 0, 'later', 'New scooter, delivery next week.']
      ]
    },
    ca: {
      stages: ['Enquiry', 'Meeting', 'Proposal', 'Documents', 'Engaged', 'Not going ahead'],
      leads: [
        ['Neeraj Goyal', 'GST registration and returns', 24000, 'web', 0, 'today', 'New trading business, starts next month.'],
        ['Ritu Saxena', 'Income tax filing', 3500, 'wa', 1, 'today', 'Salary plus rental income.'],
        ['Om Prakash', 'Company registration', 18000, 'call', 2, 'tomorrow', 'Two partners, wants a private limited company.'],
        ['Zoya Merchant', 'Monthly accounting', 60000, 'maps', 3, 'today', 'Restaurant, 12 staff, uses Tally.'],
        ['Sameer Kapoor', 'Trademark filing', 9000, 'web', 1, 'later', 'Brand name for a clothing label.'],
        ['Geeta Bansal', 'Property agreement review', 7500, 'walk', 2, 'tomorrow', 'Buying a flat, agreement ready.'],
        ['Hitesh Shah', 'Yearly audit', 45000, 'call', 4, '', 'Engagement letter signed.'],
        ['Nandini Pillai', 'Income tax notice reply', 6000, 'wa', 5, '', 'Handled by a family friend.'],
        ['Tarun Arora', 'Payroll and TDS', 36000, 'web', 0, 'later', 'Startup with 20 people.']
      ]
    },
    travel: {
      stages: ['Enquiry', 'Itinerary sent', 'Advance paid', 'Booked', 'Travelled', 'Dropped'],
      leads: [
        ['Ajay Menon', 'Kerala, 5 nights, family of 4', 68000, 'web', 0, 'today', 'Wants a houseboat night.'],
        ['Priyanka Roy', 'Dubai, 4 nights, couple', 92000, 'wa', 1, 'today', 'Asked for visa help.'],
        ['Vivek Tiwari', 'Char Dham yatra, parents', 75000, 'call', 1, 'tomorrow', 'Needs helicopter option.'],
        ['Simran Kaur', 'Bali honeymoon, 6 nights', 145000, 'maps', 2, 'today', 'Balance due 30 days before travel.'],
        ['Rajesh Pillai', 'Office trip, Goa, 25 people', 310000, 'web', 3, 'later', 'Hotel confirmed, bus pending.'],
        ['Komal Shah', 'Singapore, 5 nights', 118000, 'wa', 0, 'tomorrow', 'Travelling with 2 children.'],
        ['Manoj Kumar', 'Kashmir, 6 nights', 84000, 'call', 4, '', 'Back home, asked for feedback form.'],
        ['Ayesha Siddiqui', 'Thailand, 5 nights', 72000, 'web', 5, '', 'Found a cheaper flight package.'],
        ['Gopal Krishnan', 'Andaman, 5 nights', 96000, 'walk', 1, 'later', 'Scuba diving for two.']
      ]
    },
    interiors: {
      stages: ['Enquiry', 'Site measure', 'Design and quote', 'Work started', 'Handed over', 'Dropped'],
      leads: [
        ['Sachin Kulkarni', '2 BHK full interiors', 650000, 'web', 0, 'today', 'Possession next month.'],
        ['Neha Arora', 'Modular kitchen', 280000, 'maps', 1, 'today', 'L-shaped kitchen, wants soft-close drawers.'],
        ['Faizal Ahmed', 'Office fit-out, 2,000 sq ft', 1800000, 'call', 2, 'tomorrow', 'Needs it ready in 8 weeks.'],
        ['Rekha Iyer', 'Wardrobes for 3 rooms', 210000, 'wa', 2, 'today', 'Asked for laminate samples.'],
        ['Amit Chawla', 'Shop renovation', 520000, 'walk', 3, 'later', 'Work 40% done.'],
        ['Divya Sharma', 'False ceiling and lights', 160000, 'web', 0, 'tomorrow', 'Living and dining only.'],
        ['Kunal Mehta', 'Villa interiors', 3200000, 'call', 4, '', 'Handover done, photos taken.'],
        ['Pallavi Joshi', 'Bathroom remodel', 190000, 'maps', 5, '', 'Postponed for now.'],
        ['Vinod Reddy', 'Clinic interiors', 900000, 'wa', 1, 'later', 'Dental clinic, 3 chairs.']
      ]
    },
    hotel: {
      stages: ['Enquiry', 'Menu or rooms sent', 'Advance paid', 'Confirmed', 'Event done', 'Dropped'],
      leads: [
        ['Sneha Patil', 'Birthday party, 60 guests', 54000, 'web', 0, 'today', 'Kids menu needed.'],
        ['Rohit Bajaj', 'Wedding, 300 guests', 780000, 'call', 1, 'today', 'Pure veg, Jain options.'],
        ['Meenakshi Sundaram', 'Office lunch, 40 people', 24000, 'wa', 2, 'tomorrow', 'Every Friday for 3 months.'],
        ['Aakash Gupta', '5 rooms for a family function', 62000, 'maps', 1, 'today', 'Wants rooms on one floor.'],
        ['Shabnam Ali', 'Engagement, 120 guests', 168000, 'web', 3, 'later', 'Decor theme: pastel.'],
        ['Tejas More', 'Corporate dinner, 80 people', 96000, 'call', 0, 'tomorrow', 'Needs a projector.'],
        ['Bhavna Shah', 'Anniversary dinner, 30 guests', 36000, 'wa', 4, '', 'Asked for a Google review link.'],
        ['Yusuf Khan', 'Pool party, 50 guests', 45000, 'web', 5, '', 'Booked another venue.'],
        ['Ira Banerjee', 'Weekend stay, 2 rooms', 18000, 'walk', 1, 'later', 'Late check-out requested.']
      ]
    },
    logistics: {
      stages: ['Enquiry', 'Survey', 'Quote', 'Booked', 'Delivered', 'Dropped'],
      leads: [
        ['Arvind Sharma', 'Home shifting, 3 BHK, Pune to Bengaluru', 58000, 'web', 0, 'today', 'Moving on the 15th.'],
        ['Kirti Desai', 'Office shifting, 30 desks', 95000, 'call', 1, 'today', 'Weekend move only.'],
        ['Rafiq Shaikh', 'Car transport to Delhi', 16000, 'wa', 2, 'tomorrow', 'Sedan, needs insurance cover.'],
        ['Lata Mishra', 'Monthly deliveries, 2 tonnes', 120000, 'maps', 2, 'today', 'Factory to 4 shops.'],
        ['Nitin Rane', 'Bike transport', 5500, 'web', 3, 'later', 'Pickup on Monday.'],
        ['Swati Kale', '1 BHK local shifting', 12000, 'wa', 0, 'tomorrow', 'Third floor, no lift.'],
        ['Harpreet Singh', 'Warehouse storage, 3 months', 45000, 'call', 4, '', 'Goods delivered back safely.'],
        ['Mehul Doshi', 'Piano moving', 9000, 'web', 5, '', 'Chose a local mover.'],
        ['Anita George', 'Export packing', 38000, 'walk', 1, 'later', 'Household goods to Dubai.']
      ]
    }
  };

  function initCRM() {
    var root = $('crm-app'); if (!root) return;
    var sel = $('crm-ind'), board = $('crm-board'), drawer = $('crm-drawer');
    var S = { ind: sel.value, leads: [], stages: [], brand: '', plan: 'growth' };
    var PL = { essential: 0, growth: 1, enterprise: 2 }, PN = { essential: 'Essential', growth: 'Growth', enterprise: 'Enterprise' };
    var OWN = [['Priya', 'Sales'], ['Arjun', 'Sales'], ['Neha', 'Front desk']];
    var PROB = [10, 25, 50, 70, 100, 0];
    var MODS = [['Pipeline and stages', 'essential'], ['My day follow-ups', 'essential'], ['One-tap WhatsApp', 'essential'], ['Lead sources', 'essential'], ['Team and assignment', 'growth'], ['Reply-time targets', 'growth'], ['Quotes and invoices', 'growth'], ['Sales forecast', 'enterprise'], ['Discount approvals', 'enterprise'], ['Customer portal', 'enterprise']];
    function has(p) { return PL[S.plan] >= PL[p]; }
    try { var q0 = new URLSearchParams(location.search); if (PL[q0.get('plan')] != null) S.plan = q0.get('plan'); if (q0.get('ind') && CRM[q0.get('ind')]) sel.value = q0.get('ind'); } catch (e) {}
    document.querySelectorAll('input[name=crmplan]').forEach(function (r) { r.checked = r.value === S.plan; r.addEventListener('change', function () { if (r.checked) setPlan(r.value); }); });
    function setPlan(p) { S.plan = p; document.querySelectorAll('input[name=crmplan]').forEach(function (r) { r.checked = r.value === p; }); live.textContent = 'Showing what the ' + PN[p] + ' plan includes.'; render(); if (openId != null) { var l = byId(openId); if (l) fillDrawer(l); } }
    var live = el('p', 'vh'); live.setAttribute('aria-live', 'polite'); root.appendChild(live);
    var openId = null;

    function load(ind) {
      var d = CRM[ind] || CRM.clinic;
      S.ind = ind; S.stages = d.stages.slice();
      S.brand = sel.options[sel.selectedIndex].getAttribute('data-brand') || 'our team';
      S.leads = d.leads.map(function (l, i) { return { id: i, owner: i % 3, quote: l[4] >= 3 && l[4] < 5, paid: l[4] === 4 && i % 2 === 0, name: l[0], need: l[1], value: l[2], src: l[3], stage: l[4], fu: l[5], note: l[6], phone: '+91 98' + String(100 + i * 7).slice(-3) + 'X XXX' + String(10 + i * 3).slice(-2) }; });
      render();
    }
    function first(n) { return n.replace(/\s*\(sample\)$/, '').split(' ')[0]; }
    function msg(l) { return 'Hi ' + first(l.name) + ', this is ' + S.brand + '. Just following up on your enquiry about ' + l.need.toLowerCase() + '. Is there anything I can help you with? Reply here anytime.'; }
    function byId(id) { for (var i = 0; i < S.leads.length; i++) if (S.leads[i].id === id) return S.leads[i]; }

    function moveTo(l, st, focusSel) {
      if (st === l.stage) return;
      l.stage = st; if (st >= 4) l.fu = '';
      live.textContent = 'Moved ' + l.name + ' to ' + S.stages[st] + '.';
      render();
      var card = board.querySelector('[data-id="' + l.id + '"]');
      if (card) {
        var f = card.querySelector(focusSel || '.lc-open'); if (f) f.focus({ preventScroll: true });
        if (!RM) { card.classList.add('flash'); setTimeout(function () { card.classList.remove('flash'); }, 900); }
        var wrap = board.parentNode, col = card.closest('.col');
        if (col && (col.offsetLeft < wrap.scrollLeft || col.offsetLeft + col.offsetWidth > wrap.scrollLeft + wrap.clientWidth)) wrap.scrollTo({ left: col.offsetLeft - 8, behavior: RM ? 'auto' : 'smooth' });
      }
      if (openId === l.id) fillDrawer(l);
    }

    function stageSelect(l, id, cls) {
      var s = el('select', cls); s.id = id;
      S.stages.forEach(function (n, i) { var o = el('option', null, n); o.value = i; if (i === l.stage) o.selected = true; s.appendChild(o); });
      s.addEventListener('change', function () { moveTo(l, +s.value, '.lc-sel'); });
      return s;
    }

    function cardEl(l) {
      var c = el('article', 'lcard' + (l.stage === 4 ? ' won' : l.stage === 5 ? ' lost' : ''));
      c.setAttribute('data-id', l.id); c.draggable = true;
      var o = el('button', 'lc-open'); o.type = 'button';
      o.setAttribute('aria-label', 'Open details for ' + l.name + ', ' + l.need);
      o.appendChild(el('b', null, l.name)); o.appendChild(el('span', 'lc-need', l.need));
      o.addEventListener('click', function () { openDrawer(l); });
      c.appendChild(o);
      var m = el('div', 'lc-meta');
      m.appendChild(el('span', 'lc-val', inr(l.value)));
      var s = el('span', 'lc-src'); s.appendChild(icon(SRC[l.src][1])); s.appendChild(document.createTextNode(' ' + SRC[l.src][0])); m.appendChild(s);
      if (l.fu) { var f = el('span', 'lc-fu' + (l.fu === 'today' ? ' t' : '')); f.appendChild(icon('bi-bell')); f.appendChild(document.createTextNode(' ' + FU[l.fu])); m.appendChild(f); }
      if (has('growth')) {
        var ow = el('span', 'lc-own', OWN[l.owner][0].charAt(0)); ow.title = 'Owner: ' + OWN[l.owner][0]; ow.setAttribute('aria-label', 'Owner: ' + OWN[l.owner][0]); m.appendChild(ow);
        if (l.stage === 0) { var rt = el('span', 'lc-sla'); rt.appendChild(icon('bi-stopwatch')); rt.appendChild(document.createTextNode(' Reply in 2 h')); m.appendChild(rt); }
      }
      c.appendChild(m);
      var a = el('div', 'lc-act');
      if (l.stage < 4) {
        var nb = el('button', 'lc-next'); nb.type = 'button';
        nb.setAttribute('aria-label', 'Move ' + l.name + ' to next stage: ' + S.stages[l.stage + 1]);
        nb.appendChild(icon('bi-arrow-right-circle')); nb.appendChild(document.createTextNode(' Next stage'));
        nb.addEventListener('click', function () { moveTo(l, l.stage + 1, '.lc-next'); });
        a.appendChild(nb);
      }
      var lab = el('label', 'lc-lab'); var sp = el('span', 'vh', 'Move ' + l.name + ' to'); lab.appendChild(sp);
      lab.appendChild(stageSelect(l, 'mv-' + l.id, 'lc-sel')); a.appendChild(lab);
      c.appendChild(a);
      c.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', String(l.id)); e.dataTransfer.effectAllowed = 'move'; c.classList.add('drag'); });
      c.addEventListener('dragend', function () { c.classList.remove('drag'); });
      return c;
    }

    function render() {
      board.textContent = '';
      board.style.setProperty('--cols', S.stages.length);
      S.stages.forEach(function (name, si) {
        var ls = S.leads.filter(function (l) { return l.stage === si; });
        var col = el('section', 'col' + (si === 4 ? ' cwon' : si === 5 ? ' clost' : ''));
        col.setAttribute('aria-label', name + ', ' + ls.length + ' leads');
        var h = el('header', 'col-h');
        var t = el('h3', null, name); h.appendChild(t);
        var cnt = el('span', 'col-n', String(ls.length)); cnt.setAttribute('aria-hidden', 'true'); h.appendChild(cnt);
        var v = el('p', 'col-v', ls.length ? short(ls.reduce(function (a, l) { return a + l.value; }, 0)) : '₹0'); h.appendChild(v);
        col.appendChild(h);
        var list = el('div', 'col-b');
        ls.forEach(function (l) { list.appendChild(cardEl(l)); });
        if (!ls.length) list.appendChild(el('p', 'col-empty', 'No leads here'));
        col.appendChild(list);
        col.addEventListener('dragover', function (e) { e.preventDefault(); col.classList.add('over'); });
        col.addEventListener('dragleave', function (e) { if (!col.contains(e.relatedTarget)) col.classList.remove('over'); });
        col.addEventListener('drop', function (e) { e.preventDefault(); col.classList.remove('over'); var l = byId(+e.dataTransfer.getData('text/plain')); if (l) moveTo(l, si); });
        board.appendChild(col);
      });
      stats(); sources(); followups(); mods(); funnel(); team(); quotes(); forecast();
    }

    function stats() {
      var open = 0, won = 0, wn = 0, lost = 0;
      S.leads.forEach(function (l) { if (l.stage < 4) open += l.value; else if (l.stage === 4) { won += l.value; wn++; } else lost++; });
      $('st-n').textContent = S.leads.length;
      $('st-open').textContent = short(open);
      $('st-won').textContent = short(won);
      $('st-rate').textContent = (wn + lost ? Math.round(wn * 100 / (wn + lost)) : 0) + '%';
    }

    var srcBox = $('crm-src');
    function sources() {
      var keys = Object.keys(SRC), counts = {}, total = S.leads.length, max = 0;
      keys.forEach(function (k) { counts[k] = 0; });
      S.leads.forEach(function (l) { counts[l.src]++; });
      keys.forEach(function (k) { max = Math.max(max, counts[k]); });
      var W = Math.max(200, srcBox.clientWidth || 300), RH = 52, H = keys.length * RH;
      var NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Leads by source (sample data): ' + keys.map(function (k) { return SRC[k][0] + ' ' + counts[k]; }).join(', '));
      function n(tag, at, txt) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; return e; }
      keys.forEach(function (k, i) {
        var y = i * RH, c = counts[k], pct = total ? Math.round(c * 100 / total) : 0, bw = max ? Math.max(c ? 8 : 0, (W - 2) * c / max) : 0;
        var g = n('g', { 'class': 'src-row' });
        g.appendChild(n('title', {}, SRC[k][0] + ': ' + c + ' leads (' + pct + '%)'));
        g.appendChild(n('rect', { x: 0, y: y, width: W, height: RH, fill: 'transparent' }));
        g.appendChild(n('text', { x: 0, y: y + 18, 'class': 'src-l' }, SRC[k][0]));
        g.appendChild(n('text', { x: W, y: y + 18, 'text-anchor': 'end', 'class': 'src-v' }, c + ' (' + pct + '%)'));
        g.appendChild(n('rect', { x: 0, y: y + 27, width: W, height: 12, rx: 4, 'class': 'src-t' }));
        if (bw) g.appendChild(n('rect', { x: 0, y: y + 27, width: bw, height: 12, rx: 4, 'class': 'src-b' }));
        svg.appendChild(g);
      });
      srcBox.textContent = ''; srcBox.appendChild(svg);
    }
    if (window.ResizeObserver) { var lastW = 0; new ResizeObserver(function () { var w = srcBox.clientWidth; if (Math.abs(w - lastW) > 2) { lastW = w; sources(); } }).observe(srcBox); }

    var fuBox = $('crm-fu');
    function followups() {
      fuBox.textContent = '';
      var ls = S.leads.filter(function (l) { return l.fu === 'today' && l.stage < 4; });
      if (!ls.length) { fuBox.appendChild(el('li', 'fu-empty', 'All caught up for today.')); return; }
      ls.forEach(function (l) {
        var li = el('li', 'fu-i');
        var t = el('div', 'fu-t'); t.appendChild(el('b', null, l.name)); t.appendChild(el('span', null, l.need + ' · ' + S.stages[l.stage]));
        li.appendChild(t);
        var act = el('div', 'fu-a');
        var a = el('a', 'hb wa-btn'); a.href = waHref(msg(l)); a.target = '_blank'; a.rel = 'noopener';
        a.setAttribute('aria-label', 'WhatsApp ' + l.name + ' with a ready follow-up message (opens WhatsApp, no number filled in)');
        a.appendChild(icon('bi-whatsapp')); a.appendChild(document.createTextNode(' WhatsApp'));
        act.appendChild(a);
        var d = el('button', 'hb line fu-done'); d.type = 'button'; d.setAttribute('aria-label', 'Mark follow-up with ' + l.name + ' as done');
        d.appendChild(icon('bi-check2')); d.appendChild(document.createTextNode(' Done'));
        d.addEventListener('click', function () { l.fu = ''; live.textContent = 'Follow-up with ' + l.name + ' marked done.'; render(); var nx = fuBox.querySelector('a,button'); if (nx) nx.focus(); });
        act.appendChild(d);
        li.appendChild(act); fuBox.appendChild(li);
      });
    }

    function lockNote(need, what) {
      var d = el('div', 'crm-lock');
      d.appendChild(icon('bi-lock'));
      d.appendChild(el('span', null, what + ' come with ' + PN[need] + '.'));
      var b = el('button', 'hb line'); b.type = 'button'; b.textContent = 'See it in ' + PN[need];
      b.addEventListener('click', function () { setPlan(need); });
      d.appendChild(b); return d;
    }
    function mods() {
      var box = $('crm-mods'); if (!box) return; box.textContent = '';
      box.appendChild(el('span', 'cm-h', PN[S.plan] + ' includes:'));
      MODS.forEach(function (m) {
        var on = has(m[1]), c = el('span', 'cm' + (on ? ' on' : ''));
        c.appendChild(icon(on ? 'bi-check-circle-fill' : 'bi-lock'));
        c.appendChild(document.createTextNode(' ' + m[0] + (on ? '' : ' (' + PN[m[1]] + ')')));
        box.appendChild(c);
      });
    }
    // Funnel: how many leads reached each stage (a lead at stage n has passed every stage before it). Animated bars.
    function funnel() {
      var box = $('crm-funnel'); if (!box) return; box.textContent = '';
      var n = S.stages.length - 1, tot = S.leads.length;
      for (var i = 0; i < n; i++) {
        var c = S.leads.filter(function (l) { return l.stage >= i && l.stage < 5; }).length + (i === 0 ? S.leads.filter(function (l) { return l.stage === 5; }).length : 0);
        var pct = tot ? Math.round(c * 100 / tot) : 0;
        var row = el('div', 'fn-r');
        row.appendChild(el('span', 'fn-l', S.stages[i]));
        var bar = el('span', 'fn-b'); var fill = el('i'); fill.style.width = '0%'; bar.appendChild(fill); row.appendChild(bar);
        row.appendChild(el('span', 'fn-v', c + ' (' + pct + '%)'));
        box.appendChild(row);
        (function (f, w) { requestAnimationFrame(function () { requestAnimationFrame(function () { f.style.width = w + '%'; }); }); })(fill, Math.max(pct, c ? 4 : 0));
      }
    }
    function lockPanel(id, need) {
      var p = $(id); if (!p) return null; var body = p.querySelector('.crm-pbody'); body.textContent = '';
      p.classList.toggle('locked', !has(need));
      if (!has(need)) { body.appendChild(lockNote(need, p.querySelector('h3').textContent.trim())); return null; }
      return body;
    }
    function team() {
      var body = lockPanel('crm-team', 'growth'); if (!body) return;
      var max = 1, rows = OWN.map(function (o, i) {
        var ls = S.leads.filter(function (l) { return l.owner === i; });
        var open = ls.filter(function (l) { return l.stage < 4; }).length, won = ls.filter(function (l) { return l.stage === 4; }).length, late = ls.filter(function (l) { return l.stage === 0; }).length;
        max = Math.max(max, open + won); return [o, open, won, late];
      });
      rows.forEach(function (r) {
        var row = el('div', 'tm-r');
        var who = el('span', 'tm-w'); who.appendChild(el('b', 'lc-own', r[0][0].charAt(0))); who.appendChild(el('span', null, r[0][0])); row.appendChild(who);
        var bar = el('span', 'tm-b'); var a = el('i', 'to'), w = el('i', 'tw'); a.style.width = '0%'; w.style.width = '0%'; bar.appendChild(a); bar.appendChild(w); row.appendChild(bar);
        row.appendChild(el('span', 'tm-v', r[1] + ' open, ' + r[2] + ' won' + (r[3] ? ', ' + r[3] + ' to reply' : '')));
        body.appendChild(row);
        (function (a, w, x, y) { requestAnimationFrame(function () { requestAnimationFrame(function () { a.style.width = x + '%'; w.style.width = y + '%'; }); }); })(a, w, r[1] * 100 / max, r[2] * 100 / max);
      });
      body.appendChild(el('p', 'crm-key', 'Bar: open leads (light) and won (dark).'));
    }
    function quotes() {
      var body = lockPanel('crm-quo', 'growth'); if (!body) return;
      var ls = S.leads.filter(function (l) { return l.quote; });
      if (!ls.length) { body.appendChild(el('p', 'crm-psub', 'No quotes yet. Open a lead and tap Create quote.')); return; }
      var ul = el('ul', 'qt');
      ls.forEach(function (l) {
        var st = l.stage === 4 ? (l.paid ? ['Paid', 'pd'] : ['Invoice due', 'due']) : l.stage === 5 ? ['Lost', 'ls'] : ['Quote sent', 'qs'];
        var li = el('li'); li.appendChild(el('span', 'qt-n', (l.stage === 4 ? 'INV-' : 'Q-') + (1040 + l.id)));
        li.appendChild(el('span', 'qt-w', l.name)); li.appendChild(el('b', null, inr(l.value))); li.appendChild(el('span', 'qt-s ' + st[1], st[0]));
        ul.appendChild(li);
      });
      body.appendChild(ul);
      var due = ls.filter(function (l) { return l.stage === 4 && !l.paid; }).reduce(function (a, l) { return a + l.value; }, 0);
      body.appendChild(el('p', 'crm-key', 'Payments due: ' + inr(due) + '.'));
    }
    function forecast() {
      var body = lockPanel('crm-fc', 'enterprise'); if (!body) return;
      var exp = 0, best = 0;
      S.leads.forEach(function (l) { if (l.stage < 4) { exp += l.value * PROB[l.stage] / 100; best += l.value; } });
      var won = S.leads.filter(function (l) { return l.stage === 4; }).reduce(function (a, l) { return a + l.value; }, 0);
      var top = Math.max(1, won + best);
      [['Already won', won, 'fw'], ['Likely from open leads', Math.round(exp), 'fe'], ['If every open lead closes', best, 'fb']].forEach(function (r) {
        var row = el('div', 'fc-r'); row.appendChild(el('span', 'fc-l', r[0]));
        var bar = el('span', 'fc-b'); var f = el('i', r[2]); f.style.width = '0%'; bar.appendChild(f); row.appendChild(bar);
        row.appendChild(el('b', 'fc-v', short(r[1]))); body.appendChild(row);
        (function (f, w) { requestAnimationFrame(function () { requestAnimationFrame(function () { f.style.width = w + '%'; }); }); })(f, r[1] * 100 / top);
      });
      body.appendChild(el('p', 'crm-key', 'Likely value uses the chance of closing at each stage: ' + PROB.slice(0, 4).join('%, ') + '%.'));
    }

    var lastFocus = null;
    function fillDrawer(l) {
      $('dr-name').textContent = l.name;
      var b = $('dr-body'); b.textContent = '';
      var dl = el('dl', 'dr-dl');
      [['Looking for', l.need], ['Value', inr(l.value)], ['Source', SRC[l.src][0]], ['Phone', l.phone + ' (sample)'], ['Follow-up', l.fu ? FU[l.fu] : 'None set']].forEach(function (r) {
        var w = el('div'); w.appendChild(el('dt', null, r[0])); w.appendChild(el('dd', null, r[1])); dl.appendChild(w);
      });
      b.appendChild(dl);
      var lab = el('label', 'fd dr-st'); lab.appendChild(el('span', null, 'Stage'));
      var s = stageSelect(l, 'dr-sel', ''); lab.appendChild(s); b.appendChild(lab);
      b.appendChild(el('h4', null, 'Notes and history'));
      var tl = el('ul', 'tl');
      [['bi-plus-circle', 'Enquiry came in from ' + SRC[l.src][0].toLowerCase() + '.'], ['bi-chat-left-text', l.note], ['bi-flag', 'Now at: ' + S.stages[l.stage] + '.']].forEach(function (r) {
        var li = el('li'); li.appendChild(icon(r[0])); li.appendChild(el('span', null, r[1])); tl.appendChild(li);
      });
      b.appendChild(tl);
      var act = el('div', 'dr-act');
      var a = el('a', 'hb wa-btn'); a.href = waHref(msg(l)); a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'WhatsApp ' + l.name + ' with a ready follow-up message (opens WhatsApp, no number filled in)');
      a.appendChild(icon('bi-whatsapp')); a.appendChild(document.createTextNode(' Send follow-up on WhatsApp'));
      act.appendChild(a);
      if (l.stage < 4) {
        var nb = el('button', 'hb pri'); nb.type = 'button';
        nb.appendChild(icon('bi-arrow-right-circle')); nb.appendChild(document.createTextNode(' Move to ' + S.stages[l.stage + 1]));
        nb.addEventListener('click', function () { moveTo(l, l.stage + 1); });
        act.appendChild(nb);
      }
      b.appendChild(act);
      var px = el('div', 'dr-plan');
      if (has('growth')) {
        var dl2 = el('dl', 'dr-dl');
        [['Owner', OWN[l.owner][0] + ' (' + OWN[l.owner][1] + ')'], ['Reply target', l.stage === 0 ? 'Within 2 hours' : 'Met'], ['Quote', l.quote ? 'Q-' + (1040 + l.id) + ', ' + inr(l.value) : 'Not sent yet']].forEach(function (r) { var w = el('div'); w.appendChild(el('dt', null, r[0])); w.appendChild(el('dd', null, r[1])); dl2.appendChild(w); });
        px.appendChild(el('h4', null, 'Growth tools')); px.appendChild(dl2);
        var pa = el('div', 'dr-act');
        if (!l.quote && l.stage < 4) { var qb = el('button', 'hb line'); qb.type = 'button'; qb.appendChild(icon('bi-receipt')); qb.appendChild(document.createTextNode(' Create quote')); qb.addEventListener('click', function () { l.quote = true; if (l.stage < 3) l.stage = 3; live.textContent = 'Quote Q-' + (1040 + l.id) + ' created for ' + l.name + ' (demo).'; render(); fillDrawer(l); }); pa.appendChild(qb); }
        var ob = el('label', 'fd dr-st'); ob.appendChild(el('span', null, 'Assign to')); var os = el('select'); OWN.forEach(function (o, i) { var op = el('option', null, o[0] + ' (' + o[1] + ')'); op.value = i; if (i === l.owner) op.selected = true; os.appendChild(op); }); os.addEventListener('change', function () { l.owner = +os.value; live.textContent = l.name + ' assigned to ' + OWN[l.owner][0] + '.'; render(); }); ob.appendChild(os); pa.appendChild(ob);
        px.appendChild(pa);
      } else px.appendChild(lockNote('growth', 'Owner, reply targets and quotes'));
      if (has('enterprise')) {
        px.appendChild(el('h4', null, 'Enterprise tools'));
        var ea = el('div', 'dr-act');
        var ab = el('button', 'hb line'); ab.type = 'button'; ab.appendChild(icon('bi-check2-square')); ab.appendChild(document.createTextNode(l.approved ? ' 10% discount approved' : ' Ask approval for 10% discount')); ab.disabled = !!l.approved;
        ab.addEventListener('click', function () { l.approved = true; live.textContent = 'Discount approval sent to the owner and approved (demo).'; fillDrawer(l); }); ea.appendChild(ab);
        var pb = el('button', 'hb line'); pb.type = 'button'; pb.appendChild(icon('bi-person-badge')); pb.appendChild(document.createTextNode(l.portal ? ' Portal invite ready' : ' Invite to customer portal')); pb.disabled = !!l.portal;
        pb.addEventListener('click', function () { l.portal = true; live.textContent = 'Customer portal invite prepared for ' + l.name + ' (demo, nothing sent).'; fillDrawer(l); }); ea.appendChild(pb);
        px.appendChild(ea);
      } else px.appendChild(lockNote('enterprise', 'Discount approvals and the customer portal'));
      b.appendChild(px);
      b.appendChild(el('p', 'small', 'Sample data. The WhatsApp button opens WhatsApp with the message typed in and no number filled in. Nothing is sent by this demo.'));
    }
    function openDrawer(l) {
      lastFocus = document.activeElement; openId = l.id; fillDrawer(l);
      if (drawer.showModal) drawer.showModal(); else drawer.setAttribute('open', '');
      $('dr-close').focus();
    }
    function closeDrawer() { if (drawer.close) drawer.close(); else drawer.removeAttribute('open'); }
    drawer.addEventListener('close', function () {
      var id = openId; openId = null;
      var c = board.querySelector('[data-id="' + id + '"] .lc-open');
      var t = c || lastFocus; if (t && t.focus) t.focus();
    });
    $('dr-close').addEventListener('click', closeDrawer);
    drawer.addEventListener('click', function (e) { if (e.target === drawer) closeDrawer(); });

    sel.addEventListener('change', function () { load(sel.value); live.textContent = 'Showing sample leads for ' + sel.options[sel.selectedIndex].text + '.'; });
    $('crm-reset').addEventListener('click', function () { load(sel.value); live.textContent = 'Demo reset.'; });
    load(sel.value);
  }

  /* ------------------------------------------------------------ WhatsApp */
  // Each node: u = what the visitor taps, b = bot messages, o = next quick replies (default: menu), f = line for the owner's activity feed.
  var WA = {
    restaurant: {
      icon: 'bi-cup-hot',
      greet: ['Hello! Welcome to {b}. How can we help you today?'],
      menu: ['price', 'book', 'status', 'human'],
      n: {
        price: { u: 'Menu and prices', b: ["Today's popular dishes (sample prices):\nPrawn curry rice thali: ₹380\nChicken cafreal: ₹420\nVeg xacuti with pao: ₹260\nBebinca: ₹160", 'The full menu is on our website. Shall I book you a table?'], o: ['book', 'human', 'menu'] },
        book: { u: 'Book a table', b: ['Happy to! For how many people, and when?'], o: ['b1', 'b2', 'menu'] },
        b1: { u: '2 people, tonight 8 pm', b: ['Done! A table for 2 tonight at 8 pm is held for you. We will send a reminder 1 hour before.', '(Demo: no booking is made.)'], f: 'New table booking: 2 people, tonight 8 pm. Saved to CRM.' },
        b2: { u: '4 people, Sunday lunch', b: ['Done! A table for 4 this Sunday at 1 pm is held for you. We will send a reminder on Sunday morning.', '(Demo: no booking is made.)'], f: 'New table booking: 4 people, Sunday 1 pm. Saved to CRM.' },
        status: { u: 'Order status', b: ['Your latest order #1042 (sample) left the kitchen at 7:42 pm with our rider.', 'It should reach you in about 20 minutes. We will message you when it is at your door.'], f: 'Order status asked for #1042 (sample). Answered automatically.' },
        human: { u: 'Talk to a person', b: ['Sure. I have passed your chat to our team. Someone will reply here in a few minutes during opening hours, 11 am to 11 pm.'], f: 'Chat handed to your staff: customer wants to talk to a person.' }
      },
      rules: [['Welcome menu', 'When someone says hi, send the 4 buttons.', true], ['Away message', 'After 11 pm, say when you open and take booking requests.', true], ['Keyword "menu"', 'Send the menu card PDF.', true], ['Order updates', 'Message the customer when the order is out for delivery.', false]],
      bc: ['Regular customers', 'Sample list of 240 contacts who said yes to offers', 'Weekend special at {b}: a free dessert with every family thali this Saturday and Sunday. Reply BOOK to reserve a table.']
    },
    clinic: {
      icon: 'bi-heart-pulse',
      greet: ['Hello! You have reached {b}. How can we help?', 'For an emergency, please call 108 right away.'],
      menu: ['price', 'book', 'status', 'human'],
      n: {
        price: { u: 'Consultation fees', b: ['Fees (sample):\nGeneral doctor: ₹500\nChild specialist: ₹600\nFull body check-up: ₹2,499', 'Would you like to book a slot?'], o: ['book', 'human', 'menu'] },
        book: { u: 'Book a slot', b: ['Here are the next free slots with the general doctor:'], o: ['b1', 'b2', 'menu'] },
        b1: { u: 'Today 6:30 pm', b: ['Booked! Today at 6:30 pm. Please come 10 minutes early and bring old reports if any.', 'We will remind you 2 hours before. (Demo: no booking is made.)'], f: 'New appointment: today 6:30 pm. Saved to CRM, reminder set.' },
        b2: { u: 'Tomorrow 10 am', b: ['Booked! Tomorrow at 10 am. Please come 10 minutes early.', 'We will remind you in the morning. (Demo: no booking is made.)'], f: 'New appointment: tomorrow 10 am. Saved to CRM, reminder set.' },
        status: { u: 'Lab report status', b: ['Your report for test ID 2231 (sample) is ready.', 'In the real setup, the PDF report is sent to you here as soon as the lab marks it ready.'], f: 'Lab report asked for test 2231 (sample). Sent automatically.' },
        human: { u: 'Talk to front desk', b: ['Sure. Our front desk will reply here shortly. Clinic hours are 7 am to 9 pm.'], f: 'Chat handed to front desk: patient wants to talk to a person.' }
      },
      rules: [['Welcome menu', 'When someone says hi, send the 4 buttons.', true], ['Appointment reminders', 'Remind patients 2 hours before their slot.', true], ['Report ready', 'Send the lab report PDF when it is ready.', true], ['After hours', 'After 9 pm, share the emergency number and take booking requests.', true]],
      bc: ['Patients who opted in', 'Sample list of 410 contacts who said yes to health updates', 'Free BP and sugar check camp at {b} this Sunday, 8 am to 12 noon. Reply YES to save your spot.']
    },
    retail: {
      icon: 'bi-shop',
      greet: ['Hi! Welcome to {b}. What would you like to do?'],
      menu: ['price', 'book', 'status', 'human'],
      n: {
        price: { u: 'Price list', b: ['New arrivals (sample prices):\nCotton kurta sets: from ₹1,299\nSilk sarees: from ₹4,500\nParty wear lehengas: from ₹8,900', 'Want to see photos? Tap below or visit the store.'], o: ['photos', 'book', 'menu'] },
        photos: { u: 'Send photos', b: ['In the real setup, your WhatsApp catalogue opens here with photos and prices of each item.', 'You can also order from the catalogue and pay by UPI.'], f: 'Customer opened the catalogue.' },
        book: { u: 'Book a store visit', b: ['We will keep a trial room and a stylist free for you. When would you like to come?'], o: ['b1', 'b2', 'menu'] },
        b1: { u: 'Saturday 5 pm', b: ['See you on Saturday at 5 pm! Tell us your size and we will keep a few pieces ready.', '(Demo: no booking is made.)'], f: 'Store visit booked: Saturday 5 pm. Saved to CRM.' },
        b2: { u: 'Sunday 12 noon', b: ['See you on Sunday at 12 noon!', '(Demo: no booking is made.)'], f: 'Store visit booked: Sunday 12 noon. Saved to CRM.' },
        status: { u: 'Order status', b: ['Order #2087 (sample) is packed and was handed to the courier today.', 'Tracking link: sent here in the real setup. Expected delivery in 2 to 3 days.'], f: 'Order status asked for #2087 (sample). Answered automatically.' },
        human: { u: 'Talk to a person', b: ['Sure. Our team will reply here shortly. Store hours are 10:30 am to 9 pm.'], f: 'Chat handed to your staff: customer wants to talk to a person.' }
      },
      rules: [['Welcome menu', 'When someone says hi, send the 4 buttons.', true], ['Keyword "price"', 'Send the latest price list.', true], ['Order shipped', 'Send the courier tracking link when an order ships.', true], ['Abandoned cart', 'Remind once if someone leaves items in the cart.', false]],
      bc: ['Festive shoppers', 'Sample list of 320 contacts who said yes to offers', 'The festive collection is here at {b}! Visit this week or reply SHOW to see photos on WhatsApp.']
    },
    coaching: {
      icon: 'bi-mortarboard',
      greet: ['Hello! Welcome to {b}. How can we help you?'],
      menu: ['price', 'book', 'status', 'human'],
      n: {
        price: { u: 'Fees and batches', b: ['Batches (sample):\nJEE 2-year: ₹1,45,000\nNEET 1-year: ₹98,000\nClass 9 and 10 foundation: ₹52,000', 'Fees can be paid in instalments. Would you like a free demo class?'], o: ['book', 'human', 'menu'] },
        book: { u: 'Book a demo class', b: ['Great! Pick a demo class:'], o: ['b1', 'b2', 'menu'] },
        b1: { u: 'JEE, Saturday 4 pm', b: ['Your demo class seat is booked for Saturday at 4 pm. Please bring a notebook.', 'We will send the address and a reminder. (Demo: no booking is made.)'], f: 'Demo class booked: JEE, Saturday 4 pm. Saved to CRM.' },
        b2: { u: 'NEET, Sunday 10 am', b: ['Your demo class seat is booked for Sunday at 10 am.', 'We will send a reminder on Saturday evening. (Demo: no booking is made.)'], f: 'Demo class booked: NEET, Sunday 10 am. Saved to CRM.' },
        status: { u: 'Admission status', b: ['Application A-118 (sample): documents received. Fees for instalment 1 are due by the 10th.', 'In the real setup, a UPI payment link is sent here.'], f: 'Admission status asked for A-118 (sample). Answered automatically.' },
        human: { u: 'Talk to a counsellor', b: ['Sure. A counsellor will call or reply here shortly. Office hours are 9 am to 7 pm.'], f: 'Chat handed to counsellor: parent wants to talk to a person.' }
      },
      rules: [['Welcome menu', 'When someone says hi, send the 4 buttons.', true], ['Demo class reminder', 'Remind the student the evening before.', true], ['Fee due reminder', 'Send a polite reminder 3 days before the due date.', true], ['Test results', 'Send weekly test marks to parents.', false]],
      bc: ['Parents of class 10 students', 'Sample list of 180 contacts who said yes to updates', 'Free scholarship test at {b} this Sunday at 10 am. Reply YES to register your child.']
    }
  };
  var MENU_NODE = { u: 'Main menu', b: ['What else can I help you with?'] };

  function initWA() {
    var root = $('wa-app'); if (!root) return;
    var chat = $('wa-chat'), qr = $('wa-qr'), feed = $('wa-feed'), chips = root.querySelectorAll('.chip');
    var cur = null, brand = '', busy = false, timers = [];
    function fill(s) { return s.replace(/\{b\}/g, brand); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function scroll() { chat.scrollTop = chat.scrollHeight; }
    function bubble(who, text) {
      var b = el('div', 'bb ' + who); b.appendChild(el('span', 'bb-t', text));
      var t = el('span', 'bb-time', now()); if (who === 'me') { t.appendChild(document.createTextNode(' ')); t.appendChild(icon('bi-check2-all')); } b.appendChild(t);
      chat.appendChild(b); scroll();
    }
    function botSay(msgs, then) {
      busy = true; setQR([]);
      var i = 0;
      (function step() {
        if (i >= msgs.length) { busy = false; then && then(); return; }
        var dots = el('div', 'bb them typing'); dots.setAttribute('aria-label', 'Typing'); dots.appendChild(el('i')); dots.appendChild(el('i')); dots.appendChild(el('i'));
        chat.appendChild(dots); scroll();
        var txt = fill(msgs[i]);
        later(function () { dots.remove(); bubble('them', txt); i++; later(step, RM ? 120 : 350); }, RM ? 250 : Math.min(1600, 600 + txt.length * 8));
      })();
    }
    function setQR(keys) {
      qr.textContent = '';
      keys.forEach(function (k) {
        var n = k === 'menu' ? MENU_NODE : cur.n[k]; if (!n) return;
        var b = el('button', 'qr-b', n.u); b.type = 'button';
        b.setAttribute('aria-label', 'Reply: ' + n.u);
        b.addEventListener('click', function () { tap(k); });
        qr.appendChild(b);
      });
    }
    function log(text) {
      var e = feed.querySelector('.feed-empty'); if (e) e.remove();
      var li = el('li'); li.appendChild(el('time', null, now())); li.appendChild(el('span', null, text));
      feed.insertBefore(li, feed.firstChild);
      while (feed.children.length > 6) feed.removeChild(feed.lastChild);
    }
    function tap(k) {
      if (busy) return;
      var n = k === 'menu' ? MENU_NODE : cur.n[k];
      var hadFocus = qr.contains(document.activeElement);
      bubble('me', n.u);
      log(n.f || ('Visitor tapped "' + n.u + '". Auto-reply sent.'));
      botSay(n.b, function () { setQR(n.o || cur.menu); if (hadFocus) { var f = qr.querySelector('button'); if (f) f.focus({ preventScroll: true }); } });
    }
    function rules() {
      var ul = $('wa-rules'); ul.textContent = '';
      cur.rules.forEach(function (r, i) {
        var li = el('li', 'rule');
        var t = el('div', 'rule-t'); var id = 'rl-' + i; var b = el('b', null, r[0]); b.id = id; t.appendChild(b); t.appendChild(el('span', null, r[1])); li.appendChild(t);
        var sw = el('button', 'sw'); sw.type = 'button'; sw.setAttribute('role', 'switch'); sw.setAttribute('aria-checked', r[2] ? 'true' : 'false'); sw.setAttribute('aria-labelledby', id);
        sw.appendChild(el('span', 'sw-k'));
        sw.addEventListener('click', function () { var on = sw.getAttribute('aria-checked') !== 'true'; sw.setAttribute('aria-checked', on); log('Rule "' + r[0] + '" turned ' + (on ? 'on' : 'off') + ' (demo).'); });
        li.appendChild(sw); ul.appendChild(li);
      });
    }
    function start(ind, chipEl) {
      clearTimers(); busy = false;
      cur = WA[ind] || WA.restaurant; brand = chipEl.getAttribute('data-brand') || 'Our business';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chipEl ? 'true' : 'false'); });
      $('wa-brand').textContent = brand; $('wa-av').className = 'bi ' + cur.icon;
      chat.textContent = ''; var d = el('p', 'ph-day', 'Today · Demo chat, nothing is sent'); chat.appendChild(d);
      feed.textContent = ''; feed.appendChild(el('li', 'feed-empty', 'Tap a button in the phone to start.'));
      rules();
      $('bc-list').textContent = cur.bc[0]; $('bc-count').textContent = cur.bc[1]; $('bc-msg').textContent = fill(cur.bc[2]); $('bc-out').textContent = '';
      botSay(cur.greet, function () { setQR(cur.menu); });
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { start(c.getAttribute('data-ind'), c); }); });
    $('wa-restart').addEventListener('click', function () { var c = root.querySelector('.chip[aria-pressed="true"]') || chips[0]; start(c.getAttribute('data-ind'), c); });
    $('bc-send').addEventListener('click', function () {
      $('bc-out').textContent = 'Demo: nothing was sent. In the real setup this message goes to everyone on the list who agreed to get updates, and Meta charges for each conversation.';
      log('Broadcast "' + cur.bc[0] + '" previewed (demo, not sent).');
    });
    start(chips[0].getAttribute('data-ind'), chips[0]);
  }

  function boot() { initCRM(); initWA(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
