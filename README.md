# Nexus AI Studio (Capstone Foundations)

Frontend AI Engineering capstone scaffold built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS v4**.

## Routes
- `/` — Overview dashboard and screen directory
- `/workspace` — Prompt workspace placeholder (with isolated Client Component controls)
- `/models` — Models & providers registry placeholder
- `/evaluations` — Evaluation suites placeholder
- `/datasets` — Datasets & knowledge base placeholder
- `/settings` — Server-side environment variable readiness check
- `/health` — Dynamic health-check page rendering live fetched upstream & runtime data
- `/api/health` — JSON health-check API route

## Local Development
1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Run checks:
   ```bash
   npm run lint
   npm run build
   ```

## Environment Variables
See [`.env.example`](./.env.example) for the complete structure:
- `NEXT_PUBLIC_APP_NAME` — Public display name
- `NEXT_PUBLIC_APP_ENV` — Public environment label (`development`, `preview`, `production`)
- `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY` — Server-only provider keys (never prefixed with `NEXT_PUBLIC_`)
- `HEALTH_CHECK_URL` — Optional upstream URL probed by `/health`

## Vercel Deployment
1. Import `nitishfr05/capstone-skeleton-deployement` in the Vercel Dashboard.
2. Keep the default **Next.js** framework preset.
3. Add environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Every push to `main` or a pull request branch triggers an automatic Vercel build and live Preview URL.
