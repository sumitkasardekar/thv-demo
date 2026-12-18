// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Kochi",
 icon: "bi-basket3",
 brand: "Malabar Harvest Organics",
 short: "Malabar Harvest",
 tagline: "Spices, millets and pantry staples from small farms in Kerala",
 p: "#3F6212", s: "#F1F6E8", a: "#B45309", ink: "#1A2410",
 font: "Outfit",
 intro: "Whole spices, fresh-ground powders, masala blends, millets and jaggery, bought from small farms in Wayanad and Idukki and packed in Kochi. Order online or on WhatsApp.",
 cta: "Order on WhatsApp",
 stats: [["9,500+", "Kitchens we deliver to"], ["60+", "Partner farms"], ["40+", "Products"], ["4.8/5", "Average rating"]],
 services: [
  ["Free shipping above ₹799", "Across India, in food-grade pouches and a sealed box."],
  ["Cash on delivery", "Pay when the parcel reaches you, on orders up to ₹5,000."],
  ["Ground in small batches", "Powders and masalas are ground every week, not stored for months."],
  ["Festival gift boxes", "Spice boxes for Diwali, Onam and office gifting."],
  ["Bulk packs for restaurants", "1 kg and 5 kg packs at bulk rates."],
  ["Monthly refill pack", "Pick your list once and we send it every month."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Whole Spices", "Pepper, cardamom, cinnamon and cloves."],
  ["Spice Powders", "Turmeric, chilli and coriander."],
  ["Masala Blends", "Garam masala, sambar and curry blends."],
  ["Millets & Rice", "Foxtail millet, ragi and matta rice."],
  ["Jaggery & Sweeteners", "Palm jaggery and jaggery powder."],
  ["Tea, Coffee & Dry Fruits", "Filter coffee, tea and cashews."]
 ],
 catIcons: ["bi-flower2", "bi-droplet", "bi-fire", "bi-basket2", "bi-box-seam", "bi-cup-hot"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Black pepper, whole, 250 g", cat: "Whole Spices", price: 299, mrp: 349, desc: "Bold, sun-dried pepper from farms in Wayanad.", badge: "Popular" },
  { name: "Turmeric powder, 500 g", cat: "Spice Powders", price: 219, mrp: 249, desc: "Ground from dried turmeric fingers. Bright colour and earthy smell.", badge: "Popular", ph: 4 },
  { name: "Garam masala, 100 g", cat: "Masala Blends", price: 149, desc: "Our family recipe of 11 whole spices, ground in small batches.", badge: "New" },
  { name: "Green cardamom, 100 g", cat: "Whole Spices", price: 399, desc: "Large 8 mm pods with a strong aroma, from Idukki.", ph: 3 },
  { name: "Matta red rice, 2 kg", cat: "Millets & Rice", price: 259, mrp: 289, desc: "Kerala matta rice, parboiled, for rice and kanji." },
  { name: "Palm jaggery, 500 g", cat: "Jaggery & Sweeteners", price: 249, desc: "Karupatti from Tamil Nadu, broken into small cubes.", ph: 6 },
  { name: "Filter coffee powder, 250 g", cat: "Tea, Coffee & Dry Fruits", price: 279, desc: "Medium roast with 20% chicory, for a strong morning cup." },
  { name: "Spice gift box, 6 jars", cat: "Whole Spices", price: 899, mrp: 999, desc: "Six glass jars in a wooden tray, ready to gift.", badge: "Gift pick" },
  { name: "Cinnamon sticks, 100 g", cat: "Whole Spices", price: 189, desc: "Thin, sweet quills that break easily." },
  { name: "Kashmiri chilli powder, 250 g", cat: "Spice Powders", price: 199, desc: "Rich red colour with mild heat." },
  { name: "Coriander powder, 500 g", cat: "Spice Powders", price: 159, desc: "Roasted lightly before grinding for a fuller smell." },
  { name: "Sambar powder, 200 g", cat: "Masala Blends", price: 129, desc: "Kerala style, with roasted coconut and curry leaves." },
  { name: "Fish curry masala, 200 g", cat: "Masala Blends", price: 139, desc: "For a red Kerala fish curry with kudampuli." },
  { name: "Foxtail millet, 1 kg", cat: "Millets & Rice", price: 149, desc: "Cleaned and ready to cook like rice or upma." },
  { name: "Ragi flour, 1 kg", cat: "Millets & Rice", price: 99, desc: "Stone-ground, for dosa, roti and porridge." },
  { name: "Jaggery powder, 1 kg", cat: "Jaggery & Sweeteners", price: 179, desc: "Free-flowing powder that mixes easily in tea and sweets.", ph: 5 },
  { name: "Cashews W320, 250 g", cat: "Tea, Coffee & Dry Fruits", price: 349, mrp: 399, desc: "Whole cashews processed in Kollam.", badge: "Gift pick" },
  { name: "Cardamom tea, 250 g", cat: "Tea, Coffee & Dry Fruits", price: 229, desc: "Assam CTC tea mixed with crushed cardamom." }
 ],
 ship: { free: 799, fee: 59, cod: 39, pin: "6" },
 steps: [
  ["Pick your pantry list", "Browse online or send us your list on WhatsApp."],
  ["We grind and pack", "Powders are ground in small batches and sealed."],
  ["Shipped the same day", "Orders before 2 pm leave the same day."],
  ["Delivered to your kitchen", "In 1 to 6 working days across India."]
 ],
 reviews: [
  ["The pepper and cardamom smell so fresh. The whole kitchen knows when I open the pack.", "Customer, Bengaluru"],
  ["We order the gift box every Onam for our staff. Neat packing and on time.", "Office manager, Thiruvananthapuram"],
  ["Cash on delivery helped for my first order. Now I am on the monthly refill pack.", "Customer, Delhi"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Kerala reach in 1 to 3 days. Other cities take 3 to 6 working days."],
  ["What is your return policy?", "Food items cannot be returned once opened. If a pack arrives damaged or wrong, send a photo within 48 hours and we replace it."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹5,000 for most pin codes. A small COD fee of ₹39 applies."],
  ["What does shipping cost?", "Shipping is free above ₹799. Below that, it is ₹59 anywhere in India."],
  ["How are your spices grown?", "We buy from small farms in Wayanad and Idukki that we visit each season. Ask us on WhatsApp about any product."],
  ["How should I store spice powders?", "Keep them in a dry, airtight jar away from the stove. Use within 6 months for the fullest flavour."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Onam pantry week", "10% off on masala blends", "Till Sunday"],
  ["Free gift on ₹1,499", "A 100 g pack of garam masala", "All year"],
  ["Monthly refill pack", "5% off every month you stay", "On every refill"],
  ["Restaurant bulk rates", "Special prices on 5 kg packs", "On enquiry"]
 ],
 cases: [
  ["Café chain, Bengaluru", "Monthly spice and coffee supply for 4 outlets", "One bill a month and no missed deliveries"],
  ["Office Onam gifts, Thiruvananthapuram", "180 spice boxes with name cards", "Delivered to every desk in 2 days"],
  ["Home baker, Mumbai", "Cardamom, cinnamon and jaggery in bulk", "Lower cost per kg and fresh stock each month"]
 ],
 locations: [["Packing centre", "Kaloor, Kochi"], ["Farm shop", "Kalpetta, Wayanad"]],
 posts: [
  ["Whole or ground: which spices to buy how", "Why some spices keep better whole, and how to grind at home."],
  ["5 easy ways to cook with millets", "Upma, dosa, khichdi and more for busy weekdays."],
  ["How to read a spice label", "Origin, harvest month and what the weight really means."]
 ],
 clients: ["Brewhouse Cafés", "Seashore Homestays", "Kayal Restaurant", "Tech Park Canteen", "Onam Fest Committee", "Little Oven Bakers"]
};
