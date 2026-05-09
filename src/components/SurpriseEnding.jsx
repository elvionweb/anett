import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { SITE_CONFIG } from "../config";

export default function SurpriseEnding({ id }) {
  const [showBtn, setShowBtn] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const canvasRef = useRef(null);
  useEffect(() => { const t = setTimeout(() => setShowBtn(true), 2000); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const hearts = useMemo(() => Array.from({ length: 30 }, (_, i) => i), []);

  const blast = () => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d"); c.width = window.innerWidth; c.height = window.innerHeight;
    const confetti = Array.from({ length: 120 }, () => ({ x: c.width / 2, y: c.height / 2, vx: (Math.random() - 0.5) * 12, vy: (Math.random() - 0.5) * 12, a: 1, s: 4 + Math.random() * 5, type: Math.floor(Math.random() * 3), color: ["#D4AF37", "#F4A7B9", "#C9706A", "#E8856A"][Math.floor(Math.random() * 4)] }));
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      confetti.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.1; p.a -= 0.01; ctx.globalAlpha = Math.max(p.a, 0); ctx.fillStyle = p.color; if (p.type === 0) { ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill(); } else if (p.type === 1) { ctx.fillRect(p.x, p.y, p.s, p.s); } else { ctx.font = `${p.s * 3}px serif`; ctx.fillText("❤", p.x, p.y); } });
      if (confetti.some((p) => p.a > 0)) requestAnimationFrame(draw);
    };
    draw();
  };

  return (
    <section id={id} className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 text-center">
      <img src="/photos/ank30.jpeg" alt="surprise" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/70" />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-20" />
      <div className="relative z-30">
        <motion.h2 initial={{ opacity: 0, y: isMobile ? 10 : 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: isMobile ? 0.55 : 0.7, ease: [0.22, 1, 0.36, 1] }} className="font-playfair text-4xl text-gold romantic-glow md:text-6xl">Wait I have one more surprise for you, Anett. 🎁</motion.h2>
        {showBtn && !open && <motion.button initial={{ opacity: 0, y: isMobile ? 8 : 12 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ duration: isMobile ? 0.28 : 0.35, ease: [0.22, 1, 0.36, 1] }} onClick={() => { setOpen(true); blast(); window.dispatchEvent(new CustomEvent("play-happy-birthday")); }} className="mt-8 rounded-full bg-gradient-to-r from-rosegold to-coral px-10 py-4 text-xl" style={{ animation: "glowPulse 2s infinite" }}>Open Your Surprise 💝</motion.button>}
        {open && <div className="mt-8">{hearts.map((h) => <motion.span key={h} initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: (h - 15) * (isMobile ? 9 : 14), y: -(isMobile ? 25 : 40) - Math.random() * (isMobile ? 110 : 180), opacity: 0 }} transition={{ duration: isMobile ? 0.9 : 1.2, delay: h * 0.02 }} className="absolute left-1/2 top-[55%]">💖</motion.span>)}<motion.p initial={{ opacity: 0, y: isMobile ? 8 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: isMobile ? 0.45 : 0.55, ease: [0.22, 1, 0.36, 1] }} className="mx-auto max-w-3xl font-playfair text-3xl text-white md:text-5xl">{SITE_CONFIG.surpriseMessage}</motion.p>{SITE_CONFIG.giftLink !== "{GIFT_LINK_HERE}" && <motion.a initial={{ opacity: 0, y: isMobile ? 8 : 12 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} transition={{ duration: isMobile ? 0.25 : 0.35 }} href={SITE_CONFIG.giftLink} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-gold px-8 py-3 text-black">Open Your Gift 🎁</motion.a>}<motion.p initial={{ opacity: 0, y: isMobile ? 6 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: isMobile ? 0.55 : 0.8, duration: isMobile ? 0.45 : 0.55, ease: [0.22, 1, 0.36, 1] }} className="mt-6 font-cursive text-4xl text-gold">Forever yours, with love ❤️</motion.p></div>}
      </div>
    </section>
  );
}