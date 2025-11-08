
import { Download } from 'lucide-react';
import Card from '../atoms/card';
import Text from '../atoms/text';
import Button from '../atoms/button';

interface ExportButtonsProps {
  onExport: (format: 'srt' | 'vtt' | 'txt') => void;
}

export default function ExportButtons({ onExport }: ExportButtonsProps) {
  return (
    <Card>
      <Text variant="h2" className="mb-4 flex items-center gap-2">
        <Download className="h-5 w-5" />
        저장하기
      </Text>
      <div className="grid grid-cols-3 gap-2">
        <Button onClick={() => onExport('srt')}>
          SRT
        </Button>
        <Button onClick={() => onExport('vtt')}>
          VTT
        </Button>
        <Button onClick={() => onExport('txt')}>
          TXT
        </Button>
      </div>
    </Card>
  );
}