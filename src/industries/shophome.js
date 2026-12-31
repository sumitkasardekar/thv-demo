// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Tiruchirappalli",
 icon: "bi-cup-hot",
 brand: "Malaikottai Home & Kitchen",
 short: "Malaikottai",
 tagline: "Cast iron, steel, brass and cotton for the Indian kitchen and home",
 p: "#7A3B12", s: "#FBF1E9", a: "#1E5A7A", ink: "#2A1405",
 font: "Manrope",
 intro: "Seasoned cast iron, stainless steel cookware, brass and copper vessels, storage jars and cotton linen, chosen by a family that has run a vessel shop in Tiruchirappalli for three generations. Delivered across India.",
 cta: "Order on WhatsApp",
 stats: [["60 years", "Family vessel shop"], ["18,000+", "Homes served online"], ["500+", "Products"], ["4.8/5", "Average rating"]],
 services: [
  ["Free shipping above ₹999", "Across India, packed in strong boxes."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹8,000."],
  ["Pre seasoned cast iron", "Ready to cook, with a care card in every box."],
  ["Name engraving", "On steel and brass vessels for weddings and gifts."],
  ["Wedding vessel sets", "Seer sets planned with you over WhatsApp."],
  ["Damage free promise", "If anything arrives dented or broken, we replace it."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Cast Iron", "Dosa tawas, kadais and paniyaram pans."],
  ["Steel Cookware", "Pressure pans, tiffins and plates."],
  ["Brass & Copper", "Uruli, kudam, bottles and lamps."],
  ["Storage", "Steel dabbas, jars and spice boxes."],
  ["Kitchen Tools", "Graters, ladles and stone grinders."],
  ["Home Linen", "Cotton towels, bedsheets and table mats."]
 ],
 catIcons: ["bi-fire", "bi-egg-fried", "bi-brightness-alt-high", "bi-box2", "bi-tools", "bi-house-heart"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Cast iron dosa tawa, 12 inch", cat: "Cast Iron", price: 1499, mrp: 1799, desc: "Pre seasoned, heavy base for crisp dosas. Works on gas and induction.", badge: "Popular", ph: 3 },
  { name: "Steel tiffin box, 3 tier", cat: "Steel Cookware", price: 699, desc: "Food grade stainless steel with a locking clip and a cloth bag.", ph: 4 },
  { name: "Brass uruli, 10 inch", cat: "Brass & Copper", price: 2499, desc: "Hand beaten brass bowl for flowers and floating diyas.", badge: "Handmade", ph: 5 },
  { name: "Steel spice box with 7 cups", cat: "Storage", price: 899, mrp: 1099, desc: "Masala dabba with a see through lid and a small spoon.", ph: 6 },
  { name: "Cast iron paniyaram pan, 12 pits", cat: "Cast Iron", price: 1299, desc: "Pre seasoned, with a wooden handle grip.", ph: 7 },
  { name: "Copper water bottle, 1 litre", cat: "Brass & Copper", price: 999, mrp: 1199, desc: "Pure copper with a leak proof lid.", ph: 8 },
  { name: "Cotton kitchen towels, set of 6", cat: "Home Linen", price: 449, desc: "Handloom cotton from Karur, quick drying." },
  { name: "Stone grinder, small", cat: "Kitchen Tools", price: 1199, desc: "Hand carved granite ammikkal for chutneys and pastes.", badge: "Handmade" },
  { name: "Cast iron kadai, 10 inch", cat: "Cast Iron", price: 1699, desc: "Deep kadai for frying and slow cooking." },
  { name: "Steel pressure pan, 3 litre", cat: "Steel Cookware", price: 1899, mrp: 2199, desc: "Triply base, works on induction. ISI marked." },
  { name: "Steel dinner set, 24 pieces", cat: "Steel Cookware", price: 2999, desc: "Plates, bowls, glasses and spoons for 6, with a mirror finish." },
  { name: "Glass jars with steel lids, set of 4", cat: "Storage", price: 799, desc: "Air tight jars for dal, rice and snacks, 1 litre each." },
  { name: "Brass kuthu vilakku, 12 inch", cat: "Brass & Copper", price: 2899, desc: "Traditional five face oil lamp for the pooja room." },
  { name: "Coconut scraper, table top", cat: "Kitchen Tools", price: 549, desc: "Steel blade on a wooden base with a suction grip." },
  { name: "Wooden ladles, set of 5", cat: "Kitchen Tools", price: 399, desc: "Neem wood ladles that do not scratch cast iron." },
  { name: "Cotton bedsheet with 2 pillow covers", cat: "Home Linen", price: 1199, desc: "Double bed size, soft handloom cotton in temple border prints." }
 ],
 ship: { free: 999, fee: 79, cod: 49, pin: "6" },
 steps: [
  ["Pick what you need", "Browse online or ask us for sizes on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Packed to travel", "Wrapped in paper and corrugated boxes so nothing dents."],
  ["At your door", "In 2 to 7 working days across India."]
 ],
 reviews: [
  ["The dosa tawa was ready to use on day one. Crisp dosas from the first try.", "Customer, Bengaluru"],
  ["We ordered a full wedding seer set and got names engraved on every vessel.", "Customer, Coimbatore"],
  ["One plate came dented. They sent a new one in three days without any questions.", "Customer, Hyderabad"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Tiruchirappalli reach in 1 to 2 days. Other cities take 3 to 7 working days."],
  ["What is your return policy?", "Unused items can be returned within 7 days. Dented or broken items are replaced free."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹8,000 for most pin codes. A COD fee of ₹49 applies."],
  ["What does shipping cost?", "Shipping is free above ₹999. Below that, it is ₹79 anywhere in India."],
  ["How do I care for cast iron?", "Wash with water, dry on the stove and rub a few drops of oil. Avoid soaking it or using soap often."],
  ["Can you engrave names?", "Yes, on steel and brass vessels. Engraving takes 2 extra days and costs ₹50 per vessel."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Cast iron combo", "Tawa and kadai together for ₹2,899", "This month"],
  ["Free engraving", "On wedding seer sets above ₹10,000", "All year"],
  ["Festive lamps", "10% off on brass lamps", "Till Karthigai Deepam"],
  ["Bulk orders", "Special rates for return gifts and offices", "On enquiry"]
 ],
 cases: [
  ["Wedding seer set, Coimbatore", "62 vessels with names engraved", "Packed by vessel type and delivered 10 days early"],
  ["Restaurant, Madurai", "Cast iron tawas and kadais for a new kitchen", "One order and one GST bill"],
  ["Housewarming gifts, Chennai", "35 brass urulis as return gifts", "Wrapped in cloth with a thank you card"]
 ],
 locations: [["Shop", "Big Bazaar Street, Tiruchirappalli"], ["Dispatch centre", "Thillai Nagar, Tiruchirappalli"]],
 posts: [
  ["How to season a cast iron tawa", "Simple steps to keep it non stick for years."],
  ["Brass or copper: what to buy for the pooja room", "Care tips for both metals."],
  ["Planning a wedding seer set", "A checklist of vessels families usually give."]
 ],
 clients: ["Rockfort Mess", "Srirangam Wedding Halls", "Thillai Nagar Ladies Club", "Madurai Tiffin Centre", "Kaveri Bank Staff Society", "Chennai Housewarming Gifts"]
};
