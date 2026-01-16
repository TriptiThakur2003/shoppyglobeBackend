import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  const products = await Product.find(); // fetch all
  res.json(products); // send products
});

// GET single product
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id); // find by ID
  if (!product) return res.status(404).json({ message: "Product not found" });

  res.json(product); // send product
});

export default router; // export routes
