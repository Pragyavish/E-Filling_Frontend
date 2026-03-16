import React, { useEffect, useState } from "react";
import {
  Search,
  PlusCircle,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import api from "../api/axios";

/* ================= COMPONENT ================= */

const Formcategory = () => {
  /* ================= STATES ================= */

  const [forms, setForms] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* ================= FETCH FORMS ================= */

  const fetchForms = async () => {
  try {
    setLoading(true);
    const res = await api.get("/forms/all");

    if (res.data.success) {
      setForms(res.data.data);
    }
  } catch (error) {
    setError("Failed to fetch forms ❌");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchForms();
}, []);

  /* ================= DELETE FORM ================= */

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this form?")) {
      return;
    }

    try {
      await api.delete(`/forms/delete/${id}`);


      setSuccess("Form deleted successfully ✅");

      fetchForms(); // refresh list
    } catch {
      setError("Failed to delete form ❌");
    }
  };

  /* ================= SEARCH ================= */

  const filteredForms = forms.filter((form) =>
    form.title?.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= UI ================= */

  return (
    <section className="p-6 min-h-screen text-gray-200">

      {/* ================= HEADER ================= */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl text-blue-900 font-semibold">                            
          Form Category
        </h1>

        <button className="flex items-center gap-2 bg-purple-900 px-4 py-2 rounded">
          <PlusCircle size={18} />
          Create Form
        </button>

      </div>

      {/* ================= ALERTS ================= */}

      {error && (
        <p className="mb-3 text-red-400">{error}</p>
      )}

      {success && (
        <p className="mb-3 text-green-400">{success}</p>
      )}

      {/* ================= SEARCH ================= */}

      <div className="flex items-center gap-2 mb-5 bg-[#1b1b1f] p-2 rounded">

        <Search size={18} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search forms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none w-full"
        />

      </div>

      {/* ================= LOADING ================= */}

      {loading && (
        <div className="flex justify-center py-10">
          <Loader2 className="animate-spin" />
        </div>
      )}

      {/* ================= FORM LIST ================= */}

      {!loading && filteredForms.length === 0 && (
        <p className="text-gray-500 text-center">
          No forms found
        </p>
      )}

      <div className="space-y-3">

        {filteredForms.map((form) => (

          <div
            key={form._id}
            className="flex justify-between items-center p-4 rounded border border-purple-700/20 bg-[#121216]"
          >

            {/* LEFT SIDE */}
            <div>
              <p className="font-medium text-lg">
                {form.title || "Untitled Form"}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                ID: {form._id}
              </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex gap-3">

              {/* EDIT */}
              <button
                className="text-blue-400 hover:text-blue-500"
                title="Edit"
              >
                <Pencil size={18} />
              </button>

              {/* DELETE */}
              <button
                onClick={() => handleDelete(form._id)}
                className="text-red-400 hover:text-red-500"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Formcategory;
