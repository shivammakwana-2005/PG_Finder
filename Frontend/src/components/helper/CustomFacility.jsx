import React from "react";

function CustomFacility({ name, register }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter custom facility"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300 mb-2"
        {...register(name, {
          required: "Please Enter Custom Field Value",
        })}
      />
    </div>
  );
}

export default CustomFacility;
