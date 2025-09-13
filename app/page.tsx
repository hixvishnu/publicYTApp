"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    
    // Extract video ID from YouTube URL
    const videoId = extractVideoId(url);
    if (!videoId) {
      alert("Please enter a valid YouTube URL");
      setIsLoading(false);
      return;
    }

    // Redirect to transcript page
    router.push(`/transcrip?url=${encodeURIComponent(url)}`);
  };

  const extractVideoId = (url: string): string | null => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const features = [
    {
      icon: "🚀",
      title: "Fast Transcript Extraction",
      description: "Get your YouTube video transcripts in seconds with our optimized extraction process."
    },
    {
      icon: "🎯",
      title: "100% Free & Simple",
      description: "No registration required. Just paste the URL and get your transcript instantly."
    },
    {
      icon: "📄",
      title: "Copy or Download with One Click",
      description: "Easy-to-use interface with instant copy to clipboard functionality."
    }
  ];

  return (
    <>
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Convert YouTube to{" "}
              <span className="text-primary">Transcript</span>{" "}
              for Free
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Easily extract transcripts from YouTube videos using captions or auto-generated subtitles. 
              Free, fast, and simple to use.
            </p>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-16">
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste YouTube URL here..."
                  className={cn(
                    "flex-1 px-6 py-4 text-lg rounded-lg border border-input bg-background",
                    "focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent",
                    "placeholder:text-muted-foreground"
                  )}
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!url.trim() || isLoading}
                  className={cn(
                    "px-8 py-4 text-lg font-medium rounded-lg transition-colors",
                    "bg-primary text-primary-foreground hover:bg-primary/90",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  )}
                >
                  {isLoading ? "Processing..." : "Get Transcript"}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}