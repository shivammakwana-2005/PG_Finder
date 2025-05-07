import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

function ShowReview({ listingId, fetchReview,setFetchReview }) {
  console.log("show review componenet re render",Math.random());
  const [reviews, setReviews] = useState([]);
  const userInfo = useSelector((state) => state.auth);

  async function getData() {
    const result = await axios.get(
      `http://localhost:3000/listing/${listingId}/review/getReview`,
      {
        withCredentials: true,
      }
    );
    if (result.status == 200) {
      console.log(result);
      setReviews(result.data.data);
    }
  }
  useEffect(() => {
    getData();
  }, [listingId, fetchReview]);

  async function deleteReview(reviewId) {
    const result = await axios.delete(
      `http://localhost:3000/listing/${listingId}/review/${reviewId}`,
      {
        withCredentials: true,
      }
    );
    if (result.status == 200) setFetchReview((prev) => !prev);
  }

  return (
    <>
      <div className="mt-10 bg-white shadow-2xl rounded-2xl  p-6 border border-gray-200 space-y-6">
        <h2 className="text-2xl text-center font-bold text-gray-800 pb-2">
          All Reviews
        </h2>
        {reviews.length == 0 ? (
          <div className="text-center text-gray-500 text-sm py-4">
            No reviews found.
          </div>
        ) : (
          reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-4 my-4 border border-gray-200 w-full mx-auto"
            >
              <p className="text-gray-800 text-base mb-2">{review.text}</p>

              <div className="flex items-center justify-between">
                <div
                  className="starability-result"
                  data-rating={review.rating}
                  aria-label={`Rated ${review.rating} stars`}
                ></div>
              </div>
              <br />
              <p className="font-semibold text-sm text-gray-500">
                by @{review.user.username}
              </p>
              {review.user._id == userInfo.id && (
                <button
                  onClick={() => deleteReview(review._id)}
                  className="mt-3 inline-block px-4 py-1.5 text-sm font-medium text-white bg-red-500 rounded-lg shadow hover:bg-red-600 transition-colors duration-200"
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ShowReview;
