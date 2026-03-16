import React, { useEffect, useState } from "react";
import {
  Mail,
  Calendar,
  FileText,
  Search,
  Phone,
  Edit,
  Slash,
  X
} from "lucide-react";

import api from "../api/axios";

const AllUsers = () => {

  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  const [openModal, setOpenModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [formData, setFormData] = useState({
    Username: "",
    email: "",
    mobile: "",
    role: ""
  });

  /* FETCH USERS */

  const fetchUsers = async () => {
    try {
      const res = await api.get("user/getalluser");
      setUsers(res.data.allUsers);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* SEARCH */

  const filteredUsers = users.filter(
    (u) =>
      u.Username?.toLowerCase().includes(query.toLowerCase()) ||
      u.email?.toLowerCase().includes(query.toLowerCase()) ||
      String(u.mobile).includes(query)
  );

  /* OPEN EDIT */

  const handleEdit = (user) => {

    setSelectedUser(user);

    setFormData({
      Username: user.Username || "",
      email: user.email || "",
      mobile: user.mobile || "",
      role: user.role || ""
    });

    setOpenModal(true);
  };

  /* UPDATE */

  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      await api.put(`user/update/${selectedUser._id}`, {
        ...formData,
        mobile: Number(formData.mobile)
      });

      alert("User updated successfully");

      setOpenModal(false);

      fetchUsers();

    } catch (err) {

      alert("Update failed");

    }
  };

  return (

    <div className="p-6 text-gray-200">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-purple-900">
          All Users
        </h1>

        <div className="relative w-72">

          <Search
            size={18}
            className="absolute left-3 top-3 text-purple-400"
          />

          <input
            type="text"
            placeholder="Search users..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#121216] border border-purple-800 text-gray-300 pl-10 pr-4 py-2 rounded-lg focus:border-purple-500 outline-none"
          />

        </div>

      </div>


      {/* TABLE */}

      <div className="bg-[#121216] border border-purple-900 rounded-xl">

        <table className="w-full">

          <thead>

            <tr className="text-gray-400 border-b border-purple-900 text-sm">

              <th className="p-3 text-left">User</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Created</th>
              <th>Role</th>
              <th>Bookings</th>
              <th>Edit</th>
              <th>Block</th>

            </tr>

          </thead>

          <tbody>

            {filteredUsers.map((user) => (

              <tr
                key={user._id}
                className="border-b border-purple-900 hover:bg-purple-900/10 transition"
              >

                {/* USER */}

                <td className="p-3">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {user.Username?.charAt(0)}
                    </div>

                    {user.Username}

                  </div>

                </td>


                {/* EMAIL */}

                <td className="p-3">

                  <Mail size={14} className="inline mr-2 text-purple-400"/>

                  {user.email}

                </td>


                {/* PHONE */}

                <td className="p-3">

                  <Phone size={14} className="inline mr-2 text-pink-400"/>

                  {user.mobile}

                </td>


                {/* CREATED */}

                <td className="p-3">

                  <Calendar size={14} className="inline mr-2 text-indigo-400"/>

                  {new Date(user.createdAt).toISOString().split("T")[0]}

                </td>


                {/* ROLE */}

                <td className="p-3">

                  <span className="bg-purple-900/30 text-purple-300 px-3 py-1 rounded-lg text-sm">
                    {user.role}
                  </span>

                </td>


                {/* BOOKINGS */}

                <td className="p-3">

                  <span className="bg-pink-900/30 text-pink-300 px-3 py-1 rounded-lg text-sm">
                    {user.bookings || 0}
                  </span>

                </td>


                {/* EDIT */}

                <td className="p-3">

                  <button
                    onClick={() => handleEdit(user)}
                    className="p-2 bg-purple-900/30 hover:bg-purple-800 text-purple-300 rounded-lg"
                  >
                    <Edit size={16}/>
                  </button>

                </td>


                {/* BLOCK */}

                <td className="p-3">

                  <button className="p-2 bg-red-900/30 hover:bg-red-800 text-red-300 rounded-lg">
                    <Slash size={16}/>
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* MODAL */}

      {openModal && (

        <div className="fixed inset-0 flex items-center justify-center">

          <div className="bg-[#121216] border border-purple-900 p-6 rounded-xl w-96">

            <div className="flex justify-between mb-4">

              <h2 className="text-xl text-purple-400 font-bold">
                Update User
              </h2>

              <X
                className="cursor-pointer text-gray-400"
                onClick={() => setOpenModal(false)}
              />

            </div>


            <form onSubmit={handleUpdate} className="space-y-3">

              <input
                value={formData.Username}
                onChange={(e)=>setFormData({...formData,Username:e.target.value})}
                className="w-full bg-[#121216] border border-purple-800 p-2 rounded text-gray-300"
              />

              <input
                value={formData.email}
                onChange={(e)=>setFormData({...formData,email:e.target.value})}
                className="w-full bg-[#121216] border border-purple-800 p-2 rounded text-gray-300"
              />

              <input
                value={formData.mobile}
                onChange={(e)=>setFormData({...formData,mobile:e.target.value})}
                className="w-full bg-[#121216] border border-purple-800 p-2 rounded text-gray-300"
              />

              <select
                value={formData.role}
                onChange={(e)=>setFormData({...formData,role:e.target.value})}
                className="w-full bg-[#121216] border border-purple-800 p-2 rounded text-gray-300"
              >
                <option value="user">User</option>
                <option value="employee">Employee</option>
                <option value="subadmin">Sub Admin</option>
              </select>

              <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded text-white">
                Update
              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );
};

export default AllUsers;