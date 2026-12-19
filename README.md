# Paraphraze – AI Paraphrasing Tool

Paraphraze is a clean, responsive web application that rewrites sentences and paragraphs in different writing styles without changing their original meaning. Built as a college Skill Lab project, it uses Google Gemini to generate **3 distinct paraphrased versions** for every request.

## What It Does

- Accepts text up to **2000 characters** with live word and character counters (turns red at 1800+ characters)
- Includes a **Sample Text** button for quick testing and live demos
- Lets users choose from **4 writing styles**: `Simple`, `Formal`, `Academic`, and `Creative`
- Calls a secure server-side Next.js API route (`/api/paraphrase`) powered by Google Gemini structured JSON output
- Displays **3 separate paraphrased versions** (`Version 1`, `Version 2`, `Version 3`) with one-click **Copy** buttons
- Shows loading skeletons, a **Clear** button, and friendly error messages (never crashes or exposes stack traces)
- Keeps the Gemini API key strictly on the server (never exposed to the browser)

## Tech Stack

- **Framework:** Next.js (App Router) with React and TypeScript
- **Styling:** Tailwind CSS + `Inter` font (`next/font/google`)
- **Icons:** `lucide-react`
- **Backend:** Next.js Route Handler (`app/api/paraphrase/route.ts`, Node.js runtime)
- **AI SDK:** Google Gemini API via `@google/genai` (structured JSON outputs)

## Project Structure

```text
app/
  api/paraphrase/route.ts   # Server-side POST API route
  globals.css               # Tailwind CSS and theme tokens
  layout.tsx                # Root layout, Inter font, page title/metadata
  page.tsx                  # Main Paraphraze interface
components/
  Footer.tsx                # Project attribution footer
  Header.tsx                # Sticky navy top navigation bar
  HowItWorks.tsx            # 3-step guide section
  ResultCard.tsx            # Individual version card with Copy button
  ResultSkeleton.tsx        # 3 loading skeleton cards
  StyleSelector.tsx         # 4 clickable writing style cards
  TextInput.tsx             # Textarea, Sample Text button, live counters
lib/
  gemini.ts                 # Gemini API client with structured JSON output
  prompt.ts                 # Prompt builder and writing style definitions
.env.example                # Environment variable template
.gitignore                  # Ignores .env.local, node_modules, .next
README.md                   # Project documentation
```

## Getting a Free Gemini API Key

1. Open [Google AI Studio](https://aistudio.google.com/).
2. Sign in with your Google account.
3. Click **Get API key** (or **Create API key**).
4. Copy the generated key and keep it private. Never commit it to Git or share it publicly.

## Setup Instructions

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local`:

   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env.local
     ```
   - **macOS / Linux:**
     ```bash
     cp .env.example .env.local
     ```

   Open `.env.local` and replace `your_gemini_api_key_here` with your real API key:

   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` – Start the local development server
- `npm run build` – Build the application for production
- `npm run start` – Start the production server
- `npm run lint` – Run ESLint checks
- `npm run typecheck` – Run TypeScript type checking

---

*Skill Lab Project – Generative AI – Machine Learning | Developed by G M Ayshath Afeeza, KVG College of Engineering, Sullia | 2026*
