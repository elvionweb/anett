import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingSplash from "./components/LoadingSplash";
import CustomCursor from "./components/CustomCursor";
import FloatingHearts from "./components/FloatingHearts";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import VoiceMessage from "./components/VoiceMessage";
import LoveReasons from "./components/LoveReasons";
import HiddenLetter from "./components/HiddenLetter";
import BirthdayWish from "./components/BirthdayWish";
import LoveCounter from "./components/LoveCounter";
import SurpriseEnding from "./components/SurpriseEnding";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";

export default function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem("anett-loaded"));

  useEffect(() => {
    if (!loading) {
      sessionStorage.setItem("anett-loaded", "true");
    }
  }, [loading]);

  return (
    <div className="relative overflow-x-hidden bg-romantic-dark text-offwhite font-body">
      <AnimatePresence>
        {loading && <LoadingSplash onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      <CustomCursor />
      <FloatingHearts global />
      <Navbar />
      <main className="relative z-10">
        <Hero id="home" />
        <Timeline id="our-story" />
        <Gallery id="gallery" />
        <VoiceMessage />
        <LoveReasons id="my-love" />
        <HiddenLetter />
        <BirthdayWish />
        <LoveCounter />
        <SurpriseEnding id="surprise" />
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}