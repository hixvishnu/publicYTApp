import { NextRequest, NextResponse } from 'next/server';

interface TranscriptItem {
  text: string;
  start?: number;
  duration?: number;
}

// Extract video ID from YouTube URL
function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/,
    /^([a-zA-Z0-9_-]{11})$/ // Direct video ID
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  
  return null;
}

// Method 1: Using Python youtube-transcript-api (most reliable)
async function fetchWithPythonAPI(videoId: string): Promise<string> {
  try {
    console.log(`Method 1: Trying Python youtube-transcript-api for ${videoId}`);
    
    const { spawn } = await import('child_process');
    const path = await import('path');
    
    return new Promise((resolve, reject) => {
      // Create a simple Python script to fetch transcript
      const pythonScript = `
import sys
sys.path.append('.')
try:
    from youtube_transcript_api import YouTubeTranscriptApi
    import json
    
    video_id = '${videoId}'
    ytt_api = YouTubeTranscriptApi()
    transcript = ytt_api.fetch(video_id)
    
    full_text = ' '.join([segment.text for segment in transcript])
    result = {
        'success': True,
        'transcript': full_text,
        'language': transcript.language,
        'segments': len(transcript)
    }
    print(json.dumps(result))
    
except Exception as e:
    result = {
        'success': False,
        'error': str(e)
    }
    print(json.dumps(result))
`;
      
      const python = spawn('python', ['-c', pythonScript]);
      let stdout = '';
      let stderr = '';
      
      python.stdout.on('data', (data) => {
        stdout += data.toString();
      });
      
      python.stderr.on('data', (data) => {
        stderr += data.toString();
      });
      
      python.on('close', (code) => {
        try {
          if (stdout.trim()) {
            const result = JSON.parse(stdout.trim());
            if (result.success && result.transcript && result.transcript.length > 20) {
              console.log(`Method 1 SUCCESS: Got ${result.transcript.length} characters`);
              resolve(result.transcript);
            } else {
              reject(new Error(result.error || 'No transcript data returned'));
            }
          } else {
            reject(new Error(`Python execution failed: ${stderr || 'Unknown error'}`));
          }
        } catch (parseError) {
          reject(new Error(`Failed to parse Python output: ${stdout} ${stderr}`));
        }
      });
      
      python.on('error', (error) => {
        reject(new Error(`Python process error: ${error.message}`));
      });
    });
  } catch (error) {
    console.error('Method 1 failed:', error instanceof Error ? error.message : error);
    throw error;
  }
}

// Method 2: Direct YouTube API approach with better parsing
async function fetchWithDirectAPI(videoId: string): Promise<string> {
  const baseUrl = 'https://www.youtube.com/api/timedtext';
  const languages = ['en', 'en-US', 'en-GB', 'a.en'];
  const formats = ['srv3', 'json3', 'vtt'];
  
  for (const lang of languages) {
    for (const fmt of formats) {
      try {
        const url = `${baseUrl}?v=${videoId}&lang=${lang}&fmt=${fmt}`;
        console.log(`Method 2: Trying ${url}`);
        
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Accept': '*/*',
            'Accept-Language': 'en-US,en;q=0.9',
            'Cache-Control': 'no-cache',
            'Origin': 'https://www.youtube.com',
            'Referer': `https://www.youtube.com/watch?v=${videoId}`
          }
        });
        
        if (response.ok) {
          const text = await response.text();
          console.log(`Method 2: Got response (${text.length} chars) for ${lang}-${fmt}`);
          
          if (text && text.length > 0) {
            const parsed = parseTranscriptResponse(text, fmt);
            if (parsed && parsed.length > 50) {
              console.log(`Method 2 SUCCESS: Parsed ${parsed.length} characters`);
              return parsed;
            }
          }
        }
      } catch (error) {
        console.error(`Method 2 error for ${lang}-${fmt}:`, error);
        continue;
      }
    }
  }
  
  throw new Error('Direct API method failed');
}

// Method 3: YouTube page scraping approach
async function fetchWithPageScraping(videoId: string): Promise<string> {
  try {
    console.log(`Method 3: Trying page scraping for ${videoId}`);
    
    const response = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.status}`);
    }
    
    const html = await response.text();
    
    // Look for caption tracks in the page
    const captionRegex = /"captionTracks":\[(.*?)\]/;
    const match = html.match(captionRegex);
    
    if (match) {
      const captionsData = JSON.parse(`[${match[1]}]`);
      
      // Find English captions
      const englishCaption = captionsData.find((track: any) => 
        track.languageCode === 'en' || track.languageCode === 'en-US'
      );
      
      if (englishCaption && englishCaption.baseUrl) {
        const captionResponse = await fetch(englishCaption.baseUrl);
        if (captionResponse.ok) {
          const captionText = await captionResponse.text();
          const parsed = parseTranscriptResponse(captionText, 'xml');
          if (parsed && parsed.length > 50) {
            console.log(`Method 3 SUCCESS: Parsed ${parsed.length} characters`);
            return parsed;
          }
        }
      }
    }
    
    throw new Error('No captions found in page');
  } catch (error) {
    console.error('Method 3 failed:', error);
    throw error;
  }
}

// Enhanced transcript response parser
function parseTranscriptResponse(data: string, format: string): string {
  try {
    if (format === 'json3' && data.trim().startsWith('{')) {
      const jsonData = JSON.parse(data);
      if (jsonData.events) {
        return jsonData.events
          .filter((event: any) => event.segs)
          .map((event: any) => 
            event.segs.map((seg: any) => seg.utf8 || '').join('')
          )
          .join(' ')
          .replace(/\n+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      }
    }
    
    if (format === 'vtt') {
      return data
        .split('\n')
        .filter(line => 
          !line.includes('-->') && 
          !line.startsWith('WEBVTT') && 
          !line.match(/^\d+$/) &&
          line.trim().length > 0
        )
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
    
    // Default XML/SRV3 parsing
    let cleaned = data
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&nbsp;/g, ' ');
    
    const patterns = [
      /<text[^>]*>([^<]*)<\/text>/g,
      /<p[^>]*>([^<]*)<\/p>/g,
      /<span[^>]*>([^<]*)<\/span>/g
    ];
    
    for (const pattern of patterns) {
      const matches = [...cleaned.matchAll(pattern)];
      if (matches.length > 0) {
        return matches
          .map(match => match[1].trim())
          .filter(text => text.length > 0)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
      }
    }
    
    return '';
  } catch (error) {
    console.error('Parse error:', error);
    return '';
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url');

    if (!url) {
      return NextResponse.json(
        { error: 'YouTube URL is required' },
        { status: 400 }
      );
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      return NextResponse.json(
        { error: 'Invalid YouTube URL. Please provide a valid YouTube video URL or video ID.' },
        { status: 400 }
      );
    }

    console.log(`Starting transcript extraction for video: ${videoId}`);

    const methods = [
      { name: 'Python YouTube Transcript API', func: fetchWithPythonAPI },
      { name: 'Direct API', func: fetchWithDirectAPI },
      { name: 'Page Scraping', func: fetchWithPageScraping }
    ];

    let lastError = null;

    for (const method of methods) {
      try {
        console.log(`Attempting ${method.name}...`);
        const transcript = await method.func(videoId);
        
        if (transcript && transcript.length > 20) {
          console.log(`SUCCESS with ${method.name}: ${transcript.length} characters`);
          
          // Clean up the transcript
          const cleanedTranscript = transcript
            .replace(/\[Music\]/g, '')
            .replace(/\[Applause\]/g, '')
            .replace(/\[.*?\]/g, '') // Remove any other bracketed annotations
            .replace(/\s+/g, ' ')
            .trim();
            
          return NextResponse.json({ 
            transcript: cleanedTranscript,
            method: method.name,
            videoId: videoId,
            length: cleanedTranscript.length
          });
        }
      } catch (error) {
        console.error(`${method.name} failed:`, error instanceof Error ? error.message : error);
        lastError = error;
        continue;
      }
    }

    // If all methods fail
    console.error('All transcript extraction methods failed');
    
    return NextResponse.json(
      { 
        error: 'No subtitles available for this video. The video may not have captions enabled, or captions may be in a language other than English.',
        videoId: videoId,
        lastError: lastError instanceof Error ? lastError.message : 'Unknown error'
      },
      { status: 404 }
    );

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error occurred while processing the request',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
