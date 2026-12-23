# MEMORY.md — Agent Atlas

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual

- Rediseño completo de la home aprobado y fusionado en `main` (rama `feat/redesign-dark-home`): campo spectrum en `primary`, tipografía póster, demo del Agent Loop, mapa interactivo de conceptos y ruta con playhead. Verificado con `pnpm check`, `build`, `format:check` y Playwright (desktop/móvil, widgets, hover).
- Paso 1 completo: `BaseLayout`, `Header`, `Footer` y home completa; stubs de `/explorar`, `/aprender` y `/glosario` para que la navegación no tenga enlaces rotos.
- Modelo de contenido cerrado en `CONTENT_MODEL.md`: 8 artículos, orden solo en `learning-path.ts`, glosario derivado del frontmatter de cada artículo (término → sección), sin `slug`/`order`/`readingTime` en frontmatter.
- Paso 2.1 completo: `src/content.config.ts` (colección `articles` validada), `src/data/learning-path.ts` y los 8 `.mdx` con frontmatter y headings definitivos (cuerpo pendiente); `check`/`build`/`format:check` limpios. Ojo: los puntos de `AGENTS.md`/`SKILL.md` desaparecen en el slug (`#que-es-agentsmd`, `#skillmd`).
- Paso 2.2 completo: plantilla de artículo (`ArticleLayout` + `/articulos/[slug].astro` con `getStaticPaths`, índice lateral, relacionados y prev/next desde `learning-path.ts`) adaptada del mockup `interfaces/articulo_mcp.html` a los tokens reales; ids de heading normalizados sin acentos (`ArticleH2/H3` + `slugifyHeading`), verificados en el HTML renderizado y con Playwright (desktop/móvil, toggle del índice, ancla `#server`); fechas de artículo con `timeZone: 'UTC'` para que no se corran de día.
- Paso 2.3 completo: `/explorar` (catálogo por categoría con buscador y filtro, anclas `#<id>` que ya usaba la home), `/aprender` (4 etapas en línea de tiempo desde `learning-path.ts`) y `/glosario` (hoy 33 términos derivados del frontmatter, agrupados por letra, con buscador, índice alfabético y filtro por categoría), adaptados de `interfaces/indice|ruta_aprender|glosario.html` a los tokens de la home; verificado con Playwright (filtros, alias «ventana de contexto», reset). `CategoryPreview` extraído de `CategoryCard` para reutilizar las previsualizaciones.
- Paso 2.4 completo: la home consume la colección (mapa, lista de conceptos, ticker y etapas desde el frontmatter; enlaces a `/articulos/<id>/`) y el buscador global usa `/search-index.json` (8 artículos + términos del glosario) en el hero y en un `<dialog>` del `Header`. Cuerpo de MCP redactado desde la documentación oficial (intro + arquitectura + seguridad enlazadas desde ella); heading «Arquitectura» para que el id sea `#arquitectura`.
- Cuerpos redactados también `agents-md` (desde agents.md: formato sin campos obligatorios, jerarquía por cercanía, precedencia del prompt del usuario) y `agent-skills` (desde agentskills.io: especificación de frontmatter, carga progresiva en 3 etapas, ejemplo `roll-dice` del quickstart); resto de artículos aún con cuerpo vacío.
- `agent-loop` redactado desde la documentación del Agent SDK de Claude (turnos, ejecución de herramientas, contexto y compactación, límites) y JetBrains (fallos, detección y controles anti-bucle); `harness-engineering` desde OpenAI (experimento Codex sin código manual, runtime legible, invariantes mecánicas) y Fowler (guías/sensores feedforward-feedback, computacional vs inferencial, capacidad de harness). Los 8 artículos tienen cuerpo redactado; el último, `ai-agents`, desde IBM y Google Cloud (definición por objetivos y autonomía, espectro bot/asistente/agente, componentes, límites y mitigaciones).
- `hooks` redactado desde Geordie y Speakeasy (antes/después como enforcement vs evidencia, cuatro eventos clave, fail-open, ejemplo `rm -rf`); `subagents` desde Claude Academy (contexto aislado, integrados Explore/Plan) y el taller de MoureDev (encargo completo, orquestador que no programa, costes ×4/×15 atribuidos a Anthropic, cuándo no delegar).
- `agents-md`, `agent-skills`, `mcp`, `subagents` y `hooks` abren el patrón de secciones concretas: «Aplicación en agentes concretos» al final, con subsecciones Claude Code, Codex, Command Code y OpenCode. En `agents-md`: archivo principal, `/init` y rasgo distintivo; en `agent-skills`: ubicación e invocación manual; en `mcp`: archivo de configuración y control propio; en `subagents`: formato de definición y anidamiento; en `hooks`: mecanismo y tipos de manejador. Redactadas desde `INFO_AGENTS.md` (investigación del usuario, 21–22/12/2026); antes de esa sección, sin nombres de agentes ni productos similares.
- Verificado con `pnpm check`, `pnpm build` y Playwright (desktop/móvil, menú, buscador y navegación).
- Desplegado en Cloudflare Pages: proyecto `agent-atlas`, conectado a GitHub `Johan409IA/agents_atlas` (rama de producción `main`, previews de todas las ramas). URL: https://agent-atlas-1i6.pages.dev. Build remoto: `pnpm build` → `dist`, con build caching; verificado con un deployment desde `main`.
- Dependencias: Astro 7.5.2, Tailwind v4, MDX, sitemap, astro-icon (+ Material Symbols), Prettier, TypeScript 6.
- Assets listos: logo, símbolo y favicon SVG vectoriales (~6 KB), `favicon.ico` de 15 KB (16/32/48), `apple-touch-icon.png` 180×180, `512.png` 512×512 y hero en `src/assets/` optimizado por `<Image>` en build. Ambos `<img>` de logo (Header/Footer) llevan `loading="lazy" decoding="async"` para el audit de performance del dev toolbar de Astro.

## Decisiones (y por qué)

- Marca única "Agent Atlas": lo usan README y archivos; DESIGN.md y mockups decían "Agents Atlas".
- DESIGN.md manda en tokens (Bitter, Instrument Sans, Source Code Pro; paleta #0B0F16…); los mockups aportan layout, adaptado a esos tokens.
- Tailwind v4 con `@theme` en `src/styles/global.css`: un solo entry, sin hojas sueltas.
- Fuentes vía Astro Fonts API + Fontsource (autohospedadas) en lugar de Google Fonts.
- Iconos con astro-icon + Material Symbols; nunca SVG hechos a mano.
- Diagramas como componentes SVG on-brand en el MVP; Mermaid queda como opción futura.
- TypeScript 6 y no 7 porque `@astrojs/check`/Volar declaran peer `<7`.
- Buscador estático: índice JSON en build + filtro en cliente; Pagefind solo si hace falta full-text.
- Glosario sin fuente propia: cada término vive en el frontmatter del artículo que lo explica y `/glosario` lo deriva; ids de sección cerrados en `CONTENT_MODEL.md` §6, generados normalizando el id de Astro sin acentos (sin plugin `{#id}`).
- Radios semánticos (`rounded-tag/control/card/panel`) en vez de la escala genérica, para que los nombres digan su uso.
- La home usa directamente la paleta de marca de DESIGN.md (surface, primary, on-surface…): no hay tokens de color propios de la home, solo escala tipográfica y animaciones en `global.css`.
- Hover de botones con contraste alto y texto claro: `signal` → primary-container/on-primary-container; `inverse` → surface-container-high/on-primary-container.
- La home ya no usa la imagen hero ni `CategoryCard` (queda para `/explorar`); el buscador se reutiliza igual (el header lo enfoca por id).
- Copy revisado con la skill de copywriting: frases directas, sin eslóganes ni lenguaje de marketing.
- Hosting en Cloudflare Pages con integración Git (no subida manual): cada push a `main` despliega producción y las demás ramas generan previews. El subdominio es `agent-atlas-1i6.pages.dev` porque `agent-atlas` ya estaba ocupado en Cloudflare.
- En la home, "Inicio" apunta a `#inicio` (id en el body) para que el scroll sea suave sin recargar; en otras páginas va a `/`.
- Scrollbar personalizada en `global.css` con `scrollbar-color` y `::-webkit-scrollbar` (outline sobre surface).
- Elenco fijo de agentes para ejemplos: Claude Code, Codex, Command Code y OpenCode (MVP solo terminales). No se añaden otros. Ningún agente ni producto similar (editor, proveedor u otra herramienta concreta) aparece antes de la sección «Aplicación en agentes concretos» de su artículo; antes solo se habla en genérico («un agente», «cada producto»). Esa sección va en subsecciones por agente (no tabla), solo con datos confirmados en documentación oficial; lo no confirmado se omite sin decir «no consta». Excepción: `agent-loop` es solo teoría, sin sección de aplicación, y no nombra a ningún agente ni producto similar en todo el artículo. Se usa poco texto: la sección no debe superar al artículo.

## Aprendizajes y errores a evitar

- `interfaces/` son prototipos (Tailwind CDN, config inline, fuentes externas, enlaces `#`, atributos de artefacto): no copiarlos literalmente.
- La carpeta `components/` que menciona DESIGN.md no existe; usar los mockups como referencia.
- `src/icons/` existe con `.gitkeep` para silenciar el aviso de astro-icon.
- Astro Fonts API exige el componente `<Font cssVariable="…" />` en el `<head>`; sin él las fuentes caen al fallback sin avisar.
- Entorno: Node 24, pnpm 11; `sharp` solo existe dentro de las deps de Astro. `.playwright-cli/` está ignorado.
- El audit del dev toolbar puede quedar desactualizado: el DOM actual (incluido shadow DOM) no tiene `a` sin `href` ni `img` sin `alt`; el hero usa `<Image>` (data-image-component) y el logo del footer es lazy. Las advertencias a11y no se reproducen en un navegador limpio.

## Próximos pasos

- Los 8 cuerpos de artículo están redactados. Sección `tokens` redactada en `agent-loop` (tokenización, equivalencias y qué es 1M de tokens) y término `Token` añadido al glosario (33 términos); `CONTENT_MODEL.md` §6/§7 actualizado. Visuales de `agent-loop` implementados como componentes Astro sin dependencias (`LoopDiagram`, `TurnTrace`, `TokenChips`, `TokenScale`, `ContextMeter` en `agent-loop` y `McpFlow` en «Arquitectura» de `mcp`, importados desde el `.mdx` con rutas relativas); el visual de criterio de parada se descartó; los visuales están animados con ciclos CSS continuos (resaltado rotatorio del bucle, escaneo de tokens, contadores y punto de escaneo en la escala, barrido en el medidor) activos solo en pantalla vía `IntersectionObserver` en `ArticleLayout` y desactivados con `prefers-reduced-motion`. Pendiente: extender visuales al resto de artículos si se pide.
- Pendiente: revisión editorial completa, SEO y revisión responsive final.
