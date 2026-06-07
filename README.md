# RJ Electrical Services — Demo Site

A premium **fake** trades website built to screenshot and send to leads as a
demo of what Ashford Digital can produce. Dark charcoal theme with electric
yellow accents, mobile-first.

> All contact details (phone, email, address) are placeholders. Swap them in
> `src/App.tsx` (the `BIZ` object at the top) if you want to tailor the demo.

Built with **Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion**.

Sections: hero (with Call Now + Get a Free Quote), services (Installation,
Rewiring, Fuse Board Upgrades, EV Charger Installation, Landlord Certificates,
Fault Finding), why choose us, coverage area, Google-style 5-star reviews,
contact form, and footer with contact details.

## Run locally

```bash
cd trades-demo
npm install
npm run dev        # http://localhost:5174
```

## Build

```bash
npm run build      # type-checks then builds to ./dist
npm run preview
```

## Deploy to Cloudflare Pages

### Git integration
1. Push to a repo.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
3. Build command `npm run build`, output directory `dist`.

### Direct upload
```bash
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name rj-electrical-demo
# or:  npm run deploy
```

## Screenshot tips

- Open in your browser at 390 × 844 (iPhone) and at desktop width.
- The sticky “Call” bar on mobile and the hero stat strip make great shots.
