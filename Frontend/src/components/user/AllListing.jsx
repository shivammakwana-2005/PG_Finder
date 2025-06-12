import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Search, Filter, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";

function AllListing() {
  const userData = useSelector((state) => state.auth);
  const [listings, setListings] = useState([]);
  const [fetchFlag, setFetchFlag] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState({
    pgType: "",
    genderType: "",
    range: 1000,
    rating: "",
  });
  const navigate = useNavigate();

  async function getData() {
    try {
      let result = null;
      if (
        searchQuery ||
        filter.pgType ||
        filter.genderType ||
        filter.range ||
        filter.rating
      ) {
        result = await axios.post(
          "http://localhost:3000/listing/search/filter",
          { query: searchQuery, filter },
          {
            withCredentials: true,
          }
        );
      } else {
        result = await axios.get("http://localhost:3000/listing", {
          withCredentials: true,
        });
      }
      console.log(result);
      if (result.status == 200) setListings(result.data.data);
    } catch (error) {
      console.error(error.response.data.message);
    }
  }

  useEffect(() => {
    const id = setTimeout(() => getData(), 500);
    return () => {
      clearTimeout(id);
    };
  }, [fetchFlag, searchQuery]);

  function handleClick(id) {
    navigate(`/listing/${id}`);
  }

  function handleFilter(e) {
    const { name, value } = e.target;
    console.log(name, value);
    setFilter({ ...filter, [name]: value });
    setFetchFlag((prev) => !prev);
  }

  function removeFilter() {
    setSearchQuery("");
    setFilter({ genderType: "", pgType: "", range: 1000, rating: "" });
    setFetchFlag((prev) => !prev);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mb-6 m-auto p-4 bg-white rounded-xl shadow-md flex gap-3 items-stretch">
        {/* Search Input (Tall) */}
        <div className="flex flex-col justify-center">
          <div className="relative h-15">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              placeholder="Search PG..."
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-[700px] h-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:border-blue-400 focus:ring focus:ring-blue-100 shadow-sm placeholder-gray-500 text-gray-700"
            />
          </div>
        </div>

        {/* Filters Middle Section */}
        <div className="flex flex-col justify-between flex-1 py-1">
          {/* Dropdowns Row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="gender"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                Gender
              </label>
              <select
                id="gender"
                name="genderType"
                value={filter.genderType}
                onChange={handleFilter}
                className="w-full px-2 py-1 text-sm rounded border border-gray-300 focus:border-blue-400 focus:ring focus:ring-blue-100"
              >
                <option value="">All</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="type"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                PG Type
              </label>
              <select
                id="type"
                name="pgType"
                value={filter.pgType}
                onChange={handleFilter}
                className="w-full px-2 py-1 text-sm rounded border border-gray-300 focus:border-blue-400 focus:ring focus:ring-blue-100"
              >
                <option value="">All</option>
                <option value="stay only">Stay Only</option>
                <option value="stay and food both">Stay And Food Both</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="rating"
                className="block text-xs font-medium text-gray-600 mb-1"
              >
                Rating
              </label>
              <select
                id="rating"
                name="rating"
                value={filter.rating}
                onChange={handleFilter}
                className="w-full px-2 py-1 text-sm rounded border border-gray-300 focus:border-blue-400 focus:ring focus:ring-blue-100"
              >
                <option value="">All</option>
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Slider Section */}
          <div className="pt-2">
            <label
              htmlFor="range"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Minimum Rent: ₹{filter.range}
            </label>
            <input
              type="range"
              name="range"
              id="range"
              value={filter.range}
              onChange={handleFilter}
              step="1000"
              min={1000}
              max={20000}
              className="w-full accent-blue-500"
            />
          </div>
        </div>

        {/* Clear Filters Button (Tall) */}
        <div className="flex flex-col justify-center">
          <button
            onClick={removeFilter}
            className="h-full flex items-center gap-2 text-sm text-red-600 hover:text-red-800 font-medium px-4 py-2 rounded-lg border border-red-300 hover:border-red-500 transition"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </button>
        </div>
      </div>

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
                    data-rating={parseInt(listing.rating)|| 0}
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
