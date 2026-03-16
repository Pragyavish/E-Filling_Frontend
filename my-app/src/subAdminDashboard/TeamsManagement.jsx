import React, { useState } from "react";
import {
  Search,
  Users,
  UserPlus,
  Edit,
  Trash2,
} from "lucide-react";

const TeamsManagement = () => {
  const [query, setQuery] = useState("");

  const teams = [
    {
      name: "Verification Team",
      members: [
        { name: "Amit Sharma", status: "Active" },
        { name: "Riya Patel", status: "Busy" },
        { name: "Deepak Verma", status: "On Leave" },
      ],
    },
    {
      name: "Document Team",
      members: [
        { name: "Neha Singh", status: "Active" },
        { name: "Karan Mehta", status: "Active" },
      ],
    },
    {
      name: "Support Team",
      members: [
        { name: "Harsh Gupta", status: "Busy" },
        { name: "Sneha Rao", status: "Active" },
      ],
    },
  ];

  /* STATUS BADGES (LIGHT) */
  const statusStyles = {
    Active: "bg-green-100 text-green-700 border border-green-300",
    Busy: "bg-yellow-100 text-yellow-700 border border-yellow-300",
    "On Leave": "bg-red-100 text-red-700 border border-red-300",
  };

  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen p-6 md:p-10 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Teams Management
          </h1>
          <p className="text-gray-700 mt-1">
            Create and manage your teams
          </p>
        </div>

        <button
          className="
            flex items-center gap-2
            px-5 py-3 rounded-xl
            bg-indigo-600 hover:bg-indigo-700
            text-white font-medium
            shadow-lg transition
          "
        >
          <UserPlus size={20} />
          Create Team
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-8 max-w-lg">
        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 shadow">
          <Search className="text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search teams..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full outline-none text-gray-800 placeholder-gray-500"
          />
        </div>
      </div>

      {/* TEAMS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {filteredTeams.map((team, index) => (
          <div
            key={index}
            className="
              p-6 rounded-2xl bg-white
              border border-gray-200 shadow-lg
              hover:shadow-xl transition
              relative
            "
          >
            {/* ACTION BUTTONS */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
                <Edit size={16} className="text-blue-600" />
              </button>
              <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
                <Trash2 size={16} className="text-red-600" />
              </button>
            </div>

            {/* TEAM HEADER */}
            <div className="flex items-center gap-3 mb-4">
              <Users size={28} className="text-indigo-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                {team.name}
              </h2>
            </div>

            <p className="text-gray-600 text-sm mb-4">Team Members</p>

            {/* MEMBERS */}
            <div className="space-y-4">
              {team.members.map((member, i) => (
                <div
                  key={i}
                  className="
                    p-3 rounded-xl bg-gray-50
                    border border-gray-200
                    flex items-center justify-between
                  "
                >
                  <p className="font-medium text-gray-900">
                    {member.name}
                  </p>

                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${statusStyles[member.status]}`}
                  >
                    {member.status}
                  </span>
                </div>
              ))}
            </div>

            {/* FOOTER */}
            <p className="mt-6 text-sm text-gray-600">
              Total Members:{" "}
              <span className="font-semibold text-gray-900">
                {team.members.length}
              </span>
            </p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default TeamsManagement;
