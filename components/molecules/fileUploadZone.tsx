'use client';

import React, { useRef } from 'react';
import { Upload } from 'lucide-react';
import Text from '@/components/atoms/text';

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void;
  accept?: string;
}

export default function FileUploadZone({ 
  onFileSelect, 
  accept = 'video/*,audio/*' 
}: FileUploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
    const maxSizeMB = 200;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      const fileSizeMB = (file.size / 1024 / 1024).toFixed(2);
      alert(`파일 크기는 200MB를 초과할 수 없습니다. (현재: ${(file.size / 1024 / 1024).toFixed(2)}MB)`);
      event.target.value = '';
      return;
    }
     
      onFileSelect(file);
    }
  };

  return (
    <div 
      onClick={() => fileInputRef.current?.click()}
      className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 bg-white p-12 transition-colors hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600"
    >
      <Upload className="h-12 w-12 text-zinc-400" />
      <Text variant="h2" className="mt-4">
        영상, 오디오 업로드 하기
      </Text>
      <Text variant="body" className="mt-2">
        파일을 여기에 끌어놓거나 클릭 해주세요
      </Text>
      <Text variant="caption" className="mt-1">
        MP4, MP3, WAV
      </Text>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}