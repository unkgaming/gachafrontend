// components/ArticleTemplate.js
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useRouter } from "next/router";


export default function ArticleTemplate({
  title = "Untitled",
  author = "Unknown",
  date = "",
  image = "/public/book-cover.png",
  summary = "",
  content = "",
}) {
  const [trail, setTrail] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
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

  const goBack = () => {
    if (typeof window !== "undefined" && window.history) window.history.back();
  };

  const handleNextArticle = () => {
    const path = router.asPath;
    const match = path.match(/(\d+)/);
    if (!match) return;
    const currentNum = parseInt(match[0]);
    if (currentNum < 8) {
      setTransitioning(true);
      setTimeout(() => {
        router.push(`/articles/${currentNum + 1}`);
        setTimeout(() => setTransitioning(false), 600);
      }, 600);
    }
  };

  const preview = typeof content === "string" ? content.slice(0, 200) : "";
  const fullContent = typeof content === "string" ? content : String(content || "");

  return (
    <>
      {/* Transition overlay */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100]"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="text-6xl font-extrabold text-[#ffce4d] drop-shadow-[0_0_20px_rgba(255,200,0,0.8)] animate-pulse"
            >
              GACHA777
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Container */}
      <motion.div
  ref={containerRef}
  onMouseMove={handleMouseMove}
  style={{ cursor: "url('/user-tail.png'), auto" }}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeInOut" }}
  className="min-h-screen w-full bg-gradient-to-b from-[#400505] via-[#600707] to-[#8a0e0e] text-gray-100 flex flex-col items-center relative overflow-y-auto z-10"
>


        {/* Cursor Trail */}
        {trail.map((p, i) => (
          <div
            key={p.id}
            className="pointer-events-none absolute w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(255,200,80,0.6)_0%,transparent_70%)] blur-2xl transition-all duration-300 ease-out"
            style={{
              left: p.x - 6,
              top: p.y - 6,
              opacity: (i + 1) / trail.length,
              transform: `scale(${(i + 1) / trail.length})`,
            }}
          />
        ))}

        {/* Header */}
        <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-[#300505]/80 backdrop-blur-md border-b border-[#ffce4d]/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-[80]">
          <div className="flex items-center gap-3">
            <img
              src="/public/gacha-logo.png"
              alt="Logo"
              className="w-12 h-12 drop-shadow-[0_0_12px_rgba(255,200,0,0.6)]"
            />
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

        {/* Article Section */}
        <div className="h-full w-full flex flex-col justify-center items-center bg-[#300505]/70 border border-[#ffce4d]/30 rounded-3xl shadow-[0_0_40px_rgba(255,200,0,0.4)] p-8 md:p-16 mt-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 w-full">
            <div
              className="w-1/3 h-80 rounded-2xl bg-cover bg-center border-4 border-[#ffce4d] shadow-[0_0_25px_rgba(255,200,0,0.5)]"
              style={{ backgroundImage: `url(${image})` }}
            />
            <div className="flex flex-col justify-center text-center md:text-left w-2/3">
              <h1 className="text-5xl font-extrabold text-[#ffce4d] mb-4">
                {title}
              </h1>
              <p className="text-2xl text-gray-300 mb-2">By: {author}</p>
              <p className="text-lg text-[#ffb700] mb-2">Date: {date}</p>
              <p className="text-lg text-[#ffce4d] mb-6">Tags:</p>
              <p className="text-gray-200 leading-relaxed text-xl max-w-3xl">
                {summary}
              </p>
            </div>
          </div>

          {/* Like / Dislike */}
          <div className="flex justify-center gap-10 mt-8">
            <button onClick={() => setLikes((s) => s + 1)} className="btn flex items-center gap-3">
              <ThumbsUp size={24} /> {likes}
            </button>
            <button onClick={() => setDislikes((s) => s + 1)} className="btn flex items-center gap-3">
              <ThumbsDown size={24} /> {dislikes}
            </button>
          </div>

          {/* Read Section */}
       
  {/* Read Article Section */}
<div className="bg-[#200303]/60 rounded-2xl p-8 border border-[#ffce4d]/20 shadow-inner w-full mt-10 relative overflow-hidden">
  <AnimatePresence mode="wait" initial={false}>
    {!expanded ? (
      /* Collapsed (preview) state */
      <motion.div
        key="collapsed"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="text-center"
      >
        <p className="text-gray-300 text-lg mb-6">{preview}...</p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05, y: -3 }}
          onClick={() => setExpanded(true)}
          className="px-12 py-4 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black text-xl font-semibold shadow-[0_0_20px_rgba(255,200,0,0.6)] transition-transform"
        >
          Read Article
        </motion.button>
      </motion.div>
    ) : (
      /* Expanded (full article) state */
      <motion.div
        key="expanded"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="text-left w-full"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-200 text-lg leading-relaxed whitespace-pre-line mb-8">
            {fullContent}
          </p>
          <div className="flex justify-center">
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05, y: -3 }}
              onClick={() => {
                setTimeout(() => setExpanded(false), 150);
              }}
              className="px-12 py-4 rounded-full bg-gradient-to-r from-[#ffce4d] to-[#ff8c00] text-black text-xl font-semibold shadow-[0_0_20px_rgba(255,200,0,0.6)] transition-transform"
            >
              Hide Article
            </motion.button>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</div>



        </div>

        {/* Fixed Bottom Buttons */}
        <div className="fixed bottom-6 left-0 right-0 flex justify-between px-16 z-[60]">
          <button onClick={goBack} className="btn">
            Go Back
          </button>
          {(() => {
            const path = router.asPath;
            const match = path.match(/(\d+)/);
            const currentNum = match ? parseInt(match[0]) : 0;
            if (currentNum < 8) {
              return (
                <button onClick={handleNextArticle} className="btn">
                  Next Article
                </button>
              );
            }
          })()}
        </div>

        <footer className="mt-8 text-xs text-gray-400 text-center">
          © 2025 GACHA777 — Article Template
        </footer>
      </motion.div>
    </>
  );
}
