import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config(); // load env vars
connectDB(); // connect to MongoDB

const app = express();
app.use(express.json()); // parse JSON

// routes
app.use("/products", productRoutes); 
app.use("/cart", cartRoutes);
app.use("/", authRoutes);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`) // start server
);
