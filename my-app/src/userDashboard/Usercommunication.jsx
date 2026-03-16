import React, { useState } from "react";
import { Search, Send, User, MessageCircle } from "lucide-react";

const UserCommunication = () => {
  const [query, setQuery] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const users = [
    { id: 1, name: "Admin", role: "Admin" },
    { id: 2, name: "Sub Admin", role: "SubAdmin" },
  ];

  const [messages, setMessages] = useState({
    1: [{ sender: "admin", message: "Your form is under review.", time: "10:20 AM" }],
    2: [{ sender: "subadmin", message: "Please upload missing documents.", time: "11:05 AM" }],
  });

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(query.toLowerCase())
  );

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    setMessages((prev) => ({
      ...prev,
      [selectedChat]: [
        ...(prev[selectedChat] || []),
        {
          sender: "user",
          message: newMessage,
          time: "Just now",
        },
      ],
    }));

    setNewMessage("");
  };

  return (
    /* 🌈 PAGE BACKGROUND */
    <div className="min-h-screen p-6 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Communication
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT LIST */}
        <div className="bg-white p-4 rounded-2xl h-[70vh] shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-4 bg-gray-100 px-3 py-2 rounded-xl">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none w-full text-sm text-gray-800"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {filteredUsers.map((u) => (
            <div
              key={u.id}
              onClick={() => setSelectedChat(u.id)}
              className={`p-3 rounded-xl cursor-pointer mb-2 transition
                ${
                  selectedChat === u.id
                    ? "bg-blue-100 border border-blue-300"
                    : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                }`}
            >
              <div className="flex gap-3 items-center">
                <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                  <User size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{u.name}</p>
                  <p className="text-xs text-gray-600">{u.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CHAT WINDOW */}
        <div className="lg:col-span-2 bg-white p-4 rounded-2xl h-[70vh] flex flex-col shadow-lg border border-gray-200">

          {!selectedChat ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
              <MessageCircle size={40} className="mb-2" />
              <p>Select a chat to start messaging</p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-auto space-y-3 p-2">
                {(messages[selectedChat] || []).map((msg, i) => (
                  <div
                    key={i}
                    className={`max-w-md p-3 rounded-xl text-sm
                      ${
                        msg.sender === "user"
                          ? "ml-auto bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                  >
                    <p>{msg.message}</p>
                    <p className="text-[10px] mt-1 opacity-70">
                      {msg.time}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2 bg-gray-100 p-2 rounded-xl">
                <input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type message..."
                  className="bg-transparent outline-none flex-1 text-sm text-gray-800"
                />
                <button
                  onClick={sendMessage}
                  className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
                >
                  <Send size={18} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserCommunication;
