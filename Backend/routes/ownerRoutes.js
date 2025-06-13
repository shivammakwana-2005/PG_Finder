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

import { upload, wrapAsync } from "../utils/index.js";

const ownerRouter = express.Router({ mergeParams: true });

ownerRouter.post("/login", wrapAsync(ownerLogin));

ownerRouter.post("/signup", wrapAsync(ownerSignup));

ownerRouter.get(
  "/listing",
  verifyToken,
  verifyRole("owner"),
  wrapAsync(getAllOwnerListings)
);

ownerRouter.post(
  "/newListing",
  verifyToken,
  verifyRole("owner"),
  upload.array("files", 10),
  wrapAsync(addNewListing)
);

ownerRouter.put(
  "/listing/:listingId",
  verifyToken,
  verifyRole("owner"),
  upload.array("files", 10),
  wrapAsync(updateListing)
);

ownerRouter.delete(
  "/listing/:listingId",
  verifyToken,
  verifyRole("owner"),
  wrapAsync(deleteListing)
);

ownerRouter.delete(
  "/:ownerId/deleteAccount",
  verifyToken,
  verifyRole("owner"),
  wrapAsync(ownerDelete)
);

export default ownerRouter;
