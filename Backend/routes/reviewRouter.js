import express from "express";
import {
  addReview,
  getReviews,
  averageRating,
  sortReviews,
  deleteReview,
} from "../controller/reviewController.js";
import { verifyToken, verifyRole } from "../auth/index.js";


const reviewRouter = express.Router({ mergeParams: true });

reviewRouter.post("/addReview", verifyToken, verifyRole("user"), addReview);
reviewRouter.get("/getReview", verifyToken, getReviews);
reviewRouter.delete(
  "/:reviewId",
  verifyToken,
  verifyRole("user"),
  deleteReview
);
reviewRouter.get("/avgRating", verifyToken, averageRating);
reviewRouter.get("/:rating", verifyToken, verifyRole("owner"), sortReviews);

export default reviewRouter;
