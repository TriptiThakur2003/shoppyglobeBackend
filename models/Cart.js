import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // link to user
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, // link to product
  quantity: { type: Number, default: 1 } // product quantity
});

export default mongoose.model("Cart", cartSchema); // export model
