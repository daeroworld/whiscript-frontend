'use client'

import Title from '../organisms/editor/title';
import FileUploadZoneCtx from '../molecules/fileUploadZoneCtx';
import ExportButtonCtx from '../molecules/exportButtonCtx';
import SubtitleList from '../organisms/subtitleList';
import MediaPlayer from '../organisms/mediaPlayer';
import { EditorProvider } from '@/contexts/editor';


export default function EditorContent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 font-sans dark:bg-black">
      <div className="w-full max-w-7xl space-y-6">

        <Title />

        <EditorProvider>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">     
              <FileUploadZoneCtx />
              <MediaPlayer/>
              <ExportButtonCtx/>
            </div>
              <SubtitleList/>
          </div>
        </EditorProvider>
      </div>
    </main>
  );
}