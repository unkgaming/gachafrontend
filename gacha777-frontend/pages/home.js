// pages/home.js
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const dashboardData = [
  { name: "A1", completion: 82, time: 3.2, sentiment: 91 },
  { name: "A2", completion: 76, time: 2.9, sentiment: 88 },
  { name: "A3", completion: 90, time: 4.1, sentiment: 95 },
  { name: "A4", completion: 84, time: 3.5, sentiment: 89 },
  { name: "A5", completion: 88, time: 3.9, sentiment: 92 },
];

export default function HomePage() {
  const [trail, setTrail] = useState([]);
  const [openMenu, setOpenMenu] = useState(false);
  const trailRef = useRef([]);
  const containerRef = useRef(null);
  const router = useRouter();

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newTrail = [...trailRef.current, { x, y, id: Date.now() }];
    trailRef.current = newTrail.slice(-10);
    setTrail([...trailRef.current]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      trailRef.current = trailRef.current.slice(1);
      setTrail([...trailRef.current]);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-gradient-to-b from-[#400505] via-[#600707] to-[#8a0e0e] text-gray-100 relative overflow-x-hidden overflow-y-auto"
      style={{ cursor: "url('/user-tail.png'), auto" }}
    >
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-[#300505]/80 backdrop-blur-md border-b border-[#ffce4d]/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-[80]">
        <div className="flex items-center gap-3">
          <img src="/gacha-logo.png" alt="Logo" className="w-12 h-12" />
          <h1 className="text-2xl font-extrabold text-[#ffce4d] tracking-wide">
            GACHA777
          </h1>
        </div>

        {/* User Dropdown */}
        <div className="relative select-none">
          <div
            onClick={() => setOpenMenu((prev) => !prev)}
            className="text-white font-medium text-lg hover:text-[#ffce4d] transition cursor-pointer"
          >
            user@example.com
          </div>

          {openMenu && (
            <div className="absolute right-0 mt-3 w-44 bg-[#300505]/95 border border-[#ffce4d]/30 rounded-lg shadow-[0_0_25px_rgba(255,200,0,0.3)] backdrop-blur-md overflow-hidden z-[999]">
              <button
                onClick={() => router.push("/user")}
                className="block w-full text-left px-4 py-2 text-gray-200 hover:bg-[#ffce4d]/20 transition"
              >
                Profile
              </button>
              <button
                onClick={() => alert("Logout feature coming soon")}
                className="block w-full text-left px-4 py-2 text-gray-200 hover:bg-[#ffce4d]/20 transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      

      {/* Main Page */}
      <main className="pt-24 px-10 space-y-20 relative z-[10]">
        {/* --- Top Images --- */}
        <section className="flex justify-center items-center gap-10 py-8">
          <div className="w-64 h-64 rounded-2xl bg-[url('/pic1.png')] bg-cover bg-center shadow-md"></div>
          <div className="w-72 h-72 rounded-2xl bg-[url('/pic2.png')] bg-cover bg-center shadow-lg"></div>
          <div className="w-64 h-64 rounded-2xl bg-[url('/pic3.png')] bg-cover bg-center shadow-md"></div>
        </section>

        {/* Credit Button (✅ Fixed Link) */}
        <div className="flex justify-center mb-12">
          <Link
            href="/credit"
            className="relative inline-block rounded-full border-2 border-[#ffce4d]/80 shadow-[0_0_25px_rgba(255,200,0,0.5)] hover:shadow-[0_0_40px_rgba(255,255,150,0.8)] transition-all"
          >
            <span className="block px-10 py-3 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold hover:scale-105 transition-transform">
              Credit
            </span>
          </Link>
        </div>

        {/* --- Article List (✅ Fixed Link) --- */}
        <section>
          <h2 className="text-2xl font-bold text-[#ffce4d] mb-6 text-center">
            Article List
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <Link
                key={i}
                href={`/articles/${i + 1}`}
                className="block bg-[#300505]/60 border border-[#ffce4d]/20 rounded-2xl overflow-hidden shadow hover:shadow-lg transition transform hover:scale-105"
              >
                <div className="h-40 bg-[url('/article-placeholder.png')] bg-cover bg-center"></div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white">
                    Article Title {i + 1}
                  </h3>
                  <p className="text-sm text-gray-300">Date: 2025-10-07</p>
                  <p className="text-sm text-[#ffce4d]">By: Author {i + 1}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Dashboard Section */}
        {/* (same as before — no <Link> inside, safe) */}
        {/* ... rest of your dashboard/report code ... */}

        {/* --- Gacha Button --- */}
        <div className="flex justify-center pb-16">
          <button className="px-12 py-4 rounded-full bg-gradient-to-r from-[#ff2d2d] to-[#b51212] text-white text-xl font-extrabold shadow-[0_0_25px_rgba(255,0,0,0.6)] hover:scale-105 transition-all">
            GACHA777
          </button>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-gray-400 z-[10]">
        © 2025 GACHA777 — Home
      </footer>
    </div>
  );
}
