import { Listing, Review } from "../model/index.js";

import { getAvgRating } from "../utils/index.js";

const addReview = async (req, res) => {
  const listingId = req.params.listingId;
  const review = await Review(req.body);
  review.listing = listingId;
  review.user = req.id;
  await review.save();

  const listing = await Listing.findById(listingId);
  listing.review.push(review._id);

  if (listing.rating >= 1 && listing.rating <= 5) {
    listing.rating = parseInt(
      (review.rating + listing.rating) / listing.review.length
    );
  } else listing.rating = await getAvgRating(listing._id);
  await listing.save();

  res.status(200).json({ message: "Thanks For Feedback!!" });
};

const getReviews = async (req, res) => {
  try {
    const listingId = req.params.listingId;

    const listing = await Listing.findById(listingId).populate({
      path: "review",
      populate: {
        path: "user",
        select: "name username",
      },
    });
    const reviews = listing.review;

    if (reviews.length === 0) {
      return res.status(200).json({ message: "No Reviews Found", data: [] });
    }
    res
      .status(200)
      .json({ message: "All Reviews Fetched Successfully", data: reviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

const deleteReview = async (req, res) => {
  const listingId = req.params.listingId;
  const reviewId = req.params.reviewId;

  const review = await Review.findByIdAndDelete(reviewId);
  const listing = await Listing.findById(listingId);

  listing.review = listing.review.filter((review) => review._id != reviewId);
  listing.rating = await getAvgRating(listingId);
  if (listing.rating == 0) listing.rating = null;
  await listing.save();

  res.status(200).json({ message: "Review Deleted Suceesfully", data: review });
};

const averageRating = async (req, res) => {
  const listingId = req.params.listingId;
  const result = await getAvgRating(listingId);
  if (result != -1) res.status(200).json({ data: result });
};

const sortReviews = async (req, res) => {
  const listingId = req.params.listingId;
  const rating = req.params.rating;

  let reviews = null;
  if (rating == 0)
    reviews = await Review.find({ listing: listingId }).populate(
      "user",
      "username"
    );
  else
    reviews = await Review.find({
      listing: listingId,
      rating: rating,
    }).populate("user", "username");

  if (!reviews || reviews.length == 0) {
    res.status(200).json({ message: "No Review Found", data: [] });
    return;
  }
  res.status(200).json({ message: "Review Found", data: reviews });
};

export { addReview, getReviews, averageRating, sortReviews, deleteReview };
