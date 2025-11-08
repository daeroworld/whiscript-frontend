'use client'
import Empty from './empty';
import { useEditor } from '@/contexts/editor';

interface EmptyProps {
  message: string;
}

export default function EmptyWithContext({ message }: EmptyProps) {
   const {file, isGenerating} = useEditor();
  if (!!file && !isGenerating) return null;
  return (
    <Empty message={message}></Empty>
  );
}