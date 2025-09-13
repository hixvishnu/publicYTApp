import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const videoId = 'dQw4w9WgXcQ'; // Rick Roll - known to have captions
    const results: any[] = [];

    // Test Method 1: youtube-transcript package
    try {
      const { YoutubeTranscript } = await import('youtube-transcript');
      const transcriptArray = await YoutubeTranscript.fetchTranscript(videoId);
      
      results.push({
        method: 'youtube-transcript',
        success: true,
        itemCount: transcriptArray.length,
        preview: transcriptArray.slice(0, 3).map(item => item.text).join(' '),
        totalLength: transcriptArray.map(item => item.text).join(' ').length
      });
    } catch (error) {
      results.push({
        method: 'youtube-transcript',
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }

    // Test Method 2: Direct timedtext API
    const apiUrls = [
      `https://www.youtube.com/api/timedtext?v=${videoId}&lang=en&fmt=srv3`,
      `https://www.youtube.com/api/timedtext?v=${videoId}&lang=en&fmt=json3`,
      `https://www.youtube.com/api/timedtext?v=${videoId}&lang=a.en&fmt=srv3`
    ];

    for (const url of apiUrls) {
      try {
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Referer': `https://www.youtube.com/watch?v=${videoId}`
          }
        });
        
        const text = await response.text();
        
        results.push({
          method: 'timedtext-api',
          url,
          success: response.ok && text.length > 0,
          status: response.status,
          contentLength: text.length,
          preview: text.substring(0, 200)
        });
      } catch (error) {
        results.push({
          method: 'timedtext-api',
          url,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    // Test different video IDs
    const testVideos = [
      { id: 'dQw4w9WgXcQ', title: 'Rick Astley - Never Gonna Give You Up' },
      { id: 'jNQXAC9IVRw', title: 'Me at the zoo (first YouTube video)' },
      { id: 'kJQP7kiw5Fk', title: 'Despacito' }
    ];

    for (const video of testVideos.slice(0, 1)) { // Test only first one to avoid timeout
      try {
        const { YoutubeTranscript } = await import('youtube-transcript');
        const transcriptArray = await YoutubeTranscript.fetchTranscript(video.id);
        
        results.push({
          method: 'test-video',
          videoId: video.id,
          title: video.title,
          success: true,
          transcriptLength: transcriptArray.map(item => item.text).join(' ').length,
          preview: transcriptArray.slice(0, 2).map(item => item.text).join(' ')
        });
      } catch (error) {
        results.push({
          method: 'test-video',
          videoId: video.id,
          title: video.title,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    return NextResponse.json({ 
      message: 'YouTube transcript extraction test results',
      videoId,
      results,
      summary: {
        total: results.length,
        successful: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length
      }
    });

  } catch (error) {
    return NextResponse.json(
      { 
        error: 'Test failed', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    );
  }
}
