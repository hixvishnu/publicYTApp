import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "YT Transcript - Convert YouTube to Transcript for Free",
  description: "Easily extract transcripts from YouTube videos using captions or auto-generated subtitles. Free, fast, and simple to use.",
  keywords: "youtube, transcript, captions, subtitles, video to text, free",
  authors: [{ name: "YT Transcript" }],
  creator: "YT Transcript",
  publisher: "YT Transcript",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: "index, follow",
  openGraph: {
    title: "YT Transcript - Convert YouTube to Transcript for Free",
    description: "Easily extract transcripts from YouTube videos using captions or auto-generated subtitles. Free, fast, and simple to use.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "YT Transcript - Convert YouTube to Transcript for Free",
    description: "Easily extract transcripts from YouTube videos using captions or auto-generated subtitles. Free, fast, and simple to use.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}