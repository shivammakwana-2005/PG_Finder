import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Review, ShowReview, Rating, OwnerReview } from "../index.js";
import MyImg from "../layout/MyImg.jsx";

function Listing() {
  const [data, setData] = useState(null);
  const [fetchReview, setFetchReview] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { listingId } = useParams();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state.auth);

  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get(
          `http://localhost:3000/listing/${listingId}`,
          {
            withCredentials: true,
          }
        );
        console.log("data comes", result);
        if (result.status === 200) setData(result.data.data);
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      }
    }
    getData();
  }, [listingId]);

  async function deleteListing(listingId) {
    try {
      const result = await axios.delete(
        `http://localhost:3000/owner/listing/${listingId}`,
        {
          withCredentials: true,
        }
      );
      if (result.status == 200) {
        Swal.fire({
          icon: "success",
          title: "Listing Deleted Sucessfully",
          text: "Redirecting...",
          timer: 1000,
          showConfirmButton: false,
        }).then(() => {
          navigate("/mylistings");
        });
      }
    } catch (error) {
      console.log(error);
    }
  }
  // Loading Skeleton
  if (!data)
    return (
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-2xl p-8 mt-10 space-y-6 border border-gray-200 min-h-[500px] animate-pulse">
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-6 bg-gray-200 rounded w-1/4 mt-6"></div>
          <div className="flex flex-wrap gap-2 mt-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-6 w-20 bg-gray-200 rounded-full"></div>
            ))}
          </div>
        </div>
      </div>
    );

  return (
    <>
      <div className="max-w-3xl mx-auto space-y-10 mt-10">
        {/* PG Details Card */}
        <div className="bg-white shadow-2xl rounded-2xl p-8 space-y-6 border border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <h2 className="text-3xl font-bold text-gray-800">{data?.name}</h2>
            <span className="text-sm bg-gradient-to-r from-pink-400 to-purple-500 text-white px-4 py-1 rounded-full mt-2 sm:mt-0">
              {data?.pgType} - {data?.genderType}
            </span>
          </div>

          <p className="text-gray-600 text-sm">
            <strong>📍 Address:</strong> {data?.address}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="text-sm text-gray-700">
              <strong>
                💸 Rent: &#8377;{data?.minRent.toLocaleString()} - &#8377;
                {data?.maxRent.toLocaleString()}
              </strong>
              <br />
              <strong>👥 Capacity:</strong> {data?.capacity}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              🏷 Rent Categories
            </h3>
            <ul className="space-y-1 text-sm text-gray-700 list-disc list-inside">
              {data?.rentCategories.map((item, index) => (
                <li key={index}>
                  ₹{item.rent} - {item.description}&nbsp;&nbsp;&nbsp;
                  <b className="text-red-400">{item.beds} Beds Available!!</b>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              ✨ Facilities
            </h3>
            <div className="flex flex-wrap gap-2">
              {data?.facility.facilities.map((f, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                >
                  {f}
                </span>
              ))}
              {data?.facility?.customFacilities.map((cf, index) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full"
                >
                  {cf}
                </span>
              ))}
            </div>
          </div>

          {/* ⭐️ Rating Section at the Bottom with Label */}
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              ⭐️ Rating
            </h3>
            <div className="flex items-center justify-between">
              <Rating fetchReview={fetchReview} listingId={listingId} />
            </div>
          </div>

          {/* Owner buttons */}
          {userInfo.type === "owner" && userInfo.id === data.owner && (
            <div className="flex gap-3 mt-4 w-full">
              <button
                onClick={() => navigate(`/updateListing/${data._id}`)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-xl shadow-sm transition duration-200 w-full"
              >
                Update Listing
              </button>
              <button
                onClick={() => {
                  deleteListing(data._id);
                  setDeleting(true);
                }}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-xl shadow-sm transition duration-200 w-full"
              >
                {deleting ? "Deleting......" : "Delete Listing"}
              </button>
            </div>
          )}
        </div>

        {data.images && data.images.length > 0 ? (
          <div>
            {data.images.map((image, index) => (
              <MyImg key={index} img={image} />
            ))}
          </div>
        ) : (
          ""
        )}

        {userInfo.type === "owner" && userInfo.id === data.owner ? (
          <>
            {/* owner review dashboard */}
            <OwnerReview listingId={data._id} />
          </>
        ) : (
          <>
            {/* Review Section */}
            <Review listingId={data._id} setFetchReview={setFetchReview} />

            {/* Show Reivew */}
            <ShowReview
              listingId={data._id}
              fetchReview={fetchReview}
              setFetchReview={setFetchReview}
            />
          </>
        )}
      </div>
    </>
  );
}

export default Listing;
