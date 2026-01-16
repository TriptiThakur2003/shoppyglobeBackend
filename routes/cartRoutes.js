import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// Add to cart
router.post("/", auth, async (req, res) => {
  const product = await Product.findById(req.body.productId);
  if (!product)
    return res.status(404).json({ message: "Product not found" });

  const item = await Cart.create({
    userId: req.user.id,
    productId: req.body.productId,
    quantity: req.body.quantity
  });

  res.json(item);
});

// Get logged-in user's cart
router.get("/", auth, async (req, res) => {
  try {
    const cartItems = await Cart.find({ userId: req.user.id })
      .populate("productId", "name price description");

    res.status(200).json({
      cart: cartItems
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch cart"
    });
  }
});


// Update cart 
router.put("/:id", auth, async (req, res) => {
  const item = await Cart.findOneAndUpdate(
    {
      _id: req.params.id,
      userId: req.user.id   // 🔥 VERY IMPORTANT
    },
    { quantity: req.body.quantity },
    { new: true }
  );

  if (!item) {
    return res.status(404).json({
      message: "Cart item not found"
    });
  }

  res.status(200).json({
    message: "Cart item updated successfully",
    cart: item
  });
});


// Delete cart
router.delete("/:id", auth, async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed from cart" });
});

export default router;
