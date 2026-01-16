import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true }, // product name
  price: { type: Number, required: true }, // product price
  description: String, // product description
  stock: Number // available stock
});

export default mongoose.model("Product", productSchema); // export model
