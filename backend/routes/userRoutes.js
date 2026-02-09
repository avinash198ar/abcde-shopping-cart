const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * CREATE USER (SIGNUP)
 * POST /users
 */
router.post("/", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).send("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword
    });

    await user.save();
    res.send("User created successfully");
  } catch (err) {
    res.status(500).send("Error creating user");
  }
});

/**
 * LOGIN
 * POST /users/login
 */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).send("Invalid username/password");
    }

    // SINGLE DEVICE LOGIN CHECK
    if (user.token) {
      return res.status(403).send("You cannot login on another device");
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).send("Invalid username/password");
    }

    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    user.token = token;
    await user.save();

    res.send({ token });
  } catch (err) {
    res.status(500).send("Login failed");
  }
});

/**
 * LOGOUT
 * POST /users/logout
 */
router.post("/logout", auth, async (req, res) => {
  try {
    req.user.token = null;
    await req.user.save();
    res.send("Logged out successfully");
  } catch (err) {
    res.status(500).send("Logout failed");
  }
});

module.exports = router;
