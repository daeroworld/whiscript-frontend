'use client'

import Text from '../../atoms/text';
import { useEditor } from '@/contexts/editor';

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinnerWithContext({ message = 'Loading...' }: LoadingSpinnerProps) {
const {isGenerating} = useEditor();
  if (!isGenerating) return null;
  return (
    <div className="py-12 text-center">
      <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      <Text variant="body">{message}</Text>
    </div>
  );
}