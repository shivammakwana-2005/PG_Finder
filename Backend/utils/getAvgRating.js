import mongoose from "mongoose";
import { Review, Listing } from "../model/index.js";
async function getAvgRating(listingId) {
  const result = await Review.aggregate([
    { $match: { listing: new mongoose.Types.ObjectId(listingId) } },
    {
      $group: {
        _id: null,
        avgReview: { $avg: "$rating" },
      },
    },
  ]);

  if (result.length == 0) {
    return 0;
  }
  const rating = result[0].avgReview;
  const listing = await Listing.findById(listingId);
  listing.rating = parseInt(rating);
  await listing.save();
  return rating;
}

export default getAvgRating;
