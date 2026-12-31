# Content and behavior rules

| When | Expected result | Owner |
| --- | --- | --- |
| A request lacks a supported locale | Request messages fall back to Spanish. An unsupported page parameter invokes `notFound()`. | [Request configuration](../i18n/request.ts) and [page](../app/%5Blocale%5D/page.tsx) |
| The experience counter renders | Count completed years from May 2021. Keep the static accessible text accurate across the anniversary. | [ExperienceDescription](../app/%5Blocale%5D/components/ExperienceDescription.tsx) |
| The project order changes | The first entry becomes featured. The placeholder stays outside the structured list. | [ProjectsSection](../app/%5Blocale%5D/components/ProjectsSection.tsx) and [schema](../lib/profile-schema.ts) |
| A role description changes | Preserve employers, dates and personal contributions. Distinguish frontend, backend and team deliveries. Verify any metric before publication. | Editorial review under [project instructions](../AGENTS.md) |

Use the [development checks](DEVELOPMENT.md) to compare the rendered locales.
