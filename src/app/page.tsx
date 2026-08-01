"use client";

import { useState, type ReactNode, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import IntroScreen from "@/components/eternal-bloom/IntroScreen";
import ConfettiCanvas from "@/components/eternal-bloom/ConfettiCanvas";
import MusicPlayer from "@/components/eternal-bloom/MusicPlayer";
import Bouquet from "@/components/eternal-bloom/Bouquet";

const quotes = [
  {
    title: "My Art Girl",
    lines: [
      `"And when the days feel like the same old circle`,
      `We'll bend the linеs and make a new world`,
      `Just to find the placе where time is free"`,
    ],
    song: {
      name: "Come With Me",
      artist: "Surfaces & Salem Ilese",
    },
    showScrollHint: true,
  },
  {
    lines: [
      `If I could keep one place forever,`,
      `it would be wherever you're smiling..`,
      `If I could relive one feeling forever,`,
      `it would be falling in love with you.. over and over again...`,
    ],
  },
  {
    lines: [
      `I'll celebrate your victories,`,
      `hold your hand through the difficult days,`,
      `make you laugh when life gets heavy,`,
      `and remind you how incredible you are`,
      `aeven on the days you forget.`,
      `I'll choose you, again and again.`,

    ],
  },
  {
    lines: [
      `Thank you for being my home,`,
      `my peace, and my favorite adventure..`,
      `Every memory with you is one I'll treasure forever.`,
      `Here's to countless more laughs, hugs, kisses.`,
      `and a lifetime of loving you.`,
      `Happy Girlfriend's Day, my love. ❤️`,
    ],
  },
];

export default function EternalBloomPage(): ReactNode {
  const [introVisible, setIntroVisible] = useState(true);
  const [mainContentVisible, setMainContentVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);


  const handleEnter = () => {
    setIntroVisible(false);
    setMainContentVisible(true);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative antialiased bg-background min-h-screen w-full overflow-hidden">
      <audio ref={audioRef} src="/song.mp3" loop />
      <AnimatePresence>
        {introVisible && <IntroScreen onEnter={handleEnter} />}
      </AnimatePresence>

      <AnimatePresence>
        {mainContentVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="w-full h-full"
          >
            <ConfettiCanvas />
            <Bouquet />

            <div className="absolute inset-0 z-10 h-[100dvh] w-full overflow-y-auto snap-y snap-mandatory">
              {quotes.map((quote, index) => (
                <section
                  key={index}
                  className="h-[100dvh] w-full flex items-center justify-center p-4 snap-start relative"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 1.5 + index * 0.2,
                      ease: "easeOut",
                    }}
                    className="w-full max-w-md p-8 space-y-6 rounded-2xl shadow-2xl bg-background/10 backdrop-blur-sm border border-white/20"
                  >
                    {quote.title && (
                      <h1 className="text-4xl md:text-5xl font-headline text-center text-foreground">
                        {quote.title}
                      </h1>
                    )}
                    <blockquote className="text-center text-foreground/80 text-lg md:text-xl font-body italic space-y-2">
                      {quote.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </blockquote>
                    {quote.song && (
                      <div className="pt-4">
                        <MusicPlayer
                          isPlaying={isPlaying}
                          onTogglePlay={togglePlay}
                        />
                      </div>
                    )}
                  </motion.div>

                  {quote.showScrollHint && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.5, duration: 1 }}
                      className="absolute bottom-8 left-1/2 -translate-x-1/2"
                    >
                      <motion.div
                        animate={{
                          y: [0, 8, 0],
                          transition: {
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                          },
                        }}
                      >
                        <ChevronDown className="w-8 h-8 text-foreground/50" />
                      </motion.div>
                    </motion.div>
                  )}
                </section>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
