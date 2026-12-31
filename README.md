# Portfolio de Albert Castiñeira

Portfolio de un Software Engineer centrado en pagos, modernización de aplicaciones y desarrollo asistido por IA. La portada resume el perfil para recruiters y la experiencia y los proyectos aportan contexto técnico para equipos de ingeniería.

[Abrir el portfolio](https://www.albertcasti.com/es)

[Project documentation](docs/INDEX.md)

## Desarrollo local

Usa una versión de Node.js compatible con Next.js 16 (mínimo 20.9) y npm.

```bash
npm ci
npm run dev
```

La web queda disponible en [localhost:3000](http://localhost:3000). La raíz elige el idioma según la preferencia del visitante. Puedes abrir directamente `/es`, `/en` o `/ca`.

El proyecto usa Next.js 16 con App Router y Turbopack, React 19, TypeScript, Tailwind CSS 4 y next-intl. Las fuentes Inter y Space Grotesk se cargan con `next/font`. La compilación normal necesita acceso a Google Fonts.

## Estructura y contenido

| Ruta | Responsabilidad |
| --- | --- |
| `app/[locale]/page.tsx` | Composición de la portada, Sobre mí, experiencia, proyectos y pie de página |
| `app/[locale]/layout.tsx` | Idioma del documento, fuentes, metadatos y proveedor de traducciones |
| `app/[locale]/components/` | Secciones, botones, selector de idioma y diálogos de experiencia |
| `i18n/literals.ts` | Textos de la UI, experiencia, proyectos y metadatos en los tres idiomas |
| `i18n/routing.ts`, `proxy.ts`, `messages/` | Idiomas admitidos, negociación de idioma y mensajes de next-intl |
| `app/globals.css`, `HeroSection.module.css` | Variables visuales, estilos compartidos y glitch de la portada |
| `lib/seo.ts`, `lib/profile-schema.ts` | Dominio canónico, alternativas de idioma y datos estructurados del perfil |
| `app/sitemap.ts`, `app/robots.ts`, `app/[locale]/social-preview/` | Sitemap, reglas de rastreo y vistas previas sociales localizadas |

Para cambiar un texto, actualiza sus equivalentes en español, inglés y catalán. Las listas de habilidades y proyectos tienen comprobaciones de paridad entre idiomas. Consulta [AGENTS.md](AGENTS.md) para los requisitos visuales, de accesibilidad y de contenido.

## Validación

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

En Windows, puedes usar `npm.cmd` y `npx.cmd` si la política de ejecución de PowerShell bloquea los scripts de npm. Si los tipos generados por Next están desactualizados tras mover rutas, ejecuta `npx next typegen` antes de TypeScript.

- Abre los tres idiomas en móvil y escritorio. Comprueba los accesos de la portada, el selector de idioma, los diálogos de experiencia y sus controles de teclado.
- En la compilación local de producción, verifica que `/es`, `/en` y `/ca` responden con HTTP 200 y tienen una canónica por idioma. Comprueba que `hreflang` coincide con el sitemap y que `x-default` apunta a `/es`.
- Comprueba `/robots.txt`, `/sitemap.xml` y `/{idioma}/social-preview`. Una URL localizada inexistente debe devolver HTTP 404 con `noindex`.

## Producción

El host canónico es [www.albertcasti.com](https://www.albertcasti.com/es) y está definido en `lib/seo.ts`. Un `NEXT_PUBLIC_SITE_URL` heredado de Vercel carece de efecto en la compilación de producción. En desarrollo, esa variable permite cambiar el origen de prueba.

Tras un despliegue, comprueba los metadatos y códigos HTTP en el dominio público. El estado de indexación y los Core Web Vitals de usuarios reales se consultan en Search Console cuando hay datos disponibles.
