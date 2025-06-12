import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { logout } from "../../../store/authSlice.js";
import { persistor } from "../../../store/store.js";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state.auth);
  async function logoutUser() {
    try {
      const result = await axios.get("http://localhost:3000/logout", {
        withCredentials: true,
      });
      if (result.status == 200) {
        dispatch(logout());
        persistor.purge().then(() => {
          localStorage.removeItem("persist:auth");
        });
        navigate("/");
      }
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  async function delActUser() {
    try {
      const result = await axios.delete(
        `http://localhost:3000/user/${userInfo.id}/deleteAccount`,
        {
          withCredentials: true,
        }
      );
      if (result.status == 200) {
        dispatch(logout());
        navigate("/");
      }
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  async function delActOwner() {
    try {
      const result = await axios.delete(
        `http://localhost:3000/owner/${userInfo.id}/deleteAccount`,
        {
          withCredentials: true,
        }
      );
      if (result.status == 200) {
        dispatch(logout());
        navigate("/");
      }
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  const navigationArr = [];

  if (userInfo.authStatus) {
    if (userInfo.type === "user") {
      navigationArr.push({
        name: "Home",
        link: "/allListings",
      });
      navigationArr.push({ name: "Logout", action: logoutUser });
      navigationArr.push({ name: "DeleteAccount", action: delActUser });
    } else if (userInfo.type === "owner") {
      navigationArr.push({
        name: "Home",
        link: "/myListings",
      });
      navigationArr.push({ name: "Add PG", link: "/createListing" });
      navigationArr.push({ name: "Logout", action: logoutUser });
      navigationArr.push({ name: "DeleteAccount", action: delActOwner });
    } else {
      navigationArr.push({ name: "Login", link: "/login" });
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
            {navigationArr.map((item, index) => (
              <div key={index}>
                {item.action ? (
                  <button
                    onClick={item.action}
                    className="text-gray-700 hover:text-indigo-600"
                  >
                    {item.name}
                  </button>
                ) : (
                  <Link
                    to={item.link}
                    className="text-gray-700 hover:text-indigo-600"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
