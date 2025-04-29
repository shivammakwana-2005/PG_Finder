import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function AllListing() {

  const [listings, setListings] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get("http://localhost:3000/listing",{
          withCredentials:true
        });
        console.log(result);
        setListings(result.data.data);
      } catch (error) {
        console.error(error.response.data.message);
      }
    }
    getData();
  }, []);

  function handleClick(id){
    navigate(`/listing/${id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        All PG Listings
      </h1>

      {listings.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-20">
          {listings.map((listing, index) => (
            <div
              onClick={()=>handleClick(listing._id)}
              key={index}
              className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-1">
                {listing.name}
              </h2>
              <p className="text-gray-600 text-sm mb-3">{listing.address}</p>
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                ₹{listing.minRent} - ₹{listing.maxRent} / month
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No listings available.</p>
      )}
    </div>
  );
}

export default AllListing;
