# Dharam Patel — Portfolio Website

Personal engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**, styled in an editorial **Sand Beige (`#E8DCC4`) & Forest Green (`#1F3D2B`)** palette, with **Firebase Authentication (Google Sign-In)** + **Cloud Firestore** storage and zero-config readiness for **Vercel Free (Hobby)**.

## Routes

- `/` — Editorial portfolio monograph (`01` Overview through `07` Contact)
- `/projects/[slug]` — Static case studies (`bi-kitchen`, `tradelogx`, `handwriting-synthesis`, `legal-ai`, `stock-market-prediction`)
- `/resume` — Signed-in Google user resume view (`Print / Save PDF`)
- `/login` — Firebase Google Sign-In (`noindex, nofollow`)
- `/dashboard` — Protected owner console (CMS editor, Contact Inbox, inventory, env readiness)
- `/robots.txt`, `/sitemap.xml`, `/opengraph-image` — SEO & social metadata

## Local Setup (VS Code)

1. Install dependencies:
   ```powershell
   npm install
   ```

2. Create a **Firebase** project in **Firebase Console**:
   - Enable **Authentication -> Sign-in method -> Google**
   - Add Authorized domains: `localhost` and your Vercel domain (`dharampatell.vercel.app`)
   - Create a **Cloud Firestore** database
   - Copy Web Config (`NEXT_PUBLIC_FIREBASE_*`) and Service Account (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`)

3. Generate a 64-character hex session secret:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. Copy `.env.example` to `.env.local` and fill in your Firebase, `PORTFOLIO_ADMIN_EMAIL`, `AUTH_SESSION_SECRET`, and `NEXT_PUBLIC_SITE_URL` values.

5. Start the development server:
   ```powershell
   npm run dev
   ```

## Verification Commands

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

## Manual Git Push & Free Vercel Deployment (`dharam0506/portfolio`)

1. Initialize, commit, and push from your local terminal:
   ```powershell
   git init
   git status
   git add .
   git commit -m "feat: editorial portfolio, google auth dashboard, and vercel config"
   git branch -M main
   git remote add origin https://github.com/dharam0506/portfolio.git
   git push -u origin main
   ```

2. In **Vercel Dashboard** (Hobby Free tier):
   - Click **Add New Project** -> Import `dharam0506/portfolio`
   - Add Environment Variables for **Production** and **Preview**:
     - `GOOGLE_CLIENT_ID`
     - `GOOGLE_CLIENT_SECRET`
     - `PORTFOLIO_ADMIN_EMAIL` (`your-owner-email@gmail.com`)
     - `AUTH_SESSION_SECRET`
     - `NEXT_PUBLIC_SITE_URL` (your deployed `https://...vercel.app` URL)
     - Optional free-tier add-ons: `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`
   - Click **Deploy**.
