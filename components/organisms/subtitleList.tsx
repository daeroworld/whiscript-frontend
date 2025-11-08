
import Card from '../atoms/card';
import LoadingSpinner from '../molecules/subtitleList/loadingSpinner';
import Header from '../molecules/subtitleList/header';
import Empty from '../molecules/subtitleList/empty';
import SubtitleItems from '../molecules/subtitleItems';
import LoadingSpinnerCtx from '../molecules/subtitleList/loadingSpinnerCtx';
import HeaderCtx from '../molecules/subtitleList/headerCtx';
import EmptyCtx from '../molecules/subtitleList/emptyCtx';
import SubtitleItemsCtx from '../molecules/subtitleItemsCtx';

interface Subtitle {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
}

interface SubtitleListProps {
  subtitles: Subtitle[];
  currentSubtitle?: Subtitle;
  isGenerating: boolean;
  hasFile: boolean;
  formatTime: (seconds: number) => string;
  parseTime: (timeStr: string) => number;
  onAdd: () => void;
  onUpdate: (id: string, field: keyof Subtitle, value: string | number) => void;
  onDelete: (id: string) => void;
  onSeek: (time: number) => void;
  onEditingChange: (id: string | null) => void;
}

export default function SubtitleList() {
  return (
    <Card>
      {/* Header with Add Button */}
      <HeaderCtx/>

      {/* Loading State */}

        <LoadingSpinnerCtx message="자막 생성중" />

    <EmptyCtx message="파일을 업로드 해주세요."/>
      {/* Subtitle Items List */}
     <SubtitleItemsCtx></SubtitleItemsCtx>

    </Card>
  );
}