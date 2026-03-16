import React, { useState } from "react";
import { Search, FileText, Calendar, CreditCard, Folder } from "lucide-react";

export default function UserForm() {
  const [query, setQuery] = useState("");

  const categories = [
    {
      name: "Government Forms",
      key: "gov",
      forms: [
        {
          formName: "Aadhar Update Form",
          startDate: "01 Jan 2025",
          endDate: "01 Mar 2025",
          documents: "ID Proof, Address Proof",
          fee: "Free",
        },
        {
          formName: "PAN Application",
          startDate: "05 Jan 2025",
          endDate: "15 Mar 2025",
          documents: "ID Proof, Photo",
          fee: "₹110",
        },
      ],
    },
    {
      name: "Private Sector Forms",
      key: "private",
      forms: [
        {
          formName: "Company Internship Form",
          startDate: "20 Feb 2025",
          endDate: "20 Apr 2025",
          documents: "Resume, College ID",
          fee: "₹50",
        },
      ],
    },
    {
      name: "College Admission Forms",
      key: "college",
      forms: [
        {
          formName: "B.Sc Admission Form",
          startDate: "10 Feb 2025",
          endDate: "10 May 2025",
          documents: "10th & 12th Marksheet",
          fee: "₹300",
        },
      ],
    },
    {
      name: "Below 10th Forms",
      key: "below10",
      forms: [
        {
          formName: "Navodaya Entrance Form",
          startDate: "01 April 2025",
          endDate: "30 June 2025",
          documents: "Birth Certificate, Photo",
          fee: "Free",
        },
      ],
    },
    {
      name: "Below 12th Forms",
      key: "below12",
      forms: [
        {
          formName: "Polytechnic Entrance Form",
          startDate: "05 March 2025",
          endDate: "01 July 2025",
          documents: "10th Marksheet, Photo",
          fee: "₹200",
        },
      ],
    },
  ];

  /* FILTER LOGIC */
  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      forms: cat.forms.filter(
        (form) =>
          form.formName.toLowerCase().includes(query.toLowerCase()) ||
          cat.name.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((cat) => cat.forms.length > 0);

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 p-6">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* SEARCH BAR */}
        <div className="bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3 border border-gray-200">
          <Search className="text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search forms or categories..."
            className="w-full outline-none text-gray-800 placeholder-gray-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* CATEGORY SECTIONS */}
        {filteredCategories.map((category) => (
          <div key={category.key} className="space-y-4">

            {/* CATEGORY HEADER */}
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Folder size={20} className="text-indigo-600" />
              {category.name}
            </h2>

            {/* FORMS LIST */}
            <div className="space-y-5">
              {category.forms.map((form, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                      <FileText size={20} className="text-blue-600" />
                      {form.formName}
                    </h3>
                    <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-700 border border-blue-300">
                      {form.fee}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
                    <p className="flex items-center gap-2">
                      <Calendar size={16} className="text-indigo-600" />
                      Start: {form.startDate}
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar size={16} className="text-indigo-600" />
                      End: {form.endDate}
                    </p>
                    <p className="flex items-center gap-2">
                      <CreditCard size={16} className="text-indigo-600" />
                      Documents: {form.documents}
                    </p>
                  </div>

                  <button className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition font-medium">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* EMPTY STATE */}
        {filteredCategories.length === 0 && (
          <p className="text-center text-gray-700 mt-10">
            No forms found matching{" "}
            <span className="font-semibold text-gray-900">"{query}"</span>
          </p>
        )}
      </div>
    </div>
  );
}
