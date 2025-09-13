#!/usr/bin/env python3
"""
Simple YouTube Transcript Fetcher
Quick and easy transcript retrieval
"""

from youtube_transcript_api import YouTubeTranscriptApi

def get_transcript(video_id_or_url):
    """Get transcript from YouTube video ID or URL"""
    
    # Extract video ID from URL if needed
    if 'youtube.com/watch?v=' in video_id_or_url:
        video_id = video_id_or_url.split('v=')[1].split('&')[0]
    elif 'youtu.be/' in video_id_or_url:
        video_id = video_id_or_url.split('youtu.be/')[1].split('?')[0]
    else:
        video_id = video_id_or_url
    
    try:
        # Create API instance and fetch transcript
        ytt_api = YouTubeTranscriptApi()
        transcript = ytt_api.fetch(video_id)
        
        print(f"Successfully fetched transcript for video: {video_id}")
        print(f"Language: {transcript.language}")
        print(f"Total segments: {len(transcript)}")
        print("-" * 50)
        
        # Print all transcript text
        full_text = ""
        for snippet in transcript:
            full_text += snippet.text + " "
        
        print(full_text.strip())
        
        return transcript
        
    except Exception as e:
        print(f"Error: {e}")
        return None

if __name__ == "__main__":
    # Example usage - replace with your video ID or URL
    video_input = "jPZEJHJPwCs"  # TED talk example
    
    # Or use a full URL:
    # video_input = "https://www.youtube.com/watch?v=jPZEJHJPwCs"
    
    print("Fetching YouTube transcript...")
    transcript = get_transcript(video_input)