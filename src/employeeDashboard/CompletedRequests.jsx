import React, { useState } from "react";
import { Search, CheckCircle } from "lucide-react";

const CompletedRequests = () => {
  const [query, setQuery] = useState("");

  const completedData = [
    {
      id: "REQ-1101",
      form: "Aadhar Update",
      user: "Amit Sharma",
      status: "Completed",
      date: "18 Nov 2024",
    },
    {
      id: "REQ-1104",
      form: "PAN Correction",
      user: "Riya Patel",
      status: "Completed",
      date: "19 Nov 2024",
    },
    {
      id: "REQ-1110",
      form: "Income Certificate",
      user: "Deepak Verma",
      status: "Completed",
      date: "20 Nov 2024",
    },
  ];

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <CheckCircle className="text-green-600" />
          Completed Work
        </h1>
        <p className="text-gray-700 mt-1">
          All tasks successfully completed by you
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-6">
        <div className="flex items-center bg-white border border-gray-200 rounded-xl p-3 shadow-md">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search completed work..."
            className="bg-transparent outline-none text-gray-700 ml-3 w-full placeholder-gray-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">

        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 text-sm">
            <tr>
              <th className="p-4">Request ID</th>
              <th className="p-4">Form Name</th>
              <th className="p-4">Username</th>
              <th className="p-4">Status</th>
              <th className="p-4">Completed Date</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
            {completedData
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
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700 flex items-center gap-1 w-fit">
                      <CheckCircle size={14} />
                      Completed
                    </span>
                  </td>
                  <td className="p-4">{req.date}</td>
                </tr>
              ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default CompletedRequests;
