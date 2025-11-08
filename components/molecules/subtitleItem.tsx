
import { Play, Trash2 } from 'lucide-react';
import Input from '../atoms/input';
import TextArea from '../atoms/textArea';
import Button from '../atoms/button';

interface Subtitle {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
}

interface SubtitleItemProps {
  subtitle: Subtitle;
  isActive: boolean;
  formatTime: (seconds: number) => string;
  parseTime: (timeStr: string) => number;
  onUpdate: (id: string, field: keyof Subtitle, value: string | number) => void;
  onDelete: (id: string) => void;
  onSeek: (time: number) => void;
  onFocus: () => void;
  onBlur: () => void;
}

export default function SubtitleItem({
  subtitle,
  isActive,
  formatTime,
  parseTime,
  onUpdate,
  onDelete,
  onSeek,
  onFocus,
  onBlur,
}: SubtitleItemProps) {
  return (
    <div
      className={`rounded-lg border p-4 transition-colors ${
        isActive
          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/20'
          : 'border-zinc-200 dark:border-zinc-700'
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex gap-2 text-xs">
          <Input
            variant="time"
            type="text"
            value={formatTime(subtitle.startTime)}
            onChange={(e) => {
              const time = parseTime(e.target.value);
              if (!isNaN(time)) onUpdate(subtitle.id, 'startTime', time);
            }}
          />
          <span className="flex items-center text-zinc-500">→</span>
          <Input
            variant="time"
            type="text"
            value={formatTime(subtitle.endTime)}
            onChange={(e) => {
              const time = parseTime(e.target.value);
              if (!isNaN(time)) onUpdate(subtitle.id, 'endTime', time);
            }}
          />
        </div>
        <div className="flex gap-1">
          <Button
            variant="icon"
            onClick={() => onSeek(subtitle.startTime)}
            title="Jump to subtitle"
          >
            <Play className="h-4 w-4" />
          </Button>
          <Button
            variant="danger"
            onClick={() => onDelete(subtitle.id)}
            title="Delete subtitle"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <TextArea
        value={subtitle.text}
        onChange={(e) => onUpdate(subtitle.id, 'text', e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        rows={2}
      />
    </div>
  );
}