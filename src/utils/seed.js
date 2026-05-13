import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { User } from "../models/user.model.js";

dotenv.config();
// npm run seed:admin

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);

    const adminExists = await User.findOne({ role: "ADMIN" });

    if (adminExists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("sprouto", 10);

    const admin = await User.create({
      fname: "Muneeb",
      lname: "Imtiaz",
      email: "admin@system.com",
      password: hashedPassword,
      role: "ADMIN",
    });

    console.log("Admin created successfully:", admin.email);

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedAdmin();



