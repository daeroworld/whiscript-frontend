'use client';

import { useEditor } from '@/contexts/editor'
import FileUploadZone from './fileUploadZone';

export default function FileUploadZoneWithContext() {
  const { file, handleFileUpload } = useEditor();

  // Only show upload zone if no file
  if (file) return null;

  return <FileUploadZone onFileSelect={handleFileUpload} />;
}