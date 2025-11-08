'use client';

import React from 'react';

interface VideoPlayerProps {
  mediaRef: React.RefObject<HTMLVideoElement | null>;
  src: string;
  onTimeUpdate: () => void;
  onLoadedMetadata: () => void;
  onEnded: () => void;
}

export default function VideoPlayer({
  mediaRef,
  src,
  onTimeUpdate,
  onLoadedMetadata,
  onEnded,
}: VideoPlayerProps) {
  return (
    <video
      ref={mediaRef}
      src={src}
      className="h-full w-full"
      onTimeUpdate={onTimeUpdate}
      onLoadedMetadata={onLoadedMetadata}
      onEnded={onEnded}
    />
  );
}