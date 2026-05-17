const express = require("express");
const Product = require("../models/Product");
const { auth, adminOnly } = require("../middleware/auth");

const router = express.Router();

// GET /api/products — list all products (public-ish, but requires auth)
router.get("/", auth, async (req, res) => {
  try {
    const { category, city, minPrice, maxPrice, minRating, sort } = req.query;

    const filter = {};
    if (category) filter.categorySlug = category;
    if (city && city !== "all") filter.city = city;
    if (minPrice || maxPrice) {
      filter.pricePerMonth = {};
      if (minPrice) filter.pricePerMonth.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerMonth.$lte = Number(maxPrice);
    }
    if (minRating) filter.rating = { $gte: Number(minRating) };

    let sortOption = { reviews: -1 }; // default: popularity
    if (sort === "price-low") sortOption = { pricePerMonth: 1 };
    else if (sort === "price-high") sortOption = { pricePerMonth: -1 };
    else if (sort === "rating") sortOption = { rating: -1 };

    const products = await Product.find(filter).sort(sortOption);
    res.json(products);
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({ message: "Server error fetching products." });
  }
});

// GET /api/products/:id — single product detail
router.get("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }
    res.json(product);
  } catch (error) {
    console.error("Get product error:", error);
    res.status(500).json({ message: "Server error fetching product." });
  }
});

// POST /api/products — admin only: add new product
router.post("/", auth, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.error("Add product error:", error);
    res.status(500).json({ message: "Server error adding product." });
  }
});

// PUT /api/products/:id — admin only: update product
router.put("/:id", auth, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }
    res.json(product);
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error updating product." });
  }
});

// DELETE /api/products/:id — admin only
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json({ message: "Product deleted." });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error deleting product." });
  }
});

module.exports = router;
