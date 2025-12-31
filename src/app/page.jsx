"use client"

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import IntroScreen from "@/components/screens/IntroScreen";
import ComplimentsScreen from "@/components/screens/ComplimentsScreen";
import MessageScreen from "@/components/screens/MessageScreen";
import FinalScreen from "@/components/screens/FinalScreen";

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const audioRef = useRef(null);

  // 🔊 Intro button se call hoga
  const startMusic = () => {
  if (!audioRef.current) return;

  const audio = audioRef.current;

  audio.currentTime = 15;   // 🔥 15 seconds skip
  audio.volume = 0.5;

  audio.play().catch(() => {});
};


  const screens = [
    <IntroScreen
      key="intro"
      onNext={() => setCurrentScreen(1)}
      onStartMusic={startMusic}   // 👈 बस यही नया prop
    />,
    <ComplimentsScreen key="compliments" onNext={() => setCurrentScreen(2)} />,
    <MessageScreen key="message" onNext={() => setCurrentScreen(3)} />,
    <FinalScreen key="final" />,
  ];

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        background: "radial-gradient(125% 125% at 50% 10%, #050505 40%, #3f031cbb 100%)",
      }}
    >

      {/* 🎵 AUDIO – ROOT LEVEL (destroy nahi hoga) */}
      <audio
        ref={audioRef}
        src="/audio/music.mp3"
        loop
        preload="auto"
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-6 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {screens[currentScreen]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Watermark */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="
          fixed bottom-4 right-4
          text-lg md:text-lg
          font-semibold
          text-white/90
          pointer-events-none
          z-80
          tracking-wide
        "
      >
        @DadduBhola
      </motion.div>

    </div>
  );
}
