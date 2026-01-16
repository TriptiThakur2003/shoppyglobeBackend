import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true }, // user email
  password: { type: String, required: true } // hashed password
});

export default mongoose.model("User", userSchema); // export model
