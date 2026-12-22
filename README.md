# RxLogix Unified Safety Platform

A responsive React, Vite, TypeScript, Tailwind CSS, Framer Motion, and React Router website.
https://01a29d1f-d93d-7d48-ad0e-216aa5c41601.arena.site/
## Run locally

```bash
npm install
npm run dev
```

Create and verify the production bundle:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Dashboard

1. Push this project to GitHub, GitLab, or Bitbucket.
2. In Vercel, select **Add New → Project** and import the repository.
3. Vercel detects **Vite** automatically. The included `vercel.json` sets:
   - Build command: `npm run build`
   - Output directory: `dist`
   - SPA fallback routing for direct links and Japanese pages
   - Static image and caption caching
4. Select **Deploy**. No environment variables are required for the website preview.

### CLI

```bash
npx vercel
npx vercel --prod
```

After deployment, verify a direct URL such as `/platform/pv-signal`, `/solutions/human-health`, and `/ja`. The Vercel configuration serves existing files first and sends application routes to `index.html`, so React Router can resolve them.

## Production integration notes

- Demo, registration, and enquiry submissions use clearly labelled browser-local preview storage. Configure an approved secure backend or CRM endpoint before using them for live lead capture.
- Pexels photography and video require network access. Original RxLogix artwork and caption files are served locally from `public/`.
- Replace preview availability, legal, regulatory, and claims content only through the approved publishing workflow.
