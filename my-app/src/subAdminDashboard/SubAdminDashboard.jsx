import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import {
  Home,
  Inbox,
  Users2,
  BarChart3,
  FileCheck,
  ListTree,
  MessageSquare,
} from "lucide-react";

function SubAdminDashboard() {
  const options = [
    {
      label: "Dashboard",
      icon: <Home size={18} />,
      path: "/subAdmin",
    },
    {
      label: "Requests",
      icon: <Inbox size={18} />,
      path: "/subAdmin/requests",
    },
    {
      label: "Teams",
      icon: <Users2 size={18} />,
      path: "/subAdmin/teams",
    },
    {
      label: "Employee Workload",
      icon: <BarChart3 size={18} />,
      path: "/subAdmin/workload",
    },
    {
      label: "Assign Form",
      icon: <FileCheck size={18} />,
      path: "/subAdmin/assign-form",
    },
    {
      label: "Request Tracking",
      icon: <ListTree size={18} />,
      path: "/subAdmin/request-tracking",
    },
    {
      label: "Communication",
      icon: <MessageSquare size={18} />,
      path: "/subAdmin/communication",
    },
  ];

  return (
    /* 🌈 PAGE BACKGROUND */
    <section className="min-h-screen flex bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* Sidebar (unchanged internally) */}
      <Sidebar options={options} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-5">
        <Header />

        {/* Page Content */}
        <div className="mt-4">
          <Outlet />
        </div>
      </div>
    </section>
  );
}

export default SubAdminDashboard;
