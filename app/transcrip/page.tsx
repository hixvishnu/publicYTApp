"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { Copy, Download, Loader2, AlertCircle } from "lucide-react";

export default function TranscriptPage() {
  const [transcript, setTranscript] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [videoId, setVideoId] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [extractionMethod, setExtractionMethod] = useState<string>("");
  const [transcriptLength, setTranscriptLength] = useState<number>(0);
  
  const searchParams = useSearchParams();
  const url = searchParams.get("url");

  useEffect(() => {
    if (!url) {
      setError("No YouTube URL provided");
      setIsLoading(false);
      return;
    }

    const extractedVideoId = extractVideoId(url);
    if (!extractedVideoId) {
      setError("Invalid YouTube URL");
      setIsLoading(false);
      return;
    }

    setVideoId(extractedVideoId);
    fetchTranscript(url);
  }, [url]);

  const extractVideoId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const fetchTranscript = async (videoUrl: string) => {
    try {
      setIsLoading(true);
      setError("");
      
      const response = await fetch(`/api/transcript?url=${encodeURIComponent(videoUrl)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch transcript");
      }

      setTranscript(data.transcript);
      setExtractionMethod(data.method || "Unknown");
      setTranscriptLength(data.length || data.transcript.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(transcript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy transcript:", err);
    }
  };

  const downloadTranscript = () => {
    const element = document.createElement("a");
    const file = new Blob([transcript], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `youtube-transcript-${videoId}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!url) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">No URL Provided</h1>
            <p className="text-muted-foreground">Please provide a YouTube URL to get the transcript.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      
      <main className="flex-1 px-4 py-8">
        <div className="container mx-auto max-w-6xl">
          {/* YouTube Video Embed */}
          {videoId && (
            <div className="mb-8">
              <div className="aspect-video w-full max-w-4xl mx-auto">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          )}

          {/* Transcript Section */}
          <div className="bg-card border border-border rounded-lg shadow-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Transcript</h2>
                  {extractionMethod && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Extracted using: {extractionMethod} • {transcriptLength} characters
                    </p>
                  )}
                </div>
                
                {transcript && !isLoading && (
                  <div className="flex gap-2">
                    <button
                      onClick={copyToClipboard}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors",
                        copied
                          ? "bg-green-50 border-green-200 text-green-700"
                          : "bg-background border-border hover:bg-muted text-foreground"
                      )}
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? "Copied!" : "Copy"}
                    </button>
                    
                    <button
                      onClick={downloadTranscript}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background hover:bg-muted text-foreground transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                )}
              </div>

              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Extracting transcript...</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2 text-foreground">Error</h3>
                    <p className="text-destructive mb-4">{error}</p>
                    <button
                      onClick={() => url && fetchTranscript(url)}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              )}

              {transcript && !isLoading && !error && (
                <div className="bg-muted/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                    {transcript}
                  </div>
                </div>
              )}

              {!transcript && !isLoading && !error && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No transcript content available.</p>
                </div>
              )}
            </div>
          </div>

          {/* Instructions */}
          {transcript && (
            <div className="mt-8 bg-muted/30 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3 text-foreground">How to use your transcript:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Click "Copy" to copy the entire transcript to your clipboard</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Click "Download" to save the transcript as a text file</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Use the transcript for research, accessibility, or content creation</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}