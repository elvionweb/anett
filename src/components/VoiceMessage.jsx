import { motion } from "framer-motion";
import { Howl } from "howler";
import { useEffect, useMemo, useRef, useState } from "react";

export default function VoiceMessage() {
  const howlRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (howlRef.current?.playing()) setProgress(howlRef.current.seek() || 0);
    }, 500);
    return () => { clearInterval(interval); howlRef.current?.stop(); howlRef.current?.unload(); };
  }, []);

  const hearts = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);
  const toggle = () => {
    let s = howlRef.current;
    if (!s) {
      s = new Howl({
        src: ["/voice/anett.ogg"],
        html5: true,
        onload: () => setDuration(s.duration()),
        onend: () => setPlaying(false)
      });
      howlRef.current = s;
    }
    if (s.playing()) { s.pause(); setPlaying(false); } else { s.play(); setPlaying(true); }
  };
  const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

  return (
    <motion.section className="px-4 py-20" whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: isMobile ? 16 : 30 }} transition={{ duration: isMobile ? 0.5 : 0.65, ease: [0.22, 1, 0.36, 1] }} viewport={{ once: true, amount: 0.2 }}>
      <h2 className="text-center font-playfair text-4xl text-gold">I recorded something for you… 🎙️</h2>
      <motion.div whileHover={{ y: isMobile ? -1 : -3, boxShadow: isMobile ? "0 12px 30px rgba(201,112,106,0.2)" : "0 18px 44px rgba(201,112,106,0.24)" }} transition={{ duration: isMobile ? 0.18 : 0.25 }} className="mx-auto mt-8 max-w-xl rounded-3xl border border-rosegold bg-romantic-card p-8 text-center shadow-[0_0_30px_rgba(201,112,106,0.2)]">
        <p className="italic text-offwhite/90">Press play… this one's just for you.</p>
        <div className="mt-6 flex justify-center gap-1">{Array.from({ length: 20 }, (_, i) => <span key={i} className={`h-8 w-1 rounded bg-rosegold ${playing ? "wavebar" : "opacity-40"}`} style={{ animationDelay: `${i * 0.06}s` }} />)}</div>
        <div className="relative mt-6 inline-flex">
          <motion.button whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }} onClick={toggle} className="relative z-10 h-16 w-16 rounded-full bg-gradient-to-r from-rosegold to-coral text-2xl" style={{ animation: "glowPulse 2s infinite" }}>{playing ? "⏸" : "▶"}</motion.button>
          {playing && hearts.map((h) => <motion.span key={h} initial={{ opacity: 0.9, x: 0, y: 0 }} animate={{ opacity: 0, x: (h - 4) * 12, y: -30 - h * 6 }} transition={{ duration: 0.7, delay: h * 0.04 }} className="absolute left-1/2 top-1/2">💗</motion.span>)}
        </div>
        <p className="mt-5 text-sm text-offwhite/80">{fmt(progress)} / {fmt(duration)}</p>
      </motion.div>
    </motion.section>
  );
}