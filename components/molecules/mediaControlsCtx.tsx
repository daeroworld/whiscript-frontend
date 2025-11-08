'use client';

import { useEditor } from '@/contexts/editor'
import MediaControls from './mediaControls';

export default function MediaControlsWithContext() {
  const { isPlaying, currentTime, duration, togglePlayPause, seekTo, formatTime } = useEditor();


  return <MediaControls
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onPlayPause={togglePlayPause}
          onSeek={seekTo}
          formatTime={formatTime}
        /> ;
}