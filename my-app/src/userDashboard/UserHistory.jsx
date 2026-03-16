import React, { useState } from "react";
import {
  Search,
  BadgeCheck,
  Clock,
  XCircle,
  Calendar,
  FileCheck,
} from "lucide-react";

export default function UserHistory() {
  const [query, setQuery] = useState("");

  const history = [
    {
      id: "FRM-1024",
      name: "Aadhar Update Form",
      date: "12 Nov 2025",
      status: "Completed",
    },
    {
      id: "FRM-2041",
      name: "PAN Application Form",
      date: "10 Nov 2025",
      status: "Pending",
    },
    {
      id: "FRM-3081",
      name: "Income Certificate Form",
      date: "05 Nov 2025",
      status: "Rejected",
    },
    {
      id: "FRM-4410",
      name: "Driving License Form",
      date: "28 Oct 2025",
      status: "Completed",
    },
  ];

  const filtered = history.filter((item) =>
    (item.name + item.id + item.status)
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return (
          <span className="flex items-center gap-1 bg-green-100 text-green-700 border border-green-300 px-3 py-1 rounded-lg text-xs">
            <BadgeCheck size={14} /> Completed
          </span>
        );
      case "Pending":
        return (
          <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 border border-yellow-300 px-3 py-1 rounded-lg text-xs">
            <Clock size={14} /> Pending
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 bg-red-100 text-red-700 border border-red-300 px-3 py-1 rounded-lg text-xs">
            <XCircle size={14} /> Rejected
          </span>
        );
    }
  };

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* TITLE */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            History
          </h1>
          <p className="text-gray-700">
            Track all your past form requests.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-3 text-gray-500" />
          <input
            type="text"
            placeholder="Search by form name, request id, status..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="
              w-full pl-12 pr-4 py-3 rounded-xl
              bg-white text-gray-800 placeholder-gray-500
              border border-gray-300 outline-none
              shadow-md
            "
          />
        </div>

        {/* HISTORY LIST */}
        <div className="space-y-5">
          {filtered.map((item, i) => (
            <div
              key={i}
              className="
                bg-white p-6 rounded-2xl
                border border-gray-200
                shadow-lg hover:shadow-xl transition
              "
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">
                  {item.name}
                </h3>
                {getStatusBadge(item.status)}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-sm text-gray-700">
                <p className="flex items-center gap-2">
                  <FileCheck size={16} className="text-indigo-600" />
                  Form ID: {item.id}
                </p>

                <p className="flex items-center gap-2">
                  <Calendar size={16} className="text-indigo-600" />
                  Date: {item.date}
                </p>

                <p className="flex items-center gap-2">
                  <Clock size={16} className="text-indigo-600" />
                  Status: {item.status}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-700 mt-10">
            No records found.
          </p>
        )}
      </div>
    </div>
  );
}
