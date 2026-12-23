const jwt = require("jsonwebtoken");
const User = require("../models/user-model");

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) {
    return res
      .status(401)
      .json({ message: " Unauthorize HTTP , Token not provided" });
  }
  // assuming token is in the format "Bearer <jwtToken>, Removing the "Bearer" from the string"
  const jwtToken = token.replace("Bearer", "").trim();
  console.log("token from auth middleWare", jwtToken);

  try {
    const isVerified = jwt.verify(jwtToken, process.env.jwt_secret_key);
    console.log("isVERIFIED--", isVerified);

    // getting the complete user details & also we don't want password to be sent
    const userData = await User.findOne({ email: isVerified.email }).select({
      password: 0,
    });

    console.log("userdata--->", userData);

    req.user = userData;
    req.token = token;
    req.userID = userData._id;

    // Move on to the next middleware or route handler
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized. Invalid Token" });
  }
};
module.exports = authMiddleware;
