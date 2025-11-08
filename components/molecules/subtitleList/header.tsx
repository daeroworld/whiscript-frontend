'use client';


import { Plus } from 'lucide-react';
import Text from '../../atoms/text';
import Button from '../../atoms/button';


interface SubtitleListHeaderProps {
  hasFile: boolean;
  onAdd: () => void;
}

export default function SubtitleListHeader({ hasFile, onAdd }: SubtitleListHeaderProps) {
    if(!hasFile) return null;
  return (
    <div className="mb-4 flex items-center justify-between">
      <Text variant="h2">자막</Text>
      {hasFile && (
        <Button onClick={onAdd} className="flex items-center gap-2 px-3 py-1.5">
          <Plus className="h-4 w-4" />
          추가
        </Button>
      )}
    </div>
  );
}