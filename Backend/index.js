// importing env variables
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import { redisClient } from "./utils/index.js";
import {verifyToken} from "./auth/index.js"

// importing routers
import {
  userRouter,
  ownerRouter,
  reviewRouter,
  listingRouter,
  forgetPasswordRouter,
} from "./routes/index.js";

const app = express();
const port = 3000;
const corsOptions = {
  origin: "https://pgfinder-frontend.onrender.com",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
};

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded());

// parse application/json
app.use(bodyParser.json());

// to parse cookie
app.use(cookieParser());

// for cors
app.use(cors(corsOptions));

// connecting to db
main().catch((err) => console.log(err));
async function main() {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("db connneted sucessfully");
}

// connect to redis server
await redisClient.connect();
redisClient.on("error", (error) => {
  console.error("Redis Client Error:", error);
});
console.log("Redis connected successfully!");

app.listen(port, () => {
  console.log("app is listening on port 3000");
});

// routes

app.use("/user", userRouter);

app.use("/owner", ownerRouter);

app.use("/listing", listingRouter);

app.use("/listing/:listingId/review", reviewRouter);

app.use("/forgot-password", forgetPasswordRouter);

app.get("/logout", verifyToken, (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
  });
  res.status(200).json({ message: "Logged out successfully" });
});
