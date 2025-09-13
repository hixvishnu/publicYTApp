'use client';

import { useState, useCallback } from 'react';

export default function TranscriptPage() {
  const [url, setUrl] = useState('');
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTranscript = useCallback(async () => {
    if (!url) {
      setError('Please enter a YouTube URL');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setTranscript('');

      const response = await fetch(`/api/transcript?url=${encodeURIComponent(url)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch transcript');
      }

      setTranscript(data.transcript);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [url]);

  return (
    <main className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">YouTube Transcript Extractor</h1>
      
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter YouTube URL"
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={fetchTranscript}
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Get Transcript'}
          </button>
        </div>
        <p className="text-gray-500 mt-1 text-sm">
          Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded mb-6">
          <h3 className="font-bold mb-1">Error</h3>
          <p>{error}</p>
          <button 
            className="text-red-700 underline mt-2"
            onClick={() => setError('')}
          >
            Try Again
          </button>
        </div>
      )}

      {transcript && (
        <div className="border rounded p-4 bg-gray-50">
          <h2 className="text-xl font-bold mb-3">Transcript</h2>
          <div className="whitespace-pre-wrap">{transcript}</div>
        </div>
      )}
    </main>
  );
}