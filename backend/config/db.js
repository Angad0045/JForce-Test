const moongoose = require("mongoose");
const DB_URL = process.env.DB_URL;

const connectDB = async () => {
  moongoose.connect(DB_URL);
};

module.exports = connectDB;
