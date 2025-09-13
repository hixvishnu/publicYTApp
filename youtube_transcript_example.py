#!/usr/bin/env python3
"""
YouTube Transcript API Example
This script demonstrates various ways to use the youtube-transcript-api
"""

from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api.formatters import TextFormatter, JSONFormatter, SRTFormatter

def get_video_id_from_url(youtube_url):
    """Extract video ID from YouTube URL"""
    if 'youtube.com/watch?v=' in youtube_url:
        return youtube_url.split('v=')[1].split('&')[0]
    elif 'youtu.be/' in youtube_url:
        return youtube_url.split('youtu.be/')[1].split('?')[0]
    else:
        # Assume it's already a video ID
        return youtube_url

def basic_transcript_fetch(video_id):
    """Basic transcript fetching example"""
    print(f"Fetching transcript for video ID: {video_id}")
    
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript = ytt_api.fetch(video_id)
        
        print(f"Video ID: {transcript.video_id}")
        print(f"Language: {transcript.language}")
        print(f"Language Code: {transcript.language_code}")
        print(f"Is Generated: {transcript.is_generated}")
        print(f"Total snippets: {len(transcript)}")
        print("\nFirst 3 transcript snippets:")
        
        for i, snippet in enumerate(transcript[:3]):
            print(f"{i+1}. [{snippet.start:.2f}s - {snippet.start + snippet.duration:.2f}s]: {snippet.text}")
        
        return transcript
        
    except Exception as e:
        print(f"Error fetching transcript: {e}")
        return None

def list_available_transcripts(video_id):
    """List all available transcripts for a video"""
    print(f"\nListing available transcripts for video ID: {video_id}")
    
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript_list = ytt_api.list(video_id)
        
        print("Available transcripts:")
        for transcript in transcript_list:
            print(f"- Language: {transcript.language} ({transcript.language_code})")
            print(f"  Generated: {transcript.is_generated}")
            print(f"  Translatable: {transcript.is_translatable}")
            if transcript.translation_languages:
                print(f"  Can translate to: {len(transcript.translation_languages)} languages")
            print()
            
    except Exception as e:
        print(f"Error listing transcripts: {e}")

def fetch_specific_language(video_id, languages=['en', 'de']):
    """Fetch transcript in specific languages (priority order)"""
    print(f"\nFetching transcript in languages: {languages}")
    
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript = ytt_api.fetch(video_id, languages=languages)
        
        print(f"Retrieved transcript in: {transcript.language} ({transcript.language_code})")
        return transcript
        
    except Exception as e:
        print(f"Error fetching specific language transcript: {e}")
        return None

def translate_transcript(video_id, target_language='es'):
    """Translate transcript to another language"""
    print(f"\nTranslating transcript to: {target_language}")
    
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript_list = ytt_api.list(video_id)
        
        # Find English transcript
        transcript = transcript_list.find_transcript(['en'])
        
        # Translate it
        translated_transcript = transcript.translate(target_language)
        fetched_translated = translated_transcript.fetch()
        
        print(f"Translated to: {fetched_translated.language} ({fetched_translated.language_code})")
        print("First 2 translated snippets:")
        for i, snippet in enumerate(fetched_translated[:2]):
            print(f"{i+1}. {snippet.text}")
            
        return fetched_translated
        
    except Exception as e:
        print(f"Error translating transcript: {e}")
        return None

def save_transcript_formats(transcript, video_id):
    """Save transcript in different formats"""
    if not transcript:
        print("No transcript to save")
        return
    
    print(f"\nSaving transcript in different formats...")
    
    try:
        # Save as plain text
        text_formatter = TextFormatter()
        text_content = text_formatter.format_transcript(transcript)
        
        with open(f'{video_id}_transcript.txt', 'w', encoding='utf-8') as f:
            f.write(text_content)
        print(f"Saved as: {video_id}_transcript.txt")
        
        # Save as JSON
        json_formatter = JSONFormatter()
        json_content = json_formatter.format_transcript(transcript, indent=2)
        
        with open(f'{video_id}_transcript.json', 'w', encoding='utf-8') as f:
            f.write(json_content)
        print(f"Saved as: {video_id}_transcript.json")
        
        # Save as SRT (subtitle format)
        srt_formatter = SRTFormatter()
        srt_content = srt_formatter.format_transcript(transcript)
        
        with open(f'{video_id}_transcript.srt', 'w', encoding='utf-8') as f:
            f.write(srt_content)
        print(f"Saved as: {video_id}_transcript.srt")
        
    except Exception as e:
        print(f"Error saving transcript: {e}")

def main():
    """Main function to demonstrate the API"""
    
    # Example video ID (replace with your own)
    # This is a popular TED talk that usually has transcripts
    video_id = "jPZEJHJPwCs"  # "Do schools kill creativity?" TED talk
    
    # You can also use a YouTube URL
    youtube_url = "https://www.youtube.com/watch?v=jPZEJHJPwCs"
    video_id = get_video_id_from_url(youtube_url)
    
    print("YouTube Transcript API Demo")
    print("=" * 40)
    
    # 1. List available transcripts
    list_available_transcripts(video_id)
    
    # 2. Basic transcript fetch
    transcript = basic_transcript_fetch(video_id)
    
    # 3. Fetch in specific language
    transcript = fetch_specific_language(video_id, ['en'])
    
    # 4. Translate transcript
    translate_transcript(video_id, 'es')  # Translate to Spanish
    
    # 5. Save transcript in different formats
    if transcript:
        save_transcript_formats(transcript, video_id)
    
    print("\nDemo completed!")

if __name__ == "__main__":
    main()