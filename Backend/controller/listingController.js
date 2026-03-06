import { Listing } from "../model/index.js";

const allListing = async (req, res) => {
  console.log("hi");
  const result = await Listing.find({});
  console.log(result);
  if (!result) {
    res.status(404).json({ message: "No Listing Found!!!" });
    return;
  }
  res.status(200).json({ message: "Listings Sent Sucessfully", data: result });
};

const searchFilter = async (req, res) => {
  console.log("in search and filter");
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

  if (filter.rating != 0) {
    matchConditions.push({ rating: filter.rating });
  }

  const result = await Listing.find({
    $and: matchConditions,
  });

  if (result) {
    res.status(200).json({ message: "Match Found", data: result });
  }
};

const getListingData = async (req, res) => {
  const id = req.params.listingId;
  const result = await Listing.findById(id);
  if (!result) {
    res.status(404).json({ message: "Listing Not Found" });
    return;
  }
  res
    .status(200)
    .json({ message: "Listing Data Recived Succesfully", data: result });
};

export { searchFilter, allListing, getListingData };
