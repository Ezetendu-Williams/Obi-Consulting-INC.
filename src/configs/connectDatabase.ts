import mongoose from "mongoose";

export default async function connectDatabase() {
  try {
    const DATABASE_URI = process.env.MONGO_URI;
    if (!DATABASE_URI) {
      console.log("No database url");
      return;
    }
    await mongoose.connect(DATABASE_URI);
    console.log("Database connected successfully.");
  } catch (error) {
    console.log(error);
  }
}
