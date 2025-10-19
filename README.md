# 🌋 Apocalypse Simulator

A dystopian, cyberpunk-themed web application that simulates the end times with real-time chaos metrics, AI consciousness monitoring, and interactive apocalyptic features.

## ✨ Features

### 📊 Dashboard
- **Real-time Metrics**: Monitor Chaos Level, System Health, Reality Stability, and AI Sanity
- **Threat Level Monitoring**: Dynamic threat assessment with visual indicators
- **World State Tracking**: Track reality integrity, AI consciousness, entropy levels, and dimensional stability
- **Apocalypse Countdown**: Live countdown to the end times
- **Event Log**: Real-time system events and anomalies
- **Doomscroll Feed**: Apocalyptic news and updates

### 💻 Chaos Console
- Interactive terminal-style interface
- Execute commands to query the apocalypse simulator
- AI-powered responses for system queries
- Built-in commands: `help`, `status`, `reality-check`, `ai-status`, `chaos-level`, `system-scan`, `clear`

### 🤖 AI Chat Interface
- Conversational AI powered by OpenAI
- Apocalyptic-themed responses
- Real-time message history
- Dramatic, end-times personality

### 🖼️ Glitch Gallery
- Visual artifacts from the apocalypse
- Filter by category: reality, chaos, system, entity, artifact, monument, vehicle, instrument, tradition, landscape, machine, people
- Interactive 3D card effects
- Detailed image viewer with metadata

### 📜 Error Archive
- Comprehensive error logging system
- Severity-based filtering (Critical, High, Medium, Low)
- Stack trace viewing
- Affected system tracking

### 💬 Legacy Archive (Final Transmissions)
- Leave messages for future generations
- Anonymous or named transmissions
- Like and interact with messages
- Broadcast mode for highlighting important messages
- LocalStorage persistence

### 🎨 Visual Effects
- Animated cyberpunk background
- Glitch effects and scan lines
- Neon text effects
- Responsive design
- Dark theme with accent colors

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd apocalypse-simulator
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env.local
   
   # Edit .env.local and add your Gemini API key
   GEMINI_API_KEY=your_api_key
   GEMINI_MODEL=models/gemini-1.5-flash # optional override
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15.2.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **AI Core**: Chaos Engine powered by Google Gemini via Vercel AI SDK
- **Animations**: Tailwind CSS Animate
- **State Management**: React Hooks
- **Storage**: LocalStorage (for Legacy Archive and Image Storage)

## 📁 Project Structure

```
apocalypse-simulator/
├── app/
│   ├── api/
│   │   └── chaos-ai/          # AI API route
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page
├── components/
│   ├── ui/                    # Reusable UI components
│   ├── ai-chat.tsx            # AI chat interface
│   ├── apocalypse-countdown.tsx
│   ├── apocalypse-header.tsx  # Navigation header
│   ├── animated-background.tsx
│   ├── chaos-console.tsx      # Terminal interface
│   ├── control-panel.tsx      # Settings panel
│   ├── dashboard.tsx          # Main dashboard
│   ├── doomscroll-feed.tsx    # News feed
│   ├── error-archive.tsx      # Error logging
│   ├── event-log.tsx          # Event logging
│   ├── glitch-gallery.tsx     # Image gallery
│   ├── image-storage.tsx      # Image upload/storage
│   ├── legacy-archive.tsx     # Message board
│   ├── stat-card.tsx          # Metric cards
│   ├── system-status.tsx      # System monitoring
│   ├── threat-level.tsx       # Threat indicator
│   └── world-state.tsx        # World metrics
├── lib/
│   ├── mock-images.ts         # Cultural heritage data
│   └── utils.ts               # Utility functions
├── public/                    # Static assets
├── styles/                    # Additional styles
├── .gitignore
├── components.json            # shadcn/ui config
├── next.config.mjs            # Next.js config
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## 🎮 Usage

### Navigation
Use the header tabs to switch between different sections:
- **DASHBOARD**: Main overview with real-time metrics
- **CONSOLE**: Interactive terminal for system queries
- **AI CHAT**: Conversational interface with the apocalypse AI
- **GALLERY**: Browse visual artifacts
- **ARCHIVE**: View system errors and logs
- **LEGACY**: Leave messages for the future
- **IMAGES**: Browse global heritage or upload personal memories

### Console Commands
- `help` - Display available commands
- `status` - Check system status
- `reality-check` - Verify reality integrity
- `ai-status` - Query AI consciousness level
- `chaos-level` - Check current chaos metrics
- `system-scan` - Perform full system scan
- `clear` - Clear console output
- Any other text - Get AI-powered response

### Image Upload
1. Navigate to the **IMAGES** tab
2. Click **MY MEMORIES**
3. Fill in title, description, and category
4. Click the upload area to select an image
5. Images are stored locally in your browser

### Leaving Messages
1. Navigate to the **LEGACY** tab
2. Click **LEAVE MESSAGE**
3. Write your transmission
4. Optionally add your name or post anonymously
5. Click **TRANSMIT MESSAGE**



### Theme Colors
Edit `app/globals.css` to customize the color scheme:
```css
:root {
  --primary: 0 100% 50%;      /* Cyan */
  --secondary: 0 100% 50%;    /* Red */
  /* ... */
}
```

### Mock Data
Edit `lib/mock-images.ts` to add or modify cultural heritage items.

## 🌐 API Routes

### POST /api/chaos-ai
Processes user commands and returns AI-generated responses.

**Request:**
```json
{
  "command": "string"
}
```

**Response:**
```json
{
  "response": "string"
}
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |
| `GEMINI_MODEL` | AI model to use (default: models/gemini-1.5-flash) | No |

## 🐛 Known Issues

- TypeScript errors may appear if dependencies are not installed
- Images use Unsplash API which may have rate limits
- LocalStorage has size limitations (~5-10MB per domain)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- Icons from [Lucide](https://lucide.dev/)
- AI powered by [Google Gemini](https://googleaistudio.com/)
- Images from [Unsplash](https://unsplash.com/)

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**⚠️ WARNING**: This is a simulation. No actual apocalypse is occurring. Probably.
