
'use client'

import { useEditor } from '@/contexts/editor';
import Button from '@/components/atoms/button';

export default function ButtonWithContext() {
  const {file, resetEditor} = useEditor();
  if (!file) return null;
  return (
   <Button
          variant="secondary"
          onClick={resetEditor}
          className="mt-4 w-full" >            
          Change File
</Button>
         );
}