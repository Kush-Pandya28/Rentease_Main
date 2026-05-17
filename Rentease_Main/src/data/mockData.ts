import queenBedImg from "@/assets/products/queen-bed.jpg";
import fabricSofaImg from "@/assets/products/fabric-sofa.jpg";
import studyTableImg from "@/assets/products/study-table.jpg";
import refrigeratorImg from "@/assets/products/refrigerator.jpg";
import washingMachineImg from "@/assets/products/washing-machine.jpg";
import smartTvImg from "@/assets/products/smart-tv.jpg";
import singleBedImg from "@/assets/products/single-bed.jpg";
import lShapeSofaImg from "@/assets/products/l-shape-sofa.jpg";
import officeChairImg from "@/assets/products/office-chair.jpg";
import microwaveImg from "@/assets/products/microwave.jpg";
import wardrobeImg from "@/assets/products/wardrobe.jpg";
import coffeeTableImg from "@/assets/products/coffee-table.jpg";
import diningTableImg from "@/assets/products/dining-table.png";
import bookshelfImg from "@/assets/products/bookshelf.png";
import tvUnitImg from "@/assets/products/tv-unit.png";
import shoeRackImg from "@/assets/products/shoe-rack.png";
import dressingTableImg from "@/assets/products/dressing-table.png";
import waterPurifierImg from "@/assets/products/water-purifier.png";
import airConditionerImg from "@/assets/products/air-conditioner.png";
import categoryBedroomImg from "@/assets/category-bedroom.jpg";
import categoryLivingRoomImg from "@/assets/category-living-room.jpg";
import categoryOfficeImg from "@/assets/category-office.jpg";
import categoryAppliancesImg from "@/assets/category-appliances.jpg";

export const categories = [
  { id: "1", name: "Bedroom Furniture", slug: "bedroom", image: categoryBedroomImg, itemCount: 24, description: "Beds, wardrobes, mattresses, and more" },
  { id: "2", name: "Living Room", slug: "living-room", image: categoryLivingRoomImg, itemCount: 18, description: "Sofas, coffee tables, TV units, and more" },
  { id: "3", name: "Office Furniture", slug: "office", image: categoryOfficeImg, itemCount: 15, description: "Desks, chairs, bookshelves, and more" },
  { id: "4", name: "Appliances", slug: "appliances", image: categoryAppliancesImg, itemCount: 20, description: "Fridges, washing machines, TVs, and more" },
  { id: "5", name: "Furniture", slug: "furniture", image: categoryLivingRoomImg, itemCount: 11, description: "Bedroom, living room, office pieces, and more" },
];

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  image: string;
  images: string[];
  pricePerMonth: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  badge?: string;
  deposit: number;
  description: string;
  specifications: Record<string, string>;
  rentalPlans: { tenure: number; price: number; discount: number }[];
  stock: number;
  city: string;
}

export const allProducts: Product[] = [
  {
    id: "1", name: "Queen Size Bed with Storage", category: "Bedroom Furniture", categorySlug: "bedroom",
    image: queenBedImg, images: [queenBedImg, queenBedImg, queenBedImg],
    pricePerMonth: 799, originalPrice: 999, rating: 4.8, reviews: 142, badge: "Bestseller", deposit: 1500,
    description: "Premium queen-size bed with built-in storage drawers. Engineered wood frame with a rich walnut finish. Includes headboard and sturdy slat support — no box spring needed.",
    specifications: { "Size": "Queen (60×78 in)", "Material": "Engineered Wood", "Finish": "Walnut", "Storage": "2 Side Drawers", "Weight Capacity": "300 kg" },
    rentalPlans: [{ tenure: 3, price: 799, discount: 0 }, { tenure: 6, price: 699, discount: 13 }, { tenure: 9, price: 599, discount: 25 }, { tenure: 12, price: 499, discount: 38 }],
    stock: 15, city: "Bangalore"
  },
  {
    id: "2", name: "3-Seater Fabric Sofa", category: "Living Room", categorySlug: "living-room",
    image: fabricSofaImg, images: [fabricSofaImg, fabricSofaImg, fabricSofaImg],
    pricePerMonth: 649, originalPrice: 849, rating: 4.9, reviews: 98, badge: "New", deposit: 1200,
    description: "Elegant 3-seater sofa with premium fabric upholstery. Features high-density foam cushions for superior comfort. Modern minimalist design that fits any living room.",
    specifications: { "Seating": "3-Seater", "Material": "Fabric Upholstery", "Frame": "Solid Wood", "Cushion": "High-Density Foam", "Color": "Charcoal Grey" },
    rentalPlans: [{ tenure: 3, price: 649, discount: 0 }, { tenure: 6, price: 569, discount: 12 }, { tenure: 9, price: 489, discount: 25 }, { tenure: 12, price: 419, discount: 35 }],
    stock: 12, city: "Mumbai"
  },
  {
    id: "3", name: "Study Table with Bookshelf", category: "Office Furniture", categorySlug: "office",
    image: studyTableImg, images: [studyTableImg, studyTableImg, studyTableImg],
    pricePerMonth: 349, originalPrice: 449, rating: 4.7, reviews: 76, deposit: 700,
    description: "Compact study table with integrated bookshelf. Perfect for students and work-from-home professionals. Features cable management and ergonomic design.",
    specifications: { "Dimensions": "120×60×75 cm", "Material": "Engineered Wood", "Shelves": "3 Open Shelves", "Drawer": "1 Lockable Drawer", "Color": "Oak" },
    rentalPlans: [{ tenure: 3, price: 349, discount: 0 }, { tenure: 6, price: 299, discount: 14 }, { tenure: 9, price: 269, discount: 23 }, { tenure: 12, price: 229, discount: 34 }],
    stock: 20, city: "Pune"
  },
  {
    id: "4", name: "Double Door Refrigerator", category: "Appliances", categorySlug: "appliances",
    image: refrigeratorImg, images: [refrigeratorImg, refrigeratorImg, refrigeratorImg],
    pricePerMonth: 899, originalPrice: 1199, rating: 4.6, reviews: 215, badge: "Popular", deposit: 2000,
    description: "260L double door frost-free refrigerator with energy-efficient inverter compressor. Features convertible freezer, multi-airflow cooling, and antibacterial gasket.",
    specifications: { "Capacity": "260 Litres", "Type": "Double Door", "Energy Rating": "3 Star", "Compressor": "Inverter", "Color": "Silver" },
    rentalPlans: [{ tenure: 3, price: 899, discount: 0 }, { tenure: 6, price: 799, discount: 11 }, { tenure: 9, price: 699, discount: 22 }, { tenure: 12, price: 599, discount: 33 }],
    stock: 10, city: "Delhi"
  },
  {
    id: "5", name: "Front Load Washing Machine", category: "Appliances", categorySlug: "appliances",
    image: washingMachineImg, images: [washingMachineImg, washingMachineImg, washingMachineImg],
    pricePerMonth: 699, originalPrice: 899, rating: 4.8, reviews: 183, deposit: 1500,
    description: "7kg front-load fully automatic washing machine with 15 wash programs. Features steam wash, allergy care cycle, and smart diagnosis for easy troubleshooting.",
    specifications: { "Capacity": "7 kg", "Type": "Front Load", "Programs": "15 Wash Programs", "Spin Speed": "1200 RPM", "Energy Rating": "5 Star" },
    rentalPlans: [{ tenure: 3, price: 699, discount: 0 }, { tenure: 6, price: 619, discount: 11 }, { tenure: 9, price: 549, discount: 21 }, { tenure: 12, price: 469, discount: 33 }],
    stock: 8, city: "Hyderabad"
  },
  {
    id: "6", name: '43" Smart LED TV', category: "Appliances", categorySlug: "appliances",
    image: smartTvImg, images: [smartTvImg, smartTvImg, smartTvImg],
    pricePerMonth: 599, originalPrice: 799, rating: 4.9, reviews: 324, badge: "Top Rated", deposit: 1200,
    description: "43-inch Full HD Smart LED TV with built-in WiFi, screen mirroring, and access to all major streaming apps. Dolby Audio and slim bezel design.",
    specifications: { "Screen Size": '43"', "Resolution": "Full HD 1080p", "Smart TV": "Yes (Android)", "Audio": "Dolby Audio 20W", "Ports": "3 HDMI, 2 USB" },
    rentalPlans: [{ tenure: 3, price: 599, discount: 0 }, { tenure: 6, price: 529, discount: 12 }, { tenure: 9, price: 459, discount: 23 }, { tenure: 12, price: 399, discount: 33 }],
    stock: 14, city: "Chennai"
  },
  {
    id: "7", name: "Single Bed with Mattress", category: "Bedroom Furniture", categorySlug: "bedroom",
    image: singleBedImg, images: [singleBedImg, singleBedImg],
    pricePerMonth: 449, originalPrice: 599, rating: 4.5, reviews: 89, deposit: 800,
    description: "Sturdy single bed with comfortable 6-inch foam mattress included. Ideal for students and PG accommodations. Easy to assemble.",
    specifications: { "Size": "Single (36×75 in)", "Material": "Metal Frame", "Mattress": "6-inch Foam", "Weight Capacity": "150 kg" },
    rentalPlans: [{ tenure: 3, price: 449, discount: 0 }, { tenure: 6, price: 389, discount: 13 }, { tenure: 9, price: 339, discount: 24 }, { tenure: 12, price: 289, discount: 36 }],
    stock: 25, city: "Bangalore"
  },
  {
    id: "8", name: "L-Shape Sofa Set", category: "Living Room", categorySlug: "living-room",
    image: lShapeSofaImg, images: [lShapeSofaImg, lShapeSofaImg, lShapeSofaImg],
    pricePerMonth: 1099, originalPrice: 1499, rating: 4.7, reviews: 67, badge: "Premium", deposit: 2500,
    description: "Spacious L-shaped sofa set with premium leatherette upholstery. Seats 5-6 people comfortably. Includes 4 cushions and ottoman.",
    specifications: { "Seating": "5-6 Seater", "Material": "Leatherette", "Shape": "L-Shape", "Cushions": "4 Included", "Color": "Dark Brown" },
    rentalPlans: [{ tenure: 3, price: 1099, discount: 0 }, { tenure: 6, price: 949, discount: 14 }, { tenure: 9, price: 849, discount: 23 }, { tenure: 12, price: 749, discount: 32 }],
    stock: 6, city: "Mumbai"
  },
  {
    id: "9", name: "Ergonomic Office Chair", category: "Office Furniture", categorySlug: "office",
    image: officeChairImg, images: [officeChairImg, officeChairImg],
    pricePerMonth: 399, originalPrice: 549, rating: 4.6, reviews: 134, badge: "Trending", deposit: 800,
    description: "Adjustable ergonomic office chair with lumbar support, adjustable armrests, and breathable mesh back. Perfect for long work hours.",
    specifications: { "Material": "Mesh Back + Foam Seat", "Adjustable Height": "Yes", "Armrests": "Adjustable", "Lumbar Support": "Yes", "Weight Capacity": "120 kg" },
    rentalPlans: [{ tenure: 3, price: 399, discount: 0 }, { tenure: 6, price: 349, discount: 13 }, { tenure: 9, price: 299, discount: 25 }, { tenure: 12, price: 259, discount: 35 }],
    stock: 30, city: "Pune"
  },
  {
    id: "10", name: "Microwave Oven 25L", category: "Appliances", categorySlug: "appliances",
    image: microwaveImg, images: [microwaveImg, microwaveImg],
    pricePerMonth: 349, originalPrice: 449, rating: 4.4, reviews: 56, deposit: 600,
    description: "25-litre solo microwave oven with 5 power levels, auto-cook menu, and child safety lock. Compact design for any kitchen counter.",
    specifications: { "Capacity": "25 Litres", "Type": "Solo", "Power": "800W", "Auto-Cook Menus": "30+", "Color": "Black" },
    rentalPlans: [{ tenure: 3, price: 349, discount: 0 }, { tenure: 6, price: 299, discount: 14 }, { tenure: 9, price: 269, discount: 23 }, { tenure: 12, price: 229, discount: 34 }],
    stock: 18, city: "Delhi"
  },
  {
    id: "11", name: "Wardrobe 3-Door", category: "Bedroom Furniture", categorySlug: "bedroom",
    image: wardrobeImg, images: [wardrobeImg, wardrobeImg],
    pricePerMonth: 599, originalPrice: 799, rating: 4.5, reviews: 91, deposit: 1200,
    description: "Spacious 3-door wardrobe with mirror, hanging space, and multiple shelves. Engineered wood with laminate finish.",
    specifications: { "Doors": "3", "Mirror": "Yes", "Material": "Engineered Wood", "Shelves": "6", "Dimensions": "120×180×55 cm" },
    rentalPlans: [{ tenure: 3, price: 599, discount: 0 }, { tenure: 6, price: 519, discount: 13 }, { tenure: 9, price: 449, discount: 25 }, { tenure: 12, price: 389, discount: 35 }],
    stock: 10, city: "Hyderabad"
  },
  {
    id: "12", name: "Coffee Table Set", category: "Living Room", categorySlug: "living-room",
    image: coffeeTableImg, images: [coffeeTableImg, coffeeTableImg],
    pricePerMonth: 249, originalPrice: 349, rating: 4.3, reviews: 45, deposit: 500,
    description: "Modern coffee table with two nesting side tables. Tempered glass top with powder-coated metal legs. Space-efficient design.",
    specifications: { "Material": "Glass + Metal", "Shape": "Rectangular", "Set": "1 Main + 2 Nesting", "Weight Capacity": "30 kg" },
    rentalPlans: [{ tenure: 3, price: 249, discount: 0 }, { tenure: 6, price: 219, discount: 12 }, { tenure: 9, price: 189, discount: 24 }, { tenure: 12, price: 169, discount: 32 }],
    stock: 22, city: "Chennai"
  },
  {
    id: "13", name: "4-Seater Dining Table Set", category: "Furniture", categorySlug: "furniture",
    image: diningTableImg, images: [diningTableImg, diningTableImg, diningTableImg],
    pricePerMonth: 749, originalPrice: 999, rating: 4.7, reviews: 63, badge: "New", deposit: 1500,
    description: "Elegant 4-seater dining table set with solid wood construction and walnut finish. Includes 4 cushioned chairs with ergonomic backrest. Perfect for family meals and small gatherings.",
    specifications: { "Seating": "4-Seater", "Material": "Solid Sheesham Wood", "Finish": "Walnut", "Table Size": "120×75×76 cm", "Chair Cushion": "Foam Padded" },
    rentalPlans: [{ tenure: 3, price: 749, discount: 0 }, { tenure: 6, price: 649, discount: 13 }, { tenure: 9, price: 569, discount: 24 }, { tenure: 12, price: 499, discount: 33 }],
    stock: 9, city: "Bangalore"
  },
  {
    id: "14", name: "5-Tier Bookshelf", category: "Furniture", categorySlug: "furniture",
    image: bookshelfImg, images: [bookshelfImg, bookshelfImg],
    pricePerMonth: 299, originalPrice: 399, rating: 4.6, reviews: 47, deposit: 600,
    description: "Tall 5-tier open bookshelf with minimalist Scandinavian design. Made from premium engineered wood with oak laminate finish. Ideal for books, decor, and storage.",
    specifications: { "Shelves": "5 Open Tiers", "Material": "Engineered Wood", "Finish": "Oak Laminate", "Dimensions": "80×30×180 cm", "Weight Capacity": "50 kg total" },
    rentalPlans: [{ tenure: 3, price: 299, discount: 0 }, { tenure: 6, price: 259, discount: 13 }, { tenure: 9, price: 229, discount: 23 }, { tenure: 12, price: 199, discount: 33 }],
    stock: 16, city: "Pune"
  },
  {
    id: "15", name: "TV Entertainment Unit", category: "Furniture", categorySlug: "furniture",
    image: tvUnitImg, images: [tvUnitImg, tvUnitImg, tvUnitImg],
    pricePerMonth: 499, originalPrice: 699, rating: 4.5, reviews: 54, badge: "Popular", deposit: 1000,
    description: "Modern TV entertainment unit with cabinets and open shelves. Fits TVs up to 55 inches. Features cable management cutouts, soft-close hinges, and a sleek dark walnut finish.",
    specifications: { "TV Size": "Up to 55\"", "Material": "Engineered Wood", "Finish": "Dark Walnut", "Storage": "2 Cabinets + 2 Open Shelves", "Dimensions": "150×40×50 cm" },
    rentalPlans: [{ tenure: 3, price: 499, discount: 0 }, { tenure: 6, price: 439, discount: 12 }, { tenure: 9, price: 379, discount: 24 }, { tenure: 12, price: 329, discount: 34 }],
    stock: 11, city: "Mumbai"
  },
  {
    id: "16", name: "Shoe Rack Cabinet", category: "Furniture", categorySlug: "furniture",
    image: shoeRackImg, images: [shoeRackImg, shoeRackImg, shoeRackImg],
    pricePerMonth: 199, originalPrice: 299, rating: 4.4, reviews: 38, deposit: 400,
    description: "Compact multi-tier shoe rack cabinet with doors. Stores up to 18 pairs of shoes neatly. Made from engineered wood with a clean walnut finish. Perfect for entryways and bedrooms.",
    specifications: { "Capacity": "18 Pairs", "Material": "Engineered Wood", "Finish": "Walnut", "Tiers": "5", "Dimensions": "60×30×110 cm" },
    rentalPlans: [{ tenure: 3, price: 199, discount: 0 }, { tenure: 6, price: 179, discount: 10 }, { tenure: 9, price: 159, discount: 20 }, { tenure: 12, price: 139, discount: 30 }],
    stock: 20, city: "Bangalore"
  },
  {
    id: "17", name: "Dressing Table with Mirror", category: "Furniture", categorySlug: "furniture",
    image: dressingTableImg, images: [dressingTableImg, dressingTableImg, dressingTableImg],
    pricePerMonth: 449, originalPrice: 599, rating: 4.6, reviews: 52, badge: "New", deposit: 900,
    description: "Elegant dressing table with large mirror and spacious drawers. Features soft-close drawers, cable pass-through for styling tools, and a cushioned stool included. Rich walnut finish.",
    specifications: { "Mirror": "Large Frameless", "Material": "Engineered Wood", "Finish": "Walnut", "Drawers": "3 Soft-Close", "Dimensions": "100×45×140 cm" },
    rentalPlans: [{ tenure: 3, price: 449, discount: 0 }, { tenure: 6, price: 389, discount: 13 }, { tenure: 9, price: 339, discount: 24 }, { tenure: 12, price: 299, discount: 33 }],
    stock: 12, city: "Delhi"
  },
  {
    id: "18", name: "Water Purifier RO+UV", category: "Appliances", categorySlug: "appliances",
    image: waterPurifierImg, images: [waterPurifierImg, waterPurifierImg, waterPurifierImg],
    pricePerMonth: 399, originalPrice: 549, rating: 4.7, reviews: 87, badge: "Essential", deposit: 800,
    description: "8-stage RO+UV+UF water purifier with 8-litre storage tank. Features TDS controller, mineral cartridge for essential minerals, and auto-flush system. Suitable for all water sources.",
    specifications: { "Purification": "RO + UV + UF", "Capacity": "8 Litres", "Stages": "8", "TDS Controller": "Yes", "Installation": "Wall Mount / Countertop" },
    rentalPlans: [{ tenure: 3, price: 399, discount: 0 }, { tenure: 6, price: 349, discount: 13 }, { tenure: 9, price: 309, discount: 23 }, { tenure: 12, price: 269, discount: 33 }],
    stock: 15, city: "Pune"
  },
  {
    id: "19", name: "1.5 Ton Split AC", category: "Appliances", categorySlug: "appliances",
    image: airConditionerImg, images: [airConditionerImg, airConditionerImg, airConditionerImg],
    pricePerMonth: 999, originalPrice: 1399, rating: 4.8, reviews: 156, badge: "Popular", deposit: 2500,
    description: "1.5 ton inverter split air conditioner with 5-star energy rating. Features copper condenser, anti-dust filter, sleep mode, and turbo cooling. Quiet operation at just 26 dB.",
    specifications: { "Capacity": "1.5 Ton", "Type": "Inverter Split", "Energy Rating": "5 Star", "Condenser": "Copper", "Noise Level": "26 dB" },
    rentalPlans: [{ tenure: 3, price: 999, discount: 0 }, { tenure: 6, price: 879, discount: 12 }, { tenure: 9, price: 769, discount: 23 }, { tenure: 12, price: 669, discount: 33 }],
    stock: 10, city: "Chennai"
  },
];

export const featuredProducts = allProducts.slice(0, 6);

export const testimonials = [
  { id: "1", name: "Ananya Verma", role: "Software Engineer, Bangalore", avatar: "", content: "I relocated to Bangalore for work and didn't want to spend a fortune buying furniture. RentEase made it so simple — I got a full bedroom and living room setup within 2 days!", rating: 5 },
  { id: "2", name: "Rahul Mehta", role: "MBA Student, Pune", avatar: "", content: "As a student on a tight budget, this is a lifesaver. I rented a bed, table, and washing machine for less than what I'd pay for cheap furniture. Highly recommend!", rating: 5 },
  { id: "3", name: "Priya Sharma", role: "Marketing Manager, Mumbai", avatar: "", content: "We furnished our entire 2BHK apartment through RentEase. The quality is premium, delivery was free, and the monthly cost fits perfectly into our budget.", rating: 5 },
  { id: "4", name: "Vikram Singh", role: "Startup Founder, Delhi", avatar: "", content: "Furnished our entire co-working space with RentEase. The process was seamless, furniture quality is top-notch, and the flexibility to swap or return is unmatched.", rating: 5 },
];

export const faqItems = [
  { question: "How does furniture and appliance rental work?", answer: "Simply browse our catalog, choose items you need, select a rental tenure (3, 6, 9, or 12 months), and place your order. We'll deliver, assemble, and set up everything at your doorstep — free of charge." },
  { question: "What happens at the end of my rental period?", answer: "You have three options: extend your rental, swap for different items, or schedule a free return pickup. We handle all logistics at no extra cost." },
  { question: "Is there a security deposit?", answer: "Yes, a fully refundable security deposit is required at the time of booking. It varies by product and is refunded in full when items are returned in good condition." },
  { question: "Do you deliver and assemble the furniture?", answer: "Absolutely! Free delivery, assembly, and installation are included with every rental. Our team handles everything so you can sit back and relax." },
  { question: "Can I buy the rented furniture or appliance?", answer: "Yes! If you love a product, you can purchase it at any time. A portion of your rental payments will be deducted from the purchase price." },
  { question: "What if a rented item gets damaged?", answer: "Normal wear and tear is covered. For accidental damage, we offer an affordable protection plan that covers repairs or replacements at minimal cost." },
  { question: "Which cities do you operate in?", answer: "We currently operate in Bangalore, Mumbai, Delhi NCR, Pune, Hyderabad, and Chennai. We're expanding to more cities soon!" },
  { question: "Can I request maintenance for rented appliances?", answer: "Yes! You can raise a maintenance request from your dashboard and our service team will attend to it within 24–48 hours, absolutely free." },
];

// Mock data for dashboard
export const mockOrders = [
  { id: "ORD001", date: "2026-01-15", items: ["Queen Size Bed with Storage", "3-Seater Fabric Sofa"], status: "active" as const, totalMonthly: 1448, totalDeposit: 2700, deliveryDate: "2026-01-18" },
  { id: "ORD002", date: "2025-11-20", items: ["Study Table with Bookshelf"], status: "returned" as const, totalMonthly: 349, totalDeposit: 700, deliveryDate: "2025-11-23" },
  { id: "ORD003", date: "2026-02-10", items: ["Front Load Washing Machine", '43" Smart LED TV'], status: "delivered" as const, totalMonthly: 1298, totalDeposit: 2700, deliveryDate: "2026-02-13" },
];

export const mockMaintenanceRequests = [
  { id: "MR001", product: "Front Load Washing Machine", description: "Machine making unusual noise during spin cycle", status: "in_progress" as const, createdAt: "2026-02-28", priority: "high" },
  { id: "MR002", product: "Queen Size Bed with Storage", description: "Drawer handle loose", status: "resolved" as const, createdAt: "2026-02-15", priority: "low" },
];

export const mockPaymentHistory = [
  { id: "PAY001", date: "2026-03-01", amount: 1448, method: "Credit Card", status: "paid", orderId: "ORD001" },
  { id: "PAY002", date: "2026-02-01", amount: 1448, method: "UPI", status: "paid", orderId: "ORD001" },
  { id: "PAY003", date: "2026-03-01", amount: 1298, method: "Debit Card", status: "paid", orderId: "ORD003" },
  { id: "PAY004", date: "2026-01-01", amount: 349, method: "UPI", status: "paid", orderId: "ORD002" },
];

// Mock data for admin
export const mockAdminStats = {
  totalRevenue: 245000,
  activeRentals: 187,
  totalCustomers: 342,
  pendingOrders: 12,
  monthlyRevenue: [
    { month: "Oct", revenue: 32000 },
    { month: "Nov", revenue: 38000 },
    { month: "Dec", revenue: 41000 },
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 42000 },
    { month: "Mar", revenue: 47000 },
  ],
  topProducts: [
    { name: "Queen Size Bed", rentals: 45 },
    { name: "3-Seater Sofa", rentals: 38 },
    { name: "Smart LED TV", rentals: 35 },
    { name: "Washing Machine", rentals: 32 },
    { name: "Refrigerator", rentals: 28 },
  ],
  ordersByStatus: [
    { status: "Active", count: 187 },
    { status: "Delivered", count: 45 },
    { status: "Pending", count: 12 },
    { status: "Returned", count: 98 },
  ],
};

export const mockAdminOrders = [
  { id: "ORD001", customer: "Ananya Verma", email: "ananya@example.com", items: 2, total: 1448, deposit: 2700, status: "active", date: "2026-01-15", city: "Bangalore" },
  { id: "ORD002", customer: "Rahul Mehta", email: "rahul@example.com", items: 1, total: 349, deposit: 700, status: "returned", date: "2025-11-20", city: "Pune" },
  { id: "ORD003", customer: "Priya Sharma", email: "priya@example.com", items: 2, total: 1298, deposit: 2700, status: "delivered", date: "2026-02-10", city: "Mumbai" },
  { id: "ORD004", customer: "Vikram Singh", email: "vikram@example.com", items: 3, total: 1847, deposit: 3500, status: "pending", date: "2026-03-01", city: "Delhi" },
  { id: "ORD005", customer: "Sneha Patel", email: "sneha@example.com", items: 1, total: 899, deposit: 2000, status: "active", date: "2026-02-20", city: "Hyderabad" },
];

export const mockCustomers = [
  { id: "USR001", name: "Ananya Verma", email: "ananya@example.com", phone: "+91 98765 43210", city: "Bangalore", joinedDate: "2026-01-10", totalOrders: 2, totalSpent: 2896, status: "active" },
  { id: "USR002", name: "Rahul Mehta", email: "rahul@example.com", phone: "+91 91234 56789", city: "Pune", joinedDate: "2025-11-15", totalOrders: 1, totalSpent: 349, status: "active" },
  { id: "USR003", name: "Priya Sharma", email: "priya@example.com", phone: "+91 87654 32109", city: "Mumbai", joinedDate: "2026-02-05", totalOrders: 1, totalSpent: 1298, status: "active" },
  { id: "USR004", name: "Vikram Singh", email: "vikram@example.com", phone: "+91 99887 76655", city: "Delhi", joinedDate: "2026-02-28", totalOrders: 1, totalSpent: 1847, status: "active" },
  { id: "USR005", name: "Sneha Patel", email: "sneha@example.com", phone: "+91 93456 78901", city: "Hyderabad", joinedDate: "2026-02-18", totalOrders: 1, totalSpent: 899, status: "active" },
  { id: "USR006", name: "Arjun Nair", email: "arjun@example.com", phone: "+91 90123 45678", city: "Chennai", joinedDate: "2026-03-05", totalOrders: 2, totalSpent: 1598, status: "active" },
];

export const mockServiceAreas = [
  { id: "1", city: "Bangalore", state: "Karnataka", pincode: "560001", active: true, deliveryFee: 0 },
  { id: "2", city: "Mumbai", state: "Maharashtra", pincode: "400001", active: true, deliveryFee: 0 },
  { id: "3", city: "Delhi", state: "Delhi", pincode: "110001", active: true, deliveryFee: 0 },
  { id: "4", city: "Pune", state: "Maharashtra", pincode: "411001", active: true, deliveryFee: 0 },
  { id: "5", city: "Hyderabad", state: "Telangana", pincode: "500001", active: true, deliveryFee: 0 },
  { id: "6", city: "Chennai", state: "Tamil Nadu", pincode: "600001", active: true, deliveryFee: 0 },
];




export const productReviews = [
  { id: "r1", userName: "Ananya V.", rating: 5, comment: "Excellent quality bed! The storage drawers are very spacious. Delivery was on time and the team assembled everything perfectly.", date: "2026-02-15", verified: true },
  { id: "r2", userName: "Rahul M.", rating: 4, comment: "Good product for the price. The finish could be slightly better, but overall great value for renting.", date: "2026-01-20", verified: true },
  { id: "r3", userName: "Priya S.", rating: 5, comment: "Absolutely love this! The quality exceeded my expectations. Will definitely rent more from RentEase.", date: "2026-01-05", verified: true },
  { id: "r4", userName: "Vikram S.", rating: 5, comment: "Perfect for my new apartment. The delivery team was professional and set everything up quickly.", date: "2025-12-18", verified: true },
  { id: "r5", userName: "Sneha P.", rating: 4, comment: "Great rental experience. The product looks exactly like the photos. Very happy with my choice.", date: "2025-12-10", verified: false },
];
