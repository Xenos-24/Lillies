"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface IntroScreenProps {
  onEnter: () => void;
}

const IntroScreen: FC<IntroScreenProps> = ({ onEnter }) => {
  return (
    <motion.div
      key="intro"
      exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950 text-white"
    >
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <Button
          variant="ghost"
          size="lg"
          onClick={onEnter}
          className="flex flex-col h-auto p-8 rounded-full items-center justify-center text-center gap-4 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent"
          aria-label="Open Letter"
        >
          <span className="font-headline text-2xl tracking-wider">
            For Kenzie the Kangaroo 🦘...
          </span>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default IntroScreen;
