'use client';

import React, { createContext, useContext, useState, useRef, ReactNode } from 'react';

interface Subtitle {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
}

interface EditorContextType {
  // State
  file: File | null;
  mediaUrl: string;
  subtitles: Subtitle[];
  currentTime: number;
  isPlaying: boolean;
  duration: number;
  isGenerating: boolean;
  editingId: string | null;
  mediaRef: React.RefObject<HTMLAudioElement | HTMLVideoElement | null>;
  
  // Actions
  handleFileUpload: (uploadedFile: File) => void;
  togglePlayPause: () => void;
  handleTimeUpdate: () => void;
  handleLoadedMetadata: () => void;
  seekTo: (time: number) => void;
  resetEditor: () => void;
  addSubtitle: () => void;
  deleteSubtitle: (id: string) => void;
  updateSubtitle: (id: string, field: keyof Subtitle, value: string | number) => void;
  exportSubtitles: (format: 'srt' | 'vtt' | 'txt') => void;
  setEditingId: (id: string | null) => void;
  
  // Utilities
  formatTime: (seconds: number) => string;
  parseTime: (timeStr: string) => number;
  currentSubtitle?: Subtitle;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function useEditor() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider');
  }
  return context;
}

interface EditorProviderProps {
  children: ReactNode;
}

export function EditorProvider({ children }: EditorProviderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [subtitles, setSubtitles] = useState<Subtitle[]>([]);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [duration, setDuration] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const mediaRef = useRef<HTMLAudioElement | HTMLVideoElement | null>(null);

  // Handle file upload
  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    const url = URL.createObjectURL(uploadedFile);
    setMediaUrl(url);

    const jobId = uploadFileToServer(uploadedFile)

    console.log("Job Idddd:", jobId);

    // Simulate subtitle generation
    setIsGenerating(true);
    setTimeout(() => {
      generateDemoSubtitles();
      setIsGenerating(false);
    }, 7000);
  };

  const uploadFileToServer = async (uploadedFile: File) => {
    const formData = new FormData();
    formData.append("file", uploadedFile);

    const res = await fetch("/api/v1/voice", { // ✅ talk to Next.js API
        method: "POST",
        body: formData
    });
    const { jobId } = await res.json();
    console.log("Job ID:", jobId);
    return jobId;
  }

  // Generate demo subtitles (in real app, this would call an API)
  const generateDemoSubtitles = () => {
    const demoSubs: Subtitle[] = [
      { id: '1', startTime: 0, endTime: 3, text: 'javascript 코드 실행되면' },
      { id: '2', startTime: 3.5, endTime: 6, text: '그제서야 화면 보는거예요' },
      { id: '3', startTime: 6.5, endTime: 9, text: '나 그 꼴 못 봐요' },
    ];
    setSubtitles(demoSubs);
  };

  // Format time for display
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
  };

  // Parse time string to seconds
  const parseTime = (timeStr: string): number => {
    const parts = timeStr.split(':');
    const mins = parseInt(parts[0] || '0');
    const secsParts = parts[1]?.split('.') || ['0', '0'];
    const secs = parseInt(secsParts[0] || '0');
    const ms = parseInt(secsParts[1] || '0');
    return mins * 60 + secs + ms / 1000;
  };

  // Play/Pause media
  const togglePlayPause = () => {
    if (mediaRef.current) {
      if (isPlaying) {
        mediaRef.current.pause();
      } else {
        mediaRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Update current time
  const handleTimeUpdate = () => {
    if (mediaRef.current) {
      setCurrentTime(mediaRef.current.currentTime);
    }
  };

  // Handle media loaded
  const handleLoadedMetadata = () => {
    if (mediaRef.current) {
      setDuration(mediaRef.current.duration);
    }
  };

  // Seek to time
  const seekTo = (time: number) => {
    if (mediaRef.current) {
      mediaRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  // Reset editor
  const resetEditor = () => {
    setFile(null);
    setMediaUrl('');
    setSubtitles([]);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  // Add new subtitle
  const addSubtitle = () => {
    const newSub: Subtitle = {
      id: Date.now().toString(),
      startTime: currentTime,
      endTime: currentTime + 3,
      text: 'New subtitle',
    };
    setSubtitles([...subtitles, newSub].sort((a, b) => a.startTime - b.startTime));
    setEditingId(newSub.id);
  };

  // Delete subtitle
  const deleteSubtitle = (id: string) => {
    setSubtitles(subtitles.filter((sub) => sub.id !== id));
  };

  // Update subtitle
  const updateSubtitle = (id: string, field: keyof Subtitle, value: string | number) => {
    setSubtitles(subtitles.map((sub) => (sub.id === id ? { ...sub, [field]: value } : sub)));
  };

  // Export subtitles
  const exportSubtitles = (format: 'srt' | 'vtt' | 'txt') => {
    let content = '';

    if (format === 'srt') {
      content = subtitles
        .map((sub, index) => {
          const start = formatTime(sub.startTime).replace('.', ',');
          const end = formatTime(sub.endTime).replace('.', ',');
          return `${index + 1}\n${start} --> ${end}\n${sub.text}\n`;
        })
        .join('\n');
    } else if (format === 'vtt') {
      content =
        'WEBVTT\n\n' +
        subtitles
          .map((sub) => {
            const start = formatTime(sub.startTime);
            const end = formatTime(sub.endTime);
            return `${start} --> ${end}\n${sub.text}\n`;
          })
          .join('\n');
    } else if (format === 'txt') {
      content = subtitles.map((sub) => sub.text).join('\n');
    }

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subtitles.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Get current subtitle
  const currentSubtitle = subtitles.find(
    (sub) => currentTime >= sub.startTime && currentTime <= sub.endTime
  );

  const value: EditorContextType = {
    // State
    file,
    mediaUrl,
    subtitles,
    currentTime,
    isPlaying,
    duration,
    isGenerating,
    editingId,
    mediaRef,
    currentSubtitle,
    
    // Actions
    handleFileUpload,
    togglePlayPause,
    handleTimeUpdate,
    handleLoadedMetadata,
    seekTo,
    resetEditor,
    addSubtitle,
    deleteSubtitle,
    updateSubtitle,
    exportSubtitles,
    setEditingId,
    
    // Utilities
    formatTime,
    parseTime,
  };

  return (
    <EditorContext.Provider value={value}>
      {children}
    </EditorContext.Provider>
  );
}