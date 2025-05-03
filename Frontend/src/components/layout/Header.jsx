import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../../store/authSlice.js";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  async function logoutUser() {
    try {
      const result = await axios.get("http://localhost:3000/logout", {
        withCredentials: true,
      });
      if (result.status == 200) {
        dispatch(logout());
        navigate("/home");
      }
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            PGFinder
          </Link>

          {/* Navigation */}
          <nav className="space-x-6 hidden md:flex">
            <Link to="/home" className="text-gray-700 hover:text-indigo-600">
              Home
            </Link>
            <Link
              to="/createListing"
              className="text-gray-700 hover:text-indigo-600"
            >
              Add PG
            </Link>
            <Link to="/login" className="text-gray-700 hover:text-indigo-600">
              Login
            </Link>
            <Link to="/signup" className="text-gray-700 hover:text-indigo-600">
              Sign Up
            </Link>
            <div onClick={logoutUser} className="text-gray-700 hover:text-indigo-600">Logout</div>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
