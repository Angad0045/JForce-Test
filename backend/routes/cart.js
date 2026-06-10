const express = require("express");
const cartRouter = express.Router();
const User = require("../schema/user");
const { userAuth } = require("../middlewares/auth");

cartRouter.post("/cart/add", userAuth, async (req, res) => {
  try {
    const { productId, quantity } = req?.body || {};
    if (!productId) return res.status(400).send("Product ID required.");

    const user = req.user;

    const existingItem = user.cart.find(
      (item) => item.productId.toString() === productId,
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      user.cart.push({ productId, quantity: quantity || 1 });
    }

    await user.save();
    res.json({ message: "Item added to cart successfully!", cart: user.cart });
  } catch (err) {
    res.status(500).send("Server Error: " + err.message);
  }
});

cartRouter.post("/cart/checkout", userAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("cart.productId");
    if (user.cart.length === 0)
      return res.status(400).send("Your cart is empty.");

    let totalAmount = 0;
    const historyItems = [];

    user.cart.forEach((item) => {
      const product = item.productId;
      if (product) {
        totalAmount += product.price * item.quantity;
        historyItems.push({
          productId: product._id,
          title: product.title,
          price: product.price,
          quantity: item.quantity,
        });
      }
    });

    const statuses = ["Processing", "Shipped", "Out for Delivery", "Delivered"];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    user.purchaseHistory.push({
      items: historyItems,
      totalAmount: totalAmount,
      status: randomStatus,
    });

    user.cart = [];
    await user.save();

    res.json({
      message: "Purchase complete!",
      orderStatus: randomStatus,
      purchaseHistory: user.purchaseHistory,
    });
  } catch (err) {
    res.status(500).send("Server Error: " + err.message);
  }
});

module.exports = cartRouter;
