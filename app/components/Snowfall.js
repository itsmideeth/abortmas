"use client";
import { useEffect, useState } from "react";

export default function Snowfall() {
  const [flakes, setFlakes] = useState(null);

  useEffect(() => {
    // Generate flakes ONLY on the client after hydration
    const arr = [];
    for (let i = 0; i < 70; i++) {
      arr.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        size: 4 + Math.random() * 4,
        duration: 8 + Math.random() * 5,
      });
    }
    // schedule update asynchronously to avoid cascading renders
    const rafId = requestAnimationFrame(() => setFlakes(arr));
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Before flakes exist → render nothing (prevents accessing undefined)
  if (!flakes) return null;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="absolute bg-white rounded-full opacity-70 animate-fall"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
