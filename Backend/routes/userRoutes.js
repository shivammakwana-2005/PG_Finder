import express from "express";
import {
  userLogin,
  userSignup,
  userDelete,
} from "../controller/userController.js";
import { verifyToken, verifyRole } from "../auth/index.js";
import wrapAsync from "../utils/wrapAsync.js";

const userRouter = express.Router({ mergeParams: true });

userRouter.post("/login", wrapAsync(userLogin));
userRouter.post("/signup", wrapAsync(userSignup));
userRouter.delete(
  "/:userId/deleteAccount",
  verifyToken,
  verifyRole("user"),
  wrapAsync(userDelete)
);

export default userRouter;
