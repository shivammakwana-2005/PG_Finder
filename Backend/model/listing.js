import mongoose from "mongoose";
const { Schema } = mongoose;

const listingSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  minRent: {
    type: Number,
    min: 0,
    required: true,
  },
  maxRent: {
    type: Number,
    required: true,
  },
  capacity: {
    type: Number,
    min: 1,
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  genderType: {
    type: String,
    enum: ["male", "female"],
    required: true,
  },
  pgType: {
    type: String,
    enum: ["stay only", "stay and food both"],
    required: true,
  },
  facility: {
    type: {
      facilities: {
        type: [String],
        default: [],
      },
      customFacilities: {
        type: [String],
        default: [],
      },
    },
    required: true,
  },
  rentCategories: {
    type: [
      {
        rent: {
          type: Number,
          required: true,
          min: 0,
        },
        description: {
          type: String,
          required: true,
          maxlength: 100,
        },
        beds: {
          type: Number,
          // required:true
        },
      },
    ],
    required: true,
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "Owner",
  },
  review: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  images: {
    type: [
      {
        original_filename: {
          type: String,
          required: true,
        },
        secure_url: {
          type: String,
          required: true,
        },
        url: {
          type: String,
        },
        public_id: {
          type: String,
          required: true,
        },
        bytes: {
          type: Number,
          required: true,
        },
        format: {
          type: String,
          required: true,
        },
        height: {
          type: Number,
        },
        width: {
          type: Number,
        },
      },
    ],
  },
});

const Listing = mongoose.model("Listing", listingSchema);
export default Listing;
