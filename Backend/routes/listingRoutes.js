import express from "express";
import { allListing, searchFilter,getListingData } from "../controller/listingController.js";
import { verifyToken } from "../auth/index.js";

const listingRouter = express.Router({ mergeParams: true });

listingRouter.get("/",verifyToken, allListing);
listingRouter.get("/:listingId",verifyToken,getListingData);
listingRouter.post("/search/filter",verifyToken,searchFilter);

export default listingRouter;