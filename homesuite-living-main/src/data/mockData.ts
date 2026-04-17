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
import categoryBedroomImg from "@/assets/category-bedroom.jpg";
import categoryLivingRoomImg from "@/assets/category-living-room.jpg";
import categoryOfficeImg from "@/assets/category-office.jpg";
import categoryAppliancesImg from "@/assets/category-appliances.jpg";

export const categories = [
  { id: "1", name: "Bedroom Furniture", slug: "bedroom", image: categoryBedroomImg, itemCount: 24, description: "Beds, wardrobes, mattresses, and more" },
  { id: "2", name: "Living Room", slug: "living-room", image: categoryLivingRoomImg, itemCount: 18, description: "Sofas, coffee tables, TV units, and more" },
  { id: "3", name: "Office Furniture", slug: "office", image: categoryOfficeImg, itemCount: 15, description: "Desks, chairs, bookshelves, and more" },
  { id: "4", name: "Appliances", slug: "appliances", image: categoryAppliancesImg, itemCount: 20, description: "Fridges, washing machines, TVs, and more" },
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

export const mockServiceAreas = [
  { id: "1", city: "Bangalore", state: "Karnataka", pincode: "560001", active: true, deliveryFee: 0 },
  { id: "2", city: "Mumbai", state: "Maharashtra", pincode: "400001", active: true, deliveryFee: 0 },
  { id: "3", city: "Delhi", state: "Delhi", pincode: "110001", active: true, deliveryFee: 0 },
  { id: "4", city: "Pune", state: "Maharashtra", pincode: "411001", active: true, deliveryFee: 0 },
  { id: "5", city: "Hyderabad", state: "Telangana", pincode: "500001", active: true, deliveryFee: 0 },
  { id: "6", city: "Chennai", state: "Tamil Nadu", pincode: "600001", active: true, deliveryFee: 0 },
];

export const mockCoupons = [
  { id: "1", code: "WELCOME30", description: "Welcome discount for new users", discountPercent: 30, maxDiscount: 500, minOrder: 500, maxUses: 1000, usedCount: 234, validUntil: "2026-06-01", active: true },
  { id: "2", code: "SUMMER20", description: "Summer sale discount", discountPercent: 20, maxDiscount: 300, minOrder: 400, maxUses: 500, usedCount: 123, validUntil: "2026-05-01", active: true },
  { id: "3", code: "REFER10", description: "Referral discount", discountPercent: 10, maxDiscount: 200, minOrder: 300, maxUses: 0, usedCount: 89, validUntil: null, active: true },
];

export const productReviews = [
  { id: "r1", userName: "Ananya V.", rating: 5, comment: "Excellent quality bed! The storage drawers are very spacious. Delivery was on time and the team assembled everything perfectly.", date: "2026-02-15", verified: true },
  { id: "r2", userName: "Rahul M.", rating: 4, comment: "Good product for the price. The finish could be slightly better, but overall great value for renting.", date: "2026-01-20", verified: true },
  { id: "r3", userName: "Priya S.", rating: 5, comment: "Absolutely love this! The quality exceeded my expectations. Will definitely rent more from RentEase.", date: "2026-01-05", verified: true },
  { id: "r4", userName: "Vikram S.", rating: 5, comment: "Perfect for my new apartment. The delivery team was professional and set everything up quickly.", date: "2025-12-18", verified: true },
  { id: "r5", userName: "Sneha P.", rating: 4, comment: "Great rental experience. The product looks exactly like the photos. Very happy with my choice.", date: "2025-12-10", verified: false },
];

// Blog data
export const blogPosts = [
  {
    id: "1",
    slug: "why-renting-furniture-makes-sense",
    title: "Why Renting Furniture Makes More Sense Than Buying in 2026",
    excerpt: "Discover how furniture rental saves you money, reduces hassle, and gives you the flexibility to upgrade anytime.",
    content: `Moving to a new city for work or studies? Buying furniture is expensive, time-consuming, and impractical — especially if you're not sure how long you'll stay.\n\n## The Cost Factor\nA basic 1BHK furniture setup costs ₹80,000–₹1,50,000 to buy. With RentEase, the same setup starts at just ₹2,000/month. That's a fraction of the cost with zero commitment.\n\n## Flexibility to Move\nRenting means you can return everything when you relocate. No need to sell at a loss or deal with movers for heavy furniture.\n\n## Always Upgrade\nTired of your sofa? Swap it for a new one. Rental lets you refresh your space without the guilt of replacing something you bought.\n\n## Quality Without Compromise\nOur furniture is brand-new or professionally refurbished, maintained to the highest standards. You get premium quality at rental prices.\n\n## The Bottom Line\nFor professionals, students, and anyone who values flexibility over ownership, renting furniture is the smart financial decision in 2026.`,
    author: "RentEase Team",
    date: "2026-03-01",
    readTime: "5 min read",
    category: "Tips & Advice",
    image: fabricSofaImg,
  },
  {
    id: "2",
    slug: "bangalore-rental-guide",
    title: "The Complete Bangalore Rental Living Guide",
    excerpt: "Everything you need to know about setting up your rental home in Bangalore — from neighborhoods to furniture essentials.",
    content: `Bangalore is India's tech hub, attracting thousands of professionals every year. Here's your complete guide to rental living in the Garden City.\n\n## Best Neighborhoods\n- **Koramangala**: Close to startups, great food scene\n- **HSR Layout**: Affordable, well-connected\n- **Indiranagar**: Vibrant nightlife, premium living\n- **Whitefield**: IT corridor, spacious apartments\n\n## Furniture Essentials\nFor a 1BHK in Bangalore, you'll need:\n1. A comfortable bed with mattress (₹449–799/month)\n2. Study table or work desk (₹349/month)\n3. Washing machine (₹699/month)\n4. Refrigerator (₹899/month)\n\n## Pro Tips\n- Rent furniture for 6+ months to get better rates\n- Bundle items for package discounts\n- Schedule delivery before you move in\n\n## Cost Comparison\nBuying a full 1BHK setup: ₹1,20,000+\nRenting monthly: ₹3,000–5,000/month\n\nThe math speaks for itself!`,
    author: "RentEase Team",
    date: "2026-02-20",
    readTime: "7 min read",
    category: "City Guide",
    image: queenBedImg,
  },
  {
    id: "3",
    slug: "moving-checklist-2026",
    title: "Ultimate Moving Checklist: Everything You Need When Relocating",
    excerpt: "A comprehensive checklist to make your relocation stress-free — from packing tips to setting up your new home.",
    content: `Relocating can be overwhelming. Use this checklist to stay organized and stress-free.\n\n## 4 Weeks Before\n- [ ] Notify your landlord about move-out\n- [ ] Research furniture rental options at your new city\n- [ ] Start decluttering — sell or donate what you won't need\n\n## 2 Weeks Before\n- [ ] Book your RentEase furniture package\n- [ ] Set up mail forwarding\n- [ ] Notify utility companies\n\n## 1 Week Before\n- [ ] Pack essentials bag (toiletries, chargers, documents)\n- [ ] Confirm furniture delivery date\n- [ ] Take meter readings\n\n## Moving Day\n- [ ] Do a final walkthrough\n- [ ] Hand over keys\n- [ ] Receive your RentEase delivery\n\n## First Week\n- [ ] Unpack systematically\n- [ ] Explore your neighborhood\n- [ ] Set up your workspace\n\nWith RentEase handling your furniture, that's one major stress eliminated!`,
    author: "RentEase Team",
    date: "2026-02-10",
    readTime: "6 min read",
    category: "Moving Tips",
    image: studyTableImg,
  },
  {
    id: "4",
    slug: "home-office-setup-guide",
    title: "How to Set Up the Perfect Home Office on a Budget",
    excerpt: "Create a productive and comfortable work-from-home setup without breaking the bank with rental furniture.",
    content: `Working from home is here to stay. Here's how to create an ergonomic, productive home office without buying expensive furniture.\n\n## The Essentials\n1. **Ergonomic Chair** (₹399/month) — Your back will thank you\n2. **Study Table with Shelf** (₹349/month) — Keeps you organized\n3. **Good Lighting** — Position near a window if possible\n\n## Ergonomic Setup Tips\n- Monitor at eye level\n- Feet flat on the floor\n- Arms at 90-degree angle\n- Take breaks every 45 minutes\n\n## Why Rent Your Office Setup?\n- Try before you commit to a style\n- Upgrade as your needs change\n- Return if you go back to office\n- Tax-deductible for freelancers\n\n## Total Monthly Cost\nComplete home office with RentEase: ₹748/month\nBuying equivalent setup: ₹25,000+\n\nSmart professionals rent, they don't buy!`,
    author: "RentEase Team",
    date: "2026-01-25",
    readTime: "4 min read",
    category: "Tips & Advice",
    image: officeChairImg,
  },
  {
    id: "5",
    slug: "appliance-maintenance-tips",
    title: "5 Easy Maintenance Tips to Keep Your Rented Appliances Running Smoothly",
    excerpt: "Simple care tips for washing machines, refrigerators, and microwaves that extend their life and performance.",
    content: `Taking good care of your rented appliances ensures they run efficiently and helps you avoid unnecessary damage charges.\n\n## 1. Washing Machine Care\n- Run an empty hot cycle monthly with vinegar\n- Leave the door open after use to prevent mold\n- Don't overload — stick to the recommended capacity\n\n## 2. Refrigerator Maintenance\n- Clean condenser coils every 6 months\n- Keep it 70% full for optimal cooling\n- Check door seals regularly\n\n## 3. Microwave Tips\n- Cover food to prevent splatters\n- Clean the turntable weekly\n- Never run it empty\n\n## 4. TV Care\n- Use a microfiber cloth for screen cleaning\n- Ensure proper ventilation around the TV\n- Use a surge protector\n\n## 5. General Tips\n- Report issues early through your RentEase dashboard\n- Our free maintenance service handles repairs within 48 hours\n- Keep the area around appliances clean and dry\n\nRemember: normal wear and tear is completely covered by RentEase!`,
    author: "RentEase Team",
    date: "2026-01-15",
    readTime: "5 min read",
    category: "Maintenance",
    image: washingMachineImg,
  },
];
