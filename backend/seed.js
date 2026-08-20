const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingUser = await User.findOne({
      email: "admin@example.com",
    });

    if (existingUser) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("Admin123", 10);

    await User.create({
      name: "Admin User",
      email: "admin@example.com",
      password: hashedPassword,
      status: "Active",
    });

    console.log("Admin created");
    console.log("Email: admin@example.com");
    console.log("Password: Admin123");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUser();