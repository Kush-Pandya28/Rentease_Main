const express = require("express");
const Order = require("../models/Order");
const { auth } = require("../middleware/auth");

const router = express.Router();

// POST /api/orders — place a new order
router.post("/", auth, async (req, res) => {
  try {
    const { items, totalMonthly, totalDeposit, deliveryDate, paymentMethod, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order must have at least one item." });
    }
    if (!address || !address.fullName || !address.street || !address.city || !address.pincode) {
      return res.status(400).json({ message: "Complete address is required." });
    }
    if (!deliveryDate) {
      return res.status(400).json({ message: "Delivery date is required." });
    }

    const orderId = `ORD${Date.now().toString().slice(-6)}`;

    const order = await Order.create({
      orderId,
      user: req.user._id,
      items,
      totalMonthly,
      totalDeposit,
      deliveryDate,
      paymentMethod: paymentMethod || "card",
      address,
      status: "active",
    });

    res.status(201).json(order);
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ message: "Server error creating order." });
  }
});

// GET /api/orders — get current user's orders
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Get orders error:", error);
    res.status(500).json({ message: "Server error fetching orders." });
  }
});

// GET /api/orders/:orderId — single order
router.get("/:orderId", auth, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId, user: req.user._id });
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(order);
  } catch (error) {
    console.error("Get order error:", error);
    res.status(500).json({ message: "Server error fetching order." });
  }
});

module.exports = router;
