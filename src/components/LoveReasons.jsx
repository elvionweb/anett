import { motion } from "framer-motion";
import { useState } from "react";
import { SITE_CONFIG } from "../config";

function Card({ reason, index }) {
  const [isFlipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((v) => !v);
  return (
    <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ delay: index * 0.08 }} viewport={{ once: true }} className="perspective-1000 h-[200px] md:h-[220px]" onClick={toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }} tabIndex={0} role="button" aria-label={`Toggle love reason ${index + 1}`}>
      <motion.div
        className="relative h-full w-full preserve-3d will-change-transform"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 18, mass: 0.8 }}
      >
        <div className="absolute inset-0 flex backface-hidden flex-col items-center justify-center rounded-2xl border border-rosegold bg-romantic-dark shadow-[0_0_18px_rgba(201,112,106,0.35)]">
          <p className="font-playfair text-5xl text-gold">{String(index + 1).padStart(2, "0")}</p><span className="mt-3 text-2xl">💗</span>
        </div>
        <div className="absolute inset-0 flex backface-hidden [transform:rotateY(180deg)] items-center justify-center rounded-2xl bg-cream p-6 text-center font-playfair text-2xl italic text-[#2D2D2D]">{reason}</div>
      </motion.div>
    </motion.div>
  );
}

export default function LoveReasons({ id }) {
  return (
    <section id={id} className="px-4 py-10 md:px-10">
      <h2 className="text-center font-playfair text-4xl italic text-gold md:text-5xl">Why I love you, Anett</h2>
      <p className="mt-2 text-center text-offwhite/80">Click each card to reveal…</p>
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{SITE_CONFIG.loveReasons.map((r, i) => <Card key={r} reason={r} index={i} />)}</div>
    </section>
  );
}