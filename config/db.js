import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); // connect to MongoDB
    console.log("MongoDB Connected"); // success message
  } catch (error) {
    console.error(error); // log error
    process.exit(1); // stop server on error
  }
};

export default connectDB; // export for use in server
