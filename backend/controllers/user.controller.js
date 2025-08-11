import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import Process from "process";
import user from '../models/user.model.js'
import asyncHandler from '../utils/asyncHandler.js'

dotenv.config(); 


export const signUpUser = asyncHandler(async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("data come for signup", req.body); // ✅ FIXED

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new user({ name, email, password: hashedPassword });

    await newUser.save();

    res
      .status(201)
      .json({ success: true, message: "User registered successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});














export const loginUser = asyncHandler(async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password required" });
    }

    // 2) Check if user exists
    const existingUser = await user.findOne({ email });
    if (!existingUser) {
      console.log("User not found", email);
      return res
        .status(400)
        .json({ success: false, message: "Sign up first before logging in" });
    }

    // 3) Compare password
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    // 4) Success (no token)
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(501).json({ success: false, message: "Server error" });
  }
});
