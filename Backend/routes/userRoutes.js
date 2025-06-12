import express from "express";
import {
  userLogin,
  userSignup,
  userDelete,
} from "../controller/userController.js";
import { verifyToken, verifyRole } from "../auth/index.js";

const userRouter = express.Router({ mergeParams: true });

userRouter.post("/login", userLogin);
userRouter.post("/signup", userSignup);
userRouter.delete(
  "/:userId/deleteAccount",
  verifyToken,
  verifyRole("user"),
  userDelete
);

export default userRouter;
