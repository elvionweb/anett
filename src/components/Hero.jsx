import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import FloatingHearts from "./FloatingHearts";
import { SITE_CONFIG } from "../config";

export default function Hero({ id }) {
  const full = `Happy Birthday, ${SITE_CONFIG.herName} ❤️`;
  const [typed, setTyped] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, isMobile ? 220 : 400]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 80);
    return () => clearInterval(t);
  }, [full]);

  return (
    <section id={id} className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-20 text-center">
      <motion.div style={{ y }} className="absolute inset-0 bg-cover bg-center" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
        <img src="/photos/ank.jpeg" alt="Anett" className="h-full w-full object-cover md:object-[center_20%]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A0A0Fb3] to-transparent" />
      <FloatingHearts />
      <div className="relative z-10 max-w-3xl">
        <h1 className="font-playfair text-5xl md:text-7xl text-gold romantic-glow">{typed}<span className="animate-pulse">|</span></h1>
        {typed.length === full.length && <>
          <motion.p initial={{ opacity: 0, y: isMobile ? 6 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: isMobile ? 0.48 : 0.6, ease: [0.22, 1, 0.36, 1] }} className="mt-6 text-xl italic text-offwhite md:text-2xl">{SITE_CONFIG.heroSubheading}</motion.p>
          <motion.p initial={{ opacity: 0, y: isMobile ? 8 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: isMobile ? 0.86 : 1, duration: isMobile ? 0.52 : 0.7, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-6 max-w-[600px] text-offwhite/80">{SITE_CONFIG.heroMessage}</motion.p>
        </>}
      </div>
      <motion.button whileHover={{ scale: 1.08, y: -2 }} whileTap={{ scale: 0.96 }} transition={{ duration: 0.2 }} onClick={() => document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" })} className="absolute bottom-8 z-10 text-3xl text-gold" style={{ animation: "bounce 1.5s infinite" }}>⌄</motion.button>
    </section>
  );
}