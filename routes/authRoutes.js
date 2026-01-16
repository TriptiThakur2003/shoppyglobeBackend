import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Register new user
router.post("/register", async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10); // hash password

  const user = await User.create({
    email: req.body.email,
    password: hashedPassword
  });

  res.json({ message: "User registered" }); // success message
});

// Login existing user
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email }); // find user
  if (!user) return res.status(400).json({ message: "User not found" }); // no user

  const isMatch = await bcrypt.compare(req.body.password, user.password); // compare password
  if (!isMatch) return res.status(400).json({ message: "Wrong password" }); // wrong password

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET); // generate JWT
  res.json({ token }); // send token
});

export default router; // export routes
