import React from "react";
import {
  FileText,
  CheckCircle,
  Clock,
  Calendar,
  Users,
  Activity,
  BarChart3,
  FolderPlus,
  ClipboardCheck,
} from "lucide-react";

const SubAdminHome = () => {
  const recentRequests = [
    { user: "Amit Sharma", form: "PAN Update", status: "Pending", time: "2 hrs ago" },
    { user: "Riya Patel", form: "Bank KYC", status: "In Review", time: "5 hrs ago" },
    { user: "Deepak Verma", form: "Aadhar Correction", status: "Completed", time: "1 day ago" },
  ];

  const teams = [
    { name: "Verification Team", members: 5 },
    { name: "Document Team", members: 3 },
    { name: "Review Team", members: 4 },
  ];

  const card =
    "p-6 rounded-2xl bg-white border border-gray-200 shadow-lg transition hover:shadow-xl";

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Sub-Admin Dashboard
        </h1>
        <p className="text-gray-700 mt-1">
          Overview of requests & team workflow
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-5 mb-12">

        <div className={card}>
          <Clock size={36} className="text-amber-500" />
          <p className="text-sm text-gray-600 mt-3">Monthly Pending</p>
          <h2 className="text-2xl font-bold text-gray-900">120</h2>
        </div>

        <div className={card}>
          <CheckCircle size={36} className="text-green-600" />
          <p className="text-sm text-gray-600 mt-3">Monthly Completed</p>
          <h2 className="text-2xl font-bold text-gray-900">310</h2>
        </div>

        <div className={card}>
          <Activity size={36} className="text-indigo-600" />
          <p className="text-sm text-gray-600 mt-3">In Review</p>
          <h2 className="text-2xl font-bold text-gray-900">58</h2>
        </div>

        <div className={card}>
          <Clock size={36} className="text-orange-500" />
          <p className="text-sm text-gray-600 mt-3">Today Pending</p>
          <h2 className="text-2xl font-bold text-gray-900">12</h2>
        </div>

        <div className={card}>
          <CheckCircle size={36} className="text-green-500" />
          <p className="text-sm text-gray-600 mt-3">Today Completed</p>
          <h2 className="text-2xl font-bold text-gray-900">14</h2>
        </div>

        <div className={card}>
          <Calendar size={36} className="text-pink-500" />
          <p className="text-sm text-gray-600 mt-3">Recent Requests</p>
          <h2 className="text-2xl font-bold text-gray-900">26</h2>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

        {/* LEFT */}
        <div className="xl:col-span-3 space-y-8">

          {/* ANALYTICS */}
          <div className={card}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <BarChart3 className="text-blue-600" /> Request Overview
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-gray-600 text-sm">Total Requests</p>
                <h2 className="text-3xl font-bold text-gray-900">488</h2>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <p className="text-gray-600 text-sm">Completion Rate</p>
                <h2 className="text-3xl font-bold text-gray-900">72%</h2>
              </div>
            </div>
          </div>

          {/* RECENT REQUESTS */}
          <div className={card}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <FileText className="text-indigo-600" /> Recent Requests
            </h3>

            <div className="space-y-4">
              {recentRequests.map((req, i) => (
                <div
                  key={i}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <p className="font-medium text-gray-900">{req.user}</p>
                  <p className="text-sm text-gray-600">
                    {req.form} • {req.status}
                  </p>
                  <p className="text-xs text-gray-500">{req.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-8">

          {/* TEAMS */}
          <div className={card}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <Users className="text-indigo-600" /> Teams Overview
            </h3>

            <div className="space-y-4">
              {teams.map((team, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <p className="font-medium text-gray-900">{team.name}</p>
                  <p className="text-sm text-gray-600">
                    {team.members} Members
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className={card}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <Activity className="text-green-600" /> Quick Actions
            </h3>

            <div className="space-y-4">
              <button className="w-full flex items-center justify-between bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl transition">
                <span className="font-medium">Create New Form</span>
                <FolderPlus />
              </button>

              <button className="w-full flex items-center justify-between bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-xl transition">
                <span className="font-medium">Assign Request</span>
                <ClipboardCheck />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubAdminHome;
