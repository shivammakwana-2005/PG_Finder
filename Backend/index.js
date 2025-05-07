// importing env variables
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

import { Listing, Owner, User, Review } from "./model/index.js";
import {
  hashPassword,
  compareHash,
  getToken,
  verifyToken,
  verifyRole,
} from "./auth/index.js";
import { getAvgRating } from "./utils/index.js";

const app = express();
const port = 3000;

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded());
// parse application/json
app.use(bodyParser.json());
// to parse cookie
app.use(cookieParser());

const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
};
app.use(cors(corsOptions));

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("db connneted sucessfully");
}

// user routes
app.post("/user/login", async (req, res) => {
  const data = req.body;
  const { password, email } = data;

  const result = await User.findOne({ email: email });
  if (result) {
    const dbPass = result.password;
    if (await compareHash(password, dbPass)) {
      const token = getToken(result, "user");
      res.cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      res.status(200).json({
        message: "Cookie Sent Sucessfully",
        data: {
          id: result._id,
          email: result.email,
          type: "user",
        },
      });
    } else {
      res.status(401).json({ message: "Password not Match" });
    }
  } else {
    res
      .status(404)
      .json({ message: "User Not Found.Please Create Account First" });
  }
});

app.post("/user/signup", async (req, res) => {
  const data = req.body;
  const { email, password } = data;

  // checking for email already exist
  const user = await User.findOne({ email: email });
  if (user) {
    res.status(400).json({ message: "Email Already Exist" });
    return;
  }

  data.password = await hashPassword(password);
  const newUser = new User(data);
  const result = await newUser.save();
  if (!result) {
    res.status(500).json({ message: "User Registration Failed" });
    return;
  }

  // login after signup
  const token = getToken(result, "user");
  res.cookie("token", token, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
  });

  res.status(200).json({ message: "User Registred Suceesfully", data: result });
});

// owner routes

app.post("/owner/login", async (req, res) => {
  const data = req.body;
  const { password, email } = data;
  const result = await Owner.findOne({ email: email });
  if (result) {
    const dbPass = result.password;
    if (await compareHash(password, dbPass)) {
      const token = getToken(result, "owner");
      res.cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
      });
      res.status(200).json({
        message: "Cookie Sent Sucessfully",
        data: {
          id: result._id,
          email: result.email,
          type: "owner",
        },
      });
    } else {
      res.status(401).json({ message: "Password not Match" });
    }
  } else {
    res
      .status(404)
      .json({ message: "Owner Not Found.Please Create Account First" });
  }
});

app.post("/owner/signup", async (req, res) => {
  const data = req.body;
  const { email, password } = data;

  // checking for email already exist
  const owner = await Owner.findOne({ email: email });
  if (owner) {
    res.status(400).json({ message: "Email Already Exist" });
    return;
  }

  data.password = await hashPassword(password);
  const newOwner = new Owner(data);
  const result = await newOwner.save();
  if (!result) {
    res.status(500).json({ message: "Owner Registration Failed" });
    return;
  }

  // login after signup
  const token = getToken(result, "user");
  res.cookie("token", token, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
  });

  res
    .status(200)
    .json({ message: "Owner Registred Suceesfully", data: result });
});

// listing routes
app.get("/listing", verifyToken, async (req, res) => {
  const result = await Listing.find();
  if (!result) {
    res.status(404).json({ message: "No Listing Found!!!" });
    return;
  }
  res.status(200).json({ message: "Listings Sent Sucessfully", data: result });
});

app.post("/listing/search/filter", verifyToken, async (req, res) => {
  let query = req.body.query;
  const filter = req.body.filter;
  filter.range = parseInt(filter.range);
  filter.rating = filter.rating == "" ? 0 : parseInt(filter.rating);
  query = query.trim();
  console.log(filter);

  const matchConditions = [];

  if (query !== "") {
    matchConditions.push({
      $or: [
        { name: { $regex: `^${query}`, $options: "i" } },
        { address: { $regex: query, $options: "i" } },
      ],
    });
  }

  if (filter.pgType !== "") {
    matchConditions.push({ pgType: filter.pgType });
  }

  if (filter.genderType !== "") {
    matchConditions.push({ genderType: filter.genderType });
  }

  if (filter.range) {
    matchConditions.push({ minRent: { $gte: filter.range } });
  }

  if (filter.rating!=0) {
    matchConditions.push({ rating: filter.rating });
  }

  const result = await Listing.find({
    $and: matchConditions,
  });

  if (result) {
    res.status(200).json({ message: "Match Found", data: result });
  }
});

app.get("/listing/:listingId", verifyToken, async (req, res) => {
  const id = req.params.listingId;
  const result = await Listing.findById(id);
  if (!result) res.status(404).json({ message: "Listing Not Found" });
  res
    .status(200)
    .json({ message: "Listing Data Recived Succesfully", data: result });
});

// listing -> review routes
app.post(
  "/listing/:listingId/review/addReview",
  verifyToken,
  verifyRole("user"),
  async (req, res) => {
    const listingId = req.params.listingId;
    const review = await Review(req.body);
    review.listing = listingId;
    review.user = req.id;
    await review.save();

    const listing = await Listing.findById(listingId);
    listing.review.push(review._id);
    listing.rating = await getAvgRating(listingId);
    await listing.save();

    res.status(200).json({ message: "Thanks For Feedback!!" });
  }
);

app.get(
  "/listing/:listingId/review/getReview",
  verifyToken,
  async (req, res) => {
    try {
      const listingId = req.params.listingId;

      const listing = await Listing.findById(listingId).populate({
        path: "review",
        populate: {
          path: "user",
          select: "name username",
        },
      });
      const reviews = listing.review;

      if (!reviews || reviews.length === 0) {
        return res.status(404).json({ message: "No Reviews Found" });
      }
      res
        .status(200)
        .json({ message: "All Reviews Fetched Successfully", data: reviews });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  }
);

app.delete(
  "/listing/:listingId/review/:reviewId",
  verifyToken,
  async (req, res) => {
    const listingId = req.params.listingId;
    const reviewId = req.params.reviewId;

    const review = await Review.findByIdAndDelete(reviewId);
    const listing = await Listing.findById(listingId);
    listing.review = listing.review.filter((review) => review._id != reviewId);
    listing.rating = await getAvgRating(listingId);
    await listing.save();

    res
      .status(200)
      .json({ message: "Review Deleted Suceesfully", data: review });
  }
);

app.get(
  "/listing/:listingId/review/avgRating",
  verifyToken,
  async (req, res) => {
    const listingId = req.params.listingId;
    const result = await getAvgRating(listingId);
    if (result != -1) res.status(200).json({ data: result });
  }
);

app.get(
  "/listing/:listingId/review/:rating",
  verifyToken,
  verifyRole("owner"),
  async (req, res) => {
    const listingId = req.params.listingId;
    const rating = req.params.rating;

    let reviews = null;
    if (rating == 0)
      reviews = await Review.find({ listing: listingId }).populate(
        "user",
        "username"
      );
    else
      reviews = await Review.find({
        listing: listingId,
        rating: rating,
      }).populate("user", "username");

    if (!reviews || reviews.length == 0) {
      res.status(200).json({ message: "No Review Found", data: [] });
      return;
    }
    res.status(200).json({ message: "Review Found", data: reviews });
  }
);

// listing -> owner routes
app.get(
  "/owner/listing",
  verifyToken,
  verifyRole("owner"),
  async (req, res) => {
    const id = req.id;
    const listingData = await Owner.findById(id).populate("listings");
    if (!listingData) {
      res.status(200).json({ message: "No Listings Are Registred By Owner" });
      return;
    }
    res
      .status(200)
      .json({ message: "Listing Data Recived Succesfully", data: listingData });
  }
);

app.post(
  "/owner/newListing",
  verifyToken,
  verifyRole("owner"),
  async (req, res) => {
    const newListing = new Listing(req.body);

    // adding owenr ref to listing
    newListing.owner = req.id;
    // adding listing ref to owner
    const owner = await Owner.findById(req.id);
    owner.listings.push(newListing._id);

    await owner.save();
    const result = await newListing.save();
    res
      .status(200)
      .json({ message: "New Listing Added To DB Sucessfully", data: result });
  }
);

app.put(
  "/owner/listing/:listingId",
  verifyToken,
  verifyRole("owner"),
  async (req, res) => {
    const id = req.params.listingId;
    const data = req.body;
    const result = await Listing.findByIdAndUpdate(id, data, {
      runValidators: true,
      new: true,
    });
    if (!result) {
      res.status(500).json({ message: "Listing Does Not Updated" });
      return;
    }
    res
      .status(200)
      .json({ message: "Listing Updated Sucessfully", data: result });
  }
);

app.delete(
  "/owner/listing/:listingId",
  verifyToken,
  verifyRole("owner"),
  async (req, res) => {
    const id = req.params.listingId;
    console.log("id is", id);
    const result = await Listing.findByIdAndDelete(id);
    console.log(result);
    if (!result) {
      res.status(500).json({ message: "Listing Does Not Exist" });
      return;
    }
    const owner = await Owner.findById(req.id);
    owner.listings = owner.listings.filter((listingId) => listingId != id);
    await owner.save();
    res
      .status(200)
      .json({ message: "Listing Deleted Succesfully", data: result });
  }
);

app.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
  });
  res.status(200).json({ message: "Logged out successfully" });
});
