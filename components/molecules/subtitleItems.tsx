'use client';

import SubtitleItem from './subtitleItem';
import type { Subtitle } from '@/types/subtitle';


interface SubtitleItemsProps {
  subtitles: Subtitle[];
  currentSubtitle?: Subtitle;
  formatTime: (seconds: number) => string;
  parseTime: (timeStr: string) => number;
  onUpdate: (id: string, field: keyof Subtitle, value: string | number) => void;
  onDelete: (id: string) => void;
  onSeek: (time: number) => void;
  onEditingChange: (id: string | null) => void;
}

export default function SubtitleItems({
  subtitles,
  currentSubtitle,
  formatTime,
  parseTime,
  onUpdate,
  onDelete,
  onSeek,
  onEditingChange,
}: SubtitleItemsProps) {
  return (
    <div className="space-y-3 max-h-[600px] overflow-y-auto">
      {subtitles.map((subtitle) => (
        <SubtitleItem
          key={subtitle.id}
          subtitle={subtitle}
          isActive={currentSubtitle?.id === subtitle.id}
          formatTime={formatTime}
          parseTime={parseTime}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onSeek={onSeek}
          onFocus={() => onEditingChange(subtitle.id)}
          onBlur={() => onEditingChange(null)}
        />
      ))}
    </div>
  );
}