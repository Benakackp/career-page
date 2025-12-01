import express from "express";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
const router = express.Router();

// Login - returns token
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || admin.password !== password) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.SECRET_KEY || "SECRET_KEY");
  res.json({ token });
});

// Create initial admin (use once) - protect or delete after use in production
router.post("/create", async (req, res) => {
  const { email, password } = req.body;
  try {
    const existing = await Admin.findOne({ email });
    if (existing) return res.status(400).json({ message: "Admin exists" });
    const a = await Admin.create({ email, password });
    res.json({ message: "Admin created", admin: { email: a.email } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
