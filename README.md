<div align="center">

# 🧩 AI.Extension

**Build, preview, and package Chrome extensions with plain English.**

Describe the extension you want. Gemini writes the full Manifest V3 source. Download a ready-to-load ZIP in seconds.

</div>

---

## Overview

Extensio.ai is an AI-powered Chrome extension generator. Users describe what they want in natural language, and the app calls the Gemini API to generate a complete, working Manifest V3 extension — `manifest.json`, `popup.html`, `popup.js`, `popup.css`, and any content/background scripts the extension needs. From there, users can iterate on the extension conversationally, browse a template gallery, publish to a community showcase, and download a packaged `.zip` ready to load into Chrome.

## Features

- **AI Generation** — describe an extension idea and get a full, working Manifest V3 project back as structured JSON.
- **AI Copilot / Iteration** — keep chatting to modify an existing extension; the model returns the complete updated file set.
- **Templates Gallery** — pre-built prompt seeds across Productivity, Privacy & Security, Developer Tools, Social & Media, Fun & Games, and Automation.
- **Community Page** — browse, clone, and fork extensions published by other users.
- **Dashboard** — manage your saved projects, revisions, and download history.
- **One-click packaging** — bundles all generated files into a downloadable `.zip` via JSZip.
- **Auth** — email/password and Google sign-in via Firebase Authentication.
- **Light/Dark theme**, persisted locally alongside your projects.
- **Optional feature toggles** for generated extensions: monetization button, webhook integration, and basic localization.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4 |
| Backend | Express (served via a custom Vite middleware server) |
| AI | Google Gemini API (`@google/genai`) |
| Auth | Firebase Authentication |
| Packaging | JSZip |
| Icons / Motion | lucide-react, motion |

## Project Structure

```
Extension.AI/
├── server.ts               # Express server + Gemini API routes (/api/generate, /api/iterate)
├── index.html               # Vite entry HTML
├── src/
│   ├── main.tsx              # React entry point
│   ├── App.tsx                # Root component, view routing, local persistence
│   ├── firebase.ts            # Firebase config & auth exports
│   ├── types.ts                # Shared TypeScript interfaces
│   ├── index.css                # Global styles / Tailwind
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx / SignupPage.tsx / AuthPages.tsx
│   │   ├── TemplatesPage.tsx
│   │   ├── CommunityPage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── GeneratePage.tsx     # Core AI builder/editor UI
│   └── data/
│       ├── gallery.ts            # Seed community extensions
│       └── templates.ts          # Seed template library
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- A [Gemini API key](https://ai.google.dev/) from Google AI Studio

### Installation

```bash
git clone https://github.com/rahulbirdi/Extension.AI.git
cd Extension.AI
npm install
```

### Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> The app also uses a Firebase project for authentication. The default config lives in `src/firebase.ts` — replace it with your own Firebase project's config if you're deploying this yourself.

### Run locally

```bash
npm run dev
```

The app will be available at **http://localhost:3000**.

### Build for production

```bash
npm run build
npm start
```

`npm run build` compiles the frontend with Vite; `npm start` runs the production preview server.

## Deploy to Vercel

### Prerequisites

- [Vercel account](https://vercel.com/signup)
- Project pushed to GitHub

### Deployment Steps

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Set environment variables in Vercel**:
   - Go to your Vercel project dashboard
   - Navigate to Settings → Environment Variables
   - Add the following variables:
     - `GEMINI_API_KEY`: Your Google Gemini API key
     - `VITE_FIREBASE_API_KEY`: Your Firebase API key
     - `VITE_FIREBASE_AUTH_DOMAIN`: Your Firebase auth domain
     - `VITE_FIREBASE_PROJECT_ID`: Your Firebase project ID
     - `VITE_FIREBASE_STORAGE_BUCKET`: Your Firebase storage bucket
     - `VITE_FIREBASE_MESSAGING_SENDER_ID`: Your Firebase messaging sender ID
     - `VITE_FIREBASE_APP_ID`: Your Firebase app ID
     - `VITE_FIREBASE_MEASUREMENT_ID`: Your Firebase measurement ID

3. **Deploy via Vercel CLI**:
   ```bash
   vercel
   ```
   Follow the prompts to configure your project.

4. **Or deploy via Vercel Dashboard**:
   - Import your GitHub repository
   - Vercel will automatically detect the configuration
   - Click "Deploy"

The project uses Vercel serverless functions for the API routes (`/api/generate` and `/api/iterate`), which are automatically deployed as serverless functions.

### Type-check

```bash
npm run lint
```

## How It Works

1. **Describe** — type a description of the extension you want on the Generate page (optionally toggle advanced features like monetization or webhook support).
2. **Generate** — the request hits `POST /api/generate`, which prompts Gemini with a strict JSON schema and returns a complete file set for a Manifest V3 extension.
3. **Iterate** — follow-up instructions hit `POST /api/iterate`, sending the current files back to Gemini along with your requested changes; it returns the full, updated project.
4. **Preview & Package** — review the generated files in the built-in editor, then download a packaged `.zip` you can load directly into Chrome via `chrome://extensions` → "Load unpacked".
5. **Publish (optional)** — save the extension to your dashboard and optionally publish it to the community gallery for others to browse and clone.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the dev server (Vite middleware + Express + Gemini routes) |
| `npm run build` | Build the frontend and bundle the production server |
| `npm start` | Run the production server bundle |
| `npm run clean` | Remove build output |
| `npm run lint` | Type-check the project with `tsc --noEmit` |

## Security

See [SECURITY.md](./SECURITY.md) for details on reporting vulnerabilities.

## License

No license file is currently included in this repository. Add one (e.g. MIT) if you intend for others to reuse this code.

---

<div align="center">
<sub>© 2026 Extensio.ai — Build, preview, test, and pack Chrome extensions with words.</sub>
</div>
