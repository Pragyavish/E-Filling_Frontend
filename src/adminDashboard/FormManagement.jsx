import React, { useEffect, useState } from "react";
import {
  Search,
  PlusCircle,
  Pencil,
  Trash2,
  FileText
} from "lucide-react";
import api from "../api/axios";

const FormManagement = () => {

  /* ================= STATES ================= */

  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [errors, setErrors] = useState({});

  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  // CATEGORY STATES
  const [mainCategories, setMainCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedMainSlug, setSelectedMainSlug] = useState("");

  /* ================= FORM STATE ================= */

  const emptyForm = {
    title: "",
    description: "",
    maincategory: "",
    subcategory: "",

    applicationStartDate: "",
    applicationEndDate: "",

    formFees: 0,
    platformCharge: 0,

    requiredDocuments: [
      {
        name: "",
        isMandatory: true,
        allowedFormats: ["pdf", "jpg", "png"],
        maxSizeMB: 2,
        source: "Upload"
      }
    ],

    termsAndConditions: "",
  };

  const [createForm, setCreateForm] = useState(emptyForm);

  /* ================= FETCH ================= */

  useEffect(() => {
    fetchForms();
    fetchMainCategories();
  }, []);

  const fetchForms = async () => {
    try {
      const res = await api.get("/forms/all");
      setFormData(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMainCategories = async () => {
    try {
      const res = await api.get("/category/main");

      if (res.data.success) {
        setMainCategories(res.data.data);
      }
    } catch {
      console.error("Category load failed");
    }
  };

  const fetchSubCategories = async (slug) => {
    if (!slug) return;

    try {
      const res = await api.get(`/category/${slug}/sub`);

      if (res.data.success) {
        setSubCategories(res.data.data);
      }
    } catch {
      console.error("Sub category load failed");
    }
  };

  /* ================= HANDLERS ================= */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setCreateForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  /* ================= CATEGORY HANDLERS ================= */

  const handleMainCategoryChange = (e) => {

    const slug = e.target.value;

    setSelectedMainSlug(slug);

    const selected = mainCategories.find(
      (cat) => cat.slug === slug
    );

    if (selected) {
      setCreateForm((prev) => ({
        ...prev,
        maincategory: selected._id,
        subcategory: ""
      }));
    }

    fetchSubCategories(slug);
  };

  const handleSubCategoryChange = (e) => {

    setCreateForm((prev) => ({
      ...prev,
      subcategory: e.target.value
    }));
  };

  /* ================= DOCUMENT HANDLING ================= */

  const handleDocChange = (index, field, value) => {

    const docs = [...createForm.requiredDocuments];

    docs[index][field] = value;

    setCreateForm((prev) => ({
      ...prev,
      requiredDocuments: docs
    }));
  };

  const addDocument = () => {

    setCreateForm((prev) => ({
      ...prev,
      requiredDocuments: [
        ...prev.requiredDocuments,
        {
          name: "",
          isMandatory: true,
          allowedFormats: ["pdf", "jpg", "png"],
          maxSizeMB: 2,
          source: "Upload"
        }
      ]
    }));
  };

  const removeDocument = (index) => {

    const docs = createForm.requiredDocuments.filter(
      (_, i) => i !== index
    );

    setCreateForm((prev) => ({
      ...prev,
      requiredDocuments: docs
    }));
  };

  /* ================= EDIT ================= */

  const handleEdit = (form) => {

    setCreateForm({
      ...form,
      applicationStartDate: form.applicationStartDate?.slice(0, 10),
      applicationEndDate: form.applicationEndDate?.slice(0, 10),
    });

    const main = mainCategories.find(
      (c) => c._id === form.maincategory
    );

    if (main) {
      setSelectedMainSlug(main.slug);
      fetchSubCategories(main.slug);
    }

    setEditId(form._id);
    setIsEditMode(true);
    setShowCreateForm(true);
  };

  /* ================= CREATE ================= */

  const handleCreateSubmit = async (e) => {

    e.preventDefault();
    setErrors({});

    try {

      const res = await api.post("/forms/create", createForm);

      setFormData((prev) => [...prev, res.data.data]);

      resetForm();

    } catch (err) {

      setErrors({
        server:
          err.response?.data?.message || "Create failed"
      });
    }
  };

  /* ================= UPDATE ================= */

  const handleUpdateSubmit = async (e) => {

    e.preventDefault();
    setErrors({});

    try {

      const res = await api.put(
        `/forms/update/${editId}`,
        createForm
      );

      setFormData((prev) =>
        prev.map((f) =>
          f._id === editId ? res.data.data : f
        )
      );

      resetForm();

    } catch (err) {

      setErrors({
        server:
          err.response?.data?.message || "Update failed"
      });
    }
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this form?")) return;

    try {

      await api.delete(`/forms/delete/${id}`);

      setFormData((prev) =>
        prev.filter((f) => f._id !== id)
      );

    } catch (err) {
      console.error(err);
    }
  };

  /* ================= RESET ================= */

  const resetForm = () => {

    setCreateForm(emptyForm);

    setShowCreateForm(false);
    setIsEditMode(false);
    setEditId(null);
    setErrors({});

    setSelectedMainSlug("");
    setSubCategories([]);
  };

  /* ================= FILTER ================= */

  const filteredForms = formData.filter((f) =>
    f.title?.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= UI ================= */

  return (

    <section className="p-6 min-h-screen text-gray-200">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl font-semibold text-blue-900">
          Form Management
        </h1>

        {!showCreateForm && (
          <button
            onClick={() => {
              resetForm();
              setShowCreateForm(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-purple-900 rounded-lg"
          >
            <PlusCircle size={18} />
            Create Form
          </button>
        )}

      </div>

      {/* SEARCH */}
      {!showCreateForm && (
        <div className="mb-4 relative">

          <Search size={18} className="absolute left-3 top-3 text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="pl-10 input w-full md:w-72"
          />

        </div>
      )}

      {/* ================= FORM ================= */}

      {showCreateForm ? (

        <div className="bg-[#121216] p-6 rounded-xl">

          <h2 className="text-xl mb-4 text-purple-300">
            {isEditMode ? "Update Form" : "Create Form"}
          </h2>

          {errors.server && (
            <p className="text-red-400 mb-3">{errors.server}</p>
          )}

          <form
            onSubmit={isEditMode ? handleUpdateSubmit : handleCreateSubmit}
            className="grid md:grid-cols-2 gap-4"
          >

            <input name="title" value={createForm.title} placeholder="Title" onChange={handleChange} className="input" />

            <input name="description" value={createForm.description} placeholder="Description" onChange={handleChange} className="input" />

            {/* MAIN CATEGORY */}
            <select
              value={selectedMainSlug}
              onChange={handleMainCategoryChange}
              className="input"
              required
            >
              <option value="">Select Main Category</option>

              {mainCategories.map((cat) => (
                <option key={cat._id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>

            {/* SUB CATEGORY */}
            <select
              value={createForm.subcategory}
              onChange={handleSubCategoryChange}
              className="input"
              required
              disabled={!subCategories.length}
            >
              <option value="">Select Sub Category</option>

              {subCategories.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  {sub.name}
                </option>
              ))}
            </select>

            <input type="date" name="applicationStartDate" value={createForm.applicationStartDate} onChange={handleChange} className="input" />

            <input type="date" name="applicationEndDate" value={createForm.applicationEndDate} onChange={handleChange} className="input" />

            <input type="number" name="formFees" value={createForm.formFees} placeholder="Form Fees" onChange={handleChange} className="input" />

            <input type="number" name="platformCharge" value={createForm.platformCharge} placeholder="Platform Charge" onChange={handleChange} className="input" />

            <textarea name="termsAndConditions" value={createForm.termsAndConditions} placeholder="Terms & Conditions" onChange={handleChange} className="input col-span-2" />

            {/* DOCUMENTS */}
            <div className="col-span-2 space-y-3">

              <h3 className="text-purple-300">Required Documents</h3>

              {createForm.requiredDocuments.map((doc, i) => (

                <div key={i} className="grid md:grid-cols-5 gap-2">

                  <input value={doc.name} placeholder="Name" onChange={(e) => handleDocChange(i, "name", e.target.value)} className="input" />

                  <select value={doc.isMandatory} onChange={(e) => handleDocChange(i, "isMandatory", e.target.value === "true")} className="input">
                    <option value="true">Mandatory</option>
                    <option value="false">Optional</option>
                  </select>

                  <input type="number" value={doc.maxSizeMB} onChange={(e) => handleDocChange(i, "maxSizeMB", e.target.value)} className="input" placeholder="Max MB" />

                  <select value={doc.source} onChange={(e) => handleDocChange(i, "source", e.target.value)} className="input">
                    <option>Upload</option>
                    <option>DigiLocker</option>
                  </select>

                  <button type="button" onClick={() => removeDocument(i)} className="bg-red-600/30 rounded">
                    Remove
                  </button>

                </div>

              ))}

              <button type="button" onClick={addDocument} className="text-purple-400">
                + Add Document
              </button>

            </div>

            {/* BUTTONS */}
            <div className="col-span-2 flex gap-3">

              <button type="submit" className="px-4 py-2 bg-purple-600 rounded">
                {isEditMode ? "Update" : "Save"}
              </button>

              <button type="button" onClick={resetForm} className="px-4 py-2 bg-gray-600 rounded">
                Cancel
              </button>

            </div>

          </form>

        </div>

      ) : (

        /* ================= TABLE ================= */

        <div className="bg-[#121216] p-6 rounded-xl">

          <table className="w-full">

            <thead>
              <tr className="text-gray-400 border-b">
                <th className="p-2 text-left">Title</th>
                <th className="p-2">Start</th>
                <th className="p-2">End</th>
                <th className="p-2">Docs</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredForms.map((f) => (

                <tr key={f._id} className="border-b">

                  <td className="p-2 flex gap-2">
                    <FileText size={16} />
                    {f.title}
                  </td>

                  <td className="p-2">
                    {f.applicationStartDate?.slice(0, 10)}
                  </td>

                  <td className="p-2">
                    {f.applicationEndDate?.slice(0, 10)}
                  </td>

                  <td className="p-2">

                    <div className="flex gap-1 flex-wrap">

                      {f.requiredDocuments?.map((d, i) => (

                        <span
                          key={i}
                          className={`text-xs px-2 py-1 rounded ${
                            d.isMandatory
                              ? "bg-red-800/50"
                              : "bg-green-800/50"
                          }`}
                        >
                          {d.name}
                        </span>

                      ))}

                    </div>

                  </td>

                  <td className="p-2 flex gap-2">

                    <button onClick={() => handleEdit(f)} className="text-green-400">
                      <Pencil size={16} />
                    </button>

                    <button onClick={() => handleDelete(f._id)} className="text-red-400">
                      <Trash2 size={16} />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>
  );
};

export default FormManagement;