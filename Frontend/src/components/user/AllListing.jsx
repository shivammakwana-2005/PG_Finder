import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AllListing() {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get("http://localhost:3000/listing", {
          withCredentials: true,
        });
        console.log(result);
        setListings(result.data.data);
      } catch (error) {
        console.error(error.response.data.message);
      }
    }
    getData();
  }, []);

  function handleClick(id) {
    navigate(`/listing/${id}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        All PG Listings
      </h1>

      {listings.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-10 py-6">
          {listings.map((listing, index) => (
            <div
              onClick={() => handleClick(listing._id)}
              key={index}
              className="bg-white shadow-xl hover:shadow-2xl rounded-2xl p-6 border border-gray-200 transition-all duration-300 cursor-pointer"
            >
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  {listing.name}
                </h2>
                <p className="text-gray-500 text-sm mt-1">{listing.address}</p>
              </div>

              <div className="mb-4">
                <span className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                  ₹{listing.minRent} - ₹{listing.maxRent} / month
                </span>
              </div>

              {/* showing rating */}
              <div className="mt-4 flex items-center justify-between">
                {listing.rating != 0 ? (
                  <div
                    className="starability-result"
                    data-rating={parseInt(listing.rating)}
                    aria-label={`Rated ${parseInt(listing.rating)} stars`}
                  ></div>
                ) : (
                  <span className="text-sm text-gray-500 italic">
                    No reviews yet
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 py-10 text-lg font-medium">
          No listings available.
        </p>
      )}
    </div>
  );
}

export default AllListing;
