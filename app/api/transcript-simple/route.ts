import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

// Extract video ID from YouTube URL
function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\\/|.*[?&]v=)|youtu\.be\/)([^"&?\\/\s]{11})/,
    /^([a-zA-Z0-9_-]{11})$/ // Direct video ID
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  
  return null;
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

    console.log(`Fetching transcript for video: ${videoId}`);

    // Use our Python CLI script
    return new Promise((resolve) => {
      const scriptPath = path.join(process.cwd(), 'cli_transcript.py');
      const python = spawn('python', [scriptPath, videoId, '--format', 'json']);
      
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
            // Try to extract transcript content from the output
            const lines = stdout.split('\n');
            const transcriptLines = lines.filter(line => 
              !line.includes('Successfully fetched transcript') && 
              !line.includes('Language:') && 
              !line.includes('Generated:') && 
              !line.includes('Segments:') && 
              !line.includes('TRANSCRIPT CONTENT') &&
              !line.includes('=====') &&
              line.trim().length > 0
            );
            
            const transcript = transcriptLines.join(' ').trim();
            
            if (transcript && transcript.length > 20) {
              console.log(`SUCCESS: Got ${transcript.length} characters`);
              resolve(NextResponse.json({ 
                transcript,
                videoId,
                method: 'Python CLI Script',
                length: transcript.length
              }));
            } else {
              resolve(NextResponse.json(
                { 
                  error: 'No subtitles available for this video. The video may not have captions enabled, or captions may be in a language other than English.',
                  videoId,
                  debug: { stdout, stderr }
                },
                { status: 404 }
              ));
            }
          } else {
            resolve(NextResponse.json(
              { 
                error: 'Failed to fetch transcript',
                videoId,
                debug: { stderr, code }
              },
              { status: 500 }
            ));
          }
        } catch (parseError) {
          console.error('Parse error:', parseError);
          resolve(NextResponse.json(
            { 
              error: 'Internal server error occurred while parsing transcript',
              videoId,
              debug: { stdout, stderr, parseError: parseError instanceof Error ? parseError.message : 'Unknown error' }
            },
            { status: 500 }
          ));
        }
      });
      
      python.on('error', (error) => {
        console.error('Python process error:', error);
        resolve(NextResponse.json(
          { 
            error: 'Python execution failed. Make sure Python and youtube-transcript-api are installed.',
            videoId,
            details: error.message
          },
          { status: 500 }
        ));
      });
    });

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