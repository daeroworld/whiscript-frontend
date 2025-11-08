'use client'

import { useEditor } from '@/contexts/editor';
import SubtitleOverlay from './subtitleOverlay';

export default function SubtitleOverlayWithContext() {
  const {currentSubtitle} = useEditor();
  return (
    <SubtitleOverlay text={currentSubtitle?.text as string}></SubtitleOverlay>
  );
}