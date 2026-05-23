import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
    console.log("✅ MongoDB ulandi");
  } catch (error) {
    console.error("❌ MongoDB ulanishda xato:", error);
    process.exit(1);
  }
};
