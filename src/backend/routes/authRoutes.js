const express = require("express");
const bcrypt  = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User")


const router = express.Router();

//Register
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ msg: "User already exists" });

  // Hash password
  const hashed = await bcrypt.hash(password, 10);

  // Save user
  const user = new User({ email, password: hashed });
  await user.save();

  // Create token
  const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: "1h" });

  res.json({ token, user: { email: user.email } });
});


//Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // 1. Check if user exists
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "Invalid Credentials" });

  // 2. Compare entered password with hashed one
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

  // 3. Generate JWT if valid
  const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: "1h" });

  res.json({ token });
});


module.exports = router;