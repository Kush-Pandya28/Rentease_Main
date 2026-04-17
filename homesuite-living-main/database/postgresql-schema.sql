-- ============================================
-- RentEase — PostgreSQL Database Schema
-- Furniture & Appliance Rental Platform
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. ENUM TYPES
-- ============================================

CREATE TYPE user_role AS ENUM ('user', 'admin', 'vendor');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'delivered', 'active', 'returned', 'cancelled');
CREATE TYPE rental_status AS ENUM ('active', 'expired', 'returned', 'damaged');
CREATE TYPE maintenance_status AS ENUM ('pending', 'in_progress', 'resolved', 'closed');
CREATE TYPE ticket_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');
CREATE TYPE claim_status AS ENUM ('filed', 'under_review', 'approved', 'rejected', 'settled');
CREATE TYPE availability_status AS ENUM ('available', 'rented', 'maintenance', 'retired');

-- ============================================
-- 2. USERS TABLE
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    city VARCHAR(100),
    address TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_city ON users(city);

-- ============================================
-- 3. USER ROLES TABLE
-- ============================================

CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role user_role NOT NULL DEFAULT 'user',
    UNIQUE(user_id, role)
);

CREATE INDEX idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX idx_user_roles_role ON user_roles(role);

-- ============================================
-- 4. CATEGORIES TABLE
-- ============================================

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    item_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_categories_slug ON categories(slug);

-- ============================================
-- 5. PRODUCTS TABLE
-- ============================================

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    images TEXT[] DEFAULT '{}',
    monthly_rent DECIMAL(10, 2) NOT NULL,
    security_deposit DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    stock INTEGER DEFAULT 0,
    availability availability_status DEFAULT 'available',
    city VARCHAR(100),
    rating DECIMAL(2, 1) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    badge VARCHAR(50),
    specifications JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_city ON products(city);
CREATE INDEX idx_products_availability ON products(availability);
CREATE INDEX idx_products_monthly_rent ON products(monthly_rent);

-- ============================================
-- 6. RENTAL PLANS TABLE
-- ============================================

CREATE TABLE rental_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    tenure_months INTEGER NOT NULL CHECK (tenure_months IN (3, 6, 9, 12)),
    price_per_month DECIMAL(10, 2) NOT NULL,
    discount_percent DECIMAL(5, 2) DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    UNIQUE(product_id, tenure_months)
);

CREATE INDEX idx_rental_plans_product ON rental_plans(product_id);

-- ============================================
-- 7. ORDERS TABLE
-- ============================================

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status order_status DEFAULT 'pending',
    delivery_address TEXT NOT NULL,
    delivery_city VARCHAR(100),
    delivery_pincode VARCHAR(10),
    delivery_date DATE,
    total_monthly_rent DECIMAL(10, 2) NOT NULL,
    total_deposit DECIMAL(10, 2) NOT NULL,
    coupon_id UUID REFERENCES coupons(id),
    discount_amount DECIMAL(10, 2) DEFAULT 0,
    payment_method VARCHAR(50),
    payment_status VARCHAR(20) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);

-- ============================================
-- 8. ORDER ITEMS TABLE
-- ============================================

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id),
    rental_plan_id UUID NOT NULL REFERENCES rental_plans(id),
    monthly_rent DECIMAL(10, 2) NOT NULL,
    deposit DECIMAL(10, 2) NOT NULL,
    tenure_months INTEGER NOT NULL,
    start_date DATE,
    end_date DATE,
    status rental_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_product ON order_items(product_id);

-- ============================================
-- 9. REVIEWS TABLE
-- ============================================

CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, product_id)
);

CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);

-- ============================================
-- 10. COUPONS TABLE
-- ============================================

CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    discount_percent DECIMAL(5, 2) NOT NULL,
    max_discount_amount DECIMAL(10, 2),
    min_order_value DECIMAL(10, 2) DEFAULT 0,
    max_uses INTEGER DEFAULT 0,
    used_count INTEGER DEFAULT 0,
    valid_from TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    valid_until TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_coupons_code ON coupons(code);

-- ============================================
-- 11. MAINTENANCE REQUESTS TABLE
-- ============================================

CREATE TABLE maintenance_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    order_item_id UUID NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium',
    status maintenance_status DEFAULT 'pending',
    assigned_to VARCHAR(100),
    resolution_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_maintenance_user ON maintenance_requests(user_id);
CREATE INDEX idx_maintenance_status ON maintenance_requests(status);

-- ============================================
-- 12. SUPPORT TICKETS TABLE
-- ============================================

CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    category VARCHAR(50),
    status ticket_status DEFAULT 'open',
    admin_response TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_tickets_user ON support_tickets(user_id);
CREATE INDEX idx_tickets_status ON support_tickets(status);

-- ============================================
-- 13. SERVICE AREAS TABLE
-- ============================================

CREATE TABLE service_areas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    pincode VARCHAR(10),
    is_active BOOLEAN DEFAULT TRUE,
    delivery_fee DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_service_areas_city ON service_areas(city);
CREATE INDEX idx_service_areas_pincode ON service_areas(pincode);

-- ============================================
-- 14. DAMAGE CLAIMS TABLE
-- ============================================

CREATE TABLE damage_claims (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_item_id UUID NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    damage_images TEXT[] DEFAULT '{}',
    claim_amount DECIMAL(10, 2),
    status claim_status DEFAULT 'filed',
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_damage_claims_order_item ON damage_claims(order_item_id);
CREATE INDEX idx_damage_claims_status ON damage_claims(status);

-- ============================================
-- 15. REFERRALS TABLE
-- ============================================

CREATE TABLE referrals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    referrer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    referred_email VARCHAR(255) NOT NULL,
    referred_user_id UUID REFERENCES users(id),
    referral_code VARCHAR(20) UNIQUE NOT NULL,
    reward_amount DECIMAL(10, 2) DEFAULT 0,
    is_redeemed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX idx_referrals_code ON referrals(referral_code);

-- ============================================
-- 16. BLOG POSTS TABLE
-- ============================================

CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    cover_image TEXT,
    author_id UUID REFERENCES users(id),
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);

-- ============================================
-- SEED DATA — Sample Categories
-- ============================================

INSERT INTO categories (name, slug, description, item_count) VALUES
('Bedroom Furniture', 'bedroom', 'Beds, wardrobes, mattresses, and more', 24),
('Living Room', 'living-room', 'Sofas, coffee tables, TV units, and more', 18),
('Office Furniture', 'office', 'Desks, chairs, bookshelves, and more', 15),
('Appliances', 'appliances', 'Fridges, washing machines, TVs, and more', 20);

-- ============================================
-- SEED DATA — Sample Coupons
-- ============================================

INSERT INTO coupons (code, description, discount_percent, max_discount_amount, min_order_value, max_uses, valid_until) VALUES
('WELCOME30', 'Welcome discount for new users', 30, 500, 500, 1000, NOW() + INTERVAL '90 days'),
('SUMMER20', 'Summer sale discount', 20, 300, 400, 500, NOW() + INTERVAL '60 days'),
('REFER10', 'Referral discount', 10, 200, 300, 0, NULL);

-- ============================================
-- SEED DATA — Sample Service Areas
-- ============================================

INSERT INTO service_areas (city, state, pincode, is_active) VALUES
('Bangalore', 'Karnataka', '560001', TRUE),
('Mumbai', 'Maharashtra', '400001', TRUE),
('Delhi', 'Delhi', '110001', TRUE),
('Pune', 'Maharashtra', '411001', TRUE),
('Hyderabad', 'Telangana', '500001', TRUE),
('Chennai', 'Tamil Nadu', '600001', TRUE);
