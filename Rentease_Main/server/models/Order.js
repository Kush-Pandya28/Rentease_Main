const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: { type: String, required: true },
    image: { type: String, default: "" },
    tenure: { type: Number, required: true },
    pricePerMonth: { type: Number, required: true },
    deposit: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    status: {
      type: String,
      enum: ["pending", "active", "delivered", "returned"],
      default: "active",
    },
    totalMonthly: { type: Number, required: true },
    totalDeposit: { type: Number, required: true },
    deliveryDate: { type: String },
    paymentMethod: { type: String, enum: ["card", "cod"], default: "card" },
    address: {
      fullName: String,
      phone: String,
      street: String,
      city: String,
      pincode: String,
      landmark: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
