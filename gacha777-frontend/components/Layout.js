import React, { useEffect, useRef } from "react";
import Link from "next/link";

export default function Layout({ children }) {
  const cursorRef = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      // smooth following
      current.current.x += (target.current.x - current.current.x) * 0.15;
      current.current.y += (target.current.y - current.current.y) * 0.15;

      const el = cursorRef.current;
      if (el) {
        // ✅ Adjusted offset → slightly behind & below the cursor
        el.style.left = `${current.current.x + 30}px`;
        el.style.top = `${current.current.y + 23}px`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center text-gray-100 relative overflow-x-hidden overflow-y-auto"
      style={{
        cursor: "none",
        backgroundImage:
          "linear-gradient(rgba(64,5,5,0.7), rgba(138,14,14,0.8)), url('/bg-main.jpg')",
      }}
    >
      {/* ✨ Floating, Fading '777' Cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed text-[#ffce4d] font-extrabold text-lg select-none drop-shadow-[0_0_6px_rgba(255,200,0,0.8)] animate-pulse777 z-[9999]"
        style={{
          transform: "translate(-50%, -50%)",
          mixBlendMode: "screen",
        }}
      >
        777
      </div>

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

        <Link
          href="/user"
          className="text-lg text-white font-medium hover:text-[#ffce4d] transition cursor-pointer"
        >
          user@example.com
        </Link>
      </header>

      {/* 📄 Main Page Content */}
      <main className="pt-24 pb-24 relative z-10">{children}</main>

      {/* 🌟 Fade & Glow Animation */}
      <style jsx global>{`
        @keyframes pulse777 {
          0% {
            opacity: 0.9;
            transform: translate(-50%, -50%) scale(1);
            filter: drop-shadow(0 0 6px rgba(255, 200, 0, 0.8));
          }
          50% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(0.95);
            filter: drop-shadow(0 0 12px rgba(255, 220, 80, 0.9));
          }
          100% {
            opacity: 0.9;
            transform: translate(-50%, -50%) scale(1);
            filter: drop-shadow(0 0 6px rgba(255, 200, 0, 0.8));
          }
        }
        .animate-pulse777 {
          animation: pulse777 1.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
