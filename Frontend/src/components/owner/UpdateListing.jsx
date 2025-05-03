import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import CustomFacility from "../helper/CustomFacility";
import CustomRent from "../helper/CustomRent";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function UpdateListing() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    unregister,
    formState: { isSubmitting, errors },
  } = useForm();
  const [customFacilityArr, setCustomFacilityArr] = useState([]);
  const [rentArr, setRentArr] = useState([{ id: Date.now() }]);

  const { listingId } = useParams();

  const facilityOptions = [
    "WiFi",
    "Power Backup",
    "CCTV Surveillance",
    "Bed with Mattress",
    "Geyser",
    "Meal Facility",
    "Washing Machine",
    "Housekeeping",
    "Attached Bathroom",
    "Two-Wheeler Parking",
  ];

  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get(
          `http://localhost:3000/listing/${listingId}`,
          {
            withCredentials: true,
          }
        );
        console.log(result);
        let data = result.data.data;
        const facilities = data.facility.facilities;
        const customFacilities = data.facility.customFacilities;
        const rentCategories = data.rentCategories;
  
        data.customFacilities = customFacilities;
        data.facilities = facilities;
        data.rentCategories = rentCategories;
        delete data.facility;
  
        setCustomFacilityArr(customFacilities);
        setRentArr(rentCategories);
        reset(data);
      } catch (error) {
        console.error(error.response.data.message);
      }
    }
    getData();
  }, []);

  const addCustomFacility = () => {
    setCustomFacilityArr((prev) => [...prev, { id: Date.now() }]);
  };

  const removeCustomFacility = () => {
    let index = customFacilityArr.length - 1;
    setCustomFacilityArr((prev) => prev.slice(0, -1));
    unregister(`customFacilities.${index}`);
  };

  const addRent = () => {
    setRentArr((prev) => [...prev, { id: Date.now() }]);
  };

  const removeRent = () => {
    let index = rentArr.length - 1;
    setRentArr((prev) => prev.slice(0, -1));
    unregister(`rentCategories.${index}`);
  };

  const updateListing = async (data) => {
    const { customFacilities, facilities, minRent, maxRent } = data;

    if (minRent > maxRent) {
      setError("minRent", {
        type: "manual",
        message: "Minimum rent must be less than or equal to maximum rent",
      });
      return;
    }

    delete data.facilities;
    delete data.customFacilities;

    let updatedData = {
      ...data,
      facility: { facilities, customFacilities },
    };

    try {
      const result = await axios.put(
        `http://localhost:3000/owner/listing/${listingId}`,
        updatedData,
        {
          withCredentials: true,
        }
      );
      console.log(result);
      // ✅ Only if result is successful
      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Listing Updated Sucessfully",
          text: "Redirecting...",
          timer: 1000,
          showConfirmButton: false,
        }).then(() => {
          navigate("/allListings");
        });
      }
    } catch (error) {
      console.error(error.response.data.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl mt-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Update Your PG Listing
      </h2>

      <form onSubmit={handleSubmit(updateListing)} className="space-y-6">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block font-semibold text-gray-700 mb-1"
          >
            Name:
          </label>
          <input
            type="text"
            id="name"
            placeholder="Enter listing name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("name", { required: "Please Enter Name Of Listing" })}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <label
            htmlFor="address"
            className="block font-semibold text-gray-700 mb-1"
          >
            Address:
          </label>
          <input
            type="text"
            id="address"
            placeholder="Enter listing address"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("address", {
              required: "Please Enter Listing Address",
            })}
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        {/* Rent Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="minRent"
              className="block font-semibold text-gray-700 mb-1"
            >
              Minimum Rent:
            </label>
            <input
              type="number"
              id="minRent"
              placeholder="Min rent"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register("minRent", {
                required: "Please Enter Minimum Rent",
                min: { value: 0, message: "Rent Must Be Greater Than Zero" },
              })}
            />
            {errors.minRent && (
              <p className="text-red-500 text-sm mt-1">
                {errors.minRent.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="maxRent"
              className="block font-semibold text-gray-700 mb-1"
            >
              Maximum Rent:
            </label>
            <input
              type="number"
              id="maxRent"
              placeholder="Max rent"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              {...register("maxRent", {
                required: "Please Enter Maximum Rent",
              })}
            />
            {errors.maxRent && (
              <p className="text-red-500 text-sm mt-1">
                {errors.maxRent.message}
              </p>
            )}
          </div>
        </div>

        {/* Capacity */}
        <div>
          <label
            htmlFor="capacity"
            className="block font-semibold text-gray-700 mb-1"
          >
            Capacity:
          </label>
          <input
            type="number"
            id="capacity"
            placeholder="Enter capacity"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("capacity", {
              required: "Please Enter Listing Capacity",
              min: { value: 1, message: "Minimum Capacity Should be One" },
            })}
          />
          {errors.capacity && (
            <p className="text-red-500 text-sm mt-1">
              {errors.capacity.message}
            </p>
          )}
        </div>

        {/* Gender Type */}
        <div>
          <label
            htmlFor="genderType"
            className="block font-semibold text-gray-700 mb-1"
          >
            Allowed Gender:
          </label>
          <select
            defaultValue="male"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("genderType", {
              required: "Please Enter Allowed Gender",
            })}
          >
            <option value="male">Male Only</option>
            <option value="female">Female Only</option>
          </select>
          {errors.genderType && (
            <p className="text-red-500 text-sm mt-1">
              {errors.genderType.message}
            </p>
          )}
        </div>

        {/* PG Type */}
        <div>
          <label
            htmlFor="pgType"
            className="block font-semibold text-gray-700 mb-1"
          >
            PG Type:
          </label>
          <select
            defaultValue="stay only"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("pgType", { required: "Please Enter Type Of PG" })}
          >
            <option value="stay only">Stay Only</option>
            <option value="stay and food both">Stay and Food Both</option>
          </select>
          {errors.pgType && (
            <p className="text-red-500 text-sm mt-1">{errors.pgType.message}</p>
          )}
        </div>

        {/* Facilities */}
        <div>
          <label className="block font-semibold text-gray-700 mb-2">
            Choose Facilities:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {facilityOptions.map((facility) => (
              <label
                key={facility}
                className="inline-flex items-center space-x-2"
              >
                <input
                  type="checkbox"
                  value={facility}
                  className="accent-blue-600"
                  {...register("facilities", {
                    required: "please choose facility",
                  })}
                />
                <span className="text-gray-700">{facility}</span>
              </label>
            ))}
          </div>
          {errors.facilities && (
            <p className="text-red-500 text-sm mt-1">
              {errors.facilities.message}
            </p>
          )}
        </div>

        {/* Custom Facilities */}
        {customFacilityArr.length > 0 && (
          <div className="space-y-4">
            {customFacilityArr.map((el, index) => (
              <CustomFacility
                key={index}
                name={`customFacilities.${index}`}
                register={register}
              />
            ))}
          </div>
        )}
        {errors.customFacilities?.map((el, index) => (
          <p key={index} className="text-red-500 text-sm mt-1">
            {el.message}
          </p>
        ))}
        <button
          type="button"
          onClick={addCustomFacility}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-lg text-sm font-medium"
        >
          + Add Custom Facility
        </button>
        <button
          type="button"
          onClick={removeCustomFacility}
          className="inline-flex items-center ml-8 gap-2 px-4 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg text-sm font-medium"
        >
          - Remove Custom Facility
        </button>

        {/* Rent Category */}
        <div>
          <label
            htmlFor="rent"
            className="block font-semibold text-gray-700 mb-2"
          >
            Enter Rent Category:
          </label>
          <div className="">
            {rentArr.map((el, index) => (
              <div
                key={index}
                className="w-full py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <CustomRent
                  name={`rentCategories.${index}`}
                  id="rent"
                  register={register}
                />
              </div>
            ))}
          </div>
          {errors.rentCategories?.map((el, index) => (
            <p key={index} className="text-red-500 text-sm mt-1">
              please fill the rent catagory field
            </p>
          ))}
          <button
            type="button"
            onClick={addRent}
            className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-lg text-sm font-medium"
          >
            + Add More Rent Category
          </button>
          <button
            type="button"
            onClick={removeRent}
            className="mt-3 inline-flex items-center gap-2 ml-8 px-4 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg text-sm font-medium"
          >
            - Remove Rent Category
          </button>
        </div>

        {/* Submit Button */}
        <div className="pt-6">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium py-2 px-4 rounded-lg transition duration-200"
          >
            {isSubmitting ? "Updating Listing....." : "Update Listing"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateListing;
