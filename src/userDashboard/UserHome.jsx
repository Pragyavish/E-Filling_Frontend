import React from "react";
import {
  Users,
  ClipboardList,
  CheckCircle,
  Clock,
  DollarSign,
} from "lucide-react";

const stats = [
  { label: "Total Requests", value: "1,240", icon: Users },
  { label: "Forms Requested", value: "890", icon: ClipboardList },
  { label: "Completed", value: "750", icon: CheckCircle },
  { label: "Pending", value: "140", icon: Clock },
];

const UserHome = () => {
  const user = JSON.parse(localStorage.getItem("fillit_user"));

  // ✅ Correct place for console.log
  console.log("User Dashboard Loaded", user);

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          User Dashboard
        </h1>
        <p className="text-gray-600">
          Overview of your activity
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow-md border border-gray-200 flex justify-between items-center"
          >
            <div>
              <p className="text-gray-500 text-sm">{item.label}</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {item.value}
              </h2>
            </div>
            <item.icon className="text-blue-600" size={26} />
          </div>
        ))}
      </div>

      {/* ANALYTICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-1">
            Analytics Summary
          </h3>
          <p className="text-gray-600">Success Rate</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            25%
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">
            Revenue
          </h3>
          <div className="flex items-center gap-2">
            <DollarSign className="text-green-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              ₹25,000
            </h2>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserHome;
