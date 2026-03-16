import React, { useState } from "react";
import {
  Search,
  CheckCircle,
  Clock,
  FileText,
  AlertTriangle,
} from "lucide-react";

const RequestTracking = () => {
  const [query, setQuery] = useState("");

  const requests = [
    {
      id: "REQ-10021",
      user: "Amit Sharma",
      formName: "Government ID Verification",
      type: "Government",
      requestedOn: "12 Aug 2024 • 2:40 PM",
      status: "Missing Docs",
      stages: {
        requiredDocs: true,
        missingDocs: true,
        assigned: false,
        inReview: false,
        completed: false,
        rejected: false,
      },
    },
    {
      id: "REQ-10022",
      user: "Rekha Patel",
      formName: "UPSC Verification",
      type: "UPSC",
      requestedOn: "12 Aug 2024 • 11:20 AM",
      status: "In Review",
      stages: {
        requiredDocs: true,
        missingDocs: false,
        assigned: true,
        inReview: true,
        completed: false,
        rejected: false,
      },
    },
    {
      id: "REQ-10025",
      user: "Deepak Verma",
      formName: "Private Company Background Check",
      type: "Private",
      requestedOn: "11 Aug 2024 • 5:10 PM",
      status: "Completed",
      stages: {
        requiredDocs: true,
        missingDocs: false,
        assigned: true,
        inReview: true,
        completed: true,
        rejected: false,
      },
    },
  ];

  const statusColors = {
    Pending: "text-amber-600",
    "Missing Docs": "text-red-600",
    Assigned: "text-blue-600",
    "In Review": "text-purple-600",
    Completed: "text-green-600",
    Rejected: "text-red-700",
  };

  const filtered = requests.filter((r) =>
    r.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    /* 🌈 PAGE BACKGROUND */
    <section className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Request Tracking
      </h2>

      {/* Search */}
      <div className="max-w-md mb-6 bg-white px-4 py-2 rounded-xl shadow-md flex items-center gap-2 border border-gray-200">
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search request by ID..."
          className="bg-transparent outline-none w-full text-sm text-gray-700 placeholder-gray-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Tracking Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((req, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-2xl border border-gray-200 shadow-lg"
          >
            {/* Header */}
            <h3 className="text-lg font-semibold text-gray-900">
              {req.id}
            </h3>
            <p className="text-sm text-gray-600">
              {req.formName} •{" "}
              <span className="font-medium">{req.type}</span>
            </p>

            {/* User + Date */}
            <p className="mt-2 text-sm text-gray-600">
              Requested By:{" "}
              <span className="text-gray-800">{req.user}</span>
            </p>
            <p className="text-sm text-gray-600">
              Requested On:{" "}
              <span className="text-gray-800">{req.requestedOn}</span>
            </p>

            {/* Status */}
            <p className="mt-2 text-sm text-gray-700">
              Status:{" "}
              <span className={`font-semibold ${statusColors[req.status]}`}>
                {req.status}
              </span>
            </p>

            {/* Tracking Timeline */}
            <div className="mt-5 space-y-4">
              <StageItem
                active={req.stages.requiredDocs}
                label="Required Docs Submitted"
                activeColor="blue"
                icon={<FileText size={18} />}
              />

              <StageItem
                active={req.stages.missingDocs}
                label="Missing Docs"
                activeColor="red"
                icon={<AlertTriangle size={18} />}
              />

              <StageItem
                active={req.stages.assigned}
                label="Assigned to Employee"
                activeColor="indigo"
                icon={<Clock size={18} />}
              />

              <StageItem
                active={req.stages.inReview}
                label="In Review"
                activeColor="purple"
                icon={<Clock size={18} />}
              />

              <StageItem
                active={req.stages.completed}
                label="Completed"
                activeColor="green"
                icon={<CheckCircle size={18} />}
              />

              <StageItem
                active={req.stages.rejected}
                label="Rejected"
                activeColor="red"
                icon={<AlertTriangle size={18} />}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const StageItem = ({ active, label, icon, activeColor }) => {
  const colorMap = {
    blue: "bg-blue-600",
    indigo: "bg-indigo-600",
    purple: "bg-purple-600",
    green: "bg-green-600",
    red: "bg-red-600",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`p-2 rounded-full ${
          active
            ? `${colorMap[activeColor]} text-white shadow-md`
            : "bg-gray-200 text-gray-500"
        }`}
      >
        {icon}
      </div>
      <p className={`text-sm ${active ? "text-gray-900" : "text-gray-500"}`}>
        {label}
      </p>
    </div>
  );
};

export default RequestTracking;
