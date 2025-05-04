import mongoose from "mongoose";
const { Schema } = mongoose;

const reviewSchema = new Schema({
  text: {
    type: String,
    maxLength: [200, "content can not be more than 200 chars"],
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5,
  },
  listing: {
    type: Schema.Types.ObjectId,
    ref: "Listing",
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  }
});

const Review = mongoose.model("Review", reviewSchema);
export default Review;
