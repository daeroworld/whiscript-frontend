
import SubtitleItem from './subtitleItem';
import { useEditor } from '@/contexts/editor';
import type { Subtitle } from '@/types/subtitle';



interface SubtitleItemWithContextProps {
  subtitle: Subtitle;
}

export default function SubtitleItemWithContext({
  subtitle,
}: SubtitleItemWithContextProps
) {
  const {currentSubtitle, formatTime, parseTime, updateSubtitle, deleteSubtitle, seekTo, setEditingId} = useEditor();
  return (
    <div className="space-y-3 max-h-[600px] overflow-y-auto">
      
        <SubtitleItem
          key={subtitle.id}
          subtitle={subtitle}
          isActive={currentSubtitle?.id === subtitle.id}
          formatTime={formatTime}
          parseTime={parseTime}
          onUpdate={updateSubtitle}
          onDelete={deleteSubtitle}
          onSeek={seekTo}
          onFocus={() => setEditingId(subtitle.id)}
          onBlur={() => setEditingId(null)}/>

    </div>
  );
}