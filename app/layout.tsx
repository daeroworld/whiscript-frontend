import type { Metadata } from "next";
import { Geist, Geist_Mono,Inter } from "next/font/google";
import "./globals.css";

import Root from '@/components/templates/root'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "대로 Subtitle Generator - Auto Generate & Edit Video Subtitles",
  description: 'Upload your video or audio files and automatically generate, edit, and export subtitles in multiple formats for YouTube and other platforms.',
  keywords: ['subtitles', 'captions', 'video editing', 'transcription', 'YouTube'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        
        <Root>
          {children}
        </Root>

      </body>
    </html>
  )
}
