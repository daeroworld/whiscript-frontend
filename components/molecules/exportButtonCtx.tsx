'use client';

import { useEditor } from '@/contexts/editor'
import ExportButton from './exportButton';

export default function ExportButtonWithContext() {
  const { subtitles, exportSubtitles } = useEditor();

  
  if (subtitles.length === 0) return null;

  return <ExportButton onExport={exportSubtitles} />;
}