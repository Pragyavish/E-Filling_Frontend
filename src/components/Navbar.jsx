import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { LogOut, LayoutDashboard } from "lucide-react";

import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  /* ================= DASHBOARD ROUTE BY ROLE ================= */

  const getDashboardRoute = () => {
    if (!user || !user.role) return "/";

    switch (user.role.toLowerCase()) {
      case "admin":
        return "/admin";

      case "subadmin":
        return "/subadmin";

      case "employee":
        return "/employee";

      case "user":
        return "/user";

      default:
        return "/";
    }
  };

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  /* ================= DASHBOARD NAV ================= */

  const handleDashboardRedirect = () => {
    navigate(getDashboardRoute());
  };

  return (
    <div className="w-full flex justify-center py-4 bg-linear-to-r from-pink-200 to-blue-200">

      <nav className="bg-white rounded-full shadow p-2 flex items-center justify-between w-full max-w-5xl px-4">

        {/* LOGO */}
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <span className="font-bold">FI</span>
          </div>

          <span className="ml-2 italic font-bold text-lg text-gray-700">
            Fill-It
          </span>
        </div>

        {/* MENU */}
        <div className="hidden md:flex justify-center flex-1 gap-6 font-bold">

          <Link to="/" className="text-gray-600 hover:text-black">
            Home
          </Link>

          <Link to="/about" className="text-gray-600 hover:text-black">
            About
          </Link>

          <Link to="/contact" className="text-gray-600 hover:text-black">
            Contact
          </Link>

          <Link to="/how-it-works" className="text-gray-600 hover:text-black">
            How It Works
          </Link>

        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3">

          {/* ================= LOGGED IN ================= */}
          {isAuthenticated && user ? (
            <>
              {/* Welcome */}
              <span className="hidden sm:block text-gray-700 font-medium">
                Welcome, <b>{user.Username}</b>
              </span>

              {/* Dashboard Button */}
              <button
                onClick={handleDashboardRedirect}
                className="
                  p-2 rounded-full
                  hover:bg-gray-200
                  transition
                "
                title="Dashboard"
              >
                <LayoutDashboard size={20} />
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="
                  flex items-center gap-1
                  px-3 py-1
                  bg-red-500 text-white
                  rounded
                  hover:bg-red-600
                  transition
                "
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            /* ================= NOT LOGGED IN ================= */
            <>
              <Link
                to="/login"
                className="px-3 py-1 border border-gray-300 bg-white text-black rounded hover:bg-gray-200 transition"
              >
                Log In
              </Link>

              <Link
                to="/signup"
                className="px-3 py-1 border border-blue-500 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>
      </nav>
    </div>
  );
};

export default Navbar;