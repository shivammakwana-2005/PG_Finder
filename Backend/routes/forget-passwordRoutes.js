import express from "express";
import {
  getOtp,
  verifyOtp,
  resetPassword,
} from "../controller/forget-passwordController.js";
import wrapAsync from "../utils/wrapAsync.js";

const forgetPasswordRouter = express.Router({ mergeParams: true });

forgetPasswordRouter.post("/getOtp", wrapAsync(getOtp));
forgetPasswordRouter.post("/verifyOtp", wrapAsync(verifyOtp));
forgetPasswordRouter.post("/reset-password", wrapAsync(resetPassword));

export default forgetPasswordRouter;
