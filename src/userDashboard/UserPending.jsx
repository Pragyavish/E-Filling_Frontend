import React from "react";
import {
  Clock,
  FileWarning,
  BadgeInfo,
  AlertTriangle,
  FileCheck,
  CreditCard,
  Calendar,
} from "lucide-react";

export default function UserPending() {
  const pending = [
    {
      id: "FRM-1024",
      name: "Aadhar Update Form",
      bookingDate: "12 Nov 2025",
      status: "Pending",
      paymentStatus: "Paid",
      note: "Document not uploaded",
      type: "error",
    },
    {
      id: "FRM-2041",
      name: "PAN Application Form",
      bookingDate: "10 Nov 2025",
      status: "Pending",
      paymentStatus: "Unpaid",
      note: "Payment not completed",
      type: "warning",
    },
    {
      id: "FRM-3081",
      name: "College Admission Form",
      bookingDate: "05 Nov 2025",
      status: "Pending",
      paymentStatus: "Paid",
      note: "Waiting for admin verification",
      type: "info",
    },
  ];

  const getNoteStyle = (type) => {
    switch (type) {
      case "error":
        return "bg-red-100 text-red-700 border border-red-300";
      case "warning":
        return "bg-yellow-100 text-yellow-700 border border-yellow-300";
      default:
        return "bg-blue-100 text-blue-700 border border-blue-300";
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "error":
        return <AlertTriangle size={18} className="text-red-600" />;
      case "warning":
        return <FileWarning size={18} className="text-yellow-600" />;
      default:
        return <BadgeInfo size={18} className="text-blue-600" />;
    }
  };

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* TITLE */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Pending Requests
          </h1>
          <p className="text-gray-700">
            Here you can track your ongoing form submissions.
          </p>
        </div>

        {/* LIST */}
        <div className="space-y-6">
          {pending.map((item, i) => (
            <div
              key={i}
              className="
                bg-white p-6 rounded-2xl
                border border-gray-200
                shadow-lg hover:shadow-xl transition
              "
            >
              {/* HEADER ROW */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">
                  {item.name}
                </h3>

                <span className="flex items-center gap-2 text-yellow-700 font-semibold">
                  <Clock size={16} /> Pending
                </span>
              </div>

              {/* DETAILS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-sm text-gray-700">
                <p className="flex items-center gap-2">
                  <FileCheck size={16} className="text-indigo-600" />
                  Form ID: {item.id}
                </p>

                <p className="flex items-center gap-2">
                  <Calendar size={16} className="text-indigo-600" />
                  Booking Date: {item.bookingDate}
                </p>

                <p className="flex items-center gap-2">
                  <CreditCard
                    size={16}
                    className={
                      item.paymentStatus === "Paid"
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  />
                  Payment:{" "}
                  <span
                    className={
                      item.paymentStatus === "Paid"
                        ? "text-green-700 font-semibold"
                        : "text-red-700 font-semibold"
                    }
                  >
                    {item.paymentStatus}
                  </span>
                </p>
              </div>

              {/* NOTE */}
              <div
                className={`mt-4 p-4 rounded-xl flex items-center gap-2 ${getNoteStyle(
                  item.type
                )}`}
              >
                {getIcon(item.type)}
                <p className="text-sm">{item.note}</p>
              </div>

              {/* ACTION */}
              <div className="mt-5 flex justify-end">
                {item.paymentStatus === "Unpaid" ? (
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition font-medium">
                    Complete Payment
                  </button>
                ) : item.type === "error" ? (
                  <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-xl transition font-medium">
                    Upload Document
                  </button>
                ) : (
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl transition font-medium">
                    View Details
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {pending.length === 0 && (
          <p className="text-center text-gray-700 mt-10">
            No pending requests found.
          </p>
        )}
      </div>
    </div>
  );
}
