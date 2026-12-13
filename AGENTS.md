<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Objetivo del portfolio

- Presenta a Albert Castiñeira como Software Engineer centrado en pagos y modernización de aplicaciones, con React, TypeScript y Java como stack principal. Su adopción temprana de la IA en Sopra Steria, su uso diario y la mejora continua forman parte del perfil.
- La portada se dirige a recruiters. La experiencia y los proyectos deben aportar ejemplos concretos para responsables de ingeniería.
- El orden actual es portada, Sobre mí, experiencia, proyectos y pie. «Ver experiencia» apunta a `#experience`. Conserva los destinos de navegación `#about`, `#experience` y `#projects` al modificar la estructura.

## Fuentes de verdad

- Lee [README.md](README.md) para arquitectura, comandos y flujo de validación.
- `app/[locale]/page.tsx` compone la web. `app/[locale]/layout.tsx` define `<html lang>`, los metadatos y el proveedor de next-intl. `i18n/routing.ts` define `es`, `en` y `ca`, con `es` como idioma por defecto.
- El contenido visible y los metadatos viven en `i18n/literals.ts`. Mantén las tres traducciones con la misma estructura y no dupliques textos en componentes. `messages/*.json` alimenta el proveedor de next-intl. En el selector, usa los autónimos Español, English y Català y traduce las etiquetas de interacción.
- En experiencia, conserva empresas, fechas y atribución personal. Diferencia frontend, backend y entregas de equipo. Usa «cuentas para transferencias internacionales» en lugar de citar países. Añade solo herramientas, pruebas, resultados o métricas confirmados. Para un futuro caso de transferencias, confirma con Albert la regla, el caso límite y el resultado que puede compartir antes de redactar la decisión técnica.

## Diseño y accesibilidad

- Conserva la estética futurista oscura, Space Grotesk para títulos, Inter para el cuerpo y el acento coral mediante `--primary`. Reutiliza `Button`, `SectionCard` y los estilos existentes. Los botones y enlaces con forma de botón tienen esquinas rectas.
- El nombre es el único H1 y usa el color primario. El contador de años aparece antes de la descripción y se calcula desde mayo de 2021. El texto alternativo del contador en el HTML estático debe seguir siendo correcto sin JavaScript.
- En móvil, coloca el retrato encima del texto. Usa una cuadrícula compartida para las cuatro acciones de la portada, con el mismo ancho y una altura mínima de 48 px. Apílalas cuando las etiquetas no quepan en dos columnas.
- En escritorio, el retrato se ajusta al alto del bloque de texto. LinkedIn y GitHub aparecen como iconos de 32 px sin borde ni fondo, con el color base de «Contactar» y el color primario en hover y foco.
- El botón principal conserva el relleno coral uniforme y la etiqueta localizada. El glitch cambia las letras de izquierda a derecha y restaura el texto original. Las franjas afectan solo al texto. Con movimiento reducido, el botón principal cambia una letra a la vez y omite las franjas animadas. Los lectores de pantalla reciben siempre la etiqueta estable.
- Conserva el foco visible, los nombres accesibles de los botones de icono y las áreas de pulsación. Los diálogos de experiencia usan `<dialog>`, abren con el foco en el título, mantienen visible la X de cierre y devuelven el foco a la ficha al salir. El selector de idioma debe funcionar con teclado y devolver el foco al cerrarse con Escape. El contenido debe poder leerse sin depender de las animaciones de AOS.

## SEO y verificación

- Usa `lib/seo.ts` como origen de las URL de producción. Las portadas canónicas están en `https://www.albertcasti.com/{idioma}`. Comparte las alternativas de idioma entre el HTML y el sitemap. El `x-default` apunta a `/es`.
- Conserva el JSON-LD localizado de `ProfilePage`, `Person`, `WebSite` e `ItemList`. Identifica a Albert como colaborador en proyectos de equipo, conserva los enlaces existentes y refleja solo proyectos visibles. Las vistas previas sociales son PNG localizados de 1200 × 630 px.
- Antes de entregar, ejecuta ESLint, TypeScript y la compilación. Para cambios visuales o de navegación, comprueba móvil estrecho, escritorio, teclado y movimiento reducido en los idiomas afectados. Para cambios SEO, valida el HTML del servidor, comparando canónicas, `hreflang`, sitemap y códigos HTTP.
- Preserva cambios ajenos al encargo. Haz commit o push solo cuando el usuario lo solicite.
