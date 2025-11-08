import React from 'react';

interface SubtitleOverlayProps {
  text: string;
}

export default function SubtitleOverlay({ text }: SubtitleOverlayProps) {
  return (
    <div className="mb-4 rounded bg-black/80 p-4 text-center">
      <p className="text-lg text-white">{text}</p>
    </div>
  );
}