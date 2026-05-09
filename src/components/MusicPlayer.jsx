import { AnimatePresence, motion } from "framer-motion";
import { Howl } from "howler";
import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "../config";

export default function MusicPlayer() {
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [toast, setToast] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);
  const soundRef = useRef(null);
  const indexRef = useRef(0);
  const rafRef = useRef(null);
  const isSeekingRef = useRef(false);

  const playlist = [{ title: "Happy Birthday Intro", file: "/music/happy-birthday-254480.mp3" }, ...SITE_CONFIG.playlist];
  const stopProgressLoop = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startProgressLoop = () => {
    stopProgressLoop();
    const loop = () => {
      const s = soundRef.current;
      if (s?.playing() && !isSeekingRef.current) {
        setProgress(Number(s.seek() || 0));
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
  };

  const getOrLoadSound = (i) => {
    if (soundRef.current && indexRef.current === i) {
      return soundRef.current;
    }
    soundRef.current?.stop();
    soundRef.current?.unload();
    
    const s = new Howl({
      src: [playlist[i].file],
      html5: true,
      onload: () => setDuration(s.duration()),
      onend: () => next(true),
      onplayerror: () => { setToast(true); setPlaying(false); },
      onplay: () => setPlaying(true),
      onpause: () => setPlaying(false),
      onstop: () => setPlaying(false),
      onseek: () => setProgress(Number(s.seek() || 0)),
    });
    soundRef.current = s;
    return s;
  };

  const loadTrack = (i, autoplay = false) => {
    if (soundRef.current && indexRef.current !== i) {
      soundRef.current.stop();
      soundRef.current.unload();
      soundRef.current = null;
    }
    setProgress(0);
    setDuration(0);
    indexRef.current = i;
    setIndex(i);
    setPlaying(false);

    if (autoplay) {
      const s = getOrLoadSound(i);
      const playId = s.play();
      if (playId === null) {
        setToast(true);
      }
    }
  };

  const play = () => {
    const s = getOrLoadSound(indexRef.current);
    s.play();
  };
  const pause = () => soundRef.current?.pause();
  const stop = () => soundRef.current?.stop();
  const seek = (v) => {
    const s = getOrLoadSound(indexRef.current);
    s.seek(v);
    setProgress(v);
  };
  const next = (autoplay = true) => {
    const ni = (indexRef.current + 1) % playlist.length;
    loadTrack(ni, autoplay);
  };
  const prev = () => {
    const pi = (indexRef.current - 1 + playlist.length) % playlist.length;
    loadTrack(pi, true);
  };

  useEffect(() => {
    loadTrack(0, false);
    startProgressLoop();
    const handlePlayHappyBirthday = () => {
      loadTrack(0, true);
    };
    window.addEventListener("play-happy-birthday", handlePlayHappyBirthday);
    return () => {
      stopProgressLoop();
      window.removeEventListener("play-happy-birthday", handlePlayHappyBirthday);
      stop();
      soundRef.current?.unload();
    };
  }, []);

  useEffect(() => {
    isSeekingRef.current = isSeeking;
  }, [isSeeking]);

  useEffect(() => {
    if (!playing && !isSeeking) {
      setProgress(Number(soundRef.current?.seek() || 0));
    }
  }, [playing, isSeeking]);

  const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">
      {!expanded && <button onClick={() => setExpanded(true)} className="h-14 w-14 rounded-full bg-gradient-to-r from-rosegold to-coral text-2xl" style={{ animation: playing ? "glowPulse 1.8s infinite" : "none" }}>🎵</button>}
      <AnimatePresence>
        {expanded && <motion.div initial={{ opacity: 0, scale: 0.9, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0, width: "min(320px, calc(100vw - 32px))" }} exit={{ opacity: 0, scale: 0.9, y: 12 }} transition={{ type: "spring", damping: 22, stiffness: 220 }} className="rounded-2xl border border-rosegold bg-romantic-dark p-4 shadow-2xl">
          <button onClick={() => setExpanded(false)} className="mb-2 text-sm text-offwhite/70">Close</button>
          <h4 className="font-playfair text-lg text-gold">{playlist[index].title}</h4>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.01"
            value={Math.min(progress, duration || progress)}
            onMouseDown={() => setIsSeeking(true)}
            onMouseUp={() => setIsSeeking(false)}
            onTouchStart={() => setIsSeeking(true)}
            onTouchEnd={() => setIsSeeking(false)}
            onChange={(e) => seek(Number(e.target.value))}
            className="mt-3 w-full accent-rosegold"
            style={{
              background: `linear-gradient(to right, #C9706A ${progressPercent}%, rgba(245,237,232,0.18) ${progressPercent}%)`,
              borderRadius: "999px",
            }}
          />
          <p className="mt-1 text-xs text-offwhite/70">{fmt(progress)} / {fmt(duration)}</p>
          <div className="mt-3 flex items-center justify-center gap-3"><button onClick={prev}>⏮</button><button onClick={() => (playing ? pause() : play())} className="h-12 w-12 rounded-full bg-rosegold text-xl">{playing ? "⏸" : "▶"}</button><button onClick={() => next(true)}>⏭</button></div>
          <div className="mt-3 flex justify-center gap-1">{Array.from({ length: 5 }, (_, i) => <span key={i} className={`h-4 w-1 rounded bg-rosegold ${playing ? "wavebar" : "opacity-40"}`} style={{ animationDelay: `${i * 0.1}s` }} />)}</div>
        </motion.div>}
      </AnimatePresence>
      {toast && <div className="mt-2 rounded bg-black/80 px-3 py-2 text-sm" onClick={() => { setToast(false); play(); }}>Tap to play music 🎵</div>}
    </div>
  );
}