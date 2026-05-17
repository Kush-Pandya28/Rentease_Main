/**
 * Database Seed Script
 * Run: node seed.js
 * Seeds the database with products, an admin user, and a demo user.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

const users = [
  { name: "Ananya Verma", email: "ananya@example.com", phone: "9876543210", password: "password123", city: "Bangalore", role: "user" },
  { name: "Admin User", email: "admin@rentease.com", phone: "9999999999", password: "admin123", city: "Mumbai", role: "admin" },
];

const products = [
  {
    name: "Queen Size Bed with Storage", category: "Bedroom Furniture", categorySlug: "bedroom",
    image: "/products/queen-bed.jpg", images: ["/products/queen-bed.jpg"],
    pricePerMonth: 799, originalPrice: 999, rating: 4.8, reviews: 142, badge: "Bestseller", deposit: 1500,
    description: "Premium queen-size bed with built-in storage drawers. Engineered wood frame with a rich walnut finish.",
    specifications: { "Size": "Queen (60×78 in)", "Material": "Engineered Wood", "Finish": "Walnut", "Storage": "2 Side Drawers", "Weight Capacity": "300 kg" },
    rentalPlans: [{ tenure: 3, price: 799, discount: 0 }, { tenure: 6, price: 699, discount: 13 }, { tenure: 9, price: 599, discount: 25 }, { tenure: 12, price: 499, discount: 38 }],
    stock: 15, city: "Bangalore"
  },
  {
    name: "3-Seater Fabric Sofa", category: "Living Room", categorySlug: "living-room",
    image: "/products/fabric-sofa.jpg", images: ["/products/fabric-sofa.jpg"],
    pricePerMonth: 649, originalPrice: 849, rating: 4.9, reviews: 98, badge: "New", deposit: 1200,
    description: "Elegant 3-seater sofa with premium fabric upholstery. Features high-density foam cushions.",
    specifications: { "Seating": "3-Seater", "Material": "Fabric Upholstery", "Frame": "Solid Wood", "Cushion": "High-Density Foam", "Color": "Charcoal Grey" },
    rentalPlans: [{ tenure: 3, price: 649, discount: 0 }, { tenure: 6, price: 569, discount: 12 }, { tenure: 9, price: 489, discount: 25 }, { tenure: 12, price: 419, discount: 35 }],
    stock: 12, city: "Mumbai"
  },
  {
    name: "Study Table with Bookshelf", category: "Office Furniture", categorySlug: "office",
    image: "/products/study-table.jpg", images: ["/products/study-table.jpg"],
    pricePerMonth: 349, originalPrice: 449, rating: 4.7, reviews: 76, deposit: 700,
    description: "Compact study table with integrated bookshelf. Perfect for students and WFH professionals.",
    specifications: { "Dimensions": "120×60×75 cm", "Material": "Engineered Wood", "Shelves": "3 Open Shelves", "Drawer": "1 Lockable Drawer", "Color": "Oak" },
    rentalPlans: [{ tenure: 3, price: 349, discount: 0 }, { tenure: 6, price: 299, discount: 14 }, { tenure: 9, price: 269, discount: 23 }, { tenure: 12, price: 229, discount: 34 }],
    stock: 20, city: "Pune"
  },
  {
    name: "Double Door Refrigerator", category: "Appliances", categorySlug: "appliances",
    image: "/products/refrigerator.jpg", images: ["/products/refrigerator.jpg"],
    pricePerMonth: 899, originalPrice: 1199, rating: 4.6, reviews: 215, badge: "Popular", deposit: 2000,
    description: "260L double door frost-free refrigerator with energy-efficient inverter compressor.",
    specifications: { "Capacity": "260 Litres", "Type": "Double Door", "Energy Rating": "3 Star", "Compressor": "Inverter", "Color": "Silver" },
    rentalPlans: [{ tenure: 3, price: 899, discount: 0 }, { tenure: 6, price: 799, discount: 11 }, { tenure: 9, price: 699, discount: 22 }, { tenure: 12, price: 599, discount: 33 }],
    stock: 10, city: "Delhi"
  },
  {
    name: "Front Load Washing Machine", category: "Appliances", categorySlug: "appliances",
    image: "/products/washing-machine.jpg", images: ["/products/washing-machine.jpg"],
    pricePerMonth: 699, originalPrice: 899, rating: 4.8, reviews: 183, deposit: 1500,
    description: "7kg front-load fully automatic washing machine with 15 wash programs.",
    specifications: { "Capacity": "7 kg", "Type": "Front Load", "Programs": "15 Wash Programs", "Spin Speed": "1200 RPM", "Energy Rating": "5 Star" },
    rentalPlans: [{ tenure: 3, price: 699, discount: 0 }, { tenure: 6, price: 619, discount: 11 }, { tenure: 9, price: 549, discount: 21 }, { tenure: 12, price: 469, discount: 33 }],
    stock: 8, city: "Hyderabad"
  },
  {
    name: '43" Smart LED TV', category: "Appliances", categorySlug: "appliances",
    image: "/products/smart-tv.jpg", images: ["/products/smart-tv.jpg"],
    pricePerMonth: 599, originalPrice: 799, rating: 4.9, reviews: 324, badge: "Top Rated", deposit: 1200,
    description: "43-inch Full HD Smart LED TV with built-in WiFi and streaming apps. Dolby Audio.",
    specifications: { "Screen Size": '43"', "Resolution": "Full HD 1080p", "Smart TV": "Yes (Android)", "Audio": "Dolby Audio 20W", "Ports": "3 HDMI, 2 USB" },
    rentalPlans: [{ tenure: 3, price: 599, discount: 0 }, { tenure: 6, price: 529, discount: 12 }, { tenure: 9, price: 459, discount: 23 }, { tenure: 12, price: 399, discount: 33 }],
    stock: 14, city: "Chennai"
  },
  {
    name: "Single Bed with Mattress", category: "Bedroom Furniture", categorySlug: "bedroom",
    image: "/products/single-bed.jpg", images: ["/products/single-bed.jpg"],
    pricePerMonth: 449, originalPrice: 599, rating: 4.5, reviews: 89, deposit: 800,
    description: "Sturdy single bed with comfortable 6-inch foam mattress included.",
    specifications: { "Size": "Single (36×75 in)", "Material": "Metal Frame", "Mattress": "6-inch Foam", "Weight Capacity": "150 kg" },
    rentalPlans: [{ tenure: 3, price: 449, discount: 0 }, { tenure: 6, price: 389, discount: 13 }, { tenure: 9, price: 339, discount: 24 }, { tenure: 12, price: 289, discount: 36 }],
    stock: 25, city: "Bangalore"
  },
  {
    name: "L-Shape Sofa Set", category: "Living Room", categorySlug: "living-room",
    image: "/products/l-shape-sofa.jpg", images: ["/products/l-shape-sofa.jpg"],
    pricePerMonth: 1099, originalPrice: 1499, rating: 4.7, reviews: 67, badge: "Premium", deposit: 2500,
    description: "Spacious L-shaped sofa set with premium leatherette upholstery. Seats 5-6.",
    specifications: { "Seating": "5-6 Seater", "Material": "Leatherette", "Shape": "L-Shape", "Cushions": "4 Included", "Color": "Dark Brown" },
    rentalPlans: [{ tenure: 3, price: 1099, discount: 0 }, { tenure: 6, price: 949, discount: 14 }, { tenure: 9, price: 849, discount: 23 }, { tenure: 12, price: 749, discount: 32 }],
    stock: 6, city: "Mumbai"
  },
  {
    name: "Ergonomic Office Chair", category: "Office Furniture", categorySlug: "office",
    image: "/products/office-chair.jpg", images: ["/products/office-chair.jpg"],
    pricePerMonth: 399, originalPrice: 549, rating: 4.6, reviews: 134, badge: "Trending", deposit: 800,
    description: "Adjustable ergonomic office chair with lumbar support and breathable mesh back.",
    specifications: { "Material": "Mesh Back + Foam Seat", "Adjustable Height": "Yes", "Armrests": "Adjustable", "Lumbar Support": "Yes", "Weight Capacity": "120 kg" },
    rentalPlans: [{ tenure: 3, price: 399, discount: 0 }, { tenure: 6, price: 349, discount: 13 }, { tenure: 9, price: 299, discount: 25 }, { tenure: 12, price: 259, discount: 35 }],
    stock: 30, city: "Pune"
  },
  {
    name: "Microwave Oven 25L", category: "Appliances", categorySlug: "appliances",
    image: "/products/microwave.jpg", images: ["/products/microwave.jpg"],
    pricePerMonth: 349, originalPrice: 449, rating: 4.4, reviews: 56, deposit: 600,
    description: "25-litre solo microwave oven with 5 power levels and auto-cook menu.",
    specifications: { "Capacity": "25 Litres", "Type": "Solo", "Power": "800W", "Auto-Cook Menus": "30+", "Color": "Black" },
    rentalPlans: [{ tenure: 3, price: 349, discount: 0 }, { tenure: 6, price: 299, discount: 14 }, { tenure: 9, price: 269, discount: 23 }, { tenure: 12, price: 229, discount: 34 }],
    stock: 18, city: "Delhi"
  },
  {
    name: "Wardrobe 3-Door", category: "Bedroom Furniture", categorySlug: "bedroom",
    image: "/products/wardrobe.jpg", images: ["/products/wardrobe.jpg"],
    pricePerMonth: 599, originalPrice: 799, rating: 4.5, reviews: 91, deposit: 1200,
    description: "Spacious 3-door wardrobe with mirror, hanging space, and multiple shelves.",
    specifications: { "Doors": "3", "Mirror": "Yes", "Material": "Engineered Wood", "Shelves": "6", "Dimensions": "120×180×55 cm" },
    rentalPlans: [{ tenure: 3, price: 599, discount: 0 }, { tenure: 6, price: 519, discount: 13 }, { tenure: 9, price: 449, discount: 25 }, { tenure: 12, price: 389, discount: 35 }],
    stock: 10, city: "Hyderabad"
  },
  {
    name: "Coffee Table Set", category: "Living Room", categorySlug: "living-room",
    image: "/products/coffee-table.jpg", images: ["/products/coffee-table.jpg"],
    pricePerMonth: 249, originalPrice: 349, rating: 4.3, reviews: 45, deposit: 500,
    description: "Modern coffee table with two nesting side tables. Tempered glass top.",
    specifications: { "Material": "Glass + Metal", "Shape": "Rectangular", "Set": "1 Main + 2 Nesting", "Weight Capacity": "30 kg" },
    rentalPlans: [{ tenure: 3, price: 249, discount: 0 }, { tenure: 6, price: 219, discount: 12 }, { tenure: 9, price: 189, discount: 24 }, { tenure: 12, price: 169, discount: 32 }],
    stock: 22, city: "Chennai"
  },
  {
    name: "4-Seater Dining Table Set", category: "Furniture", categorySlug: "furniture",
    image: "/products/dining-table.png", images: ["/products/dining-table.png"],
    pricePerMonth: 749, originalPrice: 999, rating: 4.7, reviews: 63, badge: "New", deposit: 1500,
    description: "Elegant 4-seater dining table set with solid wood construction and walnut finish.",
    specifications: { "Seating": "4-Seater", "Material": "Solid Sheesham Wood", "Finish": "Walnut", "Table Size": "120×75×76 cm", "Chair Cushion": "Foam Padded" },
    rentalPlans: [{ tenure: 3, price: 749, discount: 0 }, { tenure: 6, price: 649, discount: 13 }, { tenure: 9, price: 569, discount: 24 }, { tenure: 12, price: 499, discount: 33 }],
    stock: 9, city: "Bangalore"
  },
  {
    name: "5-Tier Bookshelf", category: "Furniture", categorySlug: "furniture",
    image: "/products/bookshelf.png", images: ["/products/bookshelf.png"],
    pricePerMonth: 299, originalPrice: 399, rating: 4.6, reviews: 47, deposit: 600,
    description: "Tall 5-tier open bookshelf with minimalist Scandinavian design.",
    specifications: { "Shelves": "5 Open Tiers", "Material": "Engineered Wood", "Finish": "Oak Laminate", "Dimensions": "80×30×180 cm", "Weight Capacity": "50 kg total" },
    rentalPlans: [{ tenure: 3, price: 299, discount: 0 }, { tenure: 6, price: 259, discount: 13 }, { tenure: 9, price: 229, discount: 23 }, { tenure: 12, price: 199, discount: 33 }],
    stock: 16, city: "Pune"
  },
  {
    name: "TV Entertainment Unit", category: "Furniture", categorySlug: "furniture",
    image: "/products/tv-unit.png", images: ["/products/tv-unit.png"],
    pricePerMonth: 499, originalPrice: 699, rating: 4.5, reviews: 54, badge: "Popular", deposit: 1000,
    description: "Modern TV entertainment unit with cabinets and open shelves. Fits TVs up to 55\".",
    specifications: { "TV Size": "Up to 55\"", "Material": "Engineered Wood", "Finish": "Dark Walnut", "Storage": "2 Cabinets + 2 Open Shelves", "Dimensions": "150×40×50 cm" },
    rentalPlans: [{ tenure: 3, price: 499, discount: 0 }, { tenure: 6, price: 439, discount: 12 }, { tenure: 9, price: 379, discount: 24 }, { tenure: 12, price: 329, discount: 34 }],
    stock: 11, city: "Mumbai"
  },
  {
    name: "Shoe Rack Cabinet", category: "Furniture", categorySlug: "furniture",
    image: "/products/shoe-rack.png", images: ["/products/shoe-rack.png"],
    pricePerMonth: 199, originalPrice: 299, rating: 4.4, reviews: 38, deposit: 400,
    description: "Compact multi-tier shoe rack cabinet with doors. Stores up to 18 pairs.",
    specifications: { "Capacity": "18 Pairs", "Material": "Engineered Wood", "Finish": "Walnut", "Tiers": "5", "Dimensions": "60×30×110 cm" },
    rentalPlans: [{ tenure: 3, price: 199, discount: 0 }, { tenure: 6, price: 179, discount: 10 }, { tenure: 9, price: 159, discount: 20 }, { tenure: 12, price: 139, discount: 30 }],
    stock: 20, city: "Bangalore"
  },
  {
    name: "Dressing Table with Mirror", category: "Furniture", categorySlug: "furniture",
    image: "/products/dressing-table.png", images: ["/products/dressing-table.png"],
    pricePerMonth: 449, originalPrice: 599, rating: 4.6, reviews: 52, badge: "New", deposit: 900,
    description: "Elegant dressing table with large mirror and spacious drawers.",
    specifications: { "Mirror": "Large Frameless", "Material": "Engineered Wood", "Finish": "Walnut", "Drawers": "3 Soft-Close", "Dimensions": "100×45×140 cm" },
    rentalPlans: [{ tenure: 3, price: 449, discount: 0 }, { tenure: 6, price: 389, discount: 13 }, { tenure: 9, price: 339, discount: 24 }, { tenure: 12, price: 299, discount: 33 }],
    stock: 12, city: "Delhi"
  },
  {
    name: "Water Purifier RO+UV", category: "Appliances", categorySlug: "appliances",
    image: "/products/water-purifier.png", images: ["/products/water-purifier.png"],
    pricePerMonth: 399, originalPrice: 549, rating: 4.7, reviews: 87, badge: "Essential", deposit: 800,
    description: "8-stage RO+UV+UF water purifier with 8-litre storage tank.",
    specifications: { "Purification": "RO + UV + UF", "Capacity": "8 Litres", "Stages": "8", "TDS Controller": "Yes", "Installation": "Wall Mount / Countertop" },
    rentalPlans: [{ tenure: 3, price: 399, discount: 0 }, { tenure: 6, price: 349, discount: 13 }, { tenure: 9, price: 309, discount: 23 }, { tenure: 12, price: 269, discount: 33 }],
    stock: 15, city: "Pune"
  },
  {
    name: "1.5 Ton Split AC", category: "Appliances", categorySlug: "appliances",
    image: "/products/air-conditioner.png", images: ["/products/air-conditioner.png"],
    pricePerMonth: 999, originalPrice: 1399, rating: 4.8, reviews: 156, badge: "Popular", deposit: 2500,
    description: "1.5 ton inverter split air conditioner with 5-star energy rating.",
    specifications: { "Capacity": "1.5 Ton", "Type": "Inverter Split", "Energy Rating": "5 Star", "Condenser": "Copper", "Noise Level": "26 dB" },
    rentalPlans: [{ tenure: 3, price: 999, discount: 0 }, { tenure: 6, price: 879, discount: 12 }, { tenure: 9, price: 769, discount: 23 }, { tenure: 12, price: 669, discount: 33 }],
    stock: 10, city: "Chennai"
  },
];

const seedDB = async () => {
  await connectDB();
  console.log("🌱 Seeding database...\n");

  // Clear existing data
  await User.deleteMany({});
  await Product.deleteMany({});
  console.log("   Cleared existing users and products.");

  // Seed users (password will be hashed by pre-save hook)
  for (const u of users) {
    await User.create(u);
    console.log(`   ✅ User created: ${u.email} (${u.role})`);
  }

  // Seed products
  await Product.insertMany(products);
  console.log(`   ✅ ${products.length} products seeded.`);

  console.log("\n🎉 Database seeded successfully!");
  console.log("\n   Login credentials:");
  console.log("   ─────────────────────────────────────");
  console.log("   User:  ananya@example.com / password123");
  console.log("   Admin: admin@rentease.com / admin123\n");

  process.exit(0);
};

seedDB().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
