const express = require("express");
const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");
const MaintenanceRequest = require("../models/MaintenanceRequest");
const { auth, adminOnly } = require("../middleware/auth");

const router = express.Router();

// All admin routes require auth + admin role
router.use(auth, adminOnly);

// GET /api/admin/stats — dashboard overview stats
router.get("/stats", async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: "user" });
    const activeRentals = await Order.countDocuments({ status: "active" });
    const pendingOrders = await Order.countDocuments({ status: "pending" });

    // Calculate total revenue from all orders
    const revenueAgg = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalMonthly" } } },
    ]);
    const totalRevenue = revenueAgg.length > 0 ? revenueAgg[0].total : 0;

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $project: { status: "$_id", count: 1, _id: 0 } },
    ]);

    // Top products (by order frequency)
    const topProducts = await Order.aggregate([
      { $unwind: "$items" },
      { $group: { _id: "$items.name", rentals: { $sum: 1 } } },
      { $sort: { rentals: -1 } },
      { $limit: 5 },
      { $project: { name: "$_id", rentals: 1, _id: 0 } },
    ]);

    res.json({
      totalRevenue,
      activeRentals,
      totalCustomers,
      pendingOrders,
      ordersByStatus,
      topProducts,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({ message: "Server error fetching stats." });
  }
});

// GET /api/admin/orders — all orders
router.get("/orders", async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== "all") filter.status = status;

    let orders = await Order.find(filter).populate("user", "name email city phone").sort({ createdAt: -1 });

    if (search) {
      const s = search.toLowerCase();
      orders = orders.filter(
        (o) =>
          o.orderId.toLowerCase().includes(s) ||
          (o.user?.name || "").toLowerCase().includes(s) ||
          (o.user?.email || "").toLowerCase().includes(s) ||
          (o.user?.city || "").toLowerCase().includes(s)
      );
    }

    res.json(orders);
  } catch (error) {
    console.error("Admin orders error:", error);
    res.status(500).json({ message: "Server error fetching orders." });
  }
});

// PATCH /api/admin/orders/:orderId/status — update order status
router.patch("/orders/:orderId/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "active", "delivered", "returned"].includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status },
      { new: true }
    ).populate("user", "name email city");

    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(order);
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ message: "Server error updating order." });
  }
});

// GET /api/admin/customers — all customers
router.get("/customers", async (req, res) => {
  try {
    const customers = await User.find({ role: "user" }).select("-password").sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) {
    console.error("Admin customers error:", error);
    res.status(500).json({ message: "Server error fetching customers." });
  }
});

// GET /api/admin/maintenance — all maintenance requests
router.get("/maintenance", async (req, res) => {
  try {
    const requests = await MaintenanceRequest.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error("Admin maintenance error:", error);
    res.status(500).json({ message: "Server error fetching maintenance requests." });
  }
});

// PATCH /api/admin/maintenance/:id/status
router.patch("/maintenance/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "in_progress", "resolved"].includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }
    const request = await MaintenanceRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!request) return res.status(404).json({ message: "Request not found." });
    res.json(request);
  } catch (error) {
    console.error("Update maintenance status error:", error);
    res.status(500).json({ message: "Server error updating request." });
  }
});

module.exports = router;
