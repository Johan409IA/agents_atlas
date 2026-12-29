# MEMORY.md — Agent Atlas

Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual

- Rediseño completo de la home aprobado y fusionado en `main` (rama `feat/redesign-dark-home`): campo spectrum en `primary`, tipografía póster, demo del Agent Loop, mapa interactivo de conceptos y ruta con playhead. Verificado con `pnpm check`, `build`, `format:check` y Playwright (desktop/móvil, widgets, hover).
- Modelo de contenido cerrado en `CONTENT_MODEL.md`: 8 artículos, orden solo en `learning-path.ts`, glosario derivado del frontmatter de cada artículo (término → sección), sin `slug`/`order`/`readingTime` en frontmatter.
- Paso 2.2 completo: plantilla de artículo (`ArticleLayout` + `/articulos/[slug].astro` con `getStaticPaths`, índice lateral, relacionados y prev/next desde `learning-path.ts`) adaptada del mockup `interfaces/articulo_mcp.html` a los tokens reales; ids de heading normalizados sin acentos (`ArticleH2/H3` + `slugifyHeading`), verificados en el HTML renderizado y con Playwright (desktop/móvil, toggle del índice, ancla `#server`); fechas de artículo con `timeZone: 'UTC'` para que no se corran de día.
- Paso 2.3 completo: `/explorar` (catálogo por categoría con buscador y filtro, anclas `#<id>` que ya usaba la home), `/aprender` (4 etapas en línea de tiempo desde `learning-path.ts`) y `/glosario` (hoy 33 términos derivados del frontmatter, agrupados por letra, con buscador, índice alfabético y filtro por categoría), adaptados de `interfaces/indice|ruta_aprender|glosario.html` a los tokens de la home; verificado con Playwright (filtros, alias «ventana de contexto», reset). `CategoryPreview` extraído de `CategoryCard` para reutilizar las previsualizaciones.
- Paso 2.4 completo: la home consume la colección (mapa, lista de conceptos, ticker y etapas desde el frontmatter; enlaces a `/articulos/<id>/`) y el buscador global usa `/search-index.json` (8 artículos + términos del glosario) en el hero y en un `<dialog>` del `Header`. Cuerpo de MCP redactado desde la documentación oficial (intro + arquitectura + seguridad enlazadas desde ella); heading «Arquitectura» para que el id sea `#arquitectura`.
- `agent-loop` redactado desde la documentación del Agent SDK de Claude (turnos, ejecución de herramientas, contexto y compactación, límites) y JetBrains (fallos, detección y controles anti-bucle); `harness-engineering` desde OpenAI (experimento Codex sin código manual, runtime legible, invariantes mecánicas) y Fowler (guías/sensores feedforward-feedback, computacional vs inferencial, capacidad de harness). Los 8 artículos tienen cuerpo redactado; el último, `ai-agents`, desde IBM y Google Cloud (definición por objetivos y autonomía, espectro bot/asistente/agente, componentes, límites y mitigaciones).
- `hooks` redactado desde Geordie y Speakeasy (antes/después como enforcement vs evidencia, cuatro eventos clave, fail-open, ejemplo `rm -rf`); `subagents` desde Claude Academy (contexto aislado, integrados Explore/Plan) y el taller de MoureDev (encargo completo, orquestador que no programa, costes ×4/×15 atribuidos a Anthropic, cuándo no delegar).
- `agents-md`, `agent-skills`, `mcp`, `subagents` y `hooks` abren el patrón de secciones concretas: «Aplicación en agentes concretos» al final, con subsecciones Claude Code, Codex, Command Code y OpenCode. En `agents-md`: archivo principal, `/init` y rasgo distintivo; en `agent-skills`: ubicación e invocación manual; en `mcp`: archivo de configuración y control propio; en `subagents`: formato de definición y anidamiento; en `hooks`: mecanismo y tipos de manejador. Redactadas desde `INFO_AGENTS.md` (investigación del usuario, 21–22/12/2026); antes de esa sección, sin nombres de agentes ni productos similares.
- Desplegado en Cloudflare Pages: proyecto `agent-atlas`, conectado a GitHub `Johan409IA/agents_atlas` (rama de producción `main`, previews de todas las ramas). URL: https://agent-atlas-1i6.pages.dev. Build remoto: `pnpm build` → `dist`, con build caching; verificado con un deployment desde `main`.
- Dependencias: Astro 7.5.2, Tailwind v4, MDX, sitemap, astro-icon (+ Material Symbols), Prettier, TypeScript 6.
- Assets listos: logo, símbolo y favicon SVG vectoriales (~6 KB), `favicon.ico` de 15 KB (16/32/48), `apple-touch-icon.png` 180×180, `512.png` 512×512 y hero en `src/assets/` optimizado por `<Image>` en build. El logo del Header usa `loading="eager"` porque aparece sobre el pliegue; el del Footer mantiene `loading="lazy"`. El audit de Astro detectaba carga diferida en el Header.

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

- Se retiró `asta` de la configuración global de Codex porque su servidor MCP local en el puerto 3099 fallaba al iniciar.
- `interfaces/` son prototipos (Tailwind CDN, config inline, fuentes externas, enlaces `#`, atributos de artefacto): no copiarlos literalmente.
- La carpeta `components/` que menciona DESIGN.md no existe; usar los mockups como referencia.
- `src/icons/` existe con `.gitkeep` para silenciar el aviso de astro-icon.
- Astro Fonts API exige el componente `<Font cssVariable="…" />` en el `<head>`; sin él las fuentes caen al fallback sin avisar.
- Entorno: Node 24, pnpm 11; `sharp` solo existe dentro de las deps de Astro. `.playwright-cli/` está ignorado.

## Próximos pasos

- Fases 1, 2 y 3 cerradas y confirmadas. Fase 3 aceptada con revisión documental oficial de las 20 aplicaciones, sin ejecutar los cuatro agentes durante esa revisión; no confundir ejemplos ilustrativos con pruebas reales. Detalles en `REVISION_DOCUMENTAL_FASE_3.md` y `RESULTADOS_FASE_3.md`. Fase 4 pendiente de inicio y aprobación del siguiente paso.
- Agent Loop: texto y glosario aprobados; anclas conservadas, caso del enlace simulado y visuales corregidos. Playwright CLI fuera del sandbox: en 1440 y 390 px, cinco figuras sin desbordamiento, cuatro anclas presentes y consola sin errores; revisión por mediciones, no inspección visual completa. El rediseño e interactividad siguen en fase 4.
- AGENTS.md: propuesta aplicada, con reglas generales, caso ficticio y fuentes oficiales. Playwright comprobó anclas, glosario y ancho en 1440/390 px; ejecutar check y build en secuencia para evitar colisión del almacén de Astro.
- Agent Skills: propuesta aplicada; `SkillLoading` muestra un patrón ilustrativo sin coste fijo ni atenuación de texto. Playwright verificó anclas, glosario y visual en 1440/390 px.
- MCP: propuesta aplicada, contrastada con la especificación 2026-07-28; caso y mensajes simulados. `McpFlow` muestra petición y respuesta sin asumir sesión persistente.
- Hooks: propuesta aplicada, con correcciones de portada y artículos relacionados. `HookGate` ilustra ruta permitida, rechazada y fallo configurado.
- Subagents: propuesta aplicada, con perfiles ilustrativos y revisiones simuladas. `SubagentFlow` muestra consolidación y `SubagentCost` atribuye cifras a Anthropic con el chat como base.
- Harness Engineering: propuesta aprobada y aplicada, con ejemplo ficticio y controles reales separados de la prueba futura. Su diagrama queda para fase 4.
- Los 8 cuerpos de artículo están redactados. Sección `tokens` redactada en `agent-loop` (tokenización, equivalencias y qué es 1M de tokens) y término `Token` añadido al glosario (33 términos); `CONTENT_MODEL.md` §6/§7 actualizado. Visuales de `agent-loop` implementados como componentes Astro sin dependencias (`LoopDiagram`, `TurnTrace`, `TokenChips`, `TokenScale`, `ContextMeter` en `agent-loop` `McpFlow` en «Arquitectura» de `mcp` `SkillLoading` en «Carga bajo demanda» de `agent-skills` `SubagentCost`/`SubagentFlow` en `subagents` `HookGate` en «Ejemplo de un hook» de `hooks` y `AutonomySpectrum`/`AgentComponents` en `ai-agents`, importados desde el `.mdx` con rutas relativas); el visual de criterio de parada se descartó; los visuales están animados con ciclos CSS continuos (resaltado rotatorio del bucle, escaneo de tokens, contadores y punto de escaneo en la escala, barrido en el medidor) activos solo en pantalla vía `IntersectionObserver` en `ArticleLayout` y desactivados con `prefers-reduced-motion`. Pendiente: extender visuales al resto de artículos si se pide.
- Plan `PLAN_MEJORAS.md`: fases 1–3 cerradas; 20 combinaciones documentadas en `FASE_1_FUENTES_Y_RIESGOS.md` e inventario inicial en `INVENTARIO_FASE_1.md`. Caso transversal: enlace ficticio incorrecto del glosario en una copia de prueba. Dominio canónico confirmado: https://agent-atlas-1i6.pages.dev; cambiar configuración en fase SEO. Los artículos, estilos y seis componentes ya tenían cambios locales antes de la fase 1.
