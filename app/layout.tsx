import type { Metadata } from "next";
import { Geist, Geist_Mono,Inter } from "next/font/google";
import "./globals.css";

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
        <div className="min-h-screen flex flex-col">
          {/* Header/Navigation */}
          <header className="border-b bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <svg 
                    className="w-8 h-8 text-blue-600" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" 
                    />
                  </svg>
                  <h1 className="text-xl font-bold text-gray-900">
                    자막 자동 생성기
                  </h1>
                </div>
                
                <div className="flex items-center space-x-6">
                  <a 
                    href="/" 
                    className="text-gray-600 hover:text-gray-900 transition"
                  >
                    Home
                  </a>
                  <a 
                    href="/editor" 
                    className="text-gray-600 hover:text-gray-900 transition"
                  >
                    Editor
                  </a>
                  <a 
                    href="/about" 
                    className="text-gray-600 hover:text-gray-900 transition"
                  >
                    About
                  </a>
                </div>
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 bg-gray-50">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t bg-white mt-auto">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm text-gray-600">
                  © {new Date().getFullYear()} 대로. All rights reserved.
                </p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <a 
                    href="/privacy" 
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Privacy Policy
                  </a>
                  <a 
                    href="/terms" 
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Terms of Service
                  </a>
                  <a 
                    href="/contact" 
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
