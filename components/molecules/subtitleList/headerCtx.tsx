'use client';


import { useEditor } from '@/contexts/editor';
import SubtitleListHeader from './header';



export default function SubtitleListHeaderWithContext() {
  const {file, addSubtitle} = useEditor();

  return (
    <SubtitleListHeader hasFile={!!file} onAdd={addSubtitle}></SubtitleListHeader>
  );
}