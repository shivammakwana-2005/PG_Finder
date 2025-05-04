import mongoose from "mongoose";
import { Review } from "../model/index.js";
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
  return result[0].avgReview;
}

export default getAvgRating;
