import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";

const AssignForm = () => {
  const [query, setQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);

  const employees = ["Amit Sharma", "Riya Patel", "Deepak Verma", "Kunal Singh"];

  const requests = [
    {
      id: "REQ-2024-0012",
      formName: "Government ID Verification",
      type: "Government",
      status: "Pending",
      requestDate: "12 Aug 2024, 1:20 PM",
      assignedTo: "",
      assignedOn: "",
    },
    {
      id: "REQ-2024-0015",
      formName: "Private Company Background Check",
      type: "Private",
      status: "In Review",
      requestDate: "12 Aug 2024, 11:45 AM",
      assignedTo: "Amit Sharma",
      assignedOn: "12 Aug 2024, 12:00 PM",
    },
    {
      id: "REQ-2024-0021",
      formName: "UPSC Document Validation",
      type: "UPSC",
      status: "Completed",
      requestDate: "11 Aug 2024, 5:50 PM",
      assignedTo: "Riya Patel",
      assignedOn: "11 Aug 2024, 6:00 PM",
    },
  ];

  const statusColors = {
    Pending: "text-amber-600",
    Assigned: "text-blue-600",
    "In Review": "text-purple-600",
    Completed: "text-green-600",
    Rejected: "text-red-600",
  };

  const filtered = requests.filter((r) =>
    r.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    /* 🌈 PAGE BACKGROUND */
    <section className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Assign Form To Employee
      </h2>

      {/* SEARCH */}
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

      {/* REQUEST CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((req, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-2xl border border-gray-200 shadow-lg relative"
          >
            {/* Request ID */}
            <h3 className="text-lg font-semibold text-gray-900">
              {req.id}
            </h3>
            <p className="text-sm text-gray-600">
              {req.formName} • <span className="font-medium">{req.type}</span>
            </p>

            {/* Request Date */}
            <p className="mt-2 text-sm text-gray-600">
              Requested On:{" "}
              <span className="text-gray-800">{req.requestDate}</span>
            </p>

            {/* Status */}
            <p className="mt-1 text-sm text-gray-700">
              Status:{" "}
              <span className={`font-semibold ${statusColors[req.status]}`}>
                {req.status}
              </span>
            </p>

            {/* Assignment */}
            <div className="mt-4">
              {req.assignedTo ? (
                <p className="text-sm text-gray-700">
                  Assigned To:{" "}
                  <span className="font-semibold text-blue-600">
                    {req.assignedTo}
                  </span>
                </p>
              ) : (
                <p className="text-sm text-gray-500">Not Assigned</p>
              )}

              {req.assignedOn && (
                <p className="text-sm text-gray-600">
                  Assigned On:{" "}
                  <span className="text-gray-800">{req.assignedOn}</span>
                </p>
              )}

              {/* DROPDOWN */}
              <div className="relative mt-4">
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === index ? null : index)
                  }
                  className="w-full bg-gray-100 text-gray-800 px-4 py-2 rounded-xl flex items-center justify-between hover:bg-gray-200 transition border border-gray-200"
                >
                  {req.assignedTo || "Assign Employee"}
                  <ChevronDown size={18} />
                </button>

                {openDropdown === index && (
                  <div className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg p-2">
                    {employees.map((emp, i) => (
                      <button
                        key={i}
                        className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-sm text-gray-800"
                      >
                        {emp}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AssignForm;
