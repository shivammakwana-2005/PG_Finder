import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function OwnerDashboard() {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get("http://localhost:3000/owner/listing", {
          withCredentials: true,
        });
        console.log(result);
        setListings(result.data.data.listings);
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
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto p-4">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900">Owner Dashboard</h1>
          <p className="mt-3 text-lg text-gray-600">
            Manage all your property listings in one convenient place.
          </p>
        </header>

        {listings.length > 0 ? (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-2">
            {listings.map((listing) => (
              <div
                onClick={() => handleClick(listing._id)}
                key={listing._id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer p-6 border border-gray-200"
              >
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {listing.name}
                </h2>
                <p className="text-gray-500 mb-4">{listing.address}</p>
                <div className="mt-auto">
                  <span className="inline-block bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
                    ₹{listing.minRent} - ₹{listing.maxRent} / month
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 text-lg">
            No listings available.
          </p>
        )}
      </div>
    </div>
  );
}

export default OwnerDashboard;
