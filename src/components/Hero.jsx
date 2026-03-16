import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [maincategory, setMaincategory] = useState("");
  const [subcategory, setSubcategory] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search) params.append("search", search);
    if (maincategory) params.append("maincategory", maincategory);
    if (subcategory) params.append("subcategory", subcategory);

    navigate(`/forms?${params.toString()}`);
  };

  return (
    <section className="bg-gradient-to-r from-pink-200 to-blue-200">
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">

        <h1 className="text-4xl font-bold mb-4">
          Find Your Required Form Easily
        </h1>

        <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col md:flex-row gap-4">

          {/* Search */}
          <input
            type="text"
            placeholder="Search form..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border p-2 rounded-lg"
          />

          {/* Main Category */}
          <input
            type="text"
            placeholder="Main Category"
            value={maincategory}
            onChange={(e) => setMaincategory(e.target.value)}
            className="border p-2 rounded-lg"
          />

          {/* Sub Category */}
          <input
            type="text"
            placeholder="Sub Category"
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
            className="border p-2 rounded-lg"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Search
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;