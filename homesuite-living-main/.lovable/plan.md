

## Plan: Add Product Images + Build Remaining Features

### Problem
All 12 products use `/placeholder.svg` — no real images anywhere in the product catalog. The screenshot confirms broken placeholder icons on every product card. Additionally, 4 low-priority features remain unbuilt.

---

### Part 1: Generate Product Images (AI Image Generation)

Generate images for all 12 products using the Nano banana image generation model. Each product gets one high-quality lifestyle photo saved to `src/assets/products/`.

| Product | Image to Generate |
|---|---|
| Queen Size Bed with Storage | Modern queen bed with walnut finish, storage drawers, bedroom setting |
| 3-Seater Fabric Sofa | Charcoal grey fabric sofa, modern living room |
| Study Table with Bookshelf | Oak study desk with integrated shelf, home office |
| Double Door Refrigerator | Silver double-door fridge, modern kitchen |
| Front Load Washing Machine | White front-load washer, clean laundry room |
| 43" Smart LED TV | Slim LED TV on entertainment unit, living room |
| Single Bed with Mattress | Metal frame single bed with mattress, clean room |
| L-Shape Sofa Set | Dark brown L-shaped sofa, spacious living room |
| Ergonomic Office Chair | Mesh office chair, modern workspace |
| Microwave Oven 25L | Black microwave on kitchen counter |
| Wardrobe 3-Door | 3-door wardrobe with mirror, bedroom |
| Coffee Table Set | Glass-top coffee table with nesting tables, living room |

**After generating**, update `mockData.ts` to import and use these images instead of `/placeholder.svg` for both `image` and `images[]` fields.

---

### Part 2: Build Remaining Features

**1. Upgrade/Swap Rental Option (Dashboard)**
- Add an "Upgrade/Swap" button on active rentals in the user dashboard
- Opens a dialog where user can select a replacement product from the same category
- Shows price difference and confirmation

**2. Referral System UI (New Page: `/referrals`)**
- Page showing user's unique referral code (generated from user ID)
- Copy-to-clipboard button
- Stats: referrals sent, successful conversions, rewards earned
- Share via WhatsApp/Email buttons
- Add route and nav link

**3. Blog/SEO Section (New Page: `/blog`)**
- Blog listing page with 4-5 sample articles (mock data)
- Individual article page (`/blog/:slug`)
- Articles about rental tips, city guides, moving advice
- SEO-friendly structure with meta tags

**4. Multi-City Filtering on Browse**
- Add city selector dropdown on CategoryPage
- Filter products by selected city
- Default to "All Cities"

---

### Files to Create/Edit
- Create ~12 product images in `src/assets/products/`
- Edit `src/data/mockData.ts` — replace all placeholder refs with real images, add blog data
- Edit `src/pages/Dashboard.tsx` — add Upgrade/Swap dialog
- Create `src/pages/ReferralPage.tsx`
- Create `src/pages/BlogPage.tsx` and `src/pages/BlogArticle.tsx`
- Edit `src/pages/CategoryPage.tsx` — add city filter dropdown
- Edit `src/App.tsx` — add new routes
- Edit `src/components/layout/Navbar.tsx` — add Blog nav link

