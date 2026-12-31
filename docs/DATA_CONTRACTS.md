# Data contracts

## Localized content

[Routing](../i18n/routing.ts) supplies the locale keys. [Request configuration](../i18n/request.ts) loads the matching JSON file from [messages](../messages). The page reads section props from [literals](../i18n/literals.ts). Keep the three language objects aligned. Module initialization throws on unequal project counts or unequal technology counts at the same position. Review translation meaning and project order manually.

## Project list

Each item supplies `title`, `description` and `technologies`. Optional `liveUrl` and `githubUrl` independently enable links. The [schema builder](../lib/profile-schema.ts) uses the same ordered items for ItemList, maps technologies to keywords and references the profile person as contributor.

## Public URLs

[SEO helpers](../lib/seo.ts) derive locale URLs and the default alternate from routing. The [sitemap](../app/sitemap.ts) and [layout](../app/%5Blocale%5D/layout.tsx) consume these values. The portfolio reads its editorial data from repository files. No database or content write API is involved.
