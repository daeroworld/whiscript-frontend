import React from 'react';
import Card from '../atoms/card';

import PlayerSwitcher from '../molecules/mediaPlayer/playerSwitcher';
import SubtitleOverlayCtx from '../molecules/mediaPlayer/subtitleOverlayCtx';
import MediaControlsCtx from '../molecules/mediaControlsCtx';
import ButtonCtx from '../molecules/mediaPlayer/buttonCtx';

interface Subtitle {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
}

interface MediaPlayerProps {
  file: File;
  mediaUrl: string;
  currentTime: number;
  isPlaying: boolean;
  duration: number;
  currentSubtitle?: Subtitle;
  onTimeUpdate: () => void;
  onLoadedMetadata: () => void;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onReset: () => void;
  formatTime: (seconds: number) => string;
  mediaRef: React.RefObject<HTMLAudioElement | HTMLVideoElement | null>;
}

export default function MediaPlayer() {
 

  return (
    <Card>
        <PlayerSwitcher></PlayerSwitcher>
        <SubtitleOverlayCtx />
        <MediaControlsCtx></MediaControlsCtx>
        <ButtonCtx/>
    </Card>
  );
}