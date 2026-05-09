import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { SITE_CONFIG } from "../config";

export default function HiddenLetter() {
  const [isOpen, setOpen] = useState(false);
  const petals = useMemo(() => Array.from({ length: 10 }, (_, i) => ({ id: i, left: `${Math.random() * 100}%`, delay: `${Math.random() * 3}s`, duration: `${5 + Math.random() * 6}s` })), []);
  return (
    <section className="relative overflow-hidden bg-romantic-deeper px-4 py-24 text-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div key="closed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <p className="italic text-gold">I hid something here for you…</p>
            <motion.button whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => setOpen(true)} className="mt-5 rounded-full bg-gradient-to-r from-rosegold to-coral px-10 py-4 text-lg" style={{ animation: "glowPulse 2s infinite" }}>Click if you really love me… 💋</motion.button>
          </motion.div>
        ) : (
          <motion.div key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto max-w-2xl">
            {petals.map((p) => <span key={p.id} className="petal absolute top-0 text-blush" style={{ left: p.left, ["--delay"]: p.delay, ["--duration"]: p.duration }}>🌹</span>)}
            <div className="mx-auto mt-4 w-72">
              <motion.div initial={{ rotateX: 0 }} animate={{ rotateX: 45 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="h-20 rounded-t-xl bg-rosegold [transform-origin:top]" />
              <div className="-mt-1 rounded-b-xl bg-[#b65a54] p-6" />
            </div>
            <motion.article initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="mx-auto -mt-10 max-w-[560px] rounded-xl border-2 border-gold bg-cream p-5 md:p-10 text-left">
              <h3 className="font-cursive text-3xl md:text-5xl text-[#2D2D2D]">My dearest Anett,</h3>
              <p className="mt-5 whitespace-pre-line font-cursive text-xl md:text-3xl leading-[1.9] text-[#2D2D2D]">{SITE_CONFIG.hiddenLetter}</p>
              <p className="mt-6 font-cursive text-4xl italic text-gold">Forever yours.</p>
              <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#8B1A2A] text-2xl">❤</div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}