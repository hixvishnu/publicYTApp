#!/usr/bin/env python3
"""
Interactive YouTube Transcript Fetcher
Allows user to input video URL or ID interactively
"""

from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api.formatters import TextFormatter, JSONFormatter

def extract_video_id(url_or_id):
    """Extract video ID from YouTube URL or return ID if already provided"""
    if 'youtube.com/watch?v=' in url_or_id:
        return url_or_id.split('v=')[1].split('&')[0]
    elif 'youtu.be/' in url_or_id:
        return url_or_id.split('youtu.be/')[1].split('?')[0]
    else:
        return url_or_id

def list_available_transcripts(video_id):
    """List all available transcripts for a video"""
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript_list = ytt_api.list(video_id)
        
        print("\nAvailable transcripts:")
        languages = []
        for i, transcript in enumerate(transcript_list, 1):
            print(f"{i}. {transcript.language} ({transcript.language_code}) - Generated: {transcript.is_generated}")
            languages.append(transcript.language_code)
        
        return languages
    except Exception as e:
        print(f"Error listing transcripts: {e}")
        return []

def fetch_transcript(video_id, languages=None):
    """Fetch transcript for given video ID"""
    try:
        ytt_api = YouTubeTranscriptApi()
        
        if languages:
            transcript = ytt_api.fetch(video_id, languages=languages)
        else:
            transcript = ytt_api.fetch(video_id)
        
        print(f"\nSuccessfully fetched transcript!")
        print(f"Video ID: {transcript.video_id}")
        print(f"Language: {transcript.language} ({transcript.language_code})")
        print(f"Is Generated: {transcript.is_generated}")
        print(f"Total segments: {len(transcript)}")
        
        return transcript
        
    except Exception as e:
        print(f"Error fetching transcript: {e}")
        return None

def display_transcript(transcript, max_segments=None):
    """Display transcript content"""
    if not transcript:
        return
    
    print("\n" + "="*60)
    print("TRANSCRIPT CONTENT")
    print("="*60)
    
    segments_to_show = transcript if max_segments is None else transcript[:max_segments]
    
    for i, snippet in enumerate(segments_to_show, 1):
        timestamp = f"[{snippet.start:.1f}s]"
        print(f"{timestamp:>8} {snippet.text}")
    
    if max_segments and len(transcript) > max_segments:
        print(f"\n... ({len(transcript) - max_segments} more segments)")

def save_transcript(transcript, video_id, format_type='txt'):
    """Save transcript to file"""
    if not transcript:
        return False
    
    try:
        filename = f"{video_id}_transcript.{format_type}"
        
        if format_type == 'txt':
            formatter = TextFormatter()
            content = formatter.format_transcript(transcript)
        elif format_type == 'json':
            formatter = JSONFormatter()
            content = formatter.format_transcript(transcript, indent=2)
        else:
            # Raw text format
            content = "\n".join([snippet.text for snippet in transcript])
        
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"Transcript saved as: {filename}")
        return True
        
    except Exception as e:
        print(f"Error saving transcript: {e}")
        return False

def main():
    """Main interactive function"""
    print("🎥 YouTube Transcript API - Interactive Fetcher")
    print("=" * 50)
    
    while True:
        # Get video input from user
        video_input = input("\nEnter YouTube video URL or ID (or 'quit' to exit): ").strip()
        
        if video_input.lower() in ['quit', 'q', 'exit']:
            print("Goodbye!")
            break
        
        if not video_input:
            print("Please enter a valid YouTube URL or video ID.")
            continue
        
        video_id = extract_video_id(video_input)
        print(f"\nProcessing video ID: {video_id}")
        
        # List available transcripts
        available_languages = list_available_transcripts(video_id)
        
        if not available_languages:
            print("No transcripts available for this video.")
            continue
        
        # Ask user for language preference
        if len(available_languages) > 1:
            lang_input = input(f"\nEnter preferred language codes (comma-separated) or press Enter for default: ").strip()
            if lang_input:
                preferred_languages = [lang.strip() for lang in lang_input.split(',')]
            else:
                preferred_languages = None
        else:
            preferred_languages = None
        
        # Fetch transcript
        transcript = fetch_transcript(video_id, preferred_languages)
        
        if transcript:
            # Ask if user wants to see the transcript
            show_choice = input(f"\nShow transcript? (y/n/partial): ").strip().lower()
            
            if show_choice in ['y', 'yes']:
                display_transcript(transcript)
            elif show_choice in ['p', 'partial']:
                try:
                    num_segments = int(input("How many segments to show? "))
                    display_transcript(transcript, num_segments)
                except ValueError:
                    display_transcript(transcript, 10)  # Default to 10
            
            # Ask if user wants to save
            save_choice = input(f"\nSave transcript to file? (y/n): ").strip().lower()
            
            if save_choice in ['y', 'yes']:
                format_choice = input("Format (txt/json): ").strip().lower()
                if format_choice not in ['txt', 'json']:
                    format_choice = 'txt'
                save_transcript(transcript, video_id, format_choice)
        
        print("\n" + "-" * 50)

if __name__ == "__main__":
    main()