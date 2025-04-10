import mongoose from "mongoose";
const { Schema } = mongoose;

const listingSchema = new Schema({
  address: {
    type: String,
    required: true,
  },
  rent: {
    type: Number,
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    enum: ["girl", "boy"],
    required: true,
  },
  facility: {
    type: [String],
  },
  review: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    }
  ]
});
