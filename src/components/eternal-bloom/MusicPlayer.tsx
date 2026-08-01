"use client";

import type { FC } from "react";
import { Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MusicPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const MusicPlayer: FC<MusicPlayerProps> = ({ isPlaying, onTogglePlay }) => {
  return (
    <div className="flex items-center justify-between rounded-full bg-black/10 dark:bg-white/10 p-2 text-foreground">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onTogglePlay}
          className="rounded-full bg-background/80 hover:bg-background shadow-md h-10 w-10"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 text-primary" fill="currentColor" />
          ) : (
            <Play className="h-5 w-5 ml-0.5 text-primary" fill="currentColor" />
          )}
        </Button>
        <div className="flex flex-col">
          <p className="font-body font-semibold text-sm">
            Come With Me
          </p>
          <p className="font-body text-xs text-foreground/70">Surfaces & Salem Ilese</p>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
