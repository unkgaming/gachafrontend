// pages/index.js
import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Layout from "@/components/Layout";

export default function LoginPage() {
  const router = useRouter();

  return (
    
      <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#400505] via-[#600707] to-[#8a0e0e] text-white">
        <h1 className="text-4xl font-bold text-[#ffce4d] mb-6">GACHA777</h1>

        <div className="bg-[#300505]/70 p-8 rounded-2xl shadow-[0_0_40px_rgba(255,200,0,0.3)] w-96">
          {/* Email input */}
          <input
            id="email"
            type="text"
            placeholder="Email"
            className="w-full mb-4 px-4 py-2 rounded-lg bg-[#200303] border border-[#ffce4d]/40 focus:outline-none focus:ring-2 focus:ring-[#ffce4d]"
          />

          {/* Password input */}
          <input
            id="password"
            type="password"
            placeholder="Password"
            className="w-full mb-4 px-4 py-2 rounded-lg bg-[#200303] border border-[#ffce4d]/40 focus:outline-none focus:ring-2 focus:ring-[#ffce4d]"
          />

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/home")}
              className="flex-1 py-2 bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold rounded-full shadow-[0_0_25px_rgba(255,200,0,0.5)] hover:scale-105 transition-all"
            >
              Login
            </button>

            <button
              onClick={() => router.push("/home")}
              className="px-4 py-2 rounded-full border border-[#ffce4d]/30 hover:bg-[#ffce4d]/10 transition"
            >
              Admin
            </button>
          </div>

          {/* Links (✅ fixed syntax, no <a> tag inside) */}
          <div className="text-center mt-4 text-sm">
            <Link
              href="/register"
              className="text-[#ffce4d] hover:underline"
            >
              Register
            </Link>
            <span className="mx-2">|</span>
            <Link
              href="/forgot-password"
              className="text-[#ffce4d] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </div>
      </div>
    
  );
}
