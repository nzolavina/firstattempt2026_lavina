# Lavina



## Framework: Vue JS


## Module: Job Posting


## Getting Started

### How to Run (Fresh PC)

1. Install prerequisites:
	- Git: https://git-scm.com/downloads
	- Node.js LTS (includes npm): https://nodejs.org
2. Clone the repository:
	- `git clone https://github.com/nzolavina/firstattempt2026_lavina`
	- `cd firstattempt2026_lavina`
3. Install dependencies:
	- `npm install`
4. Start the development server:
	- `npm run dev`
5. Open the local URL shown in terminal (usually `http://localhost:5173`).

Optional:
- Build for production: `npm run build`
- Preview production build: `npm run preview` 

## PWA Requirement Checklist

1. Manifest file:
	- Added at `public/manifest.json`
	- Linked in `index.html` via `<link rel="manifest" href="/manifest.json" />`
	- Includes app name, short name, colors, display mode, and icons
2. Service Worker registration:
	- Registered in `src/main.js`
	- Service worker file is `public/sw.js`
3. Caching strategy:
	- App shell pre-cache on install
	- Cache-first for images
	- Stale-while-revalidate for scripts/styles/fonts
	- Network-first for navigation with offline fallback to `index.html`
4. App icons:
	- Current placeholder icons are in `public/icons/icon-192.png` and `public/icons/icon-512.png`
	- Replace these two files with your official University Branding Kit icons
	- Keep the same file names, or update `public/manifest.json` if names change

### Quick Verification

1. Run `npm run build`
2. Run `npm run preview`
3. Open the preview URL in Chrome
4. Open DevTools > Application:
	- Check `Manifest` values and icons
	- Check `Service Workers` is active
	- Set Network to Offline and reload to confirm offline shell works


## AI Tools Used: Github Copilot - GPT-5.3-Codex

## Prompt Used: Build a Vue 3 + Vite static web app with Vue Router that recreates a mobile-first Career Passport flow, with polished responsive behavior and a uniform full-screen layout across all pages. Make every page fill the viewport height, keep card/frame dimensions consistent between routes, and allow vertical scrolling in content areas when content overflows. Use clean, production-ready structure and reusable styles. Do not use emoji icons; use SVG icons only.I will be providing images of my desired pages for you to recrete.

## Prompt Used for Activity 15: guide me through fulfilling this PWA requirement checklist for this web app: (1) Generating a valid manifest.json (with University Branding).(2) Registering a Service Worker. (3) Implementing Caching Strategies so the app loads instantly and works offline. (4) Managing the App Icons (using the assets provided in the Branding Kit).



<p>
  <img src="docs/images/login.JPG" alt="Login" width="30%" />
  <img src="docs/images/profile.JPG" alt="Profile" width="30%" />
  <img src="docs/images/joblist.JPG" alt="Jobs" width="30%" />
  <img src="docs/images/jobdetails.JPG" alt="Job Details" width="30%" />
    <img src="docs/images/application.JPG" alt="Job Application" width="30%" />

</p>