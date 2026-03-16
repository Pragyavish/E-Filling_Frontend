import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";

const FormsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    maincategory: searchParams.get("maincategory") || "",
    subcategory: searchParams.get("subcategory") || "",
    minFee: "",
    maxFee: "",
    isActive: "",
    paymentRequired: "",
    sortBy: "latest",
  });

  /* ================= FETCH DATA ================= */
  const fetchForms = async () => {
    try {
      setLoading(true);

      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== "")
      );

      const { data } = await axios.get(
        "http://localhost:3000/api/v1/forms/filter",
        { params: cleanFilters }
      );

      setForms(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForms();
  }, [filters]);

  /* ================= NAVIGATION ================= */

  const handleViewDetails = (id) => {
    navigate(`/form/${id}`);
  };

  const handleBooking = (id) => {
    navigate(`/form/${id}/booking`);
  };

  /* ================= DATE FORMAT ================= */

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /* ================= STATUS LOGIC ================= */

  const getStatus = (form) => {
    const today = new Date();
    const start = new Date(form.applicationStartDate);
    const end = new Date(form.applicationEndDate);

    if (!form.isActive) {
      return {
        text: "Inactive",
        color: "bg-gray-100 text-gray-600",
      };
    }

    if (today < start) {
      return {
        text: "Upcoming",
        color: "bg-blue-100 text-blue-600",
      };
    }

    if (today >= start && today <= end) {
      return {
        text: "Active",
        color: "bg-green-100 text-green-600",
      };
    }

    return {
      text: "Closed",
      color: "bg-red-100 text-red-600",
    };
  };

  /* ================= DAYS LEFT ================= */

  const getDaysLeft = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);

    const diff = end - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    return days > 0 ? `${days} days left` : null;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 flex gap-6">

      {/* ================= FILTER SIDEBAR ================= */}

      <div className="w-1/4 bg-white p-4 shadow rounded-lg h-fit">

        <h2 className="font-bold mb-4">Filters</h2>

        <input
          type="text"
          placeholder="Search"
          value={filters.search}
          onChange={(e) =>
            setFilters({ ...filters, search: e.target.value })
          }
          className="w-full mb-3 border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Min Fee"
          onChange={(e) =>
            setFilters({ ...filters, minFee: e.target.value })
          }
          className="w-full mb-3 border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Max Fee"
          onChange={(e) =>
            setFilters({ ...filters, maxFee: e.target.value })
          }
          className="w-full mb-3 border p-2 rounded"
        />

        <select
          onChange={(e) =>
            setFilters({ ...filters, isActive: e.target.value })
          }
          className="w-full mb-3 border p-2 rounded"
        >
          <option value="">All Status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <select
          onChange={(e) =>
            setFilters({ ...filters, paymentRequired: e.target.value })
          }
          className="w-full mb-3 border p-2 rounded"
        >
          <option value="">Payment Type</option>
          <option value="true">Paid</option>
          <option value="false">Free</option>
        </select>

      </div>

      {/* ================= RESULT SECTION ================= */}

      <div className="w-3/4">

        {loading ? (
          <p>Loading...</p>
        ) : forms.length === 0 ? (
          <p>No forms found</p>
        ) : (
          forms.map((form) => {
            const status = getStatus(form);
            const daysLeft = getDaysLeft(form.applicationEndDate);

            return (
              <div
                key={form._id}
                className="bg-white shadow-md rounded-lg p-5 mb-4 hover:shadow-lg transition"
              >

                <div className="flex justify-between">

                  {/* LEFT SIDE */}

                  <div>

                    <h3 className="text-xl font-semibold mb-1">
                      {form.title}
                    </h3>

                    <p className="text-gray-500 text-sm mb-2">
                      {form.maincategory?.title} → {form.subcategory?.title}
                    </p>

                    <p className="text-gray-700">
                      Fee: ₹{form.totalPayable}
                    </p>

                    <p className="text-gray-600 text-sm">
                      Start Date: {formatDate(form.applicationStartDate)}
                    </p>

                    <p className="text-gray-600 text-sm">
                      End Date: {formatDate(form.applicationEndDate)}
                    </p>

                    {daysLeft && status.text === "Active" && (
                      <p className="text-green-600 text-sm font-medium">
                        {daysLeft}
                      </p>
                    )}

                  </div>

                  {/* RIGHT SIDE */}

                  <div className="flex flex-col items-end gap-2">

                    {/* Payment Badge */}

                    {form.paymentRequired ? (
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                        Paid
                      </span>
                    ) : (
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                        Free
                      </span>
                    )}

                    {/* Status Badge */}

                    <span
                      className={`${status.color} px-3 py-1 rounded-full text-sm`}
                    >
                      {status.text}
                    </span>

                    {/* Buttons */}

                    <div className="flex gap-2 mt-2">

                      <button
                        onClick={() => handleViewDetails(form._id)}
                        className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm hover:bg-blue-50"
                      >
                        View Details
                      </button>

                      <button
                        onClick={() => handleBooking(form._id)}
                        disabled={status.text !== "Active"}
                        className={`px-4 py-2 rounded-lg text-sm
                        ${
                          status.text === "Active"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Book Now
                      </button>

                    </div>

                  </div>

                </div>

              </div>
            );
          })
        )}

      </div>

    </div>
  );
};

export default FormsPage;