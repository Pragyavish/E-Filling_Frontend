import React, { useState, useRef, useEffect } from "react";
import { Bell, MoreVertical, User, Settings, LogOut } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = ({ role }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  const user = useSelector((state) => state.auth.user);

  // ✅ Safe username
  const username = user?.Username || "User";
  const firstLetter = username.charAt(0).toUpperCase();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-black px-6 py-3 flex justify-between items-center">
      
      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">

        {/* 🔵 Logo Circle */}
        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg">
          {firstLetter}
        </div>

        {/* 👤 User Info */}
        <div>
          <h2 className="text-xl text-white">Welcome, {username}</h2>
          {/* <p className="text-xs text-gray-300">
            {user?.role || "User"} Dashboard
          </p> */}
        </div>
      </div>

    </header>
  );
};

export default Header;
