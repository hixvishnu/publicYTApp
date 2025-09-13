#!/usr/bin/env python3
"""
Command-line YouTube Transcript Fetcher
Usage: python cli_transcript.py [OPTIONS] VIDEO_ID_OR_URL
"""

import argparse
import sys
from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api.formatters import TextFormatter, JSONFormatter, SRTFormatter

def extract_video_id(url_or_id):
    """Extract video ID from YouTube URL or return ID if already provided"""
    if 'youtube.com/watch?v=' in url_or_id:
        return url_or_id.split('v=')[1].split('&')[0]
    elif 'youtu.be/' in url_or_id:
        return url_or_id.split('youtu.be/')[1].split('?')[0]
    else:
        return url_or_id

def list_transcripts(video_id):
    """List available transcripts for a video"""
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript_list = ytt_api.list(video_id)
        
        print(f"Available transcripts for video {video_id}:")
        print("-" * 40)
        for transcript in transcript_list:
            status = "Auto-generated" if transcript.is_generated else "Manual"
            translatable = "Translatable" if transcript.is_translatable else "Not translatable"
            print(f"• {transcript.language} ({transcript.language_code}) - {status}, {translatable}")
        
        return True
    except Exception as e:
        print(f"Error listing transcripts: {e}")
        return False

def fetch_and_save_transcript(video_id, languages=None, output_file=None, format_type='txt', translate_to=None):
    """Fetch transcript and optionally save to file"""
    try:
        ytt_api = YouTubeTranscriptApi()
        
        # Fetch transcript
        if languages:
            transcript = ytt_api.fetch(video_id, languages=languages)
        else:
            transcript = ytt_api.fetch(video_id)
        
        # Translate if requested
        if translate_to:
            transcript_list = ytt_api.list(video_id)
            original_transcript = transcript_list.find_transcript(languages or ['en'])
            translated_transcript = original_transcript.translate(translate_to)
            transcript = translated_transcript.fetch()
        
        print(f"Successfully fetched transcript for video: {video_id}")
        print(f"Language: {transcript.language} ({transcript.language_code})")
        print(f"Generated: {transcript.is_generated}")
        print(f"Segments: {len(transcript)}")
        
        # Format transcript
        if format_type == 'json':
            formatter = JSONFormatter()
            content = formatter.format_transcript(transcript, indent=2)
        elif format_type == 'srt':
            formatter = SRTFormatter()
            content = formatter.format_transcript(transcript)
        else:  # txt or raw
            formatter = TextFormatter()
            content = formatter.format_transcript(transcript)
        
        # Save to file or print to stdout
        if output_file:
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Transcript saved to: {output_file}")
        else:
            print("\n" + "="*60)
            print("TRANSCRIPT CONTENT")
            print("="*60)
            print(content)
        
        return True
        
    except Exception as e:
        print(f"Error: {e}")
        return False

def main():
    """Main CLI function"""
    parser = argparse.ArgumentParser(
        description="Fetch YouTube video transcripts using the YouTube Transcript API",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  python cli_transcript.py dQw4w9WgXcQ
  python cli_transcript.py "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  python cli_transcript.py dQw4w9WgXcQ --languages en,es --format json
  python cli_transcript.py dQw4w9WgXcQ --output transcript.txt
  python cli_transcript.py dQw4w9WgXcQ --list-only
  python cli_transcript.py dQw4w9WgXcQ --translate es
        """
    )
    
    parser.add_argument(
        'video',
        help='YouTube video ID or URL'
    )
    
    parser.add_argument(
        '--languages', '-l',
        help='Comma-separated list of preferred language codes (e.g., en,es,fr)',
        default=None
    )
    
    parser.add_argument(
        '--format', '-f',
        choices=['txt', 'json', 'srt'],
        default='txt',
        help='Output format (default: txt)'
    )
    
    parser.add_argument(
        '--output', '-o',
        help='Output file path (if not specified, prints to stdout)',
        default=None
    )
    
    parser.add_argument(
        '--translate', '-t',
        help='Translate transcript to specified language code',
        default=None
    )
    
    parser.add_argument(
        '--list-only',
        action='store_true',
        help='Only list available transcripts, don\'t fetch content'
    )
    
    args = parser.parse_args()
    
    # Extract video ID
    video_id = extract_video_id(args.video)
    
    if args.list_only:
        # Just list available transcripts
        success = list_transcripts(video_id)
    else:
        # Parse languages
        languages = None
        if args.languages:
            languages = [lang.strip() for lang in args.languages.split(',')]
        
        # Generate output filename if not specified but format requires it
        output_file = args.output
        if not output_file and args.format != 'txt':
            output_file = f"{video_id}_transcript.{args.format}"
        
        # Fetch and save transcript
        success = fetch_and_save_transcript(
            video_id=video_id,
            languages=languages,
            output_file=output_file,
            format_type=args.format,
            translate_to=args.translate
        )
    
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()