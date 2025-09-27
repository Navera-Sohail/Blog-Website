import mongoose from "mongoose";

export const ConnectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://malikhaziq_db_user:haziq2244@cluster0.47vwlgl.mongodb.net/blog-app"
    );
    console.log("✅ DB Connected");
  } catch (err) {
    console.error("❌ DB Connection Error", err);
  }
};
