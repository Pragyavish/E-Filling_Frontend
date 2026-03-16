import React from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  BarChart3,
  FileText,
  Play,
  ClipboardCheck,
  ListTodo,
} from "lucide-react";

const EmployeeHome = () => {
  const assignedRequests = [
    { form: "Aadhar Update", user: "Amit Sharma", status: "Assigned", time: "1 hr ago" },
    { form: "PAN Correction", user: "Neha Verma", status: "Pending", time: "3 hrs ago" },
    { form: "GST Registration", user: "Rahul Singh", status: "Completed", time: "1 day ago" },
  ];

  /* ✅ WHITE CARD BASE */
  const cardBase =
    "p-6 rounded-2xl bg-white text-gray-900 shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl";

  const sectionCard =
    "bg-white p-6 rounded-2xl shadow-lg border border-gray-200";

  return (
    /* 🌈 PAGE BACKGROUND GRADIENT */
    <div className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Employee Dashboard
        </h1>
        <p className="text-gray-700 mt-1">
          Your assigned form requests & daily workflow
        </p>
      </div>

      {/* TOP SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

        <div className={cardBase}>
          <ClipboardList size={36} className="text-blue-600" />
          <p className="text-sm text-gray-600 mt-2">Total Assigned</p>
          <h2 className="text-3xl font-bold text-gray-900">38</h2>
        </div>

        <div className={cardBase}>
          <Clock size={36} className="text-amber-600" />
          <p className="text-sm text-gray-600 mt-2">Pending</p>
          <h2 className="text-3xl font-bold text-gray-900">12</h2>
        </div>

        <div className={cardBase}>
          <CheckCircle size={36} className="text-green-600" />
          <p className="text-sm text-gray-600 mt-2">Completed</p>
          <h2 className="text-3xl font-bold text-gray-900">26</h2>
        </div>

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

        {/* LEFT */}
        <div className="xl:col-span-3 space-y-8">

          <div className={sectionCard}>
            <h3 className="text-xl font-semibold flex items-center gap-2 text-gray-900">
              <BarChart3 className="text-blue-600" />
              Request Overview
            </h3>
          </div>

          <div className={sectionCard}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <FileText className="text-indigo-600" />
              Assigned Requests
            </h3>

            <div className="space-y-4">
              {assignedRequests.map((req, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition"
                >
                  <p className="font-semibold text-gray-900">{req.form}</p>
                  <p className="text-sm text-gray-600">
                    {req.user} • {req.status}
                  </p>
                  <p className="text-xs text-gray-500">{req.time}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-8">

          <div className={sectionCard}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <ListTodo className="text-green-600" />
              Quick Actions
            </h3>

            <div className="space-y-4">
              <button className="w-full flex items-center justify-between bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl transition">
                <span className="font-medium">Start Processing</span>
                <Play />
              </button>

              <button className="w-full flex items-center justify-between bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl transition">
                <span className="font-medium">Update Request Status</span>
                <ClipboardCheck />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmployeeHome;
