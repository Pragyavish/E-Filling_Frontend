import React, { useState } from "react";
import {
  Search,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const RequestInbox = () => {
  const [query, setQuery] = useState("");

  const requests = [
    {
      id: "REQ-1021",
      form: "Aadhar Update",
      user: "Amit Sharma",
      status: "Pending",
      date: "12 Nov 2024",
    },
    {
      id: "REQ-1022",
      form: "PAN Correction",
      user: "Riya Patel",
      status: "Document Required",
      date: "13 Nov 2024",
    },
    {
      id: "REQ-1023",
      form: "Bank KYC",
      user: "Deepak Verma",
      status: "Completed",
      date: "14 Nov 2024",
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return (
          <span className="px-3 py-1 rounded-full text-xs bg-amber-100 text-amber-700 flex items-center gap-1 w-fit">
            <Clock size={14} />
            Pending
          </span>
        );

      case "Completed":
        return (
          <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700 flex items-center gap-1 w-fit">
            <CheckCircle size={14} />
            Completed
          </span>
        );

      case "Document Required":
        return (
          <span className="px-3 py-1 rounded-full text-xs bg-red-100 text-red-700 flex items-center gap-1 w-fit">
            <AlertTriangle size={14} />
            Docs Required
          </span>
        );

      default:
        return null;
    }
  };

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <FileText className="text-blue-600" />
          Request Inbox
        </h1>
        <p className="text-gray-700 mt-1">
          View all assigned form requests in one place
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-6">
        <div className="flex items-center bg-white border border-gray-200 rounded-xl p-3 shadow-md">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search by request ID, form name, user..."
            className="bg-transparent outline-none text-gray-700 ml-3 w-full placeholder-gray-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* REQUEST TABLE */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">

        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="p-4">Request ID</th>
              <th className="p-4">Form Name</th>
              <th className="p-4">Username</th>
              <th className="p-4">Status</th>
              <th className="p-4">Form Fill Date</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
            {requests
              .filter(
                (req) =>
                  req.id.toLowerCase().includes(query.toLowerCase()) ||
                  req.form.toLowerCase().includes(query.toLowerCase()) ||
                  req.user.toLowerCase().includes(query.toLowerCase())
              )
              .map((req, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">{req.id}</td>
                  <td className="p-4">{req.form}</td>
                  <td className="p-4">{req.user}</td>
                  <td className="p-4">{getStatusBadge(req.status)}</td>
                  <td className="p-4">{req.date}</td>
                </tr>
              ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default RequestInbox;
