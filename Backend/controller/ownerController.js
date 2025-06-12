import { hashPassword, compareHash, getToken } from "../auth/index.js";

import { Listing, Owner, Review } from "../model/index.js";

import { uploadMultipleFiles, deleteFromCloudinary } from "../utils/index.js";

const ownerLogin = async (req, res) => {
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
};

const ownerSignup = async (req, res) => {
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
  const token = getToken(result, "owner");
  res.cookie("token", token, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
  });

  res.status(200).json({
    message: "Owner Registred Suceesfully",
    data: {
      id: result._id,
      email: result.email,
      type: "owner",
    },
  });
};

const getAllOwnerListings = async (req, res) => {
  const id = req.id;
  const listingData = await Owner.findById(id).populate("listings");
  if (!listingData) {
    res.status(200).json({ message: "No Listings Are Registred By Owner" });
    return;
  }
  res
    .status(200)
    .json({ message: "Listing Data Recived Succesfully", data: listingData });
};

const addNewListing = async (req, res) => {
  const imgData = await uploadMultipleFiles(req.files);

  const data = JSON.parse(req.body.data);

  const newListing = new Listing(data);
  newListing.owner = req.id;

  if (imgData != null && imgData.length > 0) {
    newListing.images = imgData;
  }

  const owner = await Owner.findById(req.id);
  owner.listings.push(newListing._id);

  await owner.save();
  const result = await newListing.save();
  res
    .status(200)
    .json({ message: "New Listing Added To DB Sucessfully", data: result });
};

const updateListing = async (req, res) => {
  const id = req.params.listingId;
  const data = JSON.parse(req.body.data);

  let updatedImgData = [];

  // does not contains delted files and newly added fiels
  // becuase of newly uploaded files are file object
  // on the other side from db we got old files as json object
  // and multer only acceps the file object
  const oldImgData = data.fileArr.filter((f) => f.public_id);

  // handling deletion
  if (data.deletedFiles && data.deletedFiles.length > 0) {
    // extracting public_id from files
    const filesIds = [];
    data.deletedFiles.map((f) => {
      filesIds.push(f.public_id);
      return;
    });

    // deleting files from cloudinary
    const response = await deleteFromCloudinary(filesIds);
    console.log("deletion sucessfully :", response);

    // extracting only old files
    updatedImgData = [...oldImgData];
  }

  // uploading new files on cloudinary as update
  if (req.files || req.files.length > 0) {
    const newImgData = await uploadMultipleFiles(req.files);
    if (newImgData) {
      updatedImgData = [...oldImgData, ...newImgData];
    }
  }

  if (updatedImgData.length > 0) {
    data.images = updatedImgData;
  }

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
};

const deleteListing = async (req, res) => {
  const id = req.params.listingId;

  const { images, review } = await Listing.findById(id);

  //   delete images from cloudinary and local db if exist
  if (images && images.length > 0) {
    const fileIds = [];
    images.map((img) => {
      fileIds.push(img.public_id);
      return;
    });
    const response = await deleteFromCloudinary(fileIds);
    console.log(response);
  }

  //   delete reviews from db
  if (review && review.length > 0) {
    const reviewPromises = review.map((r) => Review.findByIdAndDelete(r));
    const reviewDelete = await Promise.all(reviewPromises);
    console.log(reviewDelete);
  }

  //  delete listing
  const result = await Listing.findByIdAndDelete(id);
  if (!result) {
    res.status(500).json({ message: "Listing Does Not Exist" });
    return;
  }

  //   romove its id from owner listings array
  const owner = await Owner.findById(req.id);
  owner.listings = owner.listings.filter((listingId) => listingId != id);
  await owner.save();

  res
    .status(200)
    .json({ message: "Listing Deleted Succesfully", data: result });
};

const ownerDelete = async (req, res) => {
  const ownerId = req.params.ownerId;
  const owner = await Owner.findById(ownerId).populate("listings");

  if (owner.listings && owner.listings.length > 0) {

    // 1st way of deleting not much efficent too much db calls
    // const listingDelete = await Promise.all(
    //   owner.listings.map(async (listing) => {
    //     const reviewDelete = await Promise.all(
    //       listing.review.map((r) => Review.findByIdAndDelete(r)) //implicit return promises
    //     );
    //     console.log(reviewDelete);
    //     return Listing.findByIdAndDelete(listing._id); //must return promises
    //   })
    // );
    // console.log("sucess",listingDelete);

    // 2nd way using deleteMany function on mongoose
    const listingIds = [];
    const reviewIds = [];
    const imageIds = [];

    owner.listings.map((listing) => {
      listingIds.push(listing._id);
      listing.images.map((img) => imageIds.push(img.public_id));
      listing.review.map((r) => reviewIds.push(r));
      return;
    });

    if (imageIds.length > 0) {
      const response = await deleteFromCloudinary(imageIds);
      console.log(response);
    }

    if (reviewIds.length > 0) {
      const reviewDelete = await Review.deleteMany({ _id: { $in: reviewIds } });
      console.log("deleted review>>",reviewDelete);
    }

    if (listingIds.length > 0) {
      const listingDelete = await Listing.deleteMany({
        _id: { $in: listingIds },
      });
      console.log("deleted listings>>>",listingDelete);
    }
  }

  const ownerDelete = await Owner.findByIdAndDelete(ownerId);
  if (!ownerDelete) {
    res.status(500).json({ message: "owner deletion failed!!!!" });
  }
  res.status(200).json({ message: "owner deleted sucessfully" });
};

export {
  ownerLogin,
  ownerSignup,
  ownerDelete,
  getAllOwnerListings,
  addNewListing,
  updateListing,
  deleteListing,
};
