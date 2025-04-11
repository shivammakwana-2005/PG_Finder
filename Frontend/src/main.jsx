import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

import { Home, Login, SignUp, AddListing } from "./components/index.js";

const root = createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      {/* Standalone Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* App Layout */}
      <Route path="/" element={<App />}>
        <Route path="home" element={<Home />} />
        <Route path="newListing" element={<AddListing />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
