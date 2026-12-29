# CONTENT_MODEL.md — Modelo de contenido de Agent Atlas

Fuente única de verdad para artículos, glosario, categorías y ruta de aprendizaje.
Las reglas de contenido vigentes se mantienen en este documento, alineadas con `AGENTS.md` y `MEMORY.md`.

Principio: **Explorar descubre. Aprender guía. Glosario define. Los artículos explican.**
Una sola fuente por cada dato; las páginas solo lo consumen.

## 1. Páginas y URLs (fijas, no cambian al publicar)

| Contenido             | URL                         | Fuente de datos                           |
| --------------------- | --------------------------- | ----------------------------------------- |
| Inicio                | `/`                         | Colección de artículos + copy editorial   |
| Explorar              | `/explorar/`                | Artículos agrupados por categoría         |
| Aprender              | `/aprender/`                | `learning-path.ts` sobre los artículos    |
| Glosario              | `/glosario/`                | Términos del frontmatter de cada artículo |
| Artículo (×8)         | `/articulos/<id>/`          | Un `.mdx` por artículo, plantilla única   |
| Categorías            | Sin página propia en el MVP | Anclas en Explorar: `/explorar/#<cat-id>` |
| Términos del glosario | Sin URL propia              | `/articulos/<id>/#<section-id>`           |

Reglas:

- Explorar, Aprender, Glosario, buscador y home enlazan siempre a la URL canónica del artículo.
- Ningún dato de un artículo (título, descripción, categoría) se escribe dos veces.
- El Paso 2 migra la home para consumir la colección: título, descripción y `href`
  salen del frontmatter. El copy editorial de la home (`role`, `detail`, `aporta`, la demo
  del bucle) se queda en `index.astro` porque es contenido de la home, no metadato del artículo.
  Los enlaces actuales a `/explorar#<categoría>` pasan a `/articulos/<id>/`.

## 2. Categorías (las 4 existentes en `src/data/categories.ts`, no se renombran)

| #   | `id`            | Nombre                         | Artículos                          |
| --- | --------------- | ------------------------------ | ---------------------------------- |
| 01  | `fundamentos`   | Fundamentos de agentes         | `ai-agents`, `agent-loop`          |
| 02  | `instrucciones` | Instrucciones y capacidades    | `agents-md`, `agent-skills`        |
| 03  | `integraciones` | Integraciones y automatización | `mcp`, `hooks`                     |
| 04  | `coordinacion`  | Coordinación y arquitectura    | `subagents`, `harness-engineering` |

Detalle: la cuarta categoría es `coordinacion` (no `arquitectura`); la home ya enlaza a
`/explorar#coordinacion`. El esquema de artículos deriva el enum de categoría desde
`categories.ts`, así un id nuevo o renombrado rompe el build en vez de colarse en silencio.

## 3. Los 8 artículos y el orden de aprendizaje

El orden vive en un único sitio: `src/data/learning-path.ts`. No hay campo `order` en el
frontmatter (sería una segunda fuente que puede divergir).

```ts
// src/data/learning-path.ts
export const learningPath = [
  'ai-agents',
  'agent-loop',
  'agents-md',
  'agent-skills',
  'mcp',
  'hooks',
  'subagents',
  'harness-engineering',
] as const;
```

| #   | `id`                  | Título visible         | Categoría       | Nivel      |
| --- | --------------------- | ---------------------- | --------------- | ---------- |
| 01  | `ai-agents`           | Agentes de IA          | `fundamentos`   | inicial    |
| 02  | `agent-loop`          | Agent Loop             | `fundamentos`   | inicial    |
| 03  | `agents-md`           | AGENTS.md              | `instrucciones` | inicial    |
| 04  | `agent-skills`        | Agent Skills           | `instrucciones` | intermedio |
| 05  | `mcp`                 | Model Context Protocol | `integraciones` | intermedio |
| 06  | `hooks`               | Hooks                  | `integraciones` | intermedio |
| 07  | `subagents`           | Subagents              | `coordinacion`  | intermedio |
| 08  | `harness-engineering` | Harness Engineering    | `coordinacion`  | intermedio |

El `id` es el nombre del archivo (`src/content/articles/mcp.mdx` → `/articulos/mcp/`).
No hay campo `slug`: duplicaría el `id` de la entrada.

Consumo del orden:

- **Aprender**: recorre `learningPath` y pide cada entrada con `getEntry('articles', id)`.
- **Artículo**: anterior/siguiente se calculan desde `learningPath`, nunca desde el frontmatter.
- **Explorar**: agrupa por categoría; dentro de cada categoría ordena por posición en `learningPath`.

## 4. Frontmatter de cada artículo (esquema validado)

Un solo esquema en `src/content.config.ts`, colección `articles` con loader glob sobre
`src/content/articles/**/*.mdx`.

| Campo             | Tipo                            | Para qué sirve                                              |
| ----------------- | ------------------------------- | ----------------------------------------------------------- |
| `title`           | string                          | Título visible, tarjetas, SEO, buscador                     |
| `description`     | string (1–2 frases)             | Tarjetas de Explorar/Aprender, meta description, buscador   |
| `category`        | enum de `categories.ts`         | Agrupación en Explorar y etiqueta en tarjetas               |
| `level`           | `inicial` \| `intermedio`       | Etiqueta de nivel en tarjetas y cabecera del artículo       |
| `lastReviewed`    | fecha `AAAA-MM-DD`              | Última revisión editorial (a mano, solo al revisar)         |
| `relatedArticles` | `reference('articles')[]` (2–3) | Sección «Continúa explorando» al final del artículo         |
| `keywords`        | string[] (opcional)             | Sinónimos para el buscador que no son términos del glosario |
| `glossary`        | término[] (opcional)            | Términos que este artículo explica (ver §5)                 |

Deliberadamente **fuera** del frontmatter:

- `slug`: sale del nombre de archivo.
- `order`: vive solo en `learning-path.ts`.
- `readingTime`: se calcula al renderizar desde el cuerpo (~200 palabras/min). A mano quedaría obsoleto.

Ejemplo (`mcp.mdx`, abreviado):

```mdx
---
title: 'Model Context Protocol'
description: 'Comprende cómo MCP conecta agentes con herramientas externas mediante hosts, clientes y servidores.'
category: 'integraciones'
level: 'intermedio'
lastReviewed: '2026-12-20'
relatedArticles:
  - 'agent-skills'
  - 'hooks'
keywords: ['servidor MCP', 'protocolo de contexto']
glossary:
  - term: 'MCP Server'
    definition: 'Componente que expone herramientas, recursos y prompts a través de MCP.'
    sectionId: 'server'
    aliases: ['servidor MCP']
  - term: 'MCP Client'
    definition: 'Componente que establece la comunicación entre el host y el servidor MCP.'
    sectionId: 'client'
---
```

## 5. Glosario: derivado del frontmatter de los artículos (regla de `AGENTS.md`)

No existe `src/data/glossary.ts` ni una colección paralela. Cada término se define **una sola
vez**, en el frontmatter del artículo que lo explica, junto a la sección que lo desarrolla:

| Campo en `glossary[]` | Tipo                | Notas                                                        |
| --------------------- | ------------------- | ------------------------------------------------------------ |
| `term`                | string              | Nombre visible (puede ser el término técnico en inglés)      |
| `definition`          | string (1–2 frases) | Definición breve; la explicación completa vive en la sección |
| `sectionId`           | string              | Ancla de la sección **de este mismo artículo** (§6)          |
| `aliases`             | string[] (opcional) | Sinónimos y variantes para el buscador                       |

Consecuencias:

- La categoría y el título del artículo destino **no** se copian en el término: se derivan
  de la entrada padre al pintar `/glosario`.
- `/glosario` = aplanar el `glossary` de los 8 artículos, ordenar alfabéticamente por `term`,
  con filtro por categoría (derivada) y buscador sobre `term` + `aliases` + `definition`.
- Cada entrada enlaza a `/articulos/<id-del-artículo>/#<sectionId>`.
- Un término se asigna a un solo artículo primario aunque se mencione en otros.
- Si un término crece hasta merecer lo suyo (criterios en §8), se crea el artículo, se
  actualiza su `learning-path.ts` y el término sale del frontmatter del artículo anterior.

## 6. Secciones e ids de ancla por artículo (contrato estable)

Los `sectionId` del glosario apuntan a estos ids. Reglas para cualquier `sectionId`:

- Minúsculas, kebab-case, sin acentos ni espacios.
- Único dentro del artículo. Publicado = no se renombra (rompería enlaces del glosario).
- Mecanismo (verificado en el Paso 2.2): Astro genera el id del heading con acentos
  (`qué-es-mcp`); `ArticleH2`/`ArticleH3` lo normalizan sin acentos vía `slugifyHeading`
  (`src/lib/slugify.ts`) y el índice aplica la misma función, así que ambos coinciden con
  estos `sectionId`. Sin plugin ni dependencia nueva. Renombrar un heading sin actualizar
  su `sectionId` en el mismo cambio rompe el enlace.

| Artículo              | Secciones (`id`)                                                                                                                                                                                                      |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ai-agents`           | `que-es-un-agente-de-ia`, `agente-vs-chatbot`, `componentes-basicos`, `modelo`, `cuando-usar-un-agente`, `limites-y-riesgos`                                                                                          |
| `agent-loop`          | `que-es-el-agent-loop`, `el-bucle-paso-a-paso`, `observar`, `decidir`, `actuar`, `revisar`, `tokens`, `context-window`, `tool-calling`, `criterio-de-parada`                                                          |
| `agents-md`           | `que-es-agentsmd`, `que-contiene`, `instrucciones-y-contexto`, `alcance-y-jerarquia`, `buenas-practicas`, `ejemplo-de-agentsmd`                                                                                       |
| `agent-skills`        | `que-son-las-agent-skills`, `estructura-de-una-skill`, `skillmd`, `metadatos-de-la-skill`, `carga-bajo-demanda`, `crear-una-skill`, `ejemplo-de-una-skill`                                                            |
| `mcp`                 | `que-es-mcp`, `que-problema-resuelve`, `como-funciona`, `arquitectura`, `host`, `client`, `server`, `componentes-principales`, `tools`, `resources`, `prompts`, `ejemplo-practico`, `seguridad`, `recursos-oficiales` |
| `hooks`               | `que-son-los-hooks`, `eventos-y-disparadores`, `flujo-de-ejecucion`, `validacion-determinista`, `casos-de-uso`, `ejemplo-de-un-hook`                                                                                  |
| `subagents`           | `que-son-los-subagents`, `delegacion-de-tareas`, `contexto-aislado`, `coordinacion`, `casos-de-uso`, `ejemplo-de-delegacion`                                                                                          |
| `harness-engineering` | `que-es-el-harness`, `agent-runtime`, `componentes-del-entorno`, `permisos`, `evaluacion`, `limites-de-seguridad`, `ejemplo-de-un-harness`                                                                            |

## 7. Términos del glosario por artículo (lista cerrada del MVP)

| Artículo              | Término                                   | → `#sectionId`             |
| --------------------- | ----------------------------------------- | -------------------------- |
| `ai-agents`           | Agente de IA                              | `que-es-un-agente-de-ia`   |
|                       | Chatbot                                   | `agente-vs-chatbot`        |
|                       | Modelo de lenguaje (LLM)                  | `modelo`                   |
| `agent-loop`          | Agent Loop                                | `que-es-el-agent-loop`     |
|                       | Token                                     | `tokens`                   |
|                       | Context Window                            | `context-window`           |
|                       | Tool Calling                              | `tool-calling`             |
| `agents-md`           | AGENTS.md                                 | `que-es-agentsmd`          |
|                       | System Instructions                       | `instrucciones-y-contexto` |
|                       | Contexto del proyecto                     | `instrucciones-y-contexto` |
| `agent-skills`        | Agent Skill                               | `que-son-las-agent-skills` |
|                       | SKILL.md                                  | `skillmd`                  |
|                       | Metadatos de la skill                     | `metadatos-de-la-skill`    |
|                       | Carga progresiva (Progressive Disclosure) | `carga-bajo-demanda`       |
| `mcp`                 | Model Context Protocol (MCP)              | `que-es-mcp`               |
|                       | MCP Host                                  | `host`                     |
|                       | MCP Client                                | `client`                   |
|                       | MCP Server                                | `server`                   |
|                       | MCP Tools                                 | `tools`                    |
|                       | MCP Resources                             | `resources`                |
|                       | MCP Prompts                               | `prompts`                  |
| `hooks`               | Hook                                      | `que-son-los-hooks`        |
|                       | Event Trigger                             | `eventos-y-disparadores`   |
|                       | Validación determinista                   | `validacion-determinista`  |
| `subagents`           | Subagent                                  | `que-son-los-subagents`    |
|                       | Delegación (Delegation)                   | `delegacion-de-tareas`     |
|                       | Contexto aislado                          | `contexto-aislado`         |
|                       | Agente principal                          | `coordinacion`             |
| `harness-engineering` | Harness Engineering                       | `que-es-el-harness`        |
|                       | Agent Runtime                             | `agent-runtime`            |
|                       | Permisos                                  | `permisos`                 |
|                       | Evaluación                                | `evaluacion`               |
|                       | Límites de seguridad                      | `limites-de-seguridad`     |

Relaciones entre artículos (`relatedArticles`, máximo 3, validadas con `reference()`):

| Artículo              | Relacionados                          |
| --------------------- | ------------------------------------- |
| `ai-agents`           | `agent-loop`, `harness-engineering`   |
| `agent-loop`          | `ai-agents`, `mcp`                    |
| `agents-md`           | `agent-loop`, `agent-skills`          |
| `agent-skills`        | `agents-md`, `subagents`              |
| `mcp`                 | `agent-skills`, `hooks`               |
| `hooks`               | `mcp`, `harness-engineering`          |
| `subagents`           | `agent-skills`, `harness-engineering` |
| `harness-engineering` | `subagents`, `hooks`                  |

## 8. Enlaces internos y criterio de artículo propio

Tres tipos de relación, sin mezclarlos:

1. **Contextuales en el cuerpo**: enlazar solo la primera aparición de un concepto importante
   (p. ej. en AGENTS.md → Agent Skills). Nunca listar los 8 artículos.
2. **«Continúa explorando» al final**: las 2–3 entradas de `relatedArticles`, con título y
   descripción leídos del artículo destino.
3. **Ruta de aprendizaje**: anterior/siguiente según `learning-path.ts`, solo en la plantilla
   de artículo y en Aprender.

¿Cuándo un término merece artículo propio en vez de glosario/sección?

| Situación                                         | Decisión                                                   |
| ------------------------------------------------- | ---------------------------------------------------------- |
| Se explica en pocos párrafos                      | Glosario (§5)                                              |
| Es una parte de una tecnología principal          | Sección del artículo (§6)                                  |
| Tiene arquitectura, funcionamiento y casos de uso | Artículo independiente nuevo (añadir a `learning-path.ts`) |
| Justifica un tutorial práctico propio             | Artículo o guía complementaria                             |
| Herramienta comercial específica                  | Fuera del MVP; futuro catálogo de herramientas             |

## 9. Qué consume cada página

| Página   | Lee                                                                | Acción del usuario                    |
| -------- | ------------------------------------------------------------------ | ------------------------------------- |
| Explorar | Artículos agrupados por `category`, orden interno = `learningPath` | Abrir un artículo                     |
| Aprender | `learningPath` resuelto contra la colección                        | Ir a la lección                       |
| Glosario | `glossary[]` aplanado de los 8 artículos (§5)                      | Consultar y profundizar en la sección |
| Artículo | Su `.mdx` + `relatedArticles` + vecinos en `learningPath`          | Aprender y seguir la ruta             |
| Buscador | Índice estático en build: artículos + términos (§10)               | Saltar al artículo o sección          |

## 10. Buscador (índice estático, sin backend)

Decisión vigente en `MEMORY.md`: índice JSON generado en build, filtro en cliente.
Contrato del índice (endpoint `src/pages/search-index.json.ts` en el paso de búsqueda):

- Artículo: `title`, `description`, `keywords`, categoría derivada, `href=/articulos/<id>/`.
- Término: `term`, `definition`, `aliases`, `href=/articulos/<id>/#<sectionId>`.
- Sección: encabezados de nivel 2 y 3 del artículo, con su título y el nombre del artículo.
- Cuando varios términos o una sección apuntan al mismo destino, se conserva una entrada y se agregan los demás títulos y alias a sus palabras de búsqueda.
- `Header` y `HeroSearch` consumen el mismo índice; se retira el paso de `items` por props.

## 11. Estructura de archivos (ajustada al proyecto real)

Se mantiene lo que ya existe: componentes planos en `src/components/`, `BaseLayout`,
`Header`, `Footer`, y un solo entry de estilos en `src/styles/global.css` (`@theme`).
No se crean subcarpetas ni hojas `tokens.css`/`typography.css` hasta que haya componentes
que lo justifiquen. Las páginas stub actuales se rellenan en su sitio (`explorar.astro`,
no `explorar/index.astro`). Diagramas: componentes SVG de Astro sobre diseño propio;
Mermaid queda como opción futura, no en el MVP.

Nuevos archivos del Paso 2 y siguientes:

```
src/
├── content.config.ts                 # colección articles + esquema (§4)
├── content/
│   └── articles/
│       ├── ai-agents.mdx
│       ├── agent-loop.mdx
│       ├── agents-md.mdx
│       ├── agent-skills.mdx
│       ├── mcp.mdx
│       ├── hooks.mdx
│       ├── subagents.mdx
│       └── harness-engineering.mdx
├── data/
│   ├── categories.ts                 # ya existe
│   └── learning-path.ts              # orden único (§3)
├── layouts/
│   ├── BaseLayout.astro              # ya existe
│   └── ArticleLayout.astro           # envuelve BaseLayout; cabecera, TOC, relacionados, prev/next
├── pages/
│   ├── index.astro                   # pasa a consumir la colección (§1)
│   ├── explorar.astro                # catálogo por categoría
│   ├── aprender.astro                # ruta ordenada
│   ├── glosario.astro                # derivado del frontmatter (§5)
│   ├── articulos/[slug].astro        # plantilla única con getStaticPaths()
│   └── search-index.json.ts          # paso de búsqueda (§10)
└── components/                       # planos, creados al necesitarse
    ├── ArticleHeader.astro
    ├── TableOfContents.astro
    ├── RelatedArticles.astro
    └── ArticleNavigation.astro
```

SEO: ya resuelto por `BaseLayout` (título, descripción, canonical, Open Graph) y el sitemap
instalado. `ArticleLayout` solo pasa `title`/`description` del frontmatter; no se duplica meta.

## 12. Orden de ejecución (paso a paso, confirmando cada uno)

1. `content.config.ts` + `learning-path.ts` + 8 `.mdx` con frontmatter válido y secciones
   de §6 (el contenido completo de cada artículo se redacta después, no bloquea la plantilla).
2. Plantilla de artículo con MCP como referencia; verificar ahí el mecanismo de ids (§6).
3. Explorar, Aprender y Glosario consumiendo la colección (§9).
4. Home: migrar título, descripción y enlaces a la colección (§1).
5. Buscador global sobre el índice (§10) y revisión de enlaces internos (§8).

Verificación en cada paso: `pnpm check`, `pnpm build` y `pnpm format:check` sin errores,
más comprobación visual con Playwright como en pasos anteriores.
