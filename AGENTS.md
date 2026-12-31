<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Project Context — Gourav Malviya Portfolio

## Overview
- **Owner:** Gourav Malviya (Full-Stack Developer, backend-focused)
- **Location:** India (open to remote & full-time roles)
- **Email:** `developergourav99@gmail.com`
- **Phone:** `+91 9302024030`
- **GitHub:** `https://github.com/gouravmalviya445`
- **LinkedIn:** `https://linkedin.com/in/gouravmalviya`
- **LeetCode:** `https://leetcode.com/u/gouravmalviya445`
- **Resume:** `https://drive.google.com/file/d/1f1Tx4ocHLrYdKivKCJcgLB7n6l3i-4tj/view?usp=sharing`
- **Favicon:** `https://res.cloudinary.com/dbqe9w6w0/image/upload/v1771334337/favicon_mhbafg.png`

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **3D & Motion:** Three.js (`three`, `@types/three`), Framer Motion, Lenis smooth scroll
- **Forms & Icons:** `react-hook-form`, `lucide-react`, `react-icons`
- **Database:** Built-in `node:sqlite` (`DatabaseSync`, Node 24+) storing data in `data/portfolio.db` (no separate backend server needed)

## Design System & Theme (MUST preserve)
Warm editorial paper-grid theme with copper accent:
- `--color-bg`: `#F8F7F4` (warm off-white canvas with subtle 24×24 radial dot grid)
- `--color-whiteSec`: `#FFFFFF` (crisp card/elevated surface)
- `--color-primary`: `#111111` (deep charcoal ink)
- `--color-secondary`: `#5F5F5F` (body text)
- `--color-muted`: `#9A9A9A` (quiet metadata)
- `--color-borderClr`: `#E7E4DF` (warm stone hairline borders)
- `--color-borderPlatformStats`: `#C6C6C6`
- `--color-accent`: `#B76E4D` (signature copper / terracotta)
- `--color-accentHover`: `#8E5338` (deep burnished copper)
- **Fonts:** Headings: `General Sans` (Fontshare) | Body: `Satoshi` (Fontshare) / `Inter` | Mono: `JetBrains Mono`
- **Atmosphere:** Subtle animated SVG noise grain overlay (`.noise-overlay`) and soft copper ambient radial gradient (`.atmosphere`). Respects `prefers-reduced-motion`.

## Assets
- `public/gourav-3d-light.jpg`: Theme-matched stylized 3D bust portrait of Gourav Malviya on a seamless `#F8F7F4` warm off-white background (used inside the interactive Three.js `Portrait3D` hero stage).
- `public/gourav-3d.jpg`: Earlier dark-background 3D portrait (unused legacy asset).

## App Routes & API
- `GET /` (`src/app/page.tsx`): Server-renders portfolio with live projects fetched from SQLite.
- `GET /admin` (`src/app/admin/page.tsx`): Separate project management page to create, edit, reorder, and delete projects stored in SQLite. **Do NOT link `/admin` publicly from the portfolio UI** (the Manage button was intentionally removed for security).
- `GET /api/projects` (`src/app/api/projects/route.ts`): List all projects ordered by `sort_order ASC, id DESC`.
- `POST /api/projects`: Create a new project.
- `GET /api/projects/[id]` (`src/app/api/projects/[id]/route.ts`): Fetch single project.
- `PUT /api/projects/[id]`: Update existing project.
- `DELETE /api/projects/[id]`: Delete project.

## SQLite Schema (`data/portfolio.db`)
```sql
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  stack TEXT NOT NULL DEFAULT '[]',
  features TEXT NOT NULL DEFAULT '[]',
  image_url TEXT NOT NULL,
  code_links TEXT NOT NULL DEFAULT '[]',
  live_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

## Portfolio Sections
1. **Navbar (`#`)**: `GM.dev` brand with copper dot, links (`About`, `Stats`, `Skills`, `Projects`, `Contact`, `Resume`), `Hire me` CTA.
2. **Hero**: Asymmetric editorial split — left intro, availability dot, `Gourav Malviya` heading, CTAs, social links; right interactive **Three.js 3D bust stage** (`Portrait3D` with curved relief mesh, copper orbital rings behind the bust, pointer tilt, drag-to-rotate, non-WebGL fallback). Compact `$ go run main.go --port=8080` backend strip below.
3. **About & Education (`#about`)**: BCA at Modi Institute of Management & Technology (Aug 2023 – June 2026), core coursework (`Data Structures & Algorithms`, `DBMS`, `Operating Systems`, `Computer Networks`).
4. **Coding Activity (`#stats`)**: Live fetch from:
   - `https://github-contributions-api.jogruber.de/v4/gouravmalviya445`
   - `https://api.github.com/users/gouravmalviya445`
   - `https://alfa-leetcode-api.onrender.com/gouravmalviya445/solved`
   (Includes graceful fallback data if APIs rate-limit or fail.)
5. **Technical Stack (`#skills`)**: Flush hairline 3×2 grid — Languages, Frontend, Backend, Backend Engineering, Databases, Tools.
6. **Selected Work (`#projects`)**: Numbered (`1 / N`) alternating layout with `object-contain` `aspect-[16/10]` `#141414` frames so wide screenshots never crop.
7. **Contact (`#contact`)**: Web3Forms POST to `https://api.web3forms.com/submit` using `process.env.NEXT_PUBLIC_FORM_ACCESS_KEY`.
8. **Footer**: Brand, social icons, back-to-top button, copyright.

## Seeded Projects (5)
1. **VidChat** — Next.js, Express.js, PostgreSQL (pgvector), Drizzle, Redis, Google Gemini API, Supabase Storage, FFmpeg | Live: `https://vidchat.gourav.live/` | Code: `https://github.com/gouravmalviya445/chat-with-video`
2. **Event Management System** — Node.js, Go, Next.js, MongoDB, Razorpay | Live: `https://gatherly.gourav.live` | Code: Go Backend, Node Backend, Frontend repos
3. **Open Bot** — Node.js, Vercel AI SDK, Clack, Telegraf | Code: `https://github.com/gouravmalviya445/open-bot`
4. **PrepWise** — React.js, Firebase, Gemini API, Vapi | Live: `https://prepwise.gourav.live` | Code: `https://github.com/gouravmalviya445/interview_prep_with_ai`
5. **White Board** — React.js, Socket.IO, Canvas API | Live: `https://draw.gourav.live` | Code: Frontend & Backend repos

## Environment Variables
- `NEXT_PUBLIC_FORM_ACCESS_KEY`: Web3Forms access key for the contact form (defined in `.env`, never commit `.env`).
- Optional future enhancement: `ADMIN_PASSWORD` / session secret to protect `/admin` and write endpoints (`POST`/`PUT`/`DELETE` on `/api/projects`).

## Deployment Notes
- Requires **Node 24+** (for built-in `node:sqlite`) and persistent disk storage for `data/portfolio.db`.
- Scripts: `npm run dev` (`next dev -p 3000`), `npm run build` (`next build`), `npm run start` (`next start -p 3000`).
