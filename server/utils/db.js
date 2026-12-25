const mongoose = require("mongoose");

// const URI = "mongodb://127.0.0.1:27017/mern_admin ";

//  const URI = "mongodb+srv://ankitpatel:a@248795321@cluster0.qkb6vuj.mongodb.net/mern_admin?retryWrites=true&w=majority";
const URI = process.env.MONGODB_URI;

const connectDb = async () => {
  try {
    await mongoose.connect(URI);
    console.log("connection successful to MongoDB");
  } catch (error) {
    console.error("database connection failedd");
    process.exit(0);
  }
};
``;
module.exports = connectDb;
