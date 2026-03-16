import React, { useState, useEffect } from "react";
import { Menu, User, Settings, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

const Sidebar = ({ options }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const dispatch = useDispatch();

  // 🔹 detect role
  const rawUser = localStorage.getItem("fillit_user");
  const user = rawUser ? JSON.parse(rawUser) : null;
  const roleBase = user?.role ? `/${user.role}` : "";

  /* Detect Screen Size */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
        setIsOpen(false);
      } else {
        setIsMobile(false);
        setIsOpen(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* MOBILE TOGGLE */}
      {isMobile && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-50 bg-[#121216] p-3 rounded-xl border border-purple-700/40 shadow-lg md:hidden"
        >
          <Menu className="text-purple-300" />
        </button>
      )}

      {/* OVERLAY */}
      {isMobile && isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          h-screen flex flex-col justify-between
          bg-[#0e0e12]/90 backdrop-blur-xl
          border-r border-purple-900/20
          shadow-[0_0_35px_rgba(147,51,234,0.3)]
          transition-all duration-300
          ${isOpen ? "w-64" : "w-20"}
          ${isMobile ? (isOpen ? "translate-x-0" : "-translate-x-full") : ""}
        `}
      >
        {/* TOP */}
        <div className="p-5">

          {/* LOGO */}
          <div
            className={`flex items-center mb-10 ${
              isOpen ? "justify-between" : "justify-center"
            }`}
          >
            {isOpen && (
              <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                FillIt
              </h1>
            )}

            <Menu
              className="cursor-pointer text-gray-300 hover:text-purple-400 transition"
              onClick={() => setIsOpen(!isOpen)}
            />
          </div>

          {/* MAIN NAV */}
          <div className="space-y-2 pb-8 border-b border-gray-700/40">
            {options
              // ❌ Remove Sub Admin & Employee
              .filter(
                (item) =>
                  item.label !== "Sub Admin" &&
                  item.label !== "Employee"
              )
              .map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  end
                  onClick={() => isMobile && setIsOpen(false)}
                  className={({ isActive }) =>
                    `
                      flex items-center gap-3 px-3 py-3 rounded-xl transition
                      ${
                        isActive
                          ? "bg-purple-600/25 text-white"
                          : "text-gray-300 hover:bg-purple-600/20 hover:text-white"
                      }
                    `
                  }
                >
                  <span className="text-purple-400">{item.icon}</span>

                  {isOpen && (
                    <span className="text-sm font-medium">
                      {item.label}
                    </span>
                  )}
                </NavLink>
              ))}
          </div>

          {/* SECONDARY MENU */}
          <div className="space-y-3 mt-8">

            {/* PROFILE */}
            <NavLink
              to={`${roleBase}/profile`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl transition
                 ${
                   isActive
                     ? "bg-purple-600/25 text-white"
                     : "text-gray-300 hover:text-purple-400"
                 }`
              }
            >
              <User size={18} className="text-purple-300" />
              {isOpen && <span className="text-sm">Profile</span>}
            </NavLink>

            {/* SETTINGS */}
            <NavLink
              to={`${roleBase}/settings`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl transition
                 ${
                   isActive
                     ? "bg-purple-600/25 text-white"
                     : "text-gray-300 hover:text-purple-400"
                 }`
              }
            >
              <Settings size={18} className="text-purple-300" />
              {isOpen && <span className="text-sm">Settings</span>}
            </NavLink>

            {/* LOGOUT */}
            <button
              className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-red-400 transition"
              onClick={() => {
                dispatch(logout());
              }}
            >
              <LogOut size={18} className="text-red-400" />
              {isOpen && <span className="text-sm">Logout</span>}
            </button>
          </div>
        </div>

        {/* FOOTER */}
        {isOpen && (
          <div className="text-center text-gray-600 text-xs pb-4">
            © 2025 FillIt
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
