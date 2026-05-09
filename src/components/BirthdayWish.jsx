import { motion } from "framer-motion";
import { SITE_CONFIG } from "../config";

export default function BirthdayWish() {
  return (
    <section className="px-4 py-20 md:px-10">
      <h2 className="text-center font-playfair text-4xl text-gold md:text-5xl">My Birthday Wish For You, Anett 🎂</h2>
      <motion.article whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} className="relative mx-auto mt-10 max-w-[680px] border-2 border-gold bg-cream p-6 md:p-12 text-[#2D2D2D] shadow-[inset_0_0_30px_rgba(212,175,55,0.15)]" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.02) 0px, rgba(0,0,0,0.02) 1px, transparent 1px, transparent 4px)" }}>
        <svg className="absolute left-3 top-3 h-8 w-8 text-gold" viewBox="0 0 24 24" fill="none"><path d="M2 10V2h8M14 2h8v8M22 14v8h-8M10 22H2v-8" stroke="currentColor" strokeWidth="2"/></svg>
        <motion.div variants={{ show: { transition: { staggerChildren: 0.3 } } }} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {SITE_CONFIG.birthdayWish.map((p, i) => <motion.p key={i} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="mb-4 text-lg">{p}</motion.p>)}
        </motion.div>
        <p className="mt-6 font-cursive text-5xl text-gold">With all my love ❤️</p>
        <div className="mx-auto mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#8B1A2A] text-2xl text-cream">❤</div>
      </motion.article>
    </section>
  );
}