import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import {
  Home,
  ClipboardList,
  Clock,
  History,
  MessageCircle,
} from "lucide-react";

function UserDashboard() {
  const options = [
    {
      label: "Dashboard",
      icon: <Home size={18} />,
      path: "/user",
    },
    {
      label: "Forms",
      icon: <ClipboardList size={18} />,
      path: "/user/forms",
    },
    {
      label: "Pending",
      icon: <Clock size={18} />,
      path: "/user/pending",
    },
    {
      label: "History",
      icon: <History size={18} />,
      path: "/user/history",
    },
    {
      label: "Communication",
      icon: <MessageCircle size={18} />,
      path: "/user/communication",
    },
  ];

  return (
    /* 🌈 PAGE BACKGROUND */
    <section className="min-h-screen flex bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* SIDEBAR */}
      <Sidebar options={options} />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col p-6 md:p-8">
        <Header />

        {/* ROUTE CONTENT */}
        <div className="mt-4">
          <Outlet />
        </div>
      </div>
    </section>
  );
}

export default UserDashboard;
