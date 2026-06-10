const express = require("express");
const router = express.Router();
const User = require("../schema/user");
const { userAuth } = require("../middlewares/auth");

router.get("/user/profile", userAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("cart.productId");

    if (!user) {
      return res.status(404).send("User not found");
    }

    res.json({
      message: "Profile fetched successfully",
      data: user,
    });
  } catch (err) {
    res.status(500).send("Server Error: " + err.message);
  }
});

module.exports = router;
