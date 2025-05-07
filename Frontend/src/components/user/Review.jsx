import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";

function Review({ listingId,setFetchReview }) {
  console.log("review component re render",Math.random());
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      rating: 5,
    },
  });
  async function addReview(data) {
    data.rating = parseInt(data.rating);
    try {
      const result = await axios.post(
        `http://localhost:3000/listing/${listingId}/review/addReview`,
        data,
        {
          withCredentials: true,
        }
      );
      if (result.status == 200) {
        reset();
        setFetchReview((prev)=>!prev);
        Swal.fire({
          icon: "success",
          title: "Thanks For Feedback!!",
          timer: 1000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(addReview)}
      className="mt-10 bg-white shadow-2xl rounded-2xl  p-6 border border-gray-200 space-y-6"
    >
      <h3 className="text-xl font-semibold text-gray-800">📝 Leave a Review</h3>

      {/* Feedback Textarea */}
      <div>
        <label
          htmlFor="text"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Your Feedback
        </label>
        <textarea
          id="text"
          className="w-full max-h-[200px] min-h-[100px] px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-400 focus:border-blue-400 text-sm"
          {...register("text", {
            required: "Please Enter Feedback",
            maxLength: {
              value: 200,
              message: "Review Content Length Must Be Less Than 200",
            },
          })}
        />
        {errors.text && (
          <p className="text-red-500 text-sm mt-1">{errors.text.message}</p>
        )}
      </div>

      {/* Star Rating */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Your Rating
        </label>
        <fieldset className="starability-slot">
          <input
            type="radio"
            id="first-rate1"
            value={1}
            {...register("rating")}
          />
          <label htmlFor="first-rate1" title="Terrible">
            1 star
          </label>
          <input
            type="radio"
            id="first-rate2"
            value={2}
            {...register("rating")}
          />
          <label htmlFor="first-rate2" title="Not good">
            2 stars
          </label>
          <input
            type="radio"
            id="first-rate3"
            value={3}
            {...register("rating")}
          />
          <label htmlFor="first-rate3" title="Average">
            3 stars
          </label>
          <input
            type="radio"
            id="first-rate4"
            value={4}
            {...register("rating")}
          />
          <label htmlFor="first-rate4" title="Very good">
            4 stars
          </label>
          <input
            type="radio"
            id="first-rate5"
            value={5}
            {...register("rating")}
          />
          <label htmlFor="first-rate5" title="Amazing">
            5 stars
          </label>
        </fieldset>{" "}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-md transition duration-200"
      >
        Submit Review
      </button>
    </form>
  );
}

export default Review;
