import "dotenv/config";
import mongoose from "mongoose";
import User from "./src/models/user.model";

const seedAdmin = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not defined in .env");

  await mongoose.connect(uri);
  console.log("✅ MongoDB connected");

  const existing = await User.findOne({ email: "admin@quiz.com" });
  if (existing) {
    console.log("⚡ Admin already exists — skipping");
    await mongoose.disconnect();
    return;
  }

  await User.create({
    name: "Super Admin",
    email: "admin@quiz.com",
    password: "admin123456",
    role: "admin",
  });

  console.log("🌱 Admin seeded successfully");
  console.log("   Email   : admin@quiz.com");
  console.log("   Password: admin123456");

  await mongoose.disconnect();
};

seedAdmin().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
