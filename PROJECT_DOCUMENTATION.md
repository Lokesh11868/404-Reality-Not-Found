# Apocalypse Simulator Documentation

## 1. Overview

Apocalypse Simulator is a dystopian, cyberpunk-themed web application that dramatizes the end of the internet. It blends atmospheric UI, AI-driven storytelling, and interactive dashboards to deliver a chaotic "Codepocalypse" experience. The app is built with the Next.js App Router, styled with Tailwind CSS, and powered by Google Gemini for narrative responses.

## 2. Key Features

### 2.1 Dashboard
- Chaos metrics (`CHAOS LEVEL`, `SYSTEM HEALTH`, `REALITY STABILITY`, `AI SANITY`).
- Threat analysis (`components/threat-level.tsx`) and world stability (`components/world-state.tsx`).
- `ApocalypseCountdown` widget with live countdown.
- `EventLog` and `DoomscrollFeed` for streaming events.

### 2.2 Interaction Modules
- **Chaos Console** (`components/chaos-console.tsx`): Terminal-style command interface.
- **AI Chat** (`components/ai-chat.tsx`): Conversation with the chaotic Gemini persona.
- **Glitch Gallery** (`components/glitch-gallery.tsx`): Visual artifacts from a collapsing reality.
- **Error Archive & Legacy Transmissions** (`components/error-archive.tsx`, `components/legacy-archive.tsx`): System errors and user-submitted final messages.

### 2.3 Visual & Audio Experience
- Animated background (`components/animated-background.tsx`) with neon/glitch effects defined in `app/globals.css`.
- `stat-card.tsx` provides bold metrics without glowing artifacts.
- Optional Tone.js soundscape available in `components/apocalypse-audio.tsx` (disabled in current build but ready for integration).

## 3. Architecture

```
apocalypse-simulator/
├── app/
│   ├── api/chaos-ai/route.ts    # Gemini-backed text generation API
│   ├── layout.tsx               # Root layout with global styles
│   └── page.tsx                 # Main entry point with tabbed navigation
├── components/
│   ├── animated-background.tsx  # Visual ambience
│   ├── apocalypse-header.tsx    # Tab navigation and system clock
│   ├── dashboard.tsx            # Metric dashboard and widgets
│   ├── ...                      # Additional feature modules
├── lib/
│   └── mock-images.ts           # Data for Glitch Gallery
├── public/                      # Static assets
├── README.md
├── PROJECT_DOCUMENTATION.md     # (this document)
└── env.example                  # Gemini environment template
```

## 4. Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.9 + custom CSS effects (`app/globals.css`)
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **AI**: Google Gemini via `@ai-sdk/google`
- **State Management**: React hooks
- **Data Persistence**: Browser LocalStorage for legacy messages
- **Build Tooling**: pnpm / npm, Next.js compiler

## 5. Environment Setup

### 5.1 Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- Google Gemini API key (Google AI Studio)

### 5.2 Installation Steps

```bash
# clone repository
git clone <repo-url>
cd apocalypse-simulator

# install dependencies
pnpm install
# or
npm install --legacy-peer-deps  # if necessary due to peer conflicts

# copy environment template
cp env.example .env.local

# update .env.local with Gemini credentials
GEMINI_API_KEY=your_gemini_api_key
# optional
GEMINI_MODEL=models/gemini-1.5-flash
```

### 5.3 Running the Development Server

```bash
pnpm dev
# or
npm run dev
```

Navigate to `http://localhost:3000` and ensure the console reports successful compilation.

### 5.4 Production Build

```bash
pnpm build
pnpm start  # runs the optimized production server
```

## 6. Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key used by `app/api/chaos-ai/route.ts` | Yes |
| `GEMINI_MODEL` | Gemini text model ID (default `models/gemini-1.5-flash`) | No |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Optional alias for Gemini API key | No |
| `GOOGLE_GENERATIVE_AI_MODEL` | Optional alias for model ID | No |

> **Note:** The route automatically normalizes short model names. For example, setting `GEMINI_MODEL=gemini-1.5` is coerced to `models/gemini-1.5-pro`.

## 7. AI Integration (`app/api/chaos-ai/route.ts`)

- Validates API key and command input.
- Limits commands to 500 characters.
- Uses `generateText` with Gemini via `google(modelId)`.
- Normalizes model IDs to avoid `404` errors from unsupported models.
- Returns JSON `{ response: string }` with apocalyptic prose.
- Handles errors (auth, rate limit, missing model) with themed messages.

## 8. Styling & Customization

- Global styles defined in `app/globals.css` using Tailwind’s `@apply` and custom keyframes for glitch effects.
- Override color palette by editing CSS variables under `:root`.
- Stat cards can be customized in `components/stat-card.tsx` (current style uses `text-3xl` and themed colors).
- Background animations in `components/animated-background.tsx` can be tuned for performance.

## 9. Data & Content

- Mock imagery queries defined in `lib/mock-images.ts`. Each entry contains `title`, `description`, `imageQuery`, and `category`.
- `legacy-archive.tsx` persists user transmissions in `localStorage` under the key `apocalypse-legacy-messages`.
- Chaos console commands are stored in `components/chaos-console.tsx` with sample prompts.

## 10. Testing & Linting

- Run `pnpm lint` or `npm run lint` (if configured) to catch TypeScript/Tailwind issues.
- When `npm install` conflicts arise (e.g., due to `vaul` peer dependencies), use `npm install --legacy-peer-deps` or remove unused packages.
- Development server errors related to missing components usually indicate deleted files; check `app/page.tsx` imports.

## 11. Deployment

1. Ensure `.env.local` (with Gemini credentials) is configured on the deployment platform (Vercel, Netlify, etc.).
2. Build with `pnpm build`.
3. Deploy using your platform’s Next.js integration.
4. Verify AI endpoints by calling `/api/chaos-ai` post-deployment.

## 12. Troubleshooting

- **Gemini 404 errors**: Ensure model IDs include the `models/` prefix or use defaults; the API route now normalizes common variants.
- **API key errors**: Confirm `GEMINI_API_KEY` is set server-side; the route mirrors it to `GOOGLE_GENERATIVE_AI_API_KEY` automatically.
- **Image placeholders**: If Picsum/LoremFlickr fails, placeholder images in `glitch-gallery.tsx` show the artifact name.
- **TypeScript warnings**: Run `npm install` (or `pnpm install`) to restore `node_modules`.
- **Performance**: Reduce animation intensity in `app/globals.css` and limit particle counts (`apocalypse-weather.tsx`) if re-enabled.

## 13. Change Log Highlights

- Migrated AI from OpenAI to Google Gemini (`app/api/chaos-ai/route.ts`, `env.example`, `README.md`).
- Added model normalization helper to avoid unsupported Gemini endpoints.
- Removed obsolete `Before Apocalypse` page and related assets.
- Enlarged stat font sizes and removed neon glow effects.
- Updated documentation to reflect new setup requirements.

For detailed history, refer to `CHANGELOG.md`.

## 14. Contribution Guide

1. Fork and clone the repository.
2. Create a feature branch: `git checkout -b feature/my-feature`.
3. Install dependencies and run `pnpm dev`.
4. Ensure linting and TypeScript checks pass.
5. Submit a pull request with a clear summary and screenshots where applicable.

## 15. Support & Contact

For questions or support:
- File an issue in the repository.
- Reach out via provided channels (e.g., project discussion board).

---

**Apocalypse Simulator** — crafted for Codepocalypse, celebrating bizarre ambition and the joy of shipping before the internet ends.
