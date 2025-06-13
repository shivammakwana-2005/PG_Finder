import express from "express";
import {
  allListing,
  searchFilter,
  getListingData,
} from "../controller/listingController.js";
import { verifyToken } from "../auth/index.js";
import wrapAsync from "../utils/wrapAsync.js";

const listingRouter = express.Router({ mergeParams: true });

listingRouter.get("/", verifyToken, wrapAsync(allListing));
listingRouter.get("/:listingId", verifyToken, wrapAsync(getListingData));
listingRouter.post("/search/filter", verifyToken, wrapAsync(searchFilter));

export default listingRouter;
