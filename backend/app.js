const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const cors = require("cors");
const app = express();
const port = 3000;

app.use("/", cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use("/", express.json());

// Routes
const authRouter = require("./routes/auth");
const productRouter = require("./routes/products");
app.use("/", authRouter);
app.use("/", productRouter);

connectDB()
  .then(() => {
    console.log("DATABASE CONNECTED....");
    app.listen(port, () => {
      console.log("Your server is up and running");
    });
  })
  .catch((err) => {
    console.log("SOMETHING WENT WRONG");
  });
