const express = require("express");
const authRouter = express.Router();
const User = require("../schema/user");
const validator = require("validator");

authRouter.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req?.body;

    const addUser = new User({
      name,
      email,
      password,
    });
    const newUser = await addUser.save();
    res.json({
      message: "User added successfully!",
      data: newUser,
    });
  } catch (err) {
    res.status(400).send("Something When Wrong :( ERROR :" + " " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req?.body || {};

    if (!validator.isEmail(email)) {
      throw new Error("Enter a valid email address");
    }

    const user = await User.findOne({ email: email });
    if (!user) {
      throw new Error("Incorrect Credentials");
    }

    if (user.password === password) {
      res.json({
        message: "Login successful",
        user,
      });
    } else {
      throw new Error("Incorrect Credentials");
    }
  } catch (err) {
    res.status(400).send("Something Went Wrong :( ERROR: " + err.message);
  }
});

module.exports = authRouter;
