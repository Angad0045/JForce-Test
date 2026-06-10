const jwt = require("jsonwebtoken");
const User = require("../schema/user");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies || {};
    if (!token) {
      return res.status(401).send("Please login to continue.");
    }

    const decodedMessage = jwt.verify(token, process.env.JWT_SECRET);
    const { _id } = decodedMessage;

    const user = await User.findById(_id);
    if (!user) {
      return res.status(401).send("User not found.");
    }

    req.user = user;

    next();
  } catch (err) {
    res.status(401).send("Authentication Failed: " + err.message);
  }
};

module.exports = { userAuth };
