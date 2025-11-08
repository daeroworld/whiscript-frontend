'use client';

import React from 'react';

interface AudioPlayerProps {
  mediaRef: React.RefObject<HTMLAudioElement | null>;
  src: string;
  fileName: string;
  onTimeUpdate: () => void;
  onLoadedMetadata: () => void;
  onEnded: () => void;
}

export default function AudioPlayer({
  mediaRef,
  src,
  fileName,
  onTimeUpdate,
  onLoadedMetadata,
  onEnded,
}: AudioPlayerProps) {
  return (
    <>
      <audio
        ref={mediaRef}
        src={src}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
        className="hidden"
      />
      {/* Audio Visualizer Placeholder */}
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-6xl">🎵</div>
          <p className="text-white">{fileName}</p>
        </div>
      </div>
    </>
  );
}
