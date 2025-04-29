import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // ✅ Only email is unique
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
    unique:false
  },
  gender: {
    type: String,
    enum: ["male", "female"],
    default: "male",
  },
  status: {
    type: String,
    enum: ["job", "study"],
    default: "study",
  },
});

const User = mongoose.model("User", userSchema);

export default User;
