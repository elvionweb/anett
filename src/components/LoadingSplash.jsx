import { motion } from "framer-motion";
import { useEffect } from "react";
import { SITE_CONFIG } from "../config";

export default function LoadingSplash({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-romantic-dark"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
    >
      <motion.h1
        className="font-playfair text-6xl md:text-8xl text-gold romantic-glow"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1 }}
      >
        {SITE_CONFIG.herName}
      </motion.h1>
    </motion.div>
  );
}