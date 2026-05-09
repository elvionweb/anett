import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [clicked, setClicked] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    setIsTouch(touch);
    if (touch) return;
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const down = () => { setClicked(true); setTimeout(() => setClicked(false), 160); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
    };
  }, []);

  if (isTouch) return null;
  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] text-lg"
      animate={{ x: pos.x - 10, y: pos.y - 10, scale: clicked ? 1.35 : 1 }}
      transition={{ type: "spring", stiffness: 450, damping: 32 }}
    >❤️</motion.div>
  );
}