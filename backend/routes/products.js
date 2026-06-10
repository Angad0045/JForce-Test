const express = require("express");
const productRouter = express.Router();
const Product = require("../schema/product");

productRouter.post("/product/add", async (req, res) => {
  try {
    const { title, description, category, price } = req?.body;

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
    res.status(400).send("Something When Wrong :( ERROR :" + " " + err.message);
  }
});

productRouter.post("/product/remove", async (req, res) => {
  try {
    const { title } = req?.body;
    const product = await Product.find({ title });

    if (!product) {
      throw new Error("Incorrect Product Title");
    }
    const deleteProduct = await Product.deleteOne(product._id);

    res.json({
      message: "Product added successfully!",
    });
  } catch (err) {
    res.status(400).send("Something When Wrong :( ERROR :" + " " + err.message);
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
    res.status(400).send("Something When Wrong :( ERROR :" + " " + err.message);
  }
});

module.exports = productRouter;
