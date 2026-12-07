// Demo food photos (Unsplash). Replace with your own images from the Admin page.
const PHOTOS = ["photo-1565557623262-b51c2513a641","photo-1585937421612-70a008356fbe","photo-1601050690597-df0568f70950","photo-1534422298391-e4f8c172dddb","photo-1563379091339-03b21ab4a4f8","photo-1588166524941-3bf61a9c41db","photo-1631515243349-e0cb75fb8d3a","photo-1606491956689-2ea866880c84","photo-1596797038530-2c107229654b","photo-1574653853027-5382a3d23a15","photo-1517244683847-7456b63c5969","photo-1455619452474-d2be8b1e70cd","photo-1505253716362-afaea1d3d1af","photo-1567188040759-fb8a883dc6d8","photo-1546833999-b9f581a1996d","photo-1414235077428-338989a2e8c0"];
export const photo = (n, w = 480) => `https://images.unsplash.com/${PHOTOS[n % PHOTOS.length]}?w=${w}&h=${w}&fit=crop&auto=format`;
let counter = 0;
const img = () => photo(counter++);

export const SEED_CATEGORIES = [
  { id: "appetizer", name: "Appetizer" },
  { id: "breads", name: "Breads" },
  { id: "momo", name: "Momo and Chowmein" },
  { id: "indo-chinese", name: "Indo-Chinese Delight" },
  { id: "tandoor", name: "Grilled & Tandoor Specials" },
  { id: "veg-curries", name: "Vegetarian Curries" },
  { id: "chicken-curries", name: "Chicken Curries" },
  { id: "goat-curries", name: "Goat Curries" },
  { id: "biryani", name: "House Special Biryani" },
  { id: "soups", name: "Soups" },
  { id: "drinks", name: "Drinks" },
];

export const SEED_PRODUCTS = [
  { id: "p1", name: "Vegetable Samosa", price: 350, categoryId: "appetizer", popular: true, image: img("1a10fc78-01d4-46a5-850c-0f12c8d27552"), description: "Two crispy pastries stuffed with spiced potatoes and peas, with mint and tamarind chutney." },
  { id: "p2", name: "Chili Pakora", price: 300, categoryId: "appetizer", popular: false, image: img("15f9f144-2f1b-4c23-b13f-3a839384317d"), description: "Golden-fried chili fritters topped with sev and herbs." },
  { id: "p3", name: "Garlic Naan", price: 150, categoryId: "breads", popular: true, image: img("531e8b9d-20c6-4d78-9659-9819f9d761e4"), description: "Fresh tandoor bread brushed with garlic butter and cilantro." },
  { id: "p4", name: "Chicken Momo", price: 280, categoryId: "momo", popular: true, image: img("e5c58066-183c-4763-85a0-e45077d10298"), description: "Steamed Nepali dumplings with seasoned chicken, served with tomato achar." },
  { id: "p5", name: "Momo Thukpa", price: 320, categoryId: "momo", popular: true, image: img("a9cf974a-3f9c-4ac3-a747-230b5c50b5d0"), description: "Momos swimming in a warming Himalayan noodle broth." },
  { id: "p6", name: "Chow Mein", price: 250, categoryId: "momo", popular: false, image: img("212441ed-d4c5-405b-8b5c-72986836a398"), description: "Stir-fried noodles with vegetables, Nepali street style." },
  { id: "p7", name: "Gobi Manchurian", price: 300, categoryId: "indo-chinese", popular: true, image: img("6db1daf1-d98c-4286-b95f-6493a693ad65"), description: "Crispy cauliflower tossed in a tangy, spicy Manchurian sauce." },
  { id: "p8", name: "Paneer Tikka Kebab", price: 450, categoryId: "tandoor", popular: true, image: img("b955dea6-8a2a-4d2c-9c8c-740ecfcc1789"), description: "Cottage cheese marinated in yogurt and spices, charred in the tandoor." },
  { id: "p9", name: "Bhindi Masala", price: 320, categoryId: "veg-curries", popular: false, image: img("6447521c-7a94-4c57-8b95-d0e6e0830efe"), description: "Okra sautéed with onions, tomatoes and house masala." },
  { id: "p10", name: "Paneer Lababdar", price: 420, categoryId: "veg-curries", popular: true, image: img("3bee181c-483d-4963-ba55-63b26cb0e3f2"), description: "Paneer in a rich, creamy tomato and onion gravy." },
  { id: "p11", name: "Kadai Paneer", price: 420, categoryId: "veg-curries", popular: false, image: img("a32644a1-908d-4c65-a0e4-1778bf54e212"), description: "Paneer with bell peppers and onions in a karahi masala." },
  { id: "p12", name: "Chicken Tikka Masala", price: 550, categoryId: "chicken-curries", popular: true, image: img("de8d0e5d-7806-4ba2-9751-9630776bdc72"), description: "Tandoori chicken in a velvety spiced tomato cream sauce." },
  { id: "p13", name: "Goat Curry", price: 650, categoryId: "goat-curries", popular: false, image: img("d1b73ea0-bb00-4b7d-b03d-649dae2347a7"), description: "Bone-in goat slow-cooked Nepali style with whole spices." },
  { id: "p14", name: "Bir Gorkhali Biryani - House Special", price: 500, categoryId: "biryani", popular: true, image: img("53f532ee-9fed-48b7-bfb4-ff20a85ba9b4"), description: "Fragrant basmati layered with spiced meat, fried onions and herbs." },
  { id: "p15", name: "Vegetable Biryani", price: 450, categoryId: "biryani", popular: false, image: img("16bb2917-1025-4ecc-8ec7-ae4fa59076bf"), description: "Aromatic rice with seasonal vegetables, served with raita." },
  { id: "p16", name: "Mango Lassi", price: 200, categoryId: "drinks", popular: true, image: img("f937378c-1975-477e-be79-74db06121849"), description: "Chilled yogurt drink blended with sweet mango." },
  { id: "p17", name: "Masala Chai", price: 80, categoryId: "drinks", popular: false, image: img("3f5eebb7-fe3a-4851-983e-2be32fd45ae1"), description: "Spiced milk tea served in a kulhad cup." },
];

export const RESTAURANT = {
  name: "Bir Kitchen",
  address: "Prithvi Chowk, Pokhara, Nepal",
  phone: "9808740455",
  hours: "Tue–Sun 11 AM – 10 PM · Closed Mondays",
  facebook: "https://facebook.com/birkitchen",
  instagram: "https://instagram.com/birkitchen",
};
