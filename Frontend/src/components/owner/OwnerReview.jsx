import React, { useEffect, useState } from "react";
import axios from "axios";
function OwnerReview({ listingId }) {
  const [ratingOption, setRatingOption] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [fetchFlag, setFetchFlag] = useState(false);

  async function getData() {
    const result = await axios.get(
      `http://localhost:3000/listing/${listingId}/review/${ratingOption}`,
      {
        withCredentials: true,
      }
    );
    if (result.status == 200) setReviews(result.data.data);
    else setReviews([]);
  }
  useEffect(() => {
    console.log(ratingOption);
    getData();
  }, [listingId, ratingOption, fetchFlag]);

  async function deleteReview(reviewId) {
    const result = await axios.delete(
      `http://localhost:3000/listing/${listingId}/review/${reviewId}`,
      {
        withCredentials: true,
      }
    );
    if (result.status == 200) setFetchFlag((prev) => !prev);
  }
  return (
    <>
      {/* Rating Filter */}
      <div className="mb-8 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
        <fieldset className="flex flex-wrap gap-3 items-center">
          <legend className="w-full mb-4 text-xl font-bold text-gray-800 border-b pb-2">
            ⭐ Filter by Rating
          </legend>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRatingOption(star)}
              className="px-4 py-2 bg-yellow-50 hover:bg-yellow-200 text-yellow-700 font-medium rounded-full shadow-sm hover:shadow-md transition-all duration-200 border border-yellow-300"
            >
              {star} ⭐
            </button>
          ))}
          <button
            onClick={() => setRatingOption(0)}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium rounded-full shadow-sm hover:shadow-md transition-all duration-200 border border-gray-300"
          >
            All
          </button>
        </fieldset>
      </div>

      {/* Review Section */}
      <div>
        {reviews.length === 0 || !reviews ? (
          <div className="text-gray-500 italic">No Reviews Found</div>
        ) : (
          reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-4 my-4 border border-gray-200 w-full mx-auto"
            >
              <p className="text-gray-800 text-base mb-2">{review.text}</p>
              <br />
              <div className="flex items-center justify-between">
                <div
                  className="starability-result"
                  data-rating={review.rating}
                  aria-label={`Rated ${review.rating} stars`}
                ></div>
              </div>
              <p className="font-semibold text-sm text-gray-500">
                by @{review.user.username}
              </p>
              <button
                onClick={() => deleteReview(review._id)}
                className="mt-3 inline-block px-4 py-1.5 text-sm font-medium text-white bg-red-500 rounded-lg shadow hover:bg-red-600 transition-colors duration-200"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default OwnerReview;
