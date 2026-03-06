import { CustomFacility, CustomRent } from "../index.js";
import { useEffect } from "react";
import axios from "axios";

function Form({ formFunc, formUtils, isUpdateForm, listingId, methods }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = methods;

  const {
    // states
    fileArr,
    setFileArr,
    customFacilityArr,
    setCustomFacilityArr,
    rentArr,
    setRentArr,

    // functions
    addFiles,
    removeFile,
    addCustomFacility,
    removeCustomFacility,
    addRent,
    removeRent,
  } = formUtils;

  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get(
          `http://localhost:3000/listing/${listingId}`,
          {
            withCredentials: true,
          }
        );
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

        // adding name field to detect duplicte files while adding other files
        data.images.map(
          (file) => (file.name = file.original_filename + "." + file.format)
        );
        setFileArr(data.images);
        delete data.images;

        // reset the form to old data
        console.log(data);
        reset(data);
      } catch (error) {
        console.error(error);
      }
    }
    if (isUpdateForm == true) getData();
  }, []);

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

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl mt-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        {isUpdateForm ? "Update Listing" : "Add New Listing"}
      </h2>

      <form
        onSubmit={handleSubmit(formFunc)}
        className="space-y-6"
        encType="multipart/form-data"
      >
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
        {/* add custom facility */}
        <button
          type="button"
          onClick={addCustomFacility}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-lg text-sm font-medium"
        >
          + Add Custom Facility
        </button>
        {/* remove custom facility */}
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
        {/* file input */}
        <br />
        <div className="flex items-center space-x-4">
          <input
            className="file:mr-4 file:py-2 file:px-4
           file:border-2 file:rounded-xl
           file:text-sm file:font-semibold
           file:bg-blue-50 file:text-blue-700
           hover:file:bg-blue-100
           text-transparent w-[200px] overflow-hidden cursor-pointer"
            type="file"
            id="input"
            accept=".jpg, .jpeg, .png"
            {...register("files", {
              onChange: (e) => {
                addFiles(e);
              },
            })}
            multiple
          />
          <p className="text-md font-medium">
            {fileArr.length == 0
              ? "No Files Are Selected!!"
              : `Total Files : ${fileArr.length}`}
          </p>
        </div>
        {errors.files && (
          <div>
            {errors.files.message.split(",").map((line, index) => (
              <p key={index} className="text-red-500 text-sm mt-1">
                {line}
              </p>
            ))}
          </div>
        )}{" "}
        {/* show selected file */}
        {fileArr.length > 0 && (
          <div className="mt-4 space-y-3">
            {fileArr.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-white shadow-md rounded-lg border border-gray-200"
              >
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-6 h-6 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <p className="text-gray-800 font-medium">{file.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(file)}
                  className="text-sm text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
        {/* Submit Button */}
        <div className="pt-6">
          <button
            type="submit"
            disabled={isSubmitting ? true : false}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium py-2 px-4 rounded-lg transition duration-200"
          >
            {isUpdateForm
              ? isSubmitting
                ? "Updating Listing...."
                : "Update Listing"
              : isSubmitting
              ? "Adding Listing....."
              : "Add Listing"}
            {}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;
