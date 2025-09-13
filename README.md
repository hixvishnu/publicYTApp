# YT Transcript - YouTube to Transcript Converter

A free, fast, and simple YouTube transcript extraction tool built with Next.js 14. Extract transcripts from YouTube videos using captions or auto-generated subtitles.

## ✨ Features

- 🚀 **Fast Transcript Extraction** - Get transcripts in seconds
- 🎯 **100% Free & Simple** - No registration required
- 📄 **Copy or Download** - One-click transcript copying and downloading
- 📱 **Responsive Design** - Works on all devices
- 🔒 **Privacy-Focused** - No data storage or tracking
- 🌐 **SEO-Friendly** - Optimized meta tags and structure

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Transcript API**: YouTube's internal timedtext API + youtube-transcript package fallback
- **Icons**: Lucide React

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── transcript/          # YouTube transcript extraction API
│   ├── contact/                 # Contact form page
│   ├── dont-share/              # Privacy info page
│   ├── privacy/                 # Privacy policy page
│   ├── terms/                   # Terms and conditions page
│   ├── transcrip/              # Transcript display page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── Header.tsx              # Navigation header
│   └── Footer.tsx              # Site footer
├── lib/
│   └── utils.ts                # Utility functions
└── package.json
```

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔄 How It Works

1. **Input**: User pastes a YouTube URL on the home page
2. **Processing**: The app redirects to `/transcrip?url=YOUTUBE_URL`
3. **API Call**: The transcript page calls `/api/transcript?url=YOUTUBE_URL`
4. **Extraction**: The API tries multiple methods to extract captions:
   - YouTube's timedtext API (primary method)
   - youtube-transcript package (fallback)
5. **Display**: Transcript is shown with copy/download options

## 📡 API Endpoints

### `GET /api/transcript`
Extract transcript from a YouTube video.

**Query Parameters:**
- `url` (required): YouTube video URL

**Success Response:**
```json
{
  "transcript": "Video transcript text..."
}
```

**Error Response:**
```json
{
  "error": "Error message"
}
```

## 📄 Pages

- `/` - Home page with URL input
- `/transcrip` - Transcript display page
- `/contact` - Contact form
- `/privacy` - Privacy policy
- `/terms` - Terms and conditions
- `/dont-share` - Data sharing policy

## 🎯 Transcript Extraction Methods

The application uses a two-tier approach for maximum reliability:

### Primary Method: YouTube TimedText API
- Direct access to YouTube's caption data
- Supports multiple languages (en, en-US, en-GB, auto)
- Multiple formats (XML, JSON)
- No API key required

### Fallback Method: youtube-transcript Package
- npm package that scrapes YouTube caption data
- Used when timedtext API fails
- Provides additional reliability

## 🌍 Environment Variables

No environment variables are required. The application runs entirely client-side and server-side without external API keys.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel
The app is ready to deploy to Vercel with zero configuration:

1. Push to GitHub
2. Connect to Vercel
3. Deploy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## ⚠️ Known Issues

- Some YouTube videos may not have captions available
- Auto-generated captions may have lower accuracy
- Rate limiting may occur with excessive requests

## 🔧 Troubleshooting

### Transcript Not Loading
- Ensure the YouTube video has captions enabled
- Try videos with confirmed subtitles
- Check browser console for errors

### Development Issues
- Ensure Node.js 18+ is installed
- Clear `.next` folder and reinstall dependencies
- Check that port 3000 is available

## 📝 License

MIT License - feel free to use for personal or commercial projects.

## 💬 Support

For support, please use the contact form at `/contact` or create an issue on GitHub.

## 🎬 Example Usage

1. Go to [http://localhost:3000](http://localhost:3000)
2. Paste a YouTube URL like: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
3. Click "Get Transcript"
4. View, copy, or download the extracted transcript

## 🔗 Live Demo

Visit the live application to try it out with your favorite YouTube videos!

---

Built with ❤️ using Next.js 14 and TypeScript