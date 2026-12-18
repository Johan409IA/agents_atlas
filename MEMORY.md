# MEMORY.md — Agent Atlas

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual

- Entorno configurado y verificado (`pnpm check` 0 errores, `pnpm build` OK); aún no hay páginas propias: `src/pages/index.astro` es el starter de Astro.
- Dependencias: Astro 7.5.2, Tailwind v4, MDX, sitemap, astro-icon (+ Material Symbols), Prettier, TypeScript 6.
- Assets listos: logo, símbolo y favicon SVG vectoriales (~6 KB), `favicon.ico` de 15 KB (16/32/48), `apple-touch-icon.png` 180×180, `512.png` 512×512 y hero de 40 KB.

## Decisiones (y por qué)

- Marca única "Agent Atlas": lo usan README y archivos; DESIGN.md y mockups decían "Agents Atlas".
- DESIGN.md manda en tokens (Bitter, Instrument Sans, Source Code Pro; paleta #0B0F16…); los mockups aportan layout, adaptado a esos tokens.
- Tailwind v4 con `@theme` en `src/styles/global.css`: un solo entry, sin hojas sueltas.
- Fuentes vía Astro Fonts API + Fontsource (autohospedadas) en lugar de Google Fonts.
- Iconos con astro-icon + Material Symbols; nunca SVG hechos a mano.
- Diagramas como componentes SVG on-brand en el MVP; Mermaid queda como opción futura.
- TypeScript 6 y no 7 porque `@astrojs/check`/Volar declaran peer `<7`.
- Buscador estático: índice JSON en build + filtro en cliente; Pagefind solo si hace falta full-text.

## Aprendizajes y errores a evitar

- `interfaces/` son prototipos (Tailwind CDN, config inline, fuentes externas, enlaces `#`, atributos de artefacto): no copiarlos literalmente.
- La carpeta `components/` que menciona DESIGN.md no existe; usar los mockups como referencia.
- `astro-icon` avisa si falta `src/icons/` (no es error).
- Entorno: Node 24, pnpm 11; `sharp` solo existe dentro de las deps de Astro.

## Próximos pasos

- Paso 1 acordado: base (BaseLayout, header, footer) + home completa.
- Después: content collections (8 artículos), Explorar/Aprender/Glosario, buscador, SEO y redacción.
