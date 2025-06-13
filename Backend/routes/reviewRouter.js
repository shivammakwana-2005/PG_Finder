import express from "express";
import {
  addReview,
  getReviews,
  averageRating,
  sortReviews,
  deleteReview,
} from "../controller/reviewController.js";
import { verifyToken, verifyRole } from "../auth/index.js";
import wrapAsync from "../utils/wrapAsync.js";

const reviewRouter = express.Router({ mergeParams: true });

reviewRouter.post(
  "/addReview",
  verifyToken,
  verifyRole("user"),
  wrapAsync(addReview)
);
reviewRouter.get("/getReview", verifyToken, wrapAsync(getReviews));
reviewRouter.delete(
  "/:reviewId",
  verifyToken,
  verifyRole("user"),
  wrapAsync(deleteReview)
);
reviewRouter.get("/avgRating", verifyToken, wrapAsync(averageRating));
reviewRouter.get(
  "/:rating",
  verifyToken,
  verifyRole("owner"),
  wrapAsync(sortReviews)
);

export default reviewRouter;
