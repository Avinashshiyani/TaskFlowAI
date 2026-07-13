const User = require("../models/User");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

// register router
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Fields are Required" });
    } else {
      const emailExists = await User.findOne({ email: email });
      if (emailExists) {
        return res.status(400).json({ message: "Email Already exists" });
      } else {
        const hassedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
          name,
          email,
          password: hassedPassword,
        });
        res.status(201).json({ message: "User created Successfully" });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// login router
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(404).json({ message: "Fields are Required" });
    }
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    } else {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid Crediantials" });
      } else {
        const token = jwt.sign(
          { id: user._id, email: user.email },
          process.env.JWT_SECRET,
          {
            expiresIn: "7d",
          },
        );
        res.status(200).json({ message: "Login Successfully", token });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
