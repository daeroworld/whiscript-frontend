import React from 'react';
import { Play, Pause } from 'lucide-react';
import Button from '../atoms/button';

interface MediaControlsProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  formatTime: (seconds: number) => string;
}

export default function MediaControls({
  isPlaying,
  currentTime,
  duration,
  onPlayPause,
  onSeek,
  formatTime,
}: MediaControlsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Button
          onClick={onPlayPause}
          className="rounded-full bg-blue-600 p-3 text-white transition-colors hover:bg-blue-700 focus:outline-none"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 ml-0.5" />
          )}
        </Button>
        <div className="flex-1">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="mt-1 flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}