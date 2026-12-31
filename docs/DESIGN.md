# Visual and interaction guide

[Global styles](../app/globals.css) set the dark background to `#131313`, card surface to `--ui-surface` (#171717) and accent to `--primary` (#ff544b). Use `--text-muted` and `--text-soft` for secondary text and `--ui-border` for outlines. Inter carries body copy. Space Grotesk marks headings and actions.

In [ProjectsSection](../app/%5Blocale%5D/components/ProjectsSection.tsx), center the section within `max-w-6xl`. The bold title scales from `text-3xl` to `md:text-5xl`. Regular card headings use semibold weight and tight leading. The featured label uses 0.16em tracking. Cards use a one-column grid, two columns at `sm` and three at `lg`, with gaps increasing from 5 to 6 at `md`. Reserve the coral glow for the featured card.

Reuse [SectionCard](../app/%5Blocale%5D/components/SectionCard.tsx) and [Button](../app/%5Blocale%5D/components/Button.tsx). Keep button corners square, icon links named and keyboard focus visible. Check [hero motion and sizing](features/profile.md) and [dialog behavior](features/experience.md) when changing shared styles.
