# 🚀 Setup Guide

This guide will help you set up and run the Apocalypse Simulator on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **pnpm** (recommended) or npm
  - Install pnpm: `npm install -g pnpm`
  - Verify installation: `pnpm --version`

- **OpenAI API Key**
  - Sign up at: https://platform.openai.com/
  - Create an API key at: https://platform.openai.com/api-keys

## Step-by-Step Installation

### 1. Install Dependencies

Open a terminal in the project directory and run:

```bash
pnpm install
```

Or if using npm:

```bash
npm install
```

This will install all required packages including:
- Next.js 15.2.4
- React 19
- TypeScript
- Tailwind CSS
- Radix UI components
- OpenAI SDK
- And more...

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# On Windows (PowerShell)
Copy-Item env.example .env.local

# On macOS/Linux
cp env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important:** Never commit your `.env.local` file to version control. It's already in `.gitignore`.

### 3. Run the Development Server

Start the development server:

```bash
pnpm dev
```

Or with npm:

```bash
npm run dev
```

You should see output like:

```
▲ Next.js 15.2.4
- Local:        http://localhost:3000
- Ready in 2.3s
```

### 4. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

You should see the Apocalypse Simulator dashboard!

## Troubleshooting

### TypeScript Errors

If you see TypeScript errors in your IDE:

1. Ensure dependencies are installed: `pnpm install`
2. Restart your IDE/editor
3. Check that `node_modules` folder exists
4. Try: `pnpm dlx @types/node@latest`

### API Key Errors

If you see "AI CORE OFFLINE - API KEY NOT CONFIGURED":

1. Verify `.env.local` exists in the root directory
2. Check that `OPENAI_API_KEY` is set correctly
3. Ensure there are no extra spaces or quotes
4. Restart the development server after changing `.env.local`

### Port Already in Use

If port 3000 is already in use:

```bash
# Use a different port
pnpm dev -- -p 3001
```

### Image Loading Issues

If images don't load:

1. Check your internet connection (images use Unsplash API)
2. Unsplash has rate limits - wait a few minutes if you hit them
3. Fallback placeholder images will show if Unsplash fails

### Build Errors

If you encounter build errors:

1. Delete `.next` folder: `rm -rf .next` (or `Remove-Item -Recurse -Force .next` on Windows)
2. Delete `node_modules`: `rm -rf node_modules`
3. Reinstall: `pnpm install`
4. Try again: `pnpm dev`

## Production Build

To create a production build:

```bash
# Build the application
pnpm build

# Start the production server
pnpm start
```

The production build will be optimized and ready for deployment.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add `OPENAI_API_KEY` in Environment Variables
5. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Self-hosted with Docker

## Features to Test

After setup, try these features:

1. **Dashboard** - Watch real-time metrics update
2. **Console** - Type `help` to see available commands
3. **AI Chat** - Ask the AI about the apocalypse
4. **Gallery** - Browse visual artifacts with filters
5. **Archive** - View system errors
6. **Legacy** - Leave a message for the future
7. **Images** - Upload personal memories or browse global heritage

## Performance Tips

- **Development**: Hot reload is enabled - changes appear instantly
- **Production**: Run `pnpm build` for optimized performance
- **Images**: First load may be slow due to external API calls
- **LocalStorage**: Clear browser data if experiencing issues

## Getting Help

If you encounter issues:

1. Check this SETUP.md file
2. Review README.md for feature documentation
3. Check the browser console for errors (F12)
4. Check the terminal for server errors
5. Ensure all prerequisites are met

## Next Steps

Once setup is complete:

- Explore all 7 tabs in the application
- Customize the theme in `app/globals.css`
- Add your own mock data in `lib/mock-images.ts`
- Modify AI responses in `app/api/chaos-ai/route.ts`
- Build your own apocalyptic features!

---

**🎉 Congratulations!** You're now ready to simulate the apocalypse!
