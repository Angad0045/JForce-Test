const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const cors = require("cors");
const app = express();
const port = 3000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(require("cookie-parser")());

// Routes
const authRouter = require("./routes/auth");
const userRouter = require("./routes/user");
const productRouter = require("./routes/products");
const cartRouter = require("./routes/cart");

app.use("/", authRouter);
app.use("/", userRouter);
app.use("/", productRouter);
app.use("/", cartRouter);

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
