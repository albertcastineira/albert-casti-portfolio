# Production checks

The [production origin](../lib/seo.ts) is https://www.albertcasti.com. The [README](../README.md) describes post-deployment checks. Deployment ownership and rollback commands are undocumented. This checklist covers read-only verification.

1. Request each localized homepage and expect HTTP 200. Inspect the server HTML for its self-referencing canonical and all four language alternatives, including `x-default` pointing to `/es`.
2. Compare the alternatives with `/sitemap.xml`. Check `/robots.txt` and each localized social preview for a 1200 × 630 PNG.
3. Request an unknown path within a supported locale and check for HTTP 404 and `noindex`.
4. Review indexing and Core Web Vitals in Search Console when field data is available.
