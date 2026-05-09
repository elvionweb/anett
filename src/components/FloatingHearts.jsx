import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function FloatingHearts({ global = false }) {
  const hearts = useMemo(
    () => Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 10 + Math.random() * 14,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 8,
      opacity: 0.2 + Math.random() * 0.5,
      color: Math.random() > 0.5 ? "#F4A7B9" : "#C9706A",
    })),
    []
  );

  return (
    <div className={`${global ? "fixed inset-0 z-0" : "absolute inset-0 z-[2]"} pointer-events-none overflow-hidden`}>
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="absolute bottom-[-10%]"
          style={{ left: heart.left, fontSize: `${heart.size}px`, color: heart.color, opacity: heart.opacity, animation: `floatHeart ${heart.duration}s linear ${heart.delay}s infinite`, ["--heart-opacity"]: heart.opacity }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}