// hooks/useCursorTrail.js
import { useEffect, useState, useRef } from "react";

let sharedTrailRef = [];
let sharedSubscribers = new Set();

export default function useCursorTrail() {
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    // Only add listener once globally
    if (window.__gachaTrailActive) return;
    window.__gachaTrailActive = true;

    const handleMouseMove = (e) => {
  const x = e.clientX;
  const y = e.clientY + window.scrollY; // always absolute to viewport
  sharedTrailRef.push({ x, y, id: Date.now() });
  sharedTrailRef = sharedTrailRef.slice(-10);
  for (const callback of sharedSubscribers) callback([...sharedTrailRef]);
};


    window.addEventListener("mousemove", handleMouseMove);
    console.log("✅ Global cursor trail listener added");

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.__gachaTrailActive = false;
    };
  }, []);

  // subscribe component to updates
  useEffect(() => {
    const update = (newTrail) => setTrail(newTrail);
    sharedSubscribers.add(update);
    return () => sharedSubscribers.delete(update);
  }, []);

  return trail;
}
