const express = require("express");
const productRouter = express.Router();
const Product = require("../schema/product");

productRouter.post("/product/add", async (req, res) => {
  try {
    const { title, description, category, price } = req?.body || {};

    if (!title || !price) {
      return res.status(400).send("Title and Price are required fields.");
    }

    const addProduct = new Product({
      title,
      description,
      category,
      price,
    });

    const newProduct = await addProduct.save();
    res.json({
      message: "Product added successfully!",
      data: newProduct,
    });
  } catch (err) {
    res.status(500).send("Something Went Wrong :( ERROR: " + err.message);
  }
});

productRouter.post("/product/remove", async (req, res) => {
  try {
    const { id } = req?.body || {};

    if (!id) {
      return res.status(400).send("Product ID is required for removal.");
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).send("Product not found or already deleted.");
    }

    res.json({
      message: "Product removed successfully!",
    });
  } catch (err) {
    res.status(500).send("Something Went Wrong :( ERROR: " + err.message);
  }
});

productRouter.get("/product", async (req, res) => {
  try {
    const allProducts = await Product.find({});

    res.json({
      message: "Fetched products successfully!",
      data: allProducts,
    });
  } catch (err) {
    res.status(500).send("Something Went Wrong :( ERROR: " + err.message);
  }
});

module.exports = productRouter;
