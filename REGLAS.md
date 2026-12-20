# **1. La estructura de contenidos que recomiendo**

Utilizaría una arquitectura de conocimiento basada en tres niveles:

**Nivel 1 — Páginas de exploración**

Inicio · Explorar · Aprender · Glosario

**Nivel 2 — Artículos principales**

Fundamentos · [AGENTS.md](http://AGENTS.md) · Agent Skills · MCP · Hooks · Subagents · Harness

**Nivel 3 — Conceptos relacionados**

Definiciones, subsecciones, ejemplos y referencias cruzadas dentro de los artículos principales.

Por ejemplo, imagina que alguien busca `MCP Server`.

No necesitas crear obligatoriamente una página `/glossary/mcp-server` con un artículo completo.

Puedes hacer lo siguiente:

1. El usuario encuentra `MCP Server` en el glosario.
2. El glosario muestra una definición corta.
3. La definición enlaza al artículo principal de MCP.
4. Dentro del artículo MCP existe una sección dedicada a MCP Servers, junto con Host, Client, Tools, Resources y Prompts.

Así el concepto tiene una explicación y una ubicación clara, pero no duplicas documentación.

**La regla que utilizaría: un concepto merece un artículo independiente cuando tiene suficiente contenido, complejidad o utilidad práctica para justificarlo.**

# **2. Qué páginas debes crear realmente**

Para el MVP distinguiría las páginas principales de las páginas de contenido.

| Página               | ¿Es independiente?     | Función                                              |
| -------------------- | ---------------------- | ---------------------------------------------------- |
| Inicio               | Sí                     | Presentación de la plataforma.                       |
| Explorar             | Sí                     | Catálogo de categorías y artículos.                  |
| Aprender             | Sí                     | Ruta de aprendizaje.                                 |
| Glosario             | Sí                     | Definiciones de términos.                            |
| Categorías           | No inicialmente        | Secciones dentro de Explorar.                        |
| Artículos            | Sí, mediante plantilla | Explicación de los ocho conceptos principales.       |
| Términos secundarios | No                     | Definiciones enlazadas a secciones de los artículos. |

**¿Qué significa esto en la práctica?**

No necesitas construir cuatro páginas de categoría y otras veinte páginas de conceptos secundarios.

Para empezar tendrás:

- 4 páginas principales.
- 8 artículos principales.
- 1 plantilla reutilizable para todos los artículos.
- 1 glosario centralizado.

Las páginas de artículos se generan a partir de archivos de contenido, no tienes que programar ocho diseños distintos.

## **3. Ejemplo práctico: cómo organizar [MCP](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro)**

Vamos a usar MCP para entender cómo funcionarán las referencias.

Supongamos que estos son los términos que quieres documentar:

| Término                | ¿Tiene artículo propio? | Dónde se explica                   |
| ---------------------- | ----------------------- | ---------------------------------- |
| Model Context Protocol | Sí                      | Artículo MCP                       |
| MCP Host               | No                      | Sección Host del artículo MCP      |
| MCP Client             | No                      | Sección Client del artículo MCP    |
| MCP Server             | No                      | Sección Server del artículo MCP    |
| MCP Tools              | No                      | Sección Tools del artículo MCP     |
| MCP Resources          | No                      | Sección Resources del artículo MCP |
| MCP Prompts            | No                      | Sección Prompts del artículo MCP   |

En lugar de crear siete páginas independientes, crearías un único artículo:

`/articulos/mcp/`

Con una estructura como esta:

```
ARTÍCULO: MODEL CONTEXT PROTOCOL
URL: /articulos/mcp/

├── 01. ¿Qué es MCP?
│
├── 02. ¿Qué problema resuelve?
│
├── 03. ¿Cómo funciona?
│
├── 04. Arquitectura MCP
│   │
│   ├── Host
│   ├── Client
│   └── Server
│
├── 05. Componentes principales
│   │
│   ├── Tools
│   ├── Resources
│   └── Prompts
│
├── 06. Ejemplo práctico
│
├── 07. Seguridad
│
└── 08. Recursos oficiales
```

Ahora imagina que alguien encuentra `MCP Client` en el glosario.

La entrada podría verse así:

**MCP Client**

Integraciones

Componente encargado de establecer la comunicación entre un Host y un servidor MCP.

Concepto relacionado: MCP

Ver explicación →

Ejemplo de una entrada del glosario.

Al pulsar, el usuario llegará directamente a la sección correspondiente:

`/articulos/mcp/#client`

Esto es lo que te recomendaba anteriormente: **una explicación principal y varias referencias a sus subsecciones**, en lugar de duplicar contenido.

Este patrón lo aplicaremos también a otros artículos.

### **Otros ejemplos**

| Concepto secundario         | Artículo principal                       |
| --------------------------- | ---------------------------------------- |
| Context Window              | Agent Loop y contexto                    |
| Tool Calling                | Agent Loop y contexto                    |
| System Instructions         | [AGENTS.md](http://AGENTS.md) y contexto |
| [SKILL.md](http://SKILL.md) | Agent Skills                             |
| Skill Metadata              | Agent Skills                             |
| Event Triggers              | Hooks                                    |
| Delegation                  | Subagents                                |
| Agent Runtime               | Harness Engineering                      |

Cuando alguno de estos conceptos crezca lo suficiente, podrás convertirlo en un artículo propio y modificar su referencia en el glosario.

# **4. Cómo deben relacionarse las cuatro páginas principales**

Cada página debe cumplir una función diferente. No quiero que dupliquen información ni que se conviertan en cuatro índices del mismo contenido.

**Explorar**

El catálogo de conocimientos.

El usuario encuentra MCP, [AGENTS.md](http://AGENTS.md), Hooks y los demás artículos agrupados en categorías.

Acción: abrir un artículo.

**Aprender**

El recorrido educativo.

Presenta los ocho temas en un orden recomendado. Cada lección reutiliza la URL del artículo principal.

Acción: continuar con la siguiente lección.

**Glosario**

El diccionario técnico.

Proporciona definiciones breves y enlaces a las explicaciones principales o sus subsecciones.

Acción: consultar una definición o profundizar.

**Artículo**

La fuente principal del conocimiento.

Contiene la explicación completa, ejemplos, diagramas, fuentes y referencias cruzadas.

Acción: aprender y descubrir conceptos relacionados.

Por ejemplo, MCP puede encontrarse desde Explorar, desde la quinta lección de Aprender, desde una búsqueda o desde el Glosario. Pero todos esos accesos deben conducir al mismo artículo principal.

Esa es la clave de la arquitectura.

# **5. Cómo organizaría los archivos en Astro**

Aquí es donde podemos conseguir que el proyecto sea fácil de ampliar.

Mi recomendación es separar tres cosas:

- **Diseño:** los componentes visuales y las plantillas.
- **Contenido:** los artículos y definiciones.
- **Organización:** las categorías, el recorrido de aprendizaje y las relaciones entre conceptos.

No quiero que tengas que modificar un componente de Astro cada vez que agregues un artículo.

Esta sería mi propuesta:

```
src/
│
├── components/
│   ├── navigation/
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   └── Breadcrumbs.astro
│   │
│   ├── articles/
│   │   ├── ArticleHeader.astro
│   │   ├── ArticleSidebar.astro
│   │   ├── TableOfContents.astro
│   │   ├── RelatedArticles.astro
│   │   ├── SourcesList.astro
│   │   └── ArticleNavigation.astro
│   │
│   ├── glossary/
│   │   ├── GlossarySearch.astro
│   │   └── GlossaryEntry.astro
│   │
│   ├── cards/
│   └── diagrams/
│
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
│
├── data/
│   ├── glossary.ts
│   ├── categories.ts
│   └── learning-path.ts
│
├── layouts/
│   ├── MainLayout.astro
│   └── ArticleLayout.astro
│
├── pages/
│   ├── index.astro
│   │
│   ├── explorar/
│   │   └── index.astro
│   │
│   ├── aprender/
│   │   └── index.astro
│   │
│   ├── glosario/
│   │   └── index.astro
│   │
│   └── articulos/
│       └── [slug].astro
│
├── styles/
│   ├── global.css
│   ├── tokens.css
│   └── typography.css
│
└── content.config.ts
```

La idea de esta estructura es que tengas un único archivo dinámico `[slug].astro` que actúe como plantilla para todos los artículos.

Por ejemplo:

- `mcp.mdx` genera `/articulos/mcp/`.
- `agents-md.mdx` genera `/articulos/agents-md/`.
- `agent-skills.mdx` genera `/articulos/agent-skills/`.

Cambias el contenido, pero mantienes el mismo diseño.

Esto se puede hacer con Astro Content Collections, que permite organizar archivos Markdown y MDX, definir esquemas de datos y consultar su contenido. Importante: las entradas de una colección no generan rutas automáticamente; para una web estática debes crear las rutas dinámicas mediante `getStaticPaths()`.

Docs+1

## **6. Cada artículo debería tener información estructurada**

No basta con escribir el contenido del artículo. También debes incluir algunos metadatos para que las otras páginas puedan utilizarlo.

Por ejemplo, tu archivo `mcp.mdx` podría empezar así:

```
---
title: "Model Context Protocol"
description: "Comprende cómo MCP conecta agentes con herramientas externas."
slug: "mcp"
category: "integrations"
order: 5
level: "intermediate"
readingTime: 8
lastReviewed: "2026-12-19"
relatedArticles:
  - "agent-skills"
  - "hooks"
---
```

Después de esos metadatos comienza el contenido Markdown o MDX.

¿Qué conseguimos con esto?

| Campo           | Para qué sirve                           |
| --------------- | ---------------------------------------- |
| title           | Nombre del artículo.                     |
| description     | Descripción en las tarjetas y buscador.  |
| slug            | URL estable del artículo.                |
| category        | Categoría a la que pertenece.            |
| order           | Posición en el recorrido de aprendizaje. |
| level           | Nivel de dificultad.                     |
| readingTime     | Tiempo estimado de lectura.              |
| lastReviewed    | Fecha de última revisión editorial.      |
| relatedArticles | Artículos relacionados.                  |

No necesitas escribir estos datos manualmente en Explorar, Aprender y los artículos. Los componentes pueden obtenerlos directamente de la colección.

Astro también permite definir referencias entre entradas y recuperarlas mediante sus APIs de contenido, algo útil cuando quieras validar relaciones entre artículos.

Docs+1

# **7. Una única fuente de información para evitar duplicaciones**

Este es uno de los consejos más importantes de toda la implementación.

Imagina que tienes el artículo MCP y quieres mostrarlo en tres partes de la web.

**No hagas esto:**

```
explorar.astro
  └── Escribes título, descripción y enlace MCP.

aprender.astro
  └── Vuelves a escribir título, descripción y enlace MCP.

glosario.ts
  └── Vuelves a escribir información de MCP.

mcp.mdx
  └── Escribes nuevamente toda la información.
```

Porque si cambias el nombre o la descripción, tendrás que corregirla en varios lugares.

**Hazlo así:**

```
              mcp.mdx
                 │
          Datos del artículo
                 │
       ┌─────────┼─────────┐
       │         │         │
    Explorar   Aprender  Glosario
       │         │         │
    Tarjeta    Lección   Referencia
```

El artículo principal será la fuente de sus metadatos.

Las demás páginas solamente consumirán esa información.

La excepción será el glosario: cada término secundario tendrá su propia definición breve, porque esa información no es necesariamente el resumen del artículo completo.

Por ejemplo, el glosario puede contener:

```
{
  term: "MCP Server",
  definition: "Componente que expone capacidades mediante MCP.",
  category: "integrations",
  article: "mcp",
  section: "server"
}
```

Esto no crea una página nueva. Simplemente establece una relación con `/articulos/mcp/#server`.

**La regla será: una sola fuente para cada contenido, múltiples lugares para descubrirlo.**

# **8. Cómo deben funcionar los enlaces internos**

No quiero que los artículos terminen llenos de enlaces hacia todos los demás artículos.

Eso genera ruido y perjudica la lectura.

Utilizaría tres tipos de relaciones:

### **A. Referencias dentro del contenido**

Cuando un artículo mencione otro concepto importante, se puede enlazar la primera aparición.

Ejemplo, dentro de [AGENTS.md](http://AGENTS.md):

> Las instrucciones del proyecto pueden complementarse con procedimientos especializados mediante [Agent Skills].

Ese enlace dirige al artículo de Agent Skills.

No necesitas enlazar cada repetición de ese término.

### **B. Conceptos relacionados al final**

Al final de cada artículo pondría una sección con dos o tres conceptos que realmente complementen lo explicado.

Por ejemplo:

**Continúa explorando**

**Agent Skills**

Procedimientos reutilizables para agentes.

**Hooks**

Automatización basada en eventos.

No pondría los ocho artículos al final de cada página.

### **C. Navegación de la ruta de aprendizaje**

En Aprender sí tiene sentido establecer un orden.

Por ejemplo, después del artículo Agent Skills puedes mostrar:

SIGUIENTE LECCIÓN · 05

**Model Context Protocol (MCP)**  
Conecta agentes con herramientas y servicios externos.

Intermedio

Continuar con la ruta

Esta relación se obtiene del orden definido en `learning-path.ts`.

De esta manera, los artículos tienen enlaces contextuales y Aprender tiene una secuencia propia. No mezclamos ambas cosas.

# **9. Otras decisiones importantes que debes tomar**

Hay varios detalles que conviene definir antes de empezar a programar.

### **9.1 ¿Cuándo un término merece un artículo independiente?**

Utiliza estos criterios:

| Situación                                                 | Decisión                                          |
| --------------------------------------------------------- | ------------------------------------------------- |
| Es un concepto pequeño que se explica en pocos párrafos.  | Glosario.                                         |
| Es una parte de una tecnología principal.                 | Subsección del artículo.                          |
| Tiene arquitectura, funcionamiento y varios casos de uso. | Artículo independiente.                           |
| Tiene un tutorial práctico que justifica profundizar.     | Artículo independiente o guía complementaria.     |
| Es una herramienta comercial específica.                  | Reservar para el futuro catálogo de herramientas. |

No conviertas cada palabra técnica en una URL.

### **9.2 ¿Necesitas una página para cada categoría?**

Para el MVP, no.

Explorar ya contiene las cuatro categorías. Puedes utilizar enlaces de anclaje para navegar directamente a ellas:

```
/explorar/#fundamentos
/explorar/#instrucciones
/explorar/#integraciones
/explorar/#arquitectura
```

Más adelante, cuando tengas suficientes artículos dentro de cada categoría, puedes crear páginas independientes.

### **9.3 ¿Cómo debe funcionar el buscador?**

Recomiendo implementar un único sistema de búsqueda que pueda consultar:

- Títulos de artículos.
- Descripciones.
- Palabras clave.
- Términos del glosario.
- Sinónimos y nombres alternativos.

Ejemplo:

Si alguien escribe `MCP Server`, el buscador debería mostrar:

1. MCP Server — definición del glosario.
2. Model Context Protocol — artículo principal.
3. Components of MCP — subsección del artículo, si corresponde.

No necesitas un backend para esto. Puedes generar un índice estático durante la compilación y consultarlo desde el navegador.

### **9.4 ¿Necesitas una base de datos?**

Para el MVP, no.

Astro puede generar las páginas estáticas a partir de tus archivos Markdown y MDX. Los artículos, el glosario y las rutas de aprendizaje pueden gestionarse desde el propio repositorio.

Tampoco necesitas implementar cuentas, favoritos, progreso de usuarios o un panel de administración.

### **9.5 SEO y URLs**

Define las rutas desde el principio y mantenlas estables.

Mi propuesta:

| Contenido                     | URL                               |
| ----------------------------- | --------------------------------- |
| Inicio                        | `/`                               |
| Explorar                      | `/explorar/`                      |
| Aprender                      | `/aprender/`                      |
| Glosario                      | `/glosario/`                      |
| Agentes de IA                 | `/articulos/ai-agents/`           |
| Agent Loop                    | `/articulos/agent-loop/`          |
| [AGENTS.md](http://AGENTS.md) | `/articulos/agents-md/`           |
| Agent Skills                  | `/articulos/agent-skills/`        |
| MCP                           | `/articulos/mcp/`                 |
| Hooks                         | `/articulos/hooks/`               |
| Subagents                     | `/articulos/subagents/`           |
| Harness Engineering           | `/articulos/harness-engineering/` |

Cada concepto principal debe tener una URL canónica, sin generar versiones duplicadas desde Explorar, Aprender y Glosario.

También incorporaría:

- Metadatos SEO individuales.
- Open Graph.
- Sitemap XML.
- URLs canónicas.
- Descripciones específicas.
- Enlaces internos funcionales.

Astro dispone de una integración oficial para generar automáticamente el sitemap, incluyendo las rutas dinámicas creadas durante la compilación.

Docs+1

# **10. Cómo implementaría el proyecto por etapas**

No implementaría las cuatro páginas y los ocho artículos al mismo tiempo. Lo haría en este orden:

1. **Etapa 1 — Base del proyecto**

   Configurar Astro, TypeScript, estilos globales, tipografías, colores, navbar y footer.

2. **Etapa 2 — Modelo de contenido**

   Crear Content Collections, esquema de artículos, categorías, glosario y ruta de aprendizaje.

3. **Etapa 3 — Plantilla de artículos**

   Implementar primero MCP como artículo de prueba. Crear índice lateral, diagramas, código, fuentes y conceptos relacionados.

4. **Etapa 4 — Los otros siete artículos**

   Reutilizar la misma plantilla. Adaptar secciones, ejemplos y diagramas a cada concepto.

5. **Etapa 5 — Explorar**

   Obtener los artículos desde Content Collections y agruparlos automáticamente por categoría.

6. **Etapa 6 — Aprender**

   Construir el recorrido utilizando los mismos artículos y sus metadatos.

7. **Etapa 7 — Glosario**

   Crear las definiciones, filtros, índice alfabético y referencias hacia artículos y subsecciones.

8. **Etapa 8 — Búsqueda y optimización**

   Implementar búsqueda estática, SEO, sitemap, accesibilidad, responsive y pruebas de navegación.

## **11. Qué debes documentar antes de programar**

Yo crearía un pequeño documento llamado `CONTENT_[MODEL.md](http://MODEL.md)`.

Este documento debería establecer:

| Definición   | Qué contiene                                |
| ------------ | ------------------------------------------- |
| Categorías   | Los cuatro identificadores y sus nombres.   |
| Artículos    | Los ocho artículos principales y sus slugs. |
| Glosario     | Términos secundarios y sus destinos.        |
| Aprendizaje  | Orden de las ocho lecciones.                |
| Relaciones   | Qué artículos están relacionados entre sí.  |
| Convenciones | Cómo crear nuevos artículos y secciones.    |

También definiría una regla para los identificadores de las secciones:

- Siempre en minúsculas.
- Separados con guiones.
- Sin modificarlos después de publicar.
- Únicos dentro de cada artículo.

Por ejemplo:

```
## ¿Qué es MCP? {#que-es-mcp}

## Arquitectura MCP {#arquitectura}

## MCP Client {#client}

## MCP Server {#server}

## Tools {#tools}
```

De esta manera, los enlaces del glosario seguirán funcionando incluso si cambias ligeramente el título visible de una sección.

# **12. Mi recomendación: reglas que debes seguir durante todo el desarrollo**

Estas son las decisiones que más te ayudarán a mantener Agents Atlas organizado a medida que crezca.

**Una fuente de contenido**

No escribas la misma descripción en Explorar, Aprender y Glosario. Reutiliza los metadatos del artículo.

**Una plantilla de artículos**

Todos los artículos comparten estructura y componentes. No crees ocho diseños diferentes.

**Relaciones contextualizadas**

Enlaza solamente conceptos relacionados. No conviertas cada artículo en un índice de todos los demás.

**Glosario sin duplicación**

Una definición corta y un enlace a la explicación principal o subsección.

**Componentes reutilizables**

Diagramas, bloques de código, avisos, fuentes y tarjetas deben ser componentes que puedas reutilizar.

**Arquitectura ampliable**

Agregar un nuevo artículo no debe obligarte a modificar manualmente todas las páginas del sitio.

## **13. Una última decisión que considero importante**

No quiero que Agents Atlas termine siendo solamente una colección de artículos. Su valor estará en cómo conecta el conocimiento.

Por eso, me gustaría que mantuvieras esta filosofía:

**Explorar descubre. Aprender guía. Glosario define. Los artículos explican.**

Cada sección tiene un propósito, pero todas utilizan el mismo contenido y se complementan mediante enlaces.

Para tu implementación actual en Astro, esta sería mi recomendación tecnológica:

| Elemento             | Solución                                  |
| -------------------- | ----------------------------------------- |
| Artículos            | Astro Content Collections + MDX           |
| Metadatos            | Frontmatter validado con esquema          |
| Categorías           | Configuración centralizada                |
| Glosario             | Datos tipados en un único archivo         |
| Ruta de aprendizaje  | Lista ordenada de referencias a artículos |
| Páginas de artículos | Plantilla dinámica reutilizable           |
| Diagramas            | SVG y Mermaid                             |
| Búsqueda             | Índice estático                           |
| SEO                  | Sitemap y metadatos por página            |
| Backend              | No necesario                              |

Puedes consultar la documentación oficial actual de [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/?utm_source=chatgpt.com) y [Astro Sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/?utm_source=chatgpt.com) para implementar estas partes.

**Mi sugerencia para el siguiente paso:** antes de pedirle a tu agente que programe las demás páginas, define el `CONTENT_[MODEL.md](http://MODEL.md)` y el esquema de Content Collections. Con eso tendrás las reglas de organización claras y evitarás tener que reorganizar artículos, enlaces y rutas cuando Agents Atlas empiece a crecer.
