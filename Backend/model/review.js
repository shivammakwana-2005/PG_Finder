import mongoose, { mongo } from "mongoose";
const { Schema } = mongoose;

const reviewSchema = new Schema({
    text:{
        type: String,
        required: true,
    },
    rating:{
        type: Number,
        min:1,
        max:5,
        default:3
    }
})

const Review = mongoose.model("Review", reviewSchema);
export default Review;