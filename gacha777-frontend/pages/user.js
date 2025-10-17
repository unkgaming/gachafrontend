// pages/user.js
import React, { useState } from "react";
import Layout from "@/components/Layout";

export default function UserPage() {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "user@example.com",
    tel: "+66 1234 5678",
    description: "This is a short description about the user.",
    picture: "/user-placeholder.png",
  });

  const [history, setHistory] = useState([
    { id: 1, title: "Article 1", image: "/article-placeholder.png" },
    { id: 2, title: "Article 2", image: "/article-placeholder.png" },
  ]);

  const changePicture = () => alert("Change picture (backend pending)");
  const deleteHistoryItem = (id) =>
    setHistory((s) => s.filter((h) => h.id !== id));

  return (
    
      <div
        className="min-h-screen bg-gradient-to-b from-[#400505] via-[#600707] to-[#8a0e0e] text-gray-100 p-8"
        style={{ cursor: "url('/user-tail.png'), auto" }}
      >
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <img src="/gacha-logo.png" alt="logo" className="w-12 h-12" />
            <h1 className="text-2xl font-bold text-[#ffce4d]">GACHA777</h1>
          </div>
          <div>{user.email}</div>
        </header>

        <div className="max-w-4xl mx-auto bg-[#300505]/70 p-8 rounded-3xl">
          {/* User Info */}
          <div className="flex gap-8 items-center">
            <img
              src={user.picture}
              alt="user"
              className="w-32 h-32 rounded-full border-4 border-[#ffce4d]"
            />
            <div className="flex-1">
              <h2 className="text-2xl text-[#ffce4d] font-bold">
                {user.name}
              </h2>
              <p className="text-gray-300">Email: {user.email}</p>
              <p className="text-gray-300">Telephone: {user.tel}</p>
              <div className="mt-4 flex gap-4">
                <button
                  onClick={changePicture}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold hover:scale-105 transition-transform"
                >
                  Change Picture
                </button>
                <button
                  onClick={() => alert("Change password (backend pending)")}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold hover:scale-105 transition-transform"
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-8">
            <h3 className="text-lg text-[#ffce4d] mb-2">Description</h3>
            <textarea
              value={user.description}
              onChange={(e) =>
                setUser({ ...user, description: e.target.value })
              }
              className="w-full h-28 p-3 bg-[#200303] border border-[#ffce4d]/30 rounded-xl text-white"
            />
          </div>

          {/* User History */}
          <div className="mt-8">
            <h3 className="text-lg text-[#ffce4d] mb-4">History</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {history.map((h) => (
                <div
                  key={h.id}
                  className="bg-[#200303]/80 p-3 rounded-lg flex items-center gap-4 border border-[#ffce4d]/20"
                >
                  <img
                    src={h.image}
                    alt={h.title}
                    className="w-20 h-14 object-cover rounded"
                  />
                  <div className="flex-1 text-white">{h.title}</div>
                  <button
                    onClick={() => deleteHistoryItem(h.id)}
                    className="px-3 py-1 bg-red-600 rounded text-black font-semibold hover:scale-105 transition-transform"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Go Back */}
          <div className="mt-6">
            <button
              onClick={() => window.history.back()}
              className="px-10 py-3 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold hover:scale-105 transition-transform"
            >
              Go Back
            </button>
          </div>
        </div>

        <footer className="mt-8 text-sm text-gray-400 text-center">
          © 2025 GACHA777 — User
        </footer>
      </div>
    
  );
}
