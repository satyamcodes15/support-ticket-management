
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const existingUser = await User.findOne({
      email: process.env.ADMIN_EMAIL
    });

    if (existingUser) {
      console.log("Admin user already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    const admin = await User.create({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword
    });

    console.log("Default user created successfully!");
    console.log("Email:", admin.email);

  } catch (error) {
    console.error("Error creating user:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
