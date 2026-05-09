import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config";

export default function Timeline({ id }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <motion.section id={id} className="relative px-4 py-20 md:px-10" initial={{ opacity: 0, y: isMobile ? 10 : 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: isMobile ? 0.5 : 0.65, ease: [0.22, 1, 0.36, 1] }} viewport={{ once: true, amount: 0.12 }}>
      <h2 className="text-center font-playfair text-4xl text-gold md:text-5xl">Our Story</h2>
      <p className="mt-2 text-center italic text-offwhite/80">Every chapter with you is my favourite.</p>
      <div className="relative mx-auto mt-12 max-w-5xl">
        <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-rosegold via-coral to-rosegold md:block" />
        {SITE_CONFIG.timelineEntries.map((e, i) => (
          <motion.div key={e.title} whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: isMobile ? 24 : i % 2 === 0 ? -60 : 60 }} transition={{ duration: isMobile ? 0.5 : 0.65, delay: i * (isMobile ? 0.04 : 0.06), ease: [0.22, 1, 0.36, 1] }} viewport={{ once: true, amount: 0.25 }} className="relative mb-10 flex w-full flex-col items-center justify-end md:flex-row md:justify-center">
            <div className="relative z-10 mb-8 md:absolute md:left-1/2 md:top-6 md:mb-0 md:-translate-x-1/2">
              <img src={e.photo} alt={e.title} className="h-40 w-40 rounded-full border-[3px] border-rosegold object-cover shadow-md" />
              <span className="absolute -bottom-2 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-rosegold shadow-[0_0_14px_rgba(201,112,106,0.8)] md:block" />
            </div>
            <div className={`w-full md:w-1/2 ${i % 2 === 0 ? "md:pr-24 lg:pr-32 md:mr-auto" : "md:pl-24 lg:pl-32 md:ml-auto"}`}>
              <motion.div whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(201,112,106,0.18)" }} transition={{ duration: 0.25 }} className="rounded-2xl border border-rosegold bg-romantic-card/90 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{e.date}</p>
                <h3 className="mt-1 font-playfair text-2xl text-white">{e.title}</h3>
                <p className="mt-2 text-offwhite/70">{e.caption}</p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}