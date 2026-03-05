import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { ENV_VARS } from "../config/envVars.js";
import { connectDB } from "../config/db.js";
import User from "../models/user.model.js";

await connectDB();

async function createAdminIfNotExists() {
  const existingAdmin = await User.findOne({ email: "blokesh36@jnn.edu.in" });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("loke@123", 10);
    const adminUser = new User({
      username: "admin",
      email: "blokesh36@jnn.edu.in",
      password: hashedPassword,
      role: "admin",
    });
    await adminUser.save();
    console.log("✅ Admin user created");
  } else {
    console.log("ℹ️ Admin already exists");
  }
}

createAdminIfNotExists();