# CATURDAY HQ — Cartoon Studio

Six days belong to humans. Saturday belongs to cats.

## Local development
Node.js 20+; zero package dependencies.

```sh
npm test
npm run build
npm start
```
Open http://localhost:3000.

## Launch configuration
Edit `public/config.js` or set individual Render build environment variables: `TOKEN_MINT`, `TWITTER_URL`, `TELEGRAM_URL`, `DISCORD_URL`, `YOUTUBE_URL`. The build merges provided variables with the repository configuration and rejects invalid values. Never publish private keys or secrets. Until a valid official Solana mint is provided, Buy and Copy remain disabled and market values are blank. The Buy button links to Pump.fun; it does not execute a trade. A valid public key is not proof of an existing token. Verify the mint independently.

## Render
Existing Static Site: build command `npm test && npm run build`; publish path `dist`. The `main` branch deploys automatically. No runtime server required. `npm start` is for local preview.

## Features and scope
Responsive cartoon artwork; UTC countdown; Phantom connection (public address only, no signing); live DEX Screener price/market cap/24h volume/change for the matching most-liquid Solana pair; local callsign and missions; canvas meme PNG export; private browser gallery; live X search links; scripted editorial guide. No simulated market statistics, global leaderboard, paid X API, generative AI, or custody. No holder count is fabricated; the market API does not supply it. The studio no longer uses raster crops of a website mockup. Scene and card art are newly authored SVGs. The independently generated brand artwork is the texture for a layered SVG mascot: head, body, tail and eyelid motion, with subtle pointer tracking and reduced-motion support. This is a 2D cutout-style rig, not a fully articulated 3D model.

## Kingdom modules
Six independent hash-routed screens keep the main landing page intact: About (roadmap with clearly marked planned work), Cat Army (local rank, mission progress and downloadable SVG card), Meme Factory (four original-art templates, captions, color, size and image fit), Viral Radar (X search URL builder and up to 20 local post bookmarks), Hall of Cats (up to 8 local 540px JPEG copies and downloads), Ask the King (local rule-based chat, not generative AI). The full 1080px PNG is downloadable from the Factory. No new service or paid API is required. Profiles, mission completion and bookmarks are browser-local; global rankings, public galleries and live X metrics are not implemented.

## Landing reconstruction (review branch)
The landing layout is reconstructed against the 1672 × 941 reference with original independent 3D-rendered icon artwork, a separately drawn castle, isolated mascot layers, CSS animation and live HTML controls. No screenshots or mockup crops are shipped. Holder count and seven-day growth remain unavailable unless a real provider is integrated. The character is a layered 2D animation, not an articulated 3D model. The other kingdom modules and token configuration are preserved. Review branch only: visual fidelity still requires approval before a production deployment.
