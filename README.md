# Agent Atlas — Definición del MVP

**Versión:** 1.0  
**Estado:** Alcance inicial definido  
**Nombre:** Agent Atlas  
**Descriptor:** The AI Agent Ecosystem  
**Stack:** Astro + TypeScript + Markdown/MDX + Tailwind

---

## 1. Visión del proyecto

Agent Atlas será una plataforma educativa e informativa dedicada al ecosistema de desarrollo con agentes de inteligencia artificial.

Su objetivo es reunir y explicar los principales conceptos, tecnologías, protocolos, herramientas y metodologías que forman parte del desarrollo moderno basado en agentes de IA.

La plataforma permitirá que cualquier persona, desde principiantes hasta desarrolladores experimentados, pueda:

- Comprender cómo funcionan los agentes de IA.
- Conocer las tecnologías que amplían sus capacidades.
- Aprender a configurar agentes dentro de sus proyectos.
- Comprender cómo se relacionan los distintos componentes.
- Consultar ejemplos y guías prácticas.
- Descubrir documentación y recursos oficiales.

### Principio central

No será únicamente un glosario de términos técnicos. Será una guía para comprender y aplicar el ecosistema de agentes de IA.

## 2. Público objetivo

La plataforma estará dirigida a dos perfiles:

### Principiantes

Personas que están comenzando a utilizar agentes de IA y necesitan comprender sus fundamentos.

Necesitan:

- Explicaciones sencillas.
- Definiciones claras.
- Ejemplos visuales.
- Recorridos de aprendizaje progresivos.
- Tutoriales de iniciación.

### Usuarios intermedios y avanzados

Desarrolladores que ya trabajan con agentes de IA y buscan profundizar sus conocimientos.

Necesitan:

- Explicaciones técnicas.
- Ejemplos de configuración.
- Arquitecturas y diagramas.
- Comparaciones entre tecnologías.
- Buenas prácticas y documentación oficial.

El contenido debe atender a ambos perfiles sin duplicar innecesariamente los artículos. Cada artículo tendrá una introducción accesible y secciones técnicas que permitan profundizar.

## 3. Alcance temático del MVP

El MVP tendrá cuatro categorías principales y ocho temas.

### Categoría 1: Fundamentos de agentes

Objetivo: comprender qué es un agente y cómo funciona.

1. ¿Qué es un agente de IA?
2. Agent Loop, contexto y Tool Calling.

### Categoría 2: Instrucciones y capacidades

Objetivo: comprender cómo proporcionar instrucciones y conocimientos a los agentes.

3. [AGENTS.md](http://AGENTS.md).
4. Agent Skills.

### Categoría 3: Integraciones y automatización

Objetivo: comprender cómo conectar agentes con herramientas y automatizar acciones.

5. Model Context Protocol (MCP).
6. Hooks.

### Categoría 4: Coordinación y arquitectura

Objetivo: comprender cómo se organizan los agentes y la infraestructura que permite su funcionamiento.

7. Subagents y delegación de tareas.
8. Harness Engineering.

### Nivel de profundidad


| Tema                          | Tratamiento inicial                     |
| ----------------------------- | --------------------------------------- |
| Agentes de IA                 | Explicación completa y ejemplos.        |
| Agent Loop y Tool Calling     | Funcionamiento y diagramas.             |
| [AGENTS.md](http://AGENTS.md) | Explicación y ejemplo de configuración. |
| Agent Skills                  | Explicación y tutorial práctico.        |
| MCP                           | Arquitectura, componentes y tutorial.   |
| Hooks                         | Funcionamiento y ejemplos prácticos.    |
| Subagents                     | Conceptos, delegación y ejemplo.        |
| Harness Engineering           | Introducción y arquitectura conceptual. |


Los temas podrán ampliarse posteriormente sin cambiar la estructura del sitio.

### Temas excluidos del MVP

No se incluirán inicialmente como categorías o artículos independientes:

- ACP.
- Multi-agent Systems.
- Agent Runtime.
- Sandboxes.
- Evaluations (Evals).
- Observability y Tracing.
- Guardrails.
- Memoria avanzada de agentes.
- Catálogo de MCP Servers.
- Directorio de Agent Skills.
- Directorio extenso de plataformas y productos.

Estos temas quedan reservados para futuras versiones.

## 4. Estructura de navegación

La navegación principal tendrá cuatro apartados:

- Inicio.
- Explorar.
- Aprender.
- Glosario.

### Inicio

Página principal de presentación de Agent Atlas.

### Explorar

Catálogo de los ocho temas, organizados por las cuatro categorías.

Permitirá navegar por categorías y acceder directamente a los artículos.

### Aprender

Ruta secuencial para quienes comienzan desde cero.

Orden recomendado:

1. ¿Qué es un agente de IA?
2. Agent Loop y Tool Calling.
3. [AGENTS.md](http://AGENTS.md).
4. Agent Skills.
5. MCP.
6. Hooks.
7. Subagents.
8. Harness Engineering.

La ruta no será obligatoria. Los usuarios experimentados podrán acceder directamente a cualquier tema.

### Glosario

Listado de definiciones breves de términos técnicos.

En el MVP se alimentará de los conceptos de los propios artículos para evitar mantener dos fuentes de contenido independientes.

## 5. Diseño de la página principal

La identidad visual será híbrida:

- Portada editorial: composición atractiva, tipografía protagonista y espacios amplios.
- Secciones internas: estructura de documentación técnica con navegación, índices y bloques de código.

### Distribución de la página principal

1. Navbar: logotipo, navegación y búsqueda.
2. Hero: propuesta de valor, descripción y buscador destacado.
3. Categorías: cuatro tarjetas principales.
4. Ruta de aprendizaje: presentación del recorrido inicial.
5. Conceptos destacados: accesos directos a los temas principales.
6. Arquitectura: acceso a una explicación visual de cómo se relacionan los componentes.
7. Footer: información y recursos.

### Primera impresión

La portada debe comunicar inmediatamente:

- Qué es Agent Atlas.
- Qué puede aprender el visitante.
- A quién está dirigida.
- Cómo encontrar un tema o comenzar a aprender.

La primera pantalla debe contener el navbar, el mensaje principal, el buscador y los accesos a las acciones principales.

## 6. Diseño de los artículos

Todos los artículos utilizarán una plantilla compartida.

### Estructura propuesta

1. Breadcrumbs y categoría.
2. Título y descripción.
3. Nivel de dificultad y tiempo estimado.
4. Resumen: qué es y por qué importa.
5. Explicación del concepto.
6. Funcionamiento interno.
7. Casos de uso.
8. Ejemplo práctico o configuración.
9. Buenas prácticas y errores frecuentes.
10. Conceptos relacionados.
11. Documentación oficial y fuentes.
12. Navegación al artículo anterior y siguiente.

No todos los apartados deberán aparecer forzosamente en todos los artículos. La plantilla será flexible según el tema.

Los ejemplos podrán incluir:

- Fragmentos de código.
- Configuraciones.
- Diagramas.
- Estructuras de directorios.
- Casos de uso reales.

### Criterios editoriales

- Lenguaje comprensible sin sacrificar precisión técnica.
- Diferenciar conceptos, estándares e implementaciones.
- No presentar una característica de un producto como una capacidad universal de todos los agentes.
- Utilizar preferentemente documentación oficial.
- Indicar las fuentes y la fecha de última revisión.
- Mantener los ejemplos actualizados.

## 7. Identidad visual

### Dirección de diseño

Estética oscura, minimalista, tecnológica y de alto contraste.

### Portada

Inspiración editorial:

- Titulares destacados.
- Composición espaciosa.
- Jerarquía visual marcada.
- Elementos gráficos conceptuales.
- Secciones con personalidad.

### Secciones internas

Inspiración Developer Hub:

- Navegación lateral cuando corresponda.
- Tabla de contenidos.
- Tarjetas y categorías.
- Bloques de código.
- Diagramas.
- Breadcrumbs.
- Navegación entre artículos.

### Responsive

La plataforma deberá funcionar en escritorio, tablet y móvil.

En móviles se utilizará navegación compacta, contenido de una sola columna y controles adaptados a pantallas táctiles.

## 8. Funcionalidades del MVP

### Incluidas

- Navegación principal.
- Página de inicio.
- Catálogo de categorías y artículos.
- Páginas individuales de artículos.
- Ruta de aprendizaje.
- Buscador estático.
- Glosario.
- Diagramas y ejemplos de código.
- Navegación entre artículos.
- Diseño responsive.
- Metadatos SEO básicos.

### No incluidas

- Registro e inicio de sesión.
- Perfiles de usuario.
- Favoritos sincronizados.
- Comentarios.
- Panel de administración.
- Base de datos.
- Backend propio.
- Publicación de contenido por usuarios.
- Sistema de puntuación o progreso persistente.
- Noticias en tiempo real.

## 9. Arquitectura técnica

La plataforma será inicialmente estática y estará construida con Astro.

Tecnologías propuestas:


| Tecnología                | Uso                                 |
| ------------------------- | ----------------------------------- |
| Astro                     | Framework principal.                |
| TypeScript                | Tipado y lógica.                    |
| Astro Content Collections | Gestión y validación del contenido. |
| Markdown / MDX            | Artículos y documentación.          |
| CSS                       | Sistema visual y estilos.           |
| Mermaid                   | Diagramas técnicos.                 |
| Búsqueda estática         | Localización de artículos.          |


No será necesario un backend ni una base de datos para esta primera versión.

El contenido estará separado de los componentes visuales, permitiendo añadir nuevos artículos y categorías sin modificar la arquitectura principal.

## 10. Criterios de finalización del MVP

La primera versión estará lista cuando:

- La página principal presente correctamente la propuesta de Agent Atlas.
- Las cuatro categorías estén disponibles.
- Los ocho temas tengan sus respectivos artículos.
- Exista una ruta de aprendizaje funcional.
- El buscador permita encontrar artículos y conceptos.
- El glosario reúna los términos principales.
- Los artículos dispongan de ejemplos y fuentes.
- La navegación funcione correctamente.
- El diseño sea responsive.
- No existan enlaces internos rotos.
- El sitio tenga metadatos y estructura SEO básica.

## 11. Evolución posterior

### Fase 2: Profundización

- Comparaciones entre tecnologías.
- Tutoriales especializados.
- Más diagramas interactivos.
- ACP y Multi-agent Systems.
- Evaluations y Observability.
- Seguridad y ejecución avanzada.

### Fase 3: Exploración del ecosistema

- Catálogo de agentes y plataformas.
- Directorio de MCP Servers.
- Directorio de Agent Skills.
- Matrices de compatibilidad.
- Recursos y novedades del ecosistema.

---

**Definición final:** Agent Atlas comenzará como una plataforma educativa sobre los fundamentos y componentes esenciales del desarrollo con agentes de IA. Su arquitectura permitirá convertirse progresivamente en un mapa de conocimiento más amplio del ecosistema.



---

# Astro Starter Kit: Minimal

```sh
pnpm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
