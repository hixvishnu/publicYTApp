# YouTube Transcript API Usage Guide

This directory contains several Python scripts to help you use the YouTube Transcript API for extracting transcripts from YouTube videos.

## Installation

The YouTube Transcript API has been installed. If you need to install it again:

```bash
pip install youtube-transcript-api
```

## Available Scripts

### 1. `simple_transcript.py` - Quick Start
The simplest way to get a transcript:

```bash
python simple_transcript.py
```

Edit the `video_input` variable in the script to use your own video ID or URL.

### 2. `interactive_transcript.py` - Interactive Mode
Run an interactive session where you can input video URLs:

```bash
python interactive_transcript.py
```

Features:
- Enter video URLs or IDs interactively
- List available transcript languages
- Choose specific languages
- Preview transcripts (full or partial)
- Save to different formats (txt, json)

### 3. `cli_transcript.py` - Command Line Tool
Use from command line with various options:

```bash
# Basic usage
python cli_transcript.py "VIDEO_ID_OR_URL"

# List available transcripts only
python cli_transcript.py "VIDEO_ID_OR_URL" --list-only

# Specify language preference
python cli_transcript.py "VIDEO_ID_OR_URL" --languages en,es

# Save to file
python cli_transcript.py "VIDEO_ID_OR_URL" --output transcript.txt

# Export as JSON
python cli_transcript.py "VIDEO_ID_OR_URL" --format json --output transcript.json

# Export as SRT (subtitles)
python cli_transcript.py "VIDEO_ID_OR_URL" --format srt --output transcript.srt

# Translate transcript
python cli_transcript.py "VIDEO_ID_OR_URL" --translate es
```

### 4. `youtube_transcript_example.py` - Complete Example
Comprehensive example showing all API features:

```bash
python youtube_transcript_example.py
```

## Basic Python Usage

Here's a simple example you can use in your own code:

```python
from youtube_transcript_api import YouTubeTranscriptApi

# Extract video ID from URL (if needed)
def get_video_id(url):
    if 'youtube.com/watch?v=' in url:
        return url.split('v=')[1].split('&')[0]
    elif 'youtu.be/' in url:
        return url.split('youtu.be/')[1].split('?')[0]
    return url

# Get transcript
def get_transcript(video_id):
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript = ytt_api.fetch(video_id)
        
        # Extract text from all segments
        full_text = " ".join([segment.text for segment in transcript])
        
        return {
            'success': True,
            'language': transcript.language,
            'text': full_text,
            'segments': len(transcript)
        }
    except Exception as e:
        return {
            'success': False,
            'error': str(e)
        }

# Example usage
video_url = "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
video_id = get_video_id(video_url)
result = get_transcript(video_id)

if result['success']:
    print(f"Language: {result['language']}")
    print(f"Segments: {result['segments']}")
    print(f"Text: {result['text'][:200]}...")  # First 200 chars
else:
    print(f"Error: {result['error']}")
```

## Advanced Features

### Multiple Languages
```python
# Try multiple languages in priority order
transcript = ytt_api.fetch(video_id, languages=['en', 'es', 'fr'])
```

### Translation
```python
# List available transcripts and translate
transcript_list = ytt_api.list(video_id)
transcript = transcript_list.find_transcript(['en'])
translated = transcript.translate('es').fetch()
```

### Different Formats
```python
from youtube_transcript_api.formatters import TextFormatter, JSONFormatter, SRTFormatter

# Format as plain text
text_formatter = TextFormatter()
text_output = text_formatter.format_transcript(transcript)

# Format as JSON
json_formatter = JSONFormatter()
json_output = json_formatter.format_transcript(transcript, indent=2)

# Format as SRT subtitles
srt_formatter = SRTFormatter()
srt_output = srt_formatter.format_transcript(transcript)
```

## Common Use Cases

### 1. Extract Video Content for Analysis
```python
def analyze_video_content(video_url):
    video_id = get_video_id(video_url)
    ytt_api = YouTubeTranscriptApi()
    transcript = ytt_api.fetch(video_id)
    
    full_text = " ".join([segment.text for segment in transcript])
    
    # Now you can analyze the text
    word_count = len(full_text.split())
    return {
        'video_id': video_id,
        'language': transcript.language,
        'word_count': word_count,
        'content': full_text
    }
```

### 2. Create Subtitles File
```python
def create_subtitles(video_url, output_file):
    video_id = get_video_id(video_url)
    ytt_api = YouTubeTranscriptApi()
    transcript = ytt_api.fetch(video_id)
    
    from youtube_transcript_api.formatters import SRTFormatter
    formatter = SRTFormatter()
    srt_content = formatter.format_transcript(transcript)
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(srt_content)
```

### 3. Batch Processing
```python
def process_multiple_videos(video_urls):
    results = []
    for url in video_urls:
        try:
            video_id = get_video_id(url)
            ytt_api = YouTubeTranscriptApi()
            transcript = ytt_api.fetch(video_id)
            
            results.append({
                'url': url,
                'success': True,
                'language': transcript.language,
                'segments': len(transcript)
            })
        except Exception as e:
            results.append({
                'url': url,
                'success': False,
                'error': str(e)
            })
    
    return results
```

## Troubleshooting

### Common Errors:

1. **No transcript available**: Not all videos have transcripts
2. **Video unavailable**: The video might be private, deleted, or restricted
3. **Language not found**: Try different language codes or check available languages first
4. **Rate limiting**: YouTube may temporarily block requests from your IP

### Solutions:

```python
# Check available transcripts first
def check_available_transcripts(video_id):
    try:
        ytt_api = YouTubeTranscriptApi()
        transcript_list = ytt_api.list(video_id)
        
        languages = []
        for transcript in transcript_list:
            languages.append({
                'language': transcript.language,
                'code': transcript.language_code,
                'generated': transcript.is_generated
            })
        return languages
    except Exception as e:
        print(f"Error: {e}")
        return []
```

## Tips

1. Always check if transcripts are available before fetching
2. Use language codes (e.g., 'en', 'es') for better reliability
3. Handle exceptions gracefully in production code
4. Consider using auto-generated transcripts if manual ones aren't available
5. Be respectful of YouTube's rate limits

## Example Video IDs for Testing

Here are some popular videos that typically have transcripts:
- `jPZEJHJPwCs` - TED Talk (may not always work)
- Try educational channels, TED talks, or videos with good accessibility support

Remember to replace these with your own video IDs when testing!