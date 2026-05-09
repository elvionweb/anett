import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config";

const links = [
  { id: "home", label: "Home" },
  { id: "our-story", label: "Our Story" },
  { id: "gallery", label: "Gallery" },
  { id: "my-love", label: "My Love" },
  { id: "surprise", label: "Surprise" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      setVisible(now < last || now < 80);
      last = now;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <motion.nav className="fixed top-0 left-0 right-0 z-50 border-b border-rosegold/20 bg-[#1A0A0Fd9] backdrop-blur-md" animate={{ y: visible ? 0 : -100 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <div className="font-playfair text-lg md:text-2xl text-gold romantic-glow">Happy Birthday, {SITE_CONFIG.herName} 🎂</div>
        <div className="hidden gap-6 md:flex">{links.map((l) => <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} key={l.id} onClick={() => go(l.id)} className="text-offwhite/90 hover:text-gold">{l.label}</motion.button>)}</div>
        <motion.button whileTap={{ scale: 0.92 }} className="md:hidden text-2xl" onClick={() => setOpen((v) => !v)}>☰</motion.button>
      </div>
      {open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="md:hidden border-t border-rosegold/20 bg-romantic-dark/95 p-4">{links.map((l) => <button key={l.id} onClick={() => { go(l.id); setOpen(false); }} className="block w-full py-2 text-left transition hover:text-gold">{l.label}</button>)}</motion.div>}
    </motion.nav>
  );
}