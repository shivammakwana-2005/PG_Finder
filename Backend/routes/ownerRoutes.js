import express from "express";
import {
  ownerLogin,
  ownerDelete,
  ownerSignup,
  getAllOwnerListings,
  addNewListing,
  updateListing,
  deleteListing,
} from "../controller/ownerController.js";
import { verifyToken, verifyRole } from "../auth/index.js";

import { upload } from "../utils/index.js";

const ownerRouter = express.Router({ mergeParams: true });

ownerRouter.post("/login", ownerLogin);

ownerRouter.post("/signup", ownerSignup);

ownerRouter.get(
  "/listing",
  verifyToken,
  verifyRole("owner"),
  getAllOwnerListings
);

ownerRouter.post(
  "/newListing",
  verifyToken,
  verifyRole("owner"),
  upload.array("files", 10),
  addNewListing
);

ownerRouter.put(
  "/listing/:listingId",
  verifyToken,
  verifyRole("owner"),
  upload.array("files", 10),
  updateListing
);

ownerRouter.delete(
  "/listing/:listingId",
  verifyToken,
  verifyRole("owner"),
  deleteListing
);

ownerRouter.delete(
  "/:ownerId/deleteAccount",
  verifyToken,
  verifyRole("owner"),
  ownerDelete
);

export default ownerRouter;
