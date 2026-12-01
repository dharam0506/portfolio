# Dharam Patel — Personal Portfolio Website Build Plan

**Status: PLAN READY — STOPPED BEFORE PHASE 1 AWAITING USER PERMISSION**

---

## 1. Current Status, Toolchain & Scope Contract

### 1.1 Workspace & Verified Local Toolchain
- **Workspace Directory**: `E:\dharam\projects\portfolio` (intended for local development in VS Code on Windows)
- **Current Disk State**: Contains ONLY this planning document (`PORTFOLIO_BUILD_PLAN.md`). Zero application code, `package.json`, `.git`, or Phase 1 files have been created.
- **Verified Local Toolchain**:
  - **Node.js**: `v20.11.1` (satisfies Next.js 15 `>= 18.18.0`)
  - **npm / npx**: `10.2.4`
  - **Git**: `2.44.0.windows.1`
  - **VS Code**: `1.148.0`
- **Target Framework Stack**: Next.js 15 (App Router, `src/` directory, React 19), TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/postcss` and CSS `@theme` tokens)
- **Target GitHub Repository**: `dharam0506/portfolio`
- **Target Hosting Tier**: **Vercel Free (Hobby)** tier (zero paid databases or commercial add-ons required)

### 1.2 Strict Scope, Isolation & Git Contract
1. **Strict Application Scope**: Strictly scoped to Dharam Patel's personal portfolio website (`/`, `/projects/[slug]`, `/resume`) and its server-protected `/login` and `/dashboard` routes only; exclude all unrelated external integrations or unrequested features.
2. **Workspace Isolation**: All work for this build happens strictly inside `E:\dharam\projects\portfolio`. Never read, list, edit, or modify any other project folder in `E:\dharam\projects`.
3. **Manual Git Policy**: Automated build agents must **never** execute `git commit` or `git push`. All Git staging, commits, and pushes to `dharam0506/portfolio` are executed manually by the user in VS Code or local terminal.
4. **Phase-Gated Execution**: No phase may begin until the preceding phase produces its **Phase Finish Report** and the user grants explicit permission to proceed.

---

## 2. Editorial Design System Specification

The visual language follows a **print-inspired engineering monograph** aesthetic—high-contrast editorial typography on warm Sand Beige paper with Forest Green ink, hairline borders, and zero typical glowing or neon AI clichés.

### 2.1 Color Palette & Verified WCAG 2.1 Contrast Ratios
All tokens are defined as CSS custom properties in `src/app/globals.css` and exposed to Tailwind CSS v4 via `@theme`:

| Token | Hex / Value | Role | Contrast Pair & WCAG Result |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#E8DCC4` | Sand Beige primary page canvas | Base canvas |
| `--ink-primary` | `#1F3D2B` | Forest Green primary ink, headings, primary CTAs | **8.78:1** on `#E8DCC4` (WCAG AAA) |
| `--bg-surface` | `#F2EAD8` | Elevated warm linen card & panel surface | **9.96:1** with `#1F3D2B` (WCAG AAA) |
| `--bg-recessed` | `#DFD1B4` | Recessed tag wells, code badges, table headers | **7.90:1** with `#1F3D2B` (WCAG AAA) |
| `--ink-secondary` | `#2E4C3A` | Muted Moss secondary body text & subtitles | **6.99:1** on `#E8DCC4` (WCAG AA/AAA) |
| `--ink-muted` | `#3E5245` | Muted Sage dates, captions, metadata labels | **6.19:1** on `#E8DCC4` (WCAG AA) |
| `--ink-on-accent` | `#F6F0E4` | Warm Cream ink on `#1F3D2B` accent fills | **10.51:1** on `#1F3D2B` (WCAG AAA) |
| `--status-error` | `#8A3324` | Terracotta validation & error messages | **6.00:1** on `#E8DCC4` (WCAG AA) |
| `--border-hairline` | `rgba(31, 61, 43, 0.16)` | `1px` editorial section & card dividers | Subtle structural rule |
| `--border-strong` | `rgba(31, 61, 43, 0.35)` | Active inputs, hover borders, callout rules | Interactive boundary |

### 2.2 Typography (`next/font/google`)
Self-hosted via `next/font/google` in `src/app/layout.tsx` (zero render-blocking external font requests):
- **Display & Section Headings (`--font-serif`)**: `Newsreader` (optical sizing enabled, crisp editorial weight hierarchy `400`, `500`, `600`, italic accents for publication titles).
- **Body & UI Controls (`--font-sans`)**: `Plus Jakarta Sans` (`400`, `500`, `600`, `700` for accessible body copy, navigation, and form labels).
- **Dates, Metrics & Stack Tags (`--font-mono`)**: `JetBrains Mono` (`400`, `500` with `font-variant-numeric: tabular-nums` for aligned timelines, endpoint counts, and metric badges).

### 2.3 Editorial Layout & Anti-Cliché UI Rules
- **Layout Architecture**: Asymmetric 2-column desktop editorial monograph grid (`lg:grid-cols-[220px_1fr]`) with numbered section anchors (`01`–`07`), sticky left-hand index rail on desktop, and a clean single-column stack on mobile (`375px`+).
- **Explicit Prohibitions**:
  - Zero glowing/neon shadows or colored outer blurs.
  - Zero gradient text, gradient borders, or animated gradient backgrounds.
  - Zero glassmorphism (`backdrop-blur` frosted cards).
  - Zero particle canvases, floating blobs, or artificial typing-effect gimmicks.
- **Accessibility & Motion**:
  - Visible keyboard focus rings (`outline: 2px solid #1F3D2B; outline-offset: 2px`).
  - Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and proper heading hierarchy (`h1` -> `h2` -> `h3`).
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling smooth-scroll and subtle hover transitions when requested.

---

## 3. Complete Resume-to-Portfolio Content & Data Specification

All factual content is sourced directly from `E:\dharam\certificates'\Dharam_Resume.pdf` (2 pages, 16 embedded PDF hyperlinks), cleanly typed under `src/types/portfolio.ts` and `src/data/*.ts`. Optional enrichment fields (`summary?`, `issuer?`, `issuedDate?`, `grade?`) are explicitly typed as optional so factual PDF content remains strictly accurate without fabricated claims.

### 3.1 Profile & Normalized Contact Details (`src/data/profile.ts`)
- **Full Name**: `Dharam Patel`
- **Location**: `Mumbai, IN`
- **Email**: `dharampatel8171@gmail.com` (`mailto:dharampatel8171@gmail.com`)
- **LinkedIn**: `LinkedIn: dharam-patel` -> `https://www.linkedin.com/in/dharam-patel-b86681242/` *(trailing whitespace in PDF URI trimmed)*
- **GitHub**: `GitHub: dharam0506` -> `https://github.com/dharam0506`
- **Phone**: `+91-9004880154` -> `tel:+919004880154` *(corrected from PDF `tel:+9004880154` typo; configurable visibility on public `/` hero while shown on `/resume`)*
- **Editorial Header Role Subtitle**: `Full-Stack & AI/LLM Engineer` *(derived strictly from verified resume projects & skills, with optional `summary` bio field)*

### 3.2 Technical Skills (`src/data/skills.ts` — 8 Exact Categories Verbatim)
1. **Languages**: `Python`, `JavaScript/TypeScript`, `SQL`, `C++`, `PHP`, `R`
2. **Backend & APIs**: `FastAPI`, `Node.js`, `REST APIs`, `JWT Auth`
3. **Frontend**: `React`, `TailwindCSS`, `HTML/CSS`
4. **AI/LLM Engineering**: `LangChain`, `OpenAI API`, `Prompt Engineering`, `RAG/LLM Workflows`, `n8n`
5. **Databases**: `MongoDB`, `PostgreSQL`, `MySQL`
6. **Cloud & DevOps**: `Docker`, `AWS (EC2, S3)`, `Jenkins`, `Linux`, `Git`
7. **Data & Analytics**: `Pandas`, `NumPy`, `Power BI`
8. **Tooling**: `Postman`, `Jira`, `LaTeX`, `Visual Studio`

### 3.3 Education (`src/data/education.ts` — 3 Degrees)
1. **M.Sc in Information Technology (M.Sc-IT)**
   - Institution: `SVKM's Usha Pravin Gandhi College of Arts, Science and Commerce`
   - Dates: `June 2026 – June 2028`
   - Location: `Mumbai, IN`
2. **B.Sc in Information Technology (B.Sc-IT), University Of Mumbai**
   - Institution: `Thakur Shyamnarayan Degree College`
   - Dates: `Sep. 2024 – June 2026`
   - Location: `Mumbai, IN`
3. **Diploma in Information Technology**
   - Institution: `SVKM's Shri Bhagubhai Mafatlal Polytechnic`
   - Dates: `Sep. 2020 – Aug 2023`
   - Location: `Mumbai, IN`

### 3.4 Research Publication & 6 Certifications (`src/data/achievements.ts`)
#### Research Paper
- **Title**: `TradeLogX: AI-Enhanced Automated Trading Journal and Analytics Platform for the Indian Equity Market`
- **Venue / Registry**: `Journal of Emerging Technologies and Innovative Research (JETIR)`
- **Confirmation Link**: `https://www.jetir.org/confirmationlettermanager.php?a_rid=574458` (`a_rid=574458`)
- **Cross-Link**: Linked directly from both the Research section on `/` and the `/projects/tradelogx` case study page.

#### Certifications (All 6 Entries with Topics & Exact Google Drive Links)
Each certification supports optional `issuer?: string` and `issuedDate?: string` fields (not printed in PDF).
1. **Data Structures and Algorithms C++**
   - Topics: `Arrays, Linked Lists, Trees, Graphs, Recursion`
   - Link: `https://drive.google.com/file/d/1LtZQwjv29Q_qmff_3_po8FOKgL5DOPjj/view?usp=sharing`
2. **Decoding Devops**
   - Topics: `DevOps with AI, AWS, GCP, Linux, Jenkins, Gitlab, GithubActions, Docker`
   - Link: `https://drive.google.com/file/d/1VLoA8FfIeX-40fNYiOs65NFa7NJ6DsnL/view?usp=sharing`
3. **Data Analytics Job Simulation**
   - Topics: `Data Analysis, Data Cleaning, Data-driven decision making, Data Transformation, Data Validation, Data Visualization, Dashboard development`
   - Link: `https://drive.google.com/file/d/1elMnUskl9VJwaw0Rg8LLjuiaFKnAb4Ud/view?usp=sharing`
4. **Claude Platform 101**
   - Topics: `Claude AI Platform, Claude API Fundamentals, LLM Applications, AI Workflow Design, AI Automation, Context Window Management, Tool Use, Function Calling, Claude Code Basics, MCP (Model Context Protocol)`
   - Link: `https://drive.google.com/file/d/1Smaj6YwJBc7MKFDoaU0Kk-gK_D39gf3q/view?usp=sharing`
5. **Claude code in action**
   - Topics: `Code Generation, Code Refactoring, Debugging, Code Review, Git Integration, GitHub Workflows, Terminal Automation, CLI Tools, MCP (Model Context Protocol)`
   - Link: `https://drive.google.com/file/d/1EZZaf1sTQIdMF7CLBuU_Rf0bcWUNhEA1/view?usp=sharing`
6. **PowerBi**
   - Topics: `Power BI components, Power BI services, DAX functions, Data modeling, Power BI dashboard`
   - Link: `https://drive.google.com/file/d/1wsfm8VYfOIbIoARsARl6dsMylqB_Fm6o/view?usp=sharing`

### 3.5 Experience (`src/data/experience.ts` — Reverse-Chronological Order on Site)
1. **Web Development — Jet Learn** (`July 2025 – Oct 2025`, `Remote`)
   - Verification Proof Link: `https://drive.google.com/file/d/11I82vlY_Czg5d0o1kKwSge661vYwuTTa/view?usp=sharing`
   - Highlights:
     - Developed and deployed a client-server web application to automate data collection and processing.
     - Integrated Google Sheets API to fetch, store, and manage client system configuration data in real time.
     - Implemented custom functionalities in Google Sheets to improve data organization and workflow efficiency.
     - Built backend APIs and frontend components using modern web development practices for seamless data exchange.
     - Collaborated with the development team to debug, test, and deploy application features in a production-ready environment.
     - Applied knowledge of REST APIs, client-server architecture, and Google Workspace integration to deliver project requirements.
2. **Digital Marketing Management — Ekraft** (`July 2022 – Sept 2022`, `Remote`)
   - Verification Folder Link: `https://drive.google.com/drive/u/0/folders/1P0Sh_xkTll0s06MmAY9GSSdHDYoSw6Aw`
   - Highlights:
     - Edited and published 8+ YouTube videos including shorts, promotional, and educational content.
     - Designed 6+ thumbnails and creatives, improving CTR and audience engagement by 8%+.
     - Optimized videos using SEO techniques, tags, and keywords to improve organic reach by 30%.
     - Managed content workflows across 3+ social platforms, maintaining weekly posting consistency.
     - Analyzed YouTube Analytics including CTR, watch time, impressions, and 5%+ subscriber growth.
     - Created short-form campaigns generating higher interaction rates and increasing impressions by 32%+.

### 3.6 Projects (`src/data/projects.ts` — 4 Entries + `/projects/[slug]` Case Studies)
1. **BI-Kitchen: Multi-Agent F&B BI Platform** (`slug: bi-kitchen`)
   - Date: `Sept 2026` | Stack: `FastAPI, MongoDB, React, Gemini API`
   - GitHub Repository: `https://github.com/dharam0506/hackk`
   - Key Metrics & Architecture:
     - 6-agent DAG pipeline (Ingestion, Financial, Demand, Anomaly, Arbitration, Copilot) with 23 REST endpoints.
     - Tiered Gemini + Groq Llama 3.3 70B copilot with an attribution gate to reject hallucinated figures.
     - 5 arbitration rules resolving agent conflicts, publishing versioned state via an internal FastAPI/MongoDB deterministic SHA-256 versioned state log.
     - Demand forecasting exploding BOM forecasts into dynamic safety stock and reorder points over 3–7 days.
     - Anomaly detection with 2–2.5σ thresholds for waste, stockout, and demand dips; validated by 33 tests.
2. **TradeLogX AI-Powered Trading Journal** (`slug: tradelogx`)
   - Date: `Jan 2026` | Stack: `Power BI, MERN, Gemini API`
   - GitHub Repository: `https://github.com/dharam0506/TradeLogX`
   - Key Metrics & Architecture:
     - Built for NSE/BSE using 14 REST APIs and 5 scalable backend services.
     - Gemini AI trade analysis using context from over 20 historical trade entries.
     - Implemented 5 emotion tags, 3 psychology detectors, and 6 advanced trading analytics metrics.
     - RSI, MACD, SMA(50/200) predictions using 50+ candlestick market datasets.
     - 12-week analytics charts, top-10 rankings, and bulk prediction support for 10 symbols (linked to JETIR research paper).
3. **Handwriting Synthesis using RNNs** (`slug: handwriting-synthesis`)
   - Date: `2026` | Stack: `Python, TensorFlow, LSTM, Streamlit, NumPy`
   - GitHub Repository: `https://github.com/dharam0506/handwriting-synthesis`
   - Key Metrics & Architecture:
     - RNN model with LSTM and attention mechanism to generate handwritten text.
     - Trained using Mixture Density Network (20 Gaussians) for stroke prediction.
     - Realistic handwriting synthesis with stroke-by-stroke animation using SVG rendering.
     - Resolved TensorFlow 1.x compatibility issues and implemented batch generation `on HTML canvas` *(normalized copy)*.
4. **Legal AI Platform** (`slug: legal-ai`)
   - Date: `2026` | Stack: `React.js, Node.js, Express.js, MongoDB, AI APIs`
   - GitHub Repository: `https://github.com/dharam0506/Legal-AI`
   - Key Metrics & Architecture:
     - AI-powered legal assistance platform for processing and analyzing legal documents efficiently.
     - Intelligent document summarization and context-based legal query response features using AI models.
     - Full-stack web application with secure user authentication, document handling, and responsive UI design.
     - Integrated APIs and NLP-based functionalities to improve legal information retrieval and user interaction experience.
     - Built with React.js, Node.js, Express.js, and MongoDB for a scalable, interactive legal-tech solution.

---

## 4. App Router Architecture, Server-Side Security & Vercel Free Tier

### 4.1 Complete Route Map
- **Public Routes**:
  - `/` (`src/app/page.tsx`) — Single-scroll editorial portfolio monograph with sticky navigation and sections `01`–`07`
  - `/projects/[slug]` (`src/app/projects/[slug]/page.tsx`) — Static case study pages (`generateStaticParams` for all 4 slugs)
  - `/resume` (`src/app/resume/page.tsx`) — Print-ready editorial resume view (`@media print` styling)
  - `/robots.txt`, `/sitemap.xml`, `/opengraph-image` — App Router metadata routes
- **Protected Owner Routes**:
  - `/login` (`src/app/login/page.tsx`) — Server-rendered login page in matching `#E8DCC4` / `#1F3D2B` aesthetic
  - `/dashboard` (`src/app/dashboard/page.tsx`) — Server-protected owner portfolio console (`force-dynamic`)
- **API Route Handlers**:
  - `POST /api/contact` — Validated public contact submission with honeypot field and rate limit
  - `POST /api/auth/login` — Credential verification, timing-safe comparison, rate limit, cookie issuance
  - `POST /api/auth/logout` — CSRF-checked cookie clearing
  - `GET /api/auth/session` — Non-sensitive session status inspection (`authenticated`, `expiresAt`)

### 4.2 Zero-Cost Server-Side Security (`/login` & `/dashboard`)
Designed specifically for **Vercel Free (Hobby)** tier without requiring paid database services or native OS-specific binary dependencies:
1. **Password Hashing & Timing-Safe Verification**:
   - Local CLI script `scripts/hash-password.mjs` uses Node's built-in `node:crypto` (`randomBytes(16)` + `scryptSync`) to output `scrypt$<saltHex>$<hashHex>` for `.env.local` and Vercel Environment Variables (`PORTFOLIO_ADMIN_EMAIL`, `PORTFOLIO_ADMIN_PASSWORD_HASH`).
   - `POST /api/auth/login` (Node.js runtime) validates the submitted password using `crypto.scryptSync` + `crypto.timingSafeEqual`. When the email does not match `PORTFOLIO_ADMIN_EMAIL`, it still executes a dummy `scryptSync` pass to prevent timing side-channels and always returns a generic `"Invalid credentials"` (`401`) message.
2. **Stateless Signed HTTP-Only Session Cookie**:
   - Session payloads (`sub`, `iat`, `exp`) are signed with `AUTH_SESSION_SECRET` (minimum 32 random bytes) via `jose` (`HS256` JWT) or Web Crypto (`crypto.subtle` HMAC-SHA256) so verification works identically in both Edge Middleware and Node.js Server Components/Route Handlers.
   - Cookie attributes:
     - Name: `__Host-portfolio_session` in production (`NODE_ENV === "production"`) and `portfolio_session` in local HTTP dev
     - Flags: `httpOnly: true`, `secure: process.env.NODE_ENV === "production"`, `sameSite: "lax"`, `path: "/"`, `maxAge: 28800` (8 hours)
3. **Dual-Layer Defense-in-Depth**:
   - **Layer 1 (`src/middleware.ts`)**: Intercepts `/dashboard/:path*`, `/api/dashboard/:path*`, and `/login`. Unauthenticated `/dashboard` requests redirect to `/login?next=/dashboard` (validating `next` starts with a single `/` and not `//` or `http` to block open redirects). Unauthenticated protected API calls receive `401`. Already-authenticated `/login` visits redirect to `/dashboard`.
   - **Layer 2 (`requirePortfolioSession()`)**: Called independently inside `src/app/dashboard/layout.tsx`, `src/app/dashboard/page.tsx` (`export const dynamic = "force-dynamic"`), and any protected API routes using `cookies()` from `next/headers`, eliminating single-point middleware bypass risks.
4. **CSRF, Rate Limiting & Privacy Hardening**:
   - State-changing `POST`/`DELETE` endpoints (`/api/auth/login`, `/api/auth/logout`, `/api/contact`) validate `Origin` against `Host` / `NEXT_PUBLIC_SITE_URL`.
   - Sliding-window rate limiter on `/api/auth/login` (5 attempts per 15 minutes per IP+email, returning HTTP `429` with `Retry-After` header), using a clean in-memory Map default plus an optional free-tier Upstash Redis REST adapter (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
   - `/login` and `/dashboard` set `robots: { index: false, follow: false }`, `X-Robots-Tag: noindex, nofollow`, and `Cache-Control: no-store, private`.
   - Global security headers in `next.config.ts`: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and Content Security Policy.

### 4.3 Portfolio-Focused `/dashboard` Panels
1. **Portfolio & Resume Content Inventory**: Live read-only audit of `src/data/*` (4 Projects, 2 Experiences, 3 Degrees, 6 Certifications, JETIR Research Paper, 8 Skill categories) verifying item counts and external proof/GitHub URL presence.
2. **Deployment & Environment Readiness**: Boolean-only configuration indicators (never exposing secret values) for `AUTH_SESSION_SECRET`, `PORTFOLIO_ADMIN_EMAIL`, `PORTFOLIO_ADMIN_PASSWORD_HASH`, `NEXT_PUBLIC_SITE_URL`, `VERCEL_ENV`, and `VERCEL_GIT_COMMIT_SHA`, plus quick verification links to `/robots.txt`, `/sitemap.xml`, and `/opengraph-image`.
3. **Public Contact Endpoint Status (`POST /api/contact`)**: Displays endpoint health, honeypot/rate-limiter readiness, and optional free-tier email/store status (`RESEND_API_KEY` / `UPSTASH_REDIS_REST_URL` with graceful fallback when unconfigured).
4. **Profile Quick Links & Session Controls**: Direct links to `/`, `/resume`, GitHub (`dharam0506`), LinkedIn (`dharam-patel`), current session expiration timestamp, and `Sign Out` action (`POST /api/auth/logout`).

---

## 5. Phase-by-Phase Execution Plan (Sequential & Parallel Teams)

---

### Phase 1: Workspace Scaffold, Editorial Design System & Typed Resume Data
- **Execution Mode**: Initial sequential scaffold step (preserving `PORTFOLIO_BUILD_PLAN.md`), followed by **2 Parallel Teams** (`Team Platform-Design` & `Team Resume-Data`) with zero overlapping file paths.
- **Important Scaffold Note**: Because `PORTFOLIO_BUILD_PLAN.md` already exists in `E:\dharam\projects\portfolio`, running `npx create-next-app@latest .` directly inside the folder will abort on a non-empty directory. Create configuration and `src/` files directly—or scaffold into an isolated temp directory outside `E:\dharam\projects` and copy files in—without altering `PORTFOLIO_BUILD_PLAN.md`.

#### Team Ownership Table (Phase 1 — Zero File Overlap)
| Team | Strictly Owned File Paths | Forbidden Paths (Other Team) |
| :--- | :--- | :--- |
| **Team Platform-Design** | `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `.vscode/settings.json`, `.vscode/extensions.json`, `src/app/globals.css`, `src/app/layout.tsx`, `scripts/hash-password.mjs` | `src/types/*`, `src/data/*` |
| **Team Resume-Data** | `src/types/portfolio.ts`, `src/data/profile.ts`, `src/data/skills.ts`, `src/data/education.ts`, `src/data/achievements.ts`, `src/data/experience.ts`, `src/data/projects.ts`, `src/data/index.ts` | Root configs, `.vscode/*`, `src/app/*`, `scripts/*` |

#### Step-by-Step Tasks
1. **Scaffold & Install (`Team Platform-Design`)**:
   - Initialize `package.json` with Next.js 15, React 19, TypeScript, Tailwind CSS v4, `@tailwindcss/postcss`, `lucide-react` (minimal monochrome icons), `jose`, `zod`, and devDependencies (`eslint`, `eslint-config-next`, `vitest`, `@types/node`, `@types/react`).
   - Add npm scripts: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test` (`vitest run`).
   - Configure `tsconfig.json` (`strict: true`, `@/*` -> `./src/*`), `next.config.ts`, `postcss.config.mjs`, `.gitignore` (ignoring `.next/`, `node_modules/`, `.env*.local`, `.vercel`), `.env.example` (documenting `AUTH_SESSION_SECRET`, `PORTFOLIO_ADMIN_EMAIL`, `PORTFOLIO_ADMIN_PASSWORD_HASH`, `NEXT_PUBLIC_SITE_URL`, optional `UPSTASH_REDIS_REST_*` and `RESEND_API_KEY`).
   - Create `.vscode/settings.json` (format-on-save, workspace TypeScript SDK, Tailwind IntelliSense) and `.vscode/extensions.json` (`dbaeumer.vscode-eslint`, `bradlc.vscode-tailwindcss`, `esbenp.prettier-vscode`).
   - Author `src/app/globals.css` with all Section 2.1 Sand Beige & Forest Green palette variables, `@theme` font mappings, `1px` hairline helpers, `focus-visible` outlines, and `prefers-reduced-motion` rules.
   - Author `src/app/layout.tsx` loading `Newsreader`, `Plus Jakarta Sans`, and `JetBrains Mono` via `next/font/google`, applying base `#E8DCC4` background and `#1F3D2B` ink.
   - Write `scripts/hash-password.mjs` using `node:crypto` (`randomBytes` + `scryptSync`) to generate `scrypt$<saltHex>$<hashHex>` hashes locally.
2. **Typed Data Modeling (`Team Resume-Data`, parallel once `tsconfig.json` path alias `@/*` is agreed)**:
   - Define strict TypeScript interfaces in `src/types/portfolio.ts` (`ProfileInfo`, `SkillCategory`, `EducationEntry`, `ResearchPublication`, `CertificationEntry`, `ExperienceEntry`, `ProjectEntry`).
   - Populate `src/data/profile.ts`, `skills.ts`, `education.ts`, `achievements.ts`, `experience.ts`, `projects.ts`, and barrel `index.ts` with 100% of verified data and all 16 normalized URLs from Section 3.

#### Exit Verification Commands
```powershell
npm run typecheck
npm run lint
npm run build
node scripts/hash-password.mjs "VerifyHashGeneration123!"
```

#### Phase 1 Finish Report Template (Required Before Gate 1)
```markdown
## Phase 1 Finish Report
- **Phase & Teams**: Phase 1 — Team Platform-Design & Team Resume-Data
- **Summary of Completed Work**: [Concise summary of scaffold, design tokens, font loading, hash script, and typed resume dataset]
- **Exact Files Created / Modified**: [Full list of relative paths]
- **Verification Commands & Actual Outputs**:
  - `npm run typecheck`: [exit code & output]
  - `npm run lint`: [exit code & output]
  - `npm run build`: [exit code & output]
  - `node scripts/hash-password.mjs ...`: [confirmed `scrypt$...` output format]
- **Known Caveats / Notes**: [Any warnings or setup notes]
```

- **Manual Git Reminder**: Agents must NOT run `git commit` or `git push`. After reviewing Phase 1, the user may optionally commit locally (`git status`, `git add .`, `git commit -m "chore: phase 1 scaffold, design tokens, and typed resume data"`).
- **Explicit User Permission Gate**: **STOP. Do NOT begin Phase 2 until the user reviews the Phase 1 Finish Report and grants explicit approval.**

---

### Phase 2: Public Editorial Portfolio UI & Case Studies
- **Execution Mode**: **3 Parallel Teams** (`Team UI-Shell & Core Sections`, `Team Showcase & Research`, `Team Public-Pages & Contact`) with strictly non-overlapping file paths, concluding with a quick integration build check.
- **Shared Interface Contract (Frozen Before Parallel Work)**:
  - All 3 teams import data exclusively from `@/data` (`src/data/index.ts`) and types from `@/types/portfolio`.
  - Component exports required for `src/app/page.tsx`:
    - `EditorialShell`, `SiteHeader`, `SiteFooter` from `Team UI-Shell & Core Sections`
    - `HeroSection`, `SkillsSection`, `ExperienceSection`, `EducationSection` from `Team UI-Shell & Core Sections`
    - `ProjectsSection`, `ResearchSection`, `CertificationsSection` from `Team Showcase & Research`
    - `ContactSection` from `Team Public-Pages & Contact`

#### Team Ownership Table (Phase 2 — Zero File Overlap)
| Team | Strictly Owned File Paths | Forbidden Paths (Other Teams) |
| :--- | :--- | :--- |
| **Team UI-Shell & Core Sections** | `src/components/ui/EditorialBadge.tsx`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/HairlineDivider.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/layout/EditorialShell.tsx`, `src/components/sections/HeroSection.tsx`, `src/components/sections/SkillsSection.tsx`, `src/components/sections/ExperienceSection.tsx`, `src/components/sections/EducationSection.tsx` | `ProjectCard.tsx`, `ProjectsSection.tsx`, `ResearchSection.tsx`, `CertificationsSection.tsx`, `Contact*`, `src/app/*`, `src/lib/*` |
| **Team Showcase & Research** | `src/components/ui/ProjectCard.tsx`, `src/components/sections/ProjectsSection.tsx`, `src/components/sections/ResearchSection.tsx`, `src/components/sections/CertificationsSection.tsx`, `src/app/projects/[slug]/page.tsx` | `layout/*`, `Hero*`, `Skills*`, `Experience*`, `Education*`, `Contact*`, `src/app/page.tsx`, `src/app/resume/*`, `src/app/api/*` |
| **Team Public-Pages & Contact** | `src/components/sections/ContactSection.tsx`, `src/components/forms/ContactForm.tsx`, `src/lib/contact/validation.ts`, `src/lib/contact/store.ts`, `src/app/api/contact/route.ts`, `src/app/resume/page.tsx`, `src/app/page.tsx` | `src/components/ui/*`, `src/components/layout/*`, `Projects*`, `Research*`, `Certifications*`, `Hero*`, `Skills*`, `Experience*`, `Education*`, `src/app/projects/*` |

#### Step-by-Step Tasks
1. **UI Shell & Core Resume Sections (`Team UI-Shell & Core Sections`)**:
   - Build editorial primitives (`SectionHeading` with `01`–`07` monospace numbering, `EditorialBadge` on `#DFD1B4`, `HairlineDivider`).
   - Build `SiteHeader` (navigation anchors + subtle link to `/resume` and `/login`), `SiteFooter`, and `EditorialShell` (`lg:grid-cols-[220px_1fr]`).
   - Build `HeroSection` (Dharam Patel, Mumbai IN, contact links, factual subtitle, link to `/resume`), `ExperienceSection` (Jet Learn then Ekraft, bullets + Drive proof links), `SkillsSection` (8 categories in crisp hairline matrix), and `EducationSection` (3 degrees).
2. **Projects, Case Studies & Credentials (`Team Showcase & Research`)**:
   - Build `ProjectCard` and `ProjectsSection` displaying all 4 projects with key metrics, stack tags, GitHub links, and case study links (`/projects/[slug]`).
   - Build `src/app/projects/[slug]/page.tsx` with `generateStaticParams()` and `generateMetadata()` for `bi-kitchen`, `tradelogx`, `handwriting-synthesis`, and `legal-ai`, cross-linking the JETIR paper on `/projects/tradelogx`.
   - Build `ResearchSection` (TradeLogX JETIR paper + confirmation link `a_rid=574458`) and `CertificationsSection` (all 6 certifications with topics and Drive verification links).
3. **Contact Endpoint, Print Resume & Main Page Assembly (`Team Public-Pages & Contact`)**:
   - Implement `zod` schema (`src/lib/contact/validation.ts`), rate-limited/honeypot-protected `POST /api/contact` (`src/app/api/contact/route.ts`) with optional `RESEND_API_KEY` delivery and clean local-dev fallback log (`src/lib/contact/store.ts`).
   - Build `ContactForm` & `ContactSection` (direct email/LinkedIn/GitHub + accessible validated form).
   - Build `/resume` (`src/app/resume/page.tsx`) with `@media print` styling so Dharam or recruiters can print/save a crisp PDF directly from the browser.
   - Assemble `src/app/page.tsx` composing sections `01`–`07` inside `EditorialShell`.

#### Exit Verification Commands
```powershell
npm run typecheck
npm run lint
npm run build
```

#### Phase 2 Finish Report Template (Required Before Gate 2)
```markdown
## Phase 2 Finish Report
- **Phase & Teams**: Phase 2 — Team UI-Shell & Core Sections, Team Showcase & Research, Team Public-Pages & Contact
- **Summary of Completed Work**: [Editorial shell, 7 resume sections, 4 static project case studies, `/resume` print view, and `POST /api/contact`]
- **Exact Files Created / Modified**: [Grouped per team]
- **Verification Commands & Actual Outputs**:
  - `npm run typecheck`: [exit code & output]
  - `npm run lint`: [exit code & output]
  - `npm run build`: [exit code & static route list confirming `/`, `/resume`, and 4 `/projects/[slug]` pages]
- **Known Caveats / Notes**: [Editorial contrast, responsiveness notes, or link checks]
```

- **Manual Git Reminder**: Agents must NOT run `git commit` or `git push`. Remind the user to review and commit locally if desired.
- **Explicit User Permission Gate**: **STOP. Do NOT begin Phase 3 until the user reviews the Phase 2 Finish Report and grants explicit approval.**

---

### Phase 3: Server-Side Security (`/login`) & Portfolio `/dashboard`
- **Execution Mode**: **2 Parallel Teams** (`Team Auth-Security` & `Team Dashboard-UI`) with zero overlapping file paths.
- **Shared Auth Contract (Frozen Before Parallel Work)**:
  - `Team Auth-Security` exports `requirePortfolioSession()`, `getPortfolioSession()`, `verifyLoginOrigin()`, and `PortfolioSession` from `src/lib/auth/guard.ts` / `src/lib/auth/types.ts`.
  - `Team Dashboard-UI` consumes `requirePortfolioSession()` in `src/app/dashboard/layout.tsx` and `src/app/dashboard/page.tsx`, and calls `POST /api/auth/login` and `POST /api/auth/logout` from client forms.

#### Team Ownership Table (Phase 3 — Zero File Overlap)
| Team | Strictly Owned File Paths | Forbidden Paths (Other Team) |
| :--- | :--- | :--- |
| **Team Auth-Security** | `src/lib/auth/types.ts`, `src/lib/auth/password.ts`, `src/lib/auth/session.ts`, `src/lib/auth/rate-limit.ts`, `src/lib/auth/csrf.ts`, `src/lib/auth/guard.ts`, `src/middleware.ts`, `src/app/api/auth/login/route.ts`, `src/app/api/auth/logout/route.ts`, `src/app/api/auth/session/route.ts` | `src/app/login/*`, `src/app/dashboard/*`, `src/components/auth/*`, `src/components/dashboard/*`, `src/lib/dashboard/*` |
| **Team Dashboard-UI** | `src/app/login/page.tsx`, `src/components/auth/LoginForm.tsx`, `src/app/dashboard/layout.tsx`, `src/app/dashboard/page.tsx`, `src/lib/dashboard/diagnostics.ts`, `src/components/dashboard/PortfolioInventoryPanel.tsx`, `src/components/dashboard/DeploymentReadinessPanel.tsx`, `src/components/dashboard/ContactStatusPanel.tsx`, `src/components/dashboard/SessionControlsPanel.tsx` | `src/lib/auth/*`, `src/middleware.ts`, `src/app/api/auth/*` |

#### Step-by-Step Tasks
1. **Authentication & Security Layer (`Team Auth-Security`)**:
   - Implement `src/lib/auth/password.ts` (`scryptSync` + `timingSafeEqual` + dummy hash check on non-matching email).
   - Implement `src/lib/auth/session.ts` (Edge + Node compatible signed HS256 JWT / HMAC-SHA256 cookie helpers using `AUTH_SESSION_SECRET`, `__Host-portfolio_session` in prod / `portfolio_session` in dev, `httpOnly`, `sameSite: "lax"`, 8-hour TTL).
   - Implement `src/lib/auth/rate-limit.ts` (sliding-window 5 attempts / 15 min per IP+email, HTTP `429` + `Retry-After`, optional Upstash Redis REST adapter).
   - Implement `src/lib/auth/csrf.ts` (`Origin` vs `Host` validation) and `src/lib/auth/guard.ts` (`requirePortfolioSession()` redirecting to `/login?next=/dashboard` if missing/expired, plus safe `sanitizeNextPath()`).
   - Implement `src/middleware.ts` protecting `/dashboard/:path*` and `/api/dashboard/:path*` with `Cache-Control: no-store, private` and `X-Robots-Tag: noindex, nofollow`.
   - Implement `/api/auth/login`, `/api/auth/logout`, and `/api/auth/session` route handlers.
2. **Editorial Login & Portfolio Dashboard (`Team Dashboard-UI`)**:
   - Build `/login` (`src/app/login/page.tsx` with `robots: { index: false, follow: false }` and `LoginForm.tsx`) styled strictly in `#E8DCC4` Sand Beige & `#1F3D2B` Forest Green editorial print style (Terracotta `#8A3324` inline error states, zero neon/glowing UI).
   - Build `src/lib/dashboard/diagnostics.ts` computing read-only portfolio inventory counts (`src/data/*`), boolean-only env readiness flags (never reading/returning secret values), and contact endpoint status.
   - Build `src/app/dashboard/layout.tsx` and `src/app/dashboard/page.tsx` (`export const dynamic = "force-dynamic"`, invoking `requirePortfolioSession()`) rendering all 4 portfolio-only panels (`PortfolioInventoryPanel`, `DeploymentReadinessPanel`, `ContactStatusPanel`, `SessionControlsPanel` with `Sign Out`).

#### Exit Verification Commands
```powershell
npm run typecheck
npm run lint
npm run build
```

#### Phase 3 Finish Report Template (Required Before Gate 3)
```markdown
## Phase 3 Finish Report
- **Phase & Teams**: Phase 3 — Team Auth-Security & Team Dashboard-UI
- **Summary of Completed Work**: [`scrypt` + signed HTTP-only cookie auth, dual middleware + server guard, `/login`, and 4-panel portfolio `/dashboard`]
- **Exact Files Created / Modified**: [Grouped per team]
- **Verification Commands & Actual Outputs**:
  - `npm run typecheck`: [exit code & output]
  - `npm run lint`: [exit code & output]
  - `npm run build`: [exit code & output]
  - Unauthenticated `/dashboard` redirect check & `/api/auth/session` check: [status codes]
- **Known Caveats / Notes**: [Local `.env.local` setup notes]
```

- **Manual Git Reminder**: Agents must NOT run `git commit` or `git push`. Remind the user to review and commit locally if desired.
- **Explicit User Permission Gate**: **STOP. Do NOT begin Phase 4 until the user reviews the Phase 3 Finish Report and grants explicit approval.**

---

### Phase 4: SEO, Security Hardening & Automated QA
- **Execution Mode**: **2 Parallel Teams** (`Team SEO-Hardening` & `Team QA-Verification`) with zero overlapping file paths, followed by a single sequential wiring check if `PersonJsonLd` is mounted in `src/app/layout.tsx`.

#### Team Ownership Table (Phase 4 — Zero File Overlap)
| Team | Strictly Owned File Paths | Forbidden Paths (Other Teams) |
| :--- | :--- | :--- |
| **Team SEO-Hardening** | `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, `src/app/not-found.tsx`, `src/components/seo/PersonJsonLd.tsx`, security header additions in `next.config.ts` | `vitest.config.ts`, `tests/*`, `scripts/verify-routes.mjs` |
| **Team QA-Verification** | `vitest.config.ts`, `tests/data/resume.test.ts`, `tests/auth/password.test.ts`, `tests/auth/session.test.ts`, `tests/auth/rate-limit.test.ts`, `tests/api/contact.test.ts`, `scripts/verify-routes.mjs` | `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, `src/app/not-found.tsx`, `src/components/seo/*`, `next.config.ts` |

#### Step-by-Step Tasks
1. **Metadata, OG Image & HTTP Hardening (`Team SEO-Hardening`)**:
   - Create `src/app/robots.ts` (allowing public `/`, `/projects/*`, `/resume`; explicitly disallowing `/login`, `/dashboard`, `/api/*`).
   - Create `src/app/sitemap.ts` enumerating `/`, `/resume`, and all 4 `/projects/[slug]` routes.
   - Create `src/app/opengraph-image.tsx` generating a crisp editorial Sand Beige `#E8DCC4` + Forest Green `#1F3D2B` OG card for Dharam Patel.
   - Create editorial `src/app/not-found.tsx` and `src/components/seo/PersonJsonLd.tsx` (`schema.org/Person` with verified GitHub/LinkedIn/JETIR URLs), and mount `<PersonJsonLd />` in `src/app/layout.tsx` once SEO files pass typecheck.
   - Add production HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, CSP) in `next.config.ts`.
2. **Automated Test Suite & Route Smoke Script (`Team QA-Verification`)**:
   - Configure `vitest.config.ts` with `@/*` path resolution.
   - Write `tests/data/resume.test.ts` verifying all 8 skill categories, 3 degrees, JETIR link (`a_rid=574458`), 6 certifications, 2 experiences (reverse-chronological order), and 4 projects with exact GitHub URLs.
   - Write `tests/auth/password.test.ts`, `tests/auth/session.test.ts`, and `tests/auth/rate-limit.test.ts` testing `scrypt` verification, invalid signature rejection, token expiration, open-redirect sanitization (`sanitizeNextPath`), and `429` rate-limiting behavior.
   - Write `tests/api/contact.test.ts` validating field rules, honeypot rejection, and CSRF `Origin` checks.
   - Write `scripts/verify-routes.mjs` to smoke-test a running local server (`/`, `/resume`, 4 `/projects/[slug]` pages, `/login`, unauthenticated `/dashboard` redirect to `/login`, `/robots.txt`, `/sitemap.xml`).

#### Exit Verification Commands
```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

#### Phase 4 Finish Report Template (Required Before Gate 4)
```markdown
## Phase 4 Finish Report
- **Phase & Teams**: Phase 4 — Team SEO-Hardening & Team QA-Verification
- **Summary of Completed Work**: [robots/sitemap/OG/JSON-LD/security headers + Vitest unit/API suite + route smoke verifier]
- **Exact Files Created / Modified**: [Grouped per team]
- **Verification Commands & Actual Outputs**:
  - `npm run typecheck`: [exit code & output]
  - `npm run lint`: [exit code & output]
  - `npm test`: [test count, pass/fail summary]
  - `npm run build`: [exit code & output]
- **Known Caveats / Notes**: [Any environment variables mocked during tests]
```

- **Manual Git Reminder**: Agents must NOT run `git commit` or `git push`. Remind the user to review and commit locally if desired.
- **Explicit User Permission Gate**: **STOP. Do NOT begin Phase 5 until the user reviews the Phase 4 Finish Report and grants explicit approval.**

---

### Phase 5: Production Build Verification & Vercel Free Deployment Readiness (`dharam0506/portfolio`)
- **Execution Mode**: Sequential final release gate owned by `Team Release-Verification`. No feature rewrites unless fixing a verification failure.

#### Team Ownership Table (Phase 5)
| Team | Owned File Paths | Scope |
| :--- | :--- | :--- |
| **Team Release-Verification** | `README.md`, `vercel.json` (optional region/header tuning if needed) | Final production verification, responsive/accessibility checks, Vercel Hobby configuration checklist, manual Git push guide |

#### Step-by-Step Tasks
1. **Documentation & Vercel Free Config (`Team Release-Verification`)**:
   - Write `README.md` covering local VS Code setup, `.env.local` generation using `scripts/hash-password.mjs`, test/build commands, and Vercel Hobby deployment steps for `dharam0506/portfolio`.
   - Optionally add minimal `vercel.json` (only if extra header/region tuning beyond `next.config.ts` is required).
2. **Full End-to-End Local Production Verification**:
   - Run `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build`.
   - Start the production bundle locally (`npm run start`) and run `node scripts/verify-routes.mjs` to confirm:
     - Public routes (`/`, `/resume`, `/projects/bi-kitchen`, `/projects/tradelogx`, `/projects/handwriting-synthesis`, `/projects/legal-ai`, `/robots.txt`, `/sitemap.xml`) return HTTP `200`.
     - Unauthenticated `/dashboard` redirects cleanly (`307`/`302`) to `/login?next=%2Fdashboard` with `Cache-Control: no-store`.
     - Login with configured `.env.local` credentials sets the HTTP-only cookie, renders `/dashboard` (4 panels), and `Sign Out` clears the session.
   - Verify responsive layout (`375px` mobile, `768px` tablet, `1440px` desktop), keyboard tab navigation, focus visibility, and WCAG contrast (`#E8DCC4` / `#1F3D2B`).
3. **Prepare Vercel Free (Hobby) Deployment Checklist for User**:
   - Configure Vercel Environment Variables (`Production` and `Preview`):
     - `PORTFOLIO_ADMIN_EMAIL`
     - `PORTFOLIO_ADMIN_PASSWORD_HASH` (generated via `node scripts/hash-password.mjs`)
     - `AUTH_SESSION_SECRET` (32+ random bytes, e.g., `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
     - `NEXT_PUBLIC_SITE_URL` (e.g., `https://portfolio-dharam0506.vercel.app` or custom domain)
     - Optional free-tier enhancements: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`.

#### Exit Verification Commands
```powershell
npx tsc --noEmit
npm run lint
npm test
npm run build
```

#### Phase 5 Finish Report Template (Final Gate)
```markdown
## Phase 5 Finish Report
- **Phase & Team**: Phase 5 — Team Release-Verification
- **Summary of Completed Work**: [README, final production build verification, local `npm run start` route & auth flow verification, Vercel Hobby checklist]
- **Exact Files Created / Modified**: [List]
- **Verification Commands & Actual Outputs**:
  - `npx tsc --noEmit`: [output]
  - `npm run lint`: [output]
  - `npm test`: [output]
  - `npm run build`: [output]
  - `node scripts/verify-routes.mjs`: [route & auth redirect summary]
- **Known Caveats / Notes**: [External Google Drive link visibility reminders, optional env vars]
```

- **Manual Git & Vercel Release Guide (For User Execution Only)**:
  ```powershell
  git init
  git status
  git add .
  git commit -m "feat: production editorial portfolio, auth dashboard, and Vercel config"
  git branch -M main
  git remote add origin https://github.com/dharam0506/portfolio.git
  git push -u origin main
  ```
  Then in Vercel Dashboard (Hobby Free tier): **Add New Project** -> Import `dharam0506/portfolio` -> Add the Environment Variables listed above -> Click **Deploy**.
- **Explicit User Permission Gate**: **STOP. Present the Phase 5 Finish Report to the user. Only the user executes `git commit`, `git push`, and Vercel deployment.**

---

## 6. Master Summary & Immediate Next Step

### 6.1 Quick-Reference Phase, Team & Dependency Matrix
| Phase | Mode | Teams | Dependencies | Gate |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 0 (Current)** | Plan Only | Planner | `Dharam_Resume.pdf` | **Stopped before Phase 1 awaiting user approval** |
| **Phase 1** | Scaffold + 2 Parallel Teams | `Team Platform-Design`, `Team Resume-Data` | User approves Plan | Phase 1 Finish Report + User Gate 1 |
| **Phase 2** | 3 Parallel Teams | `Team UI-Shell & Core Sections`, `Team Showcase & Research`, `Team Public-Pages & Contact` | User approves Phase 1 | Phase 2 Finish Report + User Gate 2 |
| **Phase 3** | 2 Parallel Teams | `Team Auth-Security`, `Team Dashboard-UI` | User approves Phase 2 | Phase 3 Finish Report + User Gate 3 |
| **Phase 4** | 2 Parallel Teams | `Team SEO-Hardening`, `Team QA-Verification` | User approves Phase 3 | Phase 4 Finish Report + User Gate 4 |
| **Phase 5** | Sequential Release Gate | `Team Release-Verification` | User approves Phase 4 | Phase 5 Finish Report + Manual Git Push & Vercel Deploy |

### 6.2 Local VS Code Workflow Quick Reference
1. Open workspace in VS Code:
   ```powershell
   code E:\dharam\projects\portfolio
   ```
2. Generate local admin credentials during Phase 1/3:
   ```powershell
   node scripts/hash-password.mjs "YourStrongPasswordHere"
   ```
3. Copy `.env.example` to `.env.local`, paste the generated `scrypt$...` hash and a 64-char hex `AUTH_SESSION_SECRET`, and run:
   ```powershell
   npm run dev
   ```
   *(Note: If your Windows PowerShell profile prints an unsigned-script `PSSecurityException` on terminal startup, Node, npm, Git, and VS Code commands still execute normally.)*

---

### Immediate Next Step
**Execution is intentionally paused before Phase 1.**  
Please review this build plan (`E:\dharam\projects\portfolio\PORTFOLIO_BUILD_PLAN.md`) and reply with explicit permission (for example: **"Approve Phase 1"**) when you are ready to begin **Phase 1: Workspace Scaffold, Editorial Design System & Typed Resume Data**.
