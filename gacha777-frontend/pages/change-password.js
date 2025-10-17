// pages/change-password.js
import React from 'react';
import { useRouter } from 'next/router';
import Layout from "@/components/Layout"; 
export default function ChangePassword() {
  const router = useRouter();
  return (
    
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#400505] via-[#600707] to-[#8a0e0e] text-white">
      <h1 className="text-4xl font-bold text-[#ffce4d] mb-6">Change Password</h1>
      <div className="bg-[#300505]/70 p-8 rounded-2xl shadow-[0_0_40px_rgba(255,200,0,0.3)] w-96">
        <input type="password" placeholder="Old Password" className="w-full mb-4 px-4 py-2 rounded-lg bg-[#200303] border border-[#ffce4d]/40" />
        <input type="password" placeholder="New Password" className="w-full mb-4 px-4 py-2 rounded-lg bg-[#200303] border border-[#ffce4d]/40" />
        <input type="password" placeholder="Confirm New Password" className="w-full mb-4 px-4 py-2 rounded-lg bg-[#200303] border border-[#ffce4d]/40" />
        <button onClick={() => router.push('/home')} className="w-full py-2 bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black font-semibold rounded-full hover:scale-105 transition-all">
          Save Changes
        </button>
      </div>
    </div>
    
  );
}
