import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

import {
  Home,
  Login,
  AddListing,
  UpdateListing,
  AllListing,
  Listing,
  UserSignUp,
  OwnerSignUp,
  OwnerDashboard
} from "./components/index.js";

const root = createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      {/* Standalone Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/userSignup" element={<UserSignUp />} />
      <Route path="/ownerSignup" element={<OwnerSignUp />} />

      {/* App Layout */}
      <Route path="/" element={<App />}>
        <Route path="home" element={<Home />} />
        <Route path="allListings" element={<AllListing />} />
        <Route path="myListings" element={<OwnerDashboard />} />
        <Route path="listing/:listingId" element={<Listing />} />
        <Route path="createListing" element={<AddListing />} />
        <Route path="updateListing/:listingId" element={<UpdateListing />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
