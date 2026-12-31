// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Belagavi",
 icon: "bi-heart",
 brand: "Tail Wag Pet Supplies",
 short: "Tail Wag",
 tagline: "Food, treats, beds and toys for dogs and cats, delivered to your door",
 p: "#1D5E7A", s: "#EAF4F8", a: "#B3471B", ink: "#0C2430",
 font: "Outfit",
 intro: "Dry and wet food, healthy treats, beds, leashes, grooming tools and toys for dogs and cats, from a family run pet store in Tilakwadi, Belagavi. Monthly food refills, honest advice on WhatsApp and delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["11,000+", "Pet parents served"], ["700+", "Products"], ["9 years", "Pet store in Belagavi"], ["4.7/5", "Average rating"]],
 services: [
  ["Free shipping above ₹999", "Across India. Food bags are sealed and boxed."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹8,000."],
  ["Monthly food refill", "Pick a day and we send your pet's food every month."],
  ["Size help for beds and harnesses", "Send your pet's weight and chest size and we suggest a size."],
  ["Easy exchange", "Wrong size collar or harness? Exchange within 10 days."],
  ["Same day delivery in Belagavi", "On orders placed before 2 pm."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Dog Food", "Dry food, wet food and puppy food."],
  ["Cat Food", "Kibble, gravy pouches and kitten food."],
  ["Treats & Chews", "Biscuits, chews and dental sticks."],
  ["Beds & Mats", "Soft beds, cooling mats and blankets."],
  ["Walk & Travel", "Leashes, harnesses and carriers."],
  ["Grooming & Toys", "Brushes, shampoos, balls and ropes."]
 ],
 catIcons: ["bi-basket", "bi-cup-straw", "bi-cookie", "bi-moon", "bi-signpost", "bi-scissors"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Chicken and rice dry dog food, adult, 3 kg", cat: "Dog Food", price: 1299, mrp: 1499, desc: "Complete daily food for adult dogs of all breeds.", badge: "Popular", ph: 3 },
  { name: "Ocean fish dry cat food, 1.2 kg", cat: "Cat Food", price: 749, desc: "Crunchy kibble for adult cats, with fish and rice.", ph: 4 },
  { name: "Orthopaedic dog bed, medium", cat: "Beds & Mats", price: 2499, mrp: 2999, desc: "Thick foam base with a washable cover, for dogs up to 20 kg.", ph: 5 },
  { name: "Padded harness and leash set", cat: "Walk & Travel", price: 899, desc: "Soft chest harness with a reflective strip. Sizes S to XL.", ph: 6 },
  { name: "Rope toy set of 3", cat: "Grooming & Toys", price: 449, desc: "Cotton rope toys for tug and chew time.", badge: "New", ph: 7 },
  { name: "Milk bone biscuits, 500 g", cat: "Treats & Chews", price: 299, desc: "Crunchy biscuits for training and rewards.", ph: 8 },
  { name: "Puppy starter food, 1.2 kg", cat: "Dog Food", price: 699, desc: "Small kibble for puppies from 2 to 12 months." },
  { name: "Chicken gravy pouches for cats, pack of 12", cat: "Cat Food", price: 599, desc: "Soft chunks in gravy, 70 g each." },
  { name: "Dental chew sticks, pack of 7", cat: "Treats & Chews", price: 349, desc: "One stick a day as a chewy treat." },
  { name: "Cooling mat, large", cat: "Beds & Mats", price: 1199, desc: "Gel mat that stays cool in summer, no water or power needed." },
  { name: "Cat carrier with window", cat: "Walk & Travel", price: 1599, desc: "Airy plastic carrier for vet visits and travel." },
  { name: "Slicker brush", cat: "Grooming & Toys", price: 399, desc: "Removes loose hair and tangles for dogs and cats." },
  { name: "Gentle pet shampoo, 250 ml", cat: "Grooming & Toys", price: 349, desc: "Mild shampoo with aloe for regular baths." },
  { name: "Catnip mouse toys, set of 4", cat: "Grooming & Toys", price: 249, desc: "Soft toys filled with dried catnip." },
  { name: "Steel food bowls, set of 2", cat: "Beds & Mats", price: 399, desc: "Anti skid base, easy to wash." },
  { name: "Retractable leash, 5 m", cat: "Walk & Travel", price: 799, desc: "For dogs up to 25 kg, with a lock button." }
 ],
 ship: { free: 999, fee: 69, cod: 39, pin: "5" },
 steps: [
  ["Pick what your pet needs", "Browse online or ask us for food and size advice."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Packed with care", "Food bags sealed and boxed, toys wrapped."],
  ["At your door", "Same day in Belagavi, 2 to 6 working days across India."]
 ],
 reviews: [
  ["The monthly refill means I never run out of food for my two labs.", "Pet parent, Belagavi"],
  ["Sent my cat's weight on WhatsApp and they suggested the right carrier size.", "Pet parent, Hubballi"],
  ["The orthopaedic bed has helped my old dog sleep better. Good quality for the price.", "Pet parent, Goa"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Belagavi placed before 2 pm reach the same day. Other cities take 2 to 6 working days."],
  ["What is your return policy?", "Unopened items can be returned within 10 days. Opened food and treats cannot be returned."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹8,000 for most pin codes. A COD fee of ₹39 applies."],
  ["What does shipping cost?", "Shipping is free above ₹999. Below that, it is ₹69 anywhere in India."],
  ["How much food should my pet eat?", "Each bag has a feeding chart by weight. Our food calculator gives a rough idea, and your vet can advise for your pet."],
  ["Can I change my monthly refill?", "Yes, change the food, quantity or date any time on WhatsApp before the dispatch day."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Monthly refill", "5% off every food refill order", "All year"],
  ["Free rope toy", "On orders above ₹1,500", "Till Sunday"],
  ["Monsoon care", "10% off on shampoos and towels", "This month"],
  ["Shelters and breeders", "Special rates on bulk food orders", "On enquiry"]
 ],
 cases: [
  ["Animal shelter, Belagavi", "Monthly food for 40 dogs", "Delivered on the same date every month with one bill"],
  ["Pet boarding, Dharwad", "Beds, bowls and leashes for a new facility", "Sized and delivered in one order"],
  ["First time cat parent, Goa", "Starter kit for a new kitten", "Food, litter, carrier and toys planned on WhatsApp"]
 ],
 locations: [["Store", "Tilakwadi, Belagavi"], ["Dispatch centre", "Udyambag, Belagavi"]],
 posts: [
  ["What to buy for a new puppy", "A simple first week checklist."],
  ["Keeping pets cool in summer", "Water, shade and cooling mats that help."],
  ["How to pick the right harness size", "Measure your pet in two minutes."]
 ],
 clients: ["Belagavi Animal Shelter", "Dharwad Pet Boarding", "Tilakwadi Vet Care", "Goa Paws Rescue", "Camp Area Kennel Club", "Hubballi Cat Lovers"]
};
