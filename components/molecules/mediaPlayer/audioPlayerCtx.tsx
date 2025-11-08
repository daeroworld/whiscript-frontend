'use client';

import { useEditor } from '@/contexts/editor'

import VideoPlayer from './videoPlayer';
import AudioPlayer from './audioPlayer';

export default function AudioPlayerWithContext() {
  const {file, mediaRef, mediaUrl, handleTimeUpdate, handleLoadedMetadata, togglePlayPause} = useEditor();

  // Only show export if we have subtitles
  if (!file) return null;

  return <AudioPlayer
              mediaRef={mediaRef as React.RefObject<HTMLAudioElement>}
              src={mediaUrl}
              fileName={file.name}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={togglePlayPause}
            />
}