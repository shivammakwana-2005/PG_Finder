import mongoose from "mongoose";
const { Schema } = mongoose;

const ownerSchema = new Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  listings:{
    type:[
      {
        type: Schema.Types.ObjectId,
        ref: "Listing",
      },
    ],
    default:[]
  }
});

const Owner = mongoose.model("Owner", ownerSchema);

export default Owner;
