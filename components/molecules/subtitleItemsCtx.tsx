'use client';

import { useEditor } from '@/contexts/editor';
import SubtitleItemWithContext from './subtitleItemCtx';

export default function SubtitleItemsWithContext() {
   const { subtitles} = useEditor();
  return (
    <div className="space-y-3 max-h-[600px] overflow-y-auto">
      {subtitles.map((subtitle) => (
        <SubtitleItemWithContext key={subtitle.id} subtitle={subtitle}></SubtitleItemWithContext>

      ))}
    </div>
  );
}