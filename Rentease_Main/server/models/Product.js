const mongoose = require("mongoose");

const rentalPlanSchema = new mongoose.Schema(
  {
    tenure: { type: Number, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    categorySlug: { type: String, required: true, trim: true, index: true },
    image: { type: String, default: "" },
    images: [{ type: String }],
    pricePerMonth: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    badge: { type: String, default: "" },
    deposit: { type: Number, required: true },
    description: { type: String, default: "" },
    specifications: { type: Map, of: String, default: {} },
    rentalPlans: [rentalPlanSchema],
    stock: { type: Number, default: 0 },
    city: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
