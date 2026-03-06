import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
function Rating({ listingId,fetchReview }) {
  const [rating, setRating] = useState(0);
  useEffect(() => {
    async function getData() {
      const result = await axios.get(
        `http://localhost:3000/listing/${listingId}/review/avgRating`,
        {
          withCredentials: true,
        }
      );
      if (result.status == 200) setRating(result.data.data);
    }
    getData();
  }, [fetchReview]);
  return (
    <>
      {rating != 0 ? (
        <div
          className="starability-result"
          data-rating={parseInt(rating)}
          aria-label={`Rated ${parseInt(rating)} stars`}
        ></div>
      ) : (
        <span className="text-sm text-gray-500 italic">No reviews yet</span>
      )}
    </>
  );
}

export default Rating;
