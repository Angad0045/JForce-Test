const express = require("express");
const authRouter = express.Router();
const User = require("../schema/user");
const validator = require("validator");
const jwt = require("jsonwebtoken");

const sendAuthCookie = (res, userId) => {
  const token = jwt.sign({ _id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

authRouter.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req?.body || {};

    if (!name || name.trim().length === 0) {
      return res.status(400).send("Name is required");
    }
    if (!email || !validator.isEmail(email)) {
      return res.status(400).send("Enter a valid email address");
    }
    if (!password || !validator.isStrongPassword(password)) {
      return res
        .status(400)
        .send(
          "Password must be strong (min 8 chars, with lowercase, uppercase, numbers, and symbols)",
        );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send("Email is already registered.");
    }

    const addUser = new User({
      name,
      email,
      password,
    });

    const newUser = await addUser.save();

    sendAuthCookie(res, newUser._id);

    res.status(201).json({
      message: "User registered and logged in successfully!",
      user: { name: newUser.name, email: newUser.email },
    });
  } catch (err) {
    res.status(500).send("Something Went Wrong :( ERROR: " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req?.body || {};

    if (!email || !validator.isEmail(email)) {
      return res.status(400).send("Enter a valid email address");
    }

    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(401).send("Incorrect Credentials");
    }

    if (user.password === password) {
      sendAuthCookie(res, user._id);

      res.json({
        message: "Login successful",
        user: { name: user.name, email: user.email },
      });
    } else {
      return res.status(401).send("Incorrect Credentials");
    }
  } catch (err) {
    res.status(500).send("Server Error: " + err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully!" });
});

module.exports = authRouter;
