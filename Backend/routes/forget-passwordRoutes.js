import express from "express";
import {
  getOtp,
  verifyOtp,
  resetPassword,
} from "../controller/forget-passwordController.js";


const forgetPasswordRouter = express.Router({ mergeParams: true });

forgetPasswordRouter.post("/getOtp", getOtp);
forgetPasswordRouter.post("/verifyOtp", verifyOtp);
forgetPasswordRouter.post("/reset-password", resetPassword);

export default forgetPasswordRouter;
