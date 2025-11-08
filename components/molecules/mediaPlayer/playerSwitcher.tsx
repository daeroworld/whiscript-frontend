'use client';
import { useEditor } from '@/contexts/editor';
import VideoPlayerCtx from './videoPlayerCtx';
import AudioPlayerCtx from './audioPlayerCtx';

export default function PlayerSwitcher() {
  const { file } = useEditor();

  if (!file) return null; // 파일 없을 때 안전 처리

  return file.type.startsWith('video/')
    ? <VideoPlayerCtx />
    : <AudioPlayerCtx />;
}