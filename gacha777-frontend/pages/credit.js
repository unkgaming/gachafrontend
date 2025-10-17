// pages/credit.js
import React, { useState, useRef, useEffect } from "react";

export default function CreditPage() {
  const team = [
    {
      name: "Alice Tan",
      role: "Frontend Developer",
      description: "Creates elegant and responsive UI components.",
      image: "/alice.png",
    },
    {
      name: "Brian Lee",
      role: "Backend Engineer",
      description: "Handles server-side logic and APIs.",
      image: "/brian.png",
    },
    {
      name: "Cynthia Wong",
      role: "UI/UX Designer",
      description: "Designs visual aspects and user flow.",
      image: "/cynthia.png",
    },
  ];

  // 🎨 Cursor Trail State
  const [trail, setTrail] = useState([]);
  const trailRef = useRef([]);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top + scrollY - 96; // header offset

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
      className="min-h-screen bg-cover bg-center text-gray-100 relative overflow-x-hidden overflow-y-auto"
      style={{
        cursor: "url('/user-tail.png'), auto",
        backgroundImage:
          "linear-gradient(rgba(64,5,5,0.7), rgba(138,14,14,0.8)), url('/bg-main.jpg')",
      }}
    >
      

      {/* 🏷️ Header */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-[#300505]/80 backdrop-blur-md border-b border-[#ffce4d]/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-50">
        <div className="flex items-center gap-3">
          <img
            src="/gacha-logo.png"
            alt="Logo"
            className="w-12 h-12 drop-shadow-[0_0_12px_rgba(255,200,0,0.6)]"
          />
          <h1 className="text-2xl font-extrabold text-[#ffce4d] tracking-wide">
            GACHA777
          </h1>
        </div>
        <div className="text-lg text-white font-medium hover:text-[#ffce4d] transition cursor-pointer">
          user@example.com
        </div>
      </header>

      {/* 🔙 Go Back Button */}
      <button
        onClick={() => window.history.back()}
        className="fixed bottom-6 left-6 z-[100] px-10 py-3 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold shadow-[0_0_25px_rgba(255,200,0,0.4)] hover:scale-110 transition-transform"
      >
        Go Back
      </button>

      {/* 🧱 Content */}
      <main className="pt-28 pb-24 px-10">
        <h1 className="text-4xl font-extrabold text-[#ffce4d] mb-10 text-center">
          Project Credits
        </h1>

        <div className="flex flex-col gap-12 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <section
              key={index}
              className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-3xl bg-[#300505]/70 border border-[#ffce4d]/30 shadow-[0_0_25px_rgba(255,200,0,0.3)]"
            >
              <div
                className="w-60 h-60 bg-cover bg-center rounded-2xl border-4 border-[#ffce4d] shadow-[0_0_20px_rgba(255,200,0,0.5)]"
                style={{ backgroundImage: `url(${member.image})` }}
              />
              <div className="text-center md:text-left">
                <h2 className="text-3xl text-[#ffce4d] font-bold mb-1">
                  {member.name}
                </h2>
                <h3 className="text-xl text-[#ffb700] mb-3">
                  {member.role}
                </h3>
                <p className="text-gray-200 max-w-md">{member.description}</p>
              </div>
            </section>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-gray-400">
          © 2025 GACHA777 — Credits
        </footer>
      </main>
    </div>
  );
}
