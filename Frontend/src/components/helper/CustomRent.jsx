import React from "react";

function CustomRent({ name, register }) {
  return (
    <div className="flex flex-wrap md:flex-nowrap gap-4 items-center rounded-lg p-4 shadow-sm">
      <div className="w-full md:w-1/4">
        <input
          type="number"
          placeholder="Enter rent amount"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register(`${name}.rent`, {
            required: "Please Enter Rent",
          })}
        />
      </div>
      <div className="w-full md:w-1/4">
        <input
          type="number"
          placeholder="Enter Avilable Beds"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register(`${name}.beds`, {
            required: "Please Enter Avilable Beds",
          })}
        />
      </div>
      <div className="w-full md:w-2/4">
        <input
          type="text"
          placeholder="Enter rent description"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          {...register(`${name}.description`, {
            required: "Please Enter Description",
          })}
        />
      </div>
    </div>
  );
}

export default CustomRent;
