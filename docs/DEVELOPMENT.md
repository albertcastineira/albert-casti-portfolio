# Development and verification

Follow the [README](../README.md) for Node.js prerequisites. From a clean checkout run `npm ci`, then `npm run dev`. Open `http://localhost:3000/es`. Set `NEXT_PUBLIC_SITE_URL` only to override the development origin. [Production URL selection](../lib/seo.ts) ignores it.

Run these checks in order from the repository root.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

If generated route types are stale, run `npx next typegen` and repeat TypeScript. The build needs Google Fonts access. On Windows use the .cmd launchers if PowerShell blocks npm scripts.

The [scripts](../package.json) provide no test runner. For each of `/es`, `/en` and `/ca`, check narrow mobile and desktop layouts, keyboard navigation, Escape focus restoration, reduced motion and readable content without animations. Compare project order with JSON-LD. Use the [production checklist](OPERATIONS.md) against the local build before release.
