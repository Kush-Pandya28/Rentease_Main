// ============================================
// RentEase — MongoDB Schema (Mongoose)
// Furniture & Appliance Rental Platform
// ============================================

const mongoose = require('mongoose');
const { Schema } = mongoose;

// ============================================
// 1. USER SCHEMA
// ============================================

const userSchema = new Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, maxlength: 255 },
  phone: { type: String, maxlength: 20 },
  password_hash: { type: String, required: true },
  city: { type: String, maxlength: 100 },
  address: { type: String },
  avatar_url: { type: String },
  role: { type: String, enum: ['user', 'admin', 'vendor'], default: 'user' },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

userSchema.index({ email: 1 });
userSchema.index({ city: 1 });

const User = mongoose.model('User', userSchema);

// ============================================
// 2. CATEGORY SCHEMA
// ============================================

const categorySchema = new Schema({
  name: { type: String, required: true, maxlength: 100 },
  slug: { type: String, required: true, unique: true, maxlength: 100 },
  description: { type: String },
  image_url: { type: String },
  item_count: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
});

categorySchema.index({ slug: 1 });

const Category = mongoose.model('Category', categorySchema);

// ============================================
// 3. PRODUCT SCHEMA
// ============================================

const rentalPlanSubSchema = new Schema({
  tenure_months: { type: Number, required: true, enum: [3, 6, 9, 12] },
  price_per_month: { type: Number, required: true },
  discount_percent: { type: Number, default: 0 }
}, { _id: true });

const productSchema = new Schema({
  category_id: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  name: { type: String, required: true, maxlength: 200 },
  description: { type: String },
  images: [{ type: String }],
  monthly_rent: { type: Number, required: true },
  security_deposit: { type: Number, required: true },
  original_price: { type: Number },
  stock: { type: Number, default: 0 },
  availability: {
    type: String,
    enum: ['available', 'rented', 'maintenance', 'retired'],
    default: 'available'
  },
  city: { type: String, maxlength: 100 },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  review_count: { type: Number, default: 0 },
  badge: { type: String, maxlength: 50 },
  specifications: { type: Schema.Types.Mixed, default: {} },
  rental_plans: [rentalPlanSubSchema],
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

productSchema.index({ category_id: 1 });
productSchema.index({ city: 1 });
productSchema.index({ availability: 1 });
productSchema.index({ monthly_rent: 1 });

const Product = mongoose.model('Product', productSchema);

// ============================================
// 4. ORDER SCHEMA (with embedded order items)
// ============================================

const orderItemSubSchema = new Schema({
  product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  product_name: { type: String, required: true },
  rental_plan_tenure: { type: Number, required: true },
  monthly_rent: { type: Number, required: true },
  deposit: { type: Number, required: true },
  start_date: { type: Date },
  end_date: { type: Date },
  status: {
    type: String,
    enum: ['active', 'expired', 'returned', 'damaged'],
    default: 'active'
  }
}, { _id: true });

const orderSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'delivered', 'active', 'returned', 'cancelled'],
    default: 'pending'
  },
  delivery_address: { type: String, required: true },
  delivery_city: { type: String, maxlength: 100 },
  delivery_pincode: { type: String, maxlength: 10 },
  delivery_date: { type: Date },
  items: [orderItemSubSchema],
  total_monthly_rent: { type: Number, required: true },
  total_deposit: { type: Number, required: true },
  coupon_code: { type: String },
  discount_amount: { type: Number, default: 0 },
  payment_method: { type: String, maxlength: 50 },
  payment_status: { type: String, default: 'pending' },
  notes: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

orderSchema.index({ user_id: 1 });
orderSchema.index({ status: 1 });

const Order = mongoose.model('Order', orderSchema);

// ============================================
// 5. REVIEW SCHEMA
// ============================================

const reviewSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String },
  is_verified: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now }
});

reviewSchema.index({ product_id: 1 });
reviewSchema.index({ user_id: 1, product_id: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

// ============================================
// 6. COUPON SCHEMA
// ============================================

const couponSchema = new Schema({
  code: { type: String, required: true, unique: true, maxlength: 50 },
  description: { type: String },
  discount_percent: { type: Number, required: true },
  max_discount_amount: { type: Number },
  min_order_value: { type: Number, default: 0 },
  max_uses: { type: Number, default: 0 },
  used_count: { type: Number, default: 0 },
  valid_from: { type: Date, default: Date.now },
  valid_until: { type: Date },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
});

couponSchema.index({ code: 1 });

const Coupon = mongoose.model('Coupon', couponSchema);

// ============================================
// 7. MAINTENANCE REQUEST SCHEMA
// ============================================

const maintenanceRequestSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  order_item_id: { type: Schema.Types.ObjectId, required: true },
  description: { type: String, required: true },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'resolved', 'closed'],
    default: 'pending'
  },
  assigned_to: { type: String, maxlength: 100 },
  resolution_notes: { type: String },
  created_at: { type: Date, default: Date.now },
  resolved_at: { type: Date }
});

maintenanceRequestSchema.index({ user_id: 1 });
maintenanceRequestSchema.index({ status: 1 });

const MaintenanceRequest = mongoose.model('MaintenanceRequest', maintenanceRequestSchema);

// ============================================
// 8. SUPPORT TICKET SCHEMA
// ============================================

const supportTicketSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true, maxlength: 255 },
  message: { type: String, required: true },
  category: { type: String, maxlength: 50 },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'resolved', 'closed'],
    default: 'open'
  },
  admin_response: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

supportTicketSchema.index({ user_id: 1 });
supportTicketSchema.index({ status: 1 });

const SupportTicket = mongoose.model('SupportTicket', supportTicketSchema);

// ============================================
// 9. SERVICE AREA SCHEMA
// ============================================

const serviceAreaSchema = new Schema({
  city: { type: String, required: true, maxlength: 100 },
  state: { type: String, maxlength: 100 },
  pincode: { type: String, maxlength: 10 },
  is_active: { type: Boolean, default: true },
  delivery_fee: { type: Number, default: 0 },
  created_at: { type: Date, default: Date.now }
});

serviceAreaSchema.index({ city: 1 });
serviceAreaSchema.index({ pincode: 1 });

const ServiceArea = mongoose.model('ServiceArea', serviceAreaSchema);

// ============================================
// 10. DAMAGE CLAIM SCHEMA
// ============================================

const damageClaimSchema = new Schema({
  order_item_id: { type: Schema.Types.ObjectId, required: true },
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  description: { type: String, required: true },
  damage_images: [{ type: String }],
  claim_amount: { type: Number },
  status: {
    type: String,
    enum: ['filed', 'under_review', 'approved', 'rejected', 'settled'],
    default: 'filed'
  },
  admin_notes: { type: String },
  created_at: { type: Date, default: Date.now },
  resolved_at: { type: Date }
});

damageClaimSchema.index({ order_item_id: 1 });
damageClaimSchema.index({ status: 1 });

const DamageClaim = mongoose.model('DamageClaim', damageClaimSchema);

// ============================================
// 11. REFERRAL SCHEMA
// ============================================

const referralSchema = new Schema({
  referrer_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  referred_email: { type: String, required: true, maxlength: 255 },
  referred_user_id: { type: Schema.Types.ObjectId, ref: 'User' },
  referral_code: { type: String, required: true, unique: true, maxlength: 20 },
  reward_amount: { type: Number, default: 0 },
  is_redeemed: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now }
});

referralSchema.index({ referrer_id: 1 });
referralSchema.index({ referral_code: 1 });

const Referral = mongoose.model('Referral', referralSchema);

// ============================================
// 12. BLOG POST SCHEMA
// ============================================

const blogPostSchema = new Schema({
  title: { type: String, required: true, maxlength: 255 },
  slug: { type: String, required: true, unique: true, maxlength: 255 },
  content: { type: String, required: true },
  excerpt: { type: String },
  cover_image: { type: String },
  author_id: { type: Schema.Types.ObjectId, ref: 'User' },
  is_published: { type: Boolean, default: false },
  published_at: { type: Date },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

blogPostSchema.index({ slug: 1 });

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

// ============================================
// EXPORTS
// ============================================

module.exports = {
  User,
  Category,
  Product,
  Order,
  Review,
  Coupon,
  MaintenanceRequest,
  SupportTicket,
  ServiceArea,
  DamageClaim,
  Referral,
  BlogPost
};
