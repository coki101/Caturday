# CATURDAY HQ

Six days belong to humans. Saturday belongs to cats.

## Start locally
Requires Node.js 20+. No third-party dependencies.

```sh
npm test
npm run build
npm start
```
Open http://localhost:3000.

## Configure the launch
Edit public/config.js (mint, twitter, telegram), or set all desired public build variables on Render: TOKEN_MINT, TWITTER_URL, TELEGRAM_URL. If any of these environment variables are supplied they replace the config file values for the build. An empty mint disables Copy and Buy. The Buy link opens Pump.fun for the configured mint; it does not execute transactions or request custody. Verify the actual coin exists before publishing a mint.

## Render
Static site; build command: npm test && npm run build; publish directory: dist.

## Scope
UTC Saturday timer, browser-local callsign and missions, canvas meme export, browser-local gallery (8 images), external X search links, and scripted editorial guide. No live X API, global leaderboard, generative AI, on-chain data or wallet integration. Original SVG illustrations, responsive layout and reduced-motion support. No external asset dependencies.
