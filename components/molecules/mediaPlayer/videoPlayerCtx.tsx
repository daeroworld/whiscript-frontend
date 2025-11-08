'use client';

import { useEditor } from '@/contexts/editor'

import VideoPlayer from './videoPlayer';

export default function VideoPlayerWithContext() {
  const {subtitles, mediaRef, mediaUrl, handleTimeUpdate, handleLoadedMetadata, togglePlayPause} = useEditor();

  // Only show export if we have subtitles
  if (subtitles.length === 0) return null;

  return <VideoPlayer 
    mediaRef={mediaRef as React.RefObject<HTMLVideoElement>} 
    src={mediaUrl} 
    onTimeUpdate={handleTimeUpdate}
    onLoadedMetadata={handleLoadedMetadata} onEnded={togglePlayPause}/>;
}