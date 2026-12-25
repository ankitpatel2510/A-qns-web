require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const authRoute = require("./router/auth-router");
const contactRoute = require("./router/contact-router");
const serviceRoute = require("./router/service-router");
const adminRoute = require("./router/admin-router");

const connectDb = require("./utils/db");
const port = process.env.PORT || process.env.port || 5000;
const errorMiddleware = require("./middlewares/error-middleware");

// let tackle cors

const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  method: "GET, POST, PUT ,DELETE ,PATCH ,HEAD",
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/form", contactRoute);
app.use("/api/data", serviceRoute);

// define the admin authRoute.route
app.use("/api/admin", adminRoute);

/* app.get("/", (req,res) => {
  res.status(200).send(`Welcome to my server .js`);
});

        app.get("/register", (req,res) => {
            res.status(200).send(`Welcome to my Registration page`);
          }); */

app.use(errorMiddleware);

connectDb().then(() => {
  app.listen(port, () => {
    console.log(`server is running at port:${port}`);
  });
});
