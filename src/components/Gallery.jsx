import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { SITE_CONFIG } from "../config";

export default function Gallery({ id }) {
  const photos = SITE_CONFIG.gallery || [];
  const [active, setActive] = useState(null);

  const closeModal = () => setActive(null);
  const showPrev = () => setActive((prev) => (prev - 1 + photos.length) % photos.length);
  const showNext = () => setActive((prev) => (prev + 1) % photos.length);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (active === null) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, photos.length]);

  useEffect(() => {
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);
  return (
    <motion.section id={id} className="px-4 py-10 md:px-10" whileInView={{ opacity: 1 }} initial={{ opacity: 0 }} viewport={{ once: true }}>
      <h2 className="text-center font-playfair text-4xl text-gold md:text-5xl">Us, Always 📸</h2>
      <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">{photos.map((p, i) => (
        <motion.article key={p.src} whileHover={{ scale: 1.05, y: -4 }} className={`mb-6 break-inside-avoid rounded-sm bg-[#FEFEFE] p-3 pb-10 shadow-2xl ${i % 3 === 0 ? "rotate-1" : i % 3 === 1 ? "-rotate-2" : "rotate-2"}`} onClick={() => setActive(i)}>
          <img src={p.src} loading="lazy" alt={p.caption} className="w-full rounded object-cover" />
          <motion.p whileHover={{ y: -3 }} className="pt-3 text-center font-cursive text-xl text-[#2D2D2D]">{p.caption}</motion.p>
        </motion.article>
      ))}</div>
      <AnimatePresence>{active !== null && (
        <motion.div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal}>
          <button className="absolute right-4 top-4 rounded-full border border-offwhite/30 px-3 py-1 text-lg text-offwhite/90 transition hover:border-offwhite" onClick={(e) => { e.stopPropagation(); closeModal(); }}>✕</button>
          <button className="absolute left-4 rounded-full border border-offwhite/30 px-3 py-1 text-3xl text-offwhite/90 transition hover:border-offwhite" onClick={(e) => { e.stopPropagation(); showPrev(); }}>‹</button>
          <motion.div layout className="text-center" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait">
              <motion.div key={photos[active].src} initial={{ opacity: 0, scale: 0.8, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -14 }} transition={{ duration: 0.3 }}>
                <img src={photos[active].src} alt={photos[active].caption} className="max-h-[90vh] max-w-[90vw] rounded-md shadow-[0_15px_60px_rgba(0,0,0,0.5)]" />
                <p className="mt-3 font-cursive text-3xl text-offwhite">{photos[active].caption}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <button className="absolute right-4 rounded-full border border-offwhite/30 px-3 py-1 text-3xl text-offwhite/90 transition hover:border-offwhite" onClick={(e) => { e.stopPropagation(); showNext(); }}>›</button>
        </motion.div>
      )}</AnimatePresence>
    </motion.section>
  );
}