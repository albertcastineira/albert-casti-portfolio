# Request and rendering flow

1. [Proxy](../proxy.ts) applies [locale routing](../i18n/routing.ts). A visitor can also request a localized URL directly.
2. For `/ca`, the [layout](../app/%5Blocale%5D/layout.tsx) sets the document language, supplies metadata and mounts the translation provider and analytics.
3. The [page](../app/%5Blocale%5D/page.tsx) checks the locale and passes Catalan literals to the header, hero, About, experience, projects and footer. It escapes less-than signs in serialized profile data before embedding JSON-LD.
4. Client components handle interactions such as opening a role dialog. [AosInit](../app/%5Blocale%5D/components/AosInit.tsx) initializes scroll effects. [CSS](../app/globals.css) keeps content visible before initialization.

The [data contracts](DATA_CONTRACTS.md) explain how the same project list reaches cards and search engines.
