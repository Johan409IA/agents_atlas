# Revisión propuesta: AGENTS.md

**Estado:** borrador para aprobación. El artículo publicado no se modifica en este paso. La incidencia y los resultados del ejemplo son ficticios; las instrucciones y los comandos de ejemplo no se han probado como un flujo de agente. La revisión de ejemplos ejecutables por producto corresponde a la fase 3.

## Metadatos y glosario propuestos

- **Título:** AGENTS.md.
- **Descripción:** «Cómo organizar instrucciones para agentes de programación y comprobar su alcance en un proyecto».
- **Categoría y nivel:** se mantienen `instrucciones` e `inicial`.
- **Artículos relacionados y palabras clave:** se mantienen.
- **AGENTS.md:** «Archivo Markdown con instrucciones de trabajo para agentes de programación compatibles; su descubrimiento depende de la herramienta y su configuración».
- **System Instructions:** «Instrucciones de nivel de sistema que establecen condiciones generales de comportamiento para un modelo o agente».
- **Contexto del proyecto:** «Información pertinente para trabajar en un proyecto, como su estructura, convenciones y comandos».

Se conservan los tres destinos y los alias existentes del glosario. Se mantienen los encabezados actuales y, por tanto, sus anclas publicadas, incluidas las cuatro subsecciones de producto.

## Texto propuesto

### Qué es AGENTS.md

Un agente recibe el encargo de corregir un enlace del glosario. Antes de editar, necesita saber de dónde salen los términos y qué comprobaciones exige el proyecto. Un archivo de instrucciones puede reunir esas pautas para que no haya que repetirlas en cada petición.

`AGENTS.md` es una convención abierta para dar instrucciones a agentes de programación compatibles mediante un archivo Markdown. Puede describir dónde está el código, cómo se comprueban los cambios y qué límites debe respetar el agente. Cada herramienta decide qué archivos descubre, cuándo los incorpora y cómo trata las instrucciones que recibe.

Un `README.md` presenta el proyecto y ayuda a ponerlo en marcha. `AGENTS.md` puede complementarlo con instrucciones de trabajo para agentes. Ambos documentos pueden ser útiles para personas y agentes: no hace falta duplicar toda la documentación en los dos.

### Qué contiene

El formato utiliza Markdown y no exige una plantilla única. Un archivo útil suele incluir solo lo necesario para trabajar en ese ámbito:

- **Ubicación y propósito:** qué parte del proyecto cubre y dónde están sus fuentes.
- **Comandos:** cómo construir y comprobar los cambios, con requisitos relevantes.
- **Convenciones:** patrones de código y contenido que el proyecto mantiene.
- **Límites:** qué zonas requieren aprobación y qué acciones están fuera del encargo.
- **Entrega:** qué comprobaciones comunicar y cómo informar de un bloqueo.

Los detalles extensos pueden permanecer en la documentación del proyecto, con un enlace o una ruta que el agente pueda consultar. Comprueba que los comandos sigan existiendo antes de añadirlos.

### Instrucciones y contexto

Las **instrucciones del sistema** establecen condiciones generales de comportamiento dentro de una aplicación. El **contexto del proyecto** reúne información útil para el trabajo concreto: estructura, convenciones, comandos y decisiones. Puede proceder del archivo de instrucciones, de otros documentos o del código que se consulta durante la tarea.

`AGENTS.md` aporta instrucciones del proyecto; no convierte necesariamente su contenido en instrucciones del sistema. Que una pauta esté escrita tampoco garantiza que el agente la cargue, la interprete correctamente o la cumpla. La aplicación puede combinar instrucciones de distintas fuentes y aplicar sus propias reglas ante un conflicto.

Una instrucción como «no edites fuera de esta carpeta» comunica una expectativa. Para restringir realmente el acceso hacen falta permisos y controles del entorno adecuados. Un archivo de instrucciones no concede permisos ni sustituye una comprobación ejecutable.

### Alcance y jerarquía

Las instrucciones pueden vivir en distintos ámbitos:

- **Usuario:** preferencias personales aplicables a varios proyectos, si la herramienta las admite.
- **Proyecto:** normas compartidas por el equipo, normalmente cerca de la raíz del repositorio.
- **Subdirectorio:** instrucciones para una zona concreta, como un paquete o una carpeta de contenido.

Por ejemplo, una norma sobre el idioma de toda la documentación puede ir en la raíz; una regla sobre el formato de un paquete concreto puede ir junto a ese paquete. Mantén las instrucciones compatibles entre sí y evita repetir el mismo bloque en varias carpetas.

La ubicación del archivo no basta para saber si se ha cargado. Importan la herramienta, su configuración, el **directorio de trabajo** desde el que se inicia y, en algunas implementaciones, los archivos a los que accede durante la tarea. Algunas combinan varias instrucciones; otras eligen entre nombres alternativos. La cercanía de un archivo puede influir en el orden o la prioridad, pero no es una regla universal que resuelva todas las contradicciones. Consulta la sección de tu herramienta y comprueba los archivos efectivos en la sesión.

### Buenas prácticas

- **Sé concreto.** Sustituye «comprueba bien los enlaces» por «comprueba que el destino existe y corresponde al término».
- **Mantén vigentes las rutas y comandos.** Una instrucción obsoleta puede desviar el trabajo. Si una comprobación no puede ejecutarse, pide que se informe del motivo y no se presente como aprobada.
- **Evita contradicciones y duplicados.** Revisa tanto las reglas generales como las específicas antes de añadir otra versión de la misma pauta.
- **No guardes secretos.** Usa los mecanismos de credenciales y permisos del entorno, no claves o tokens dentro de un archivo compartido.
- **Enlaza la documentación extensa.** Deja las pautas frecuentes en el archivo y los detalles largos en su fuente mantenida.
- **Elige la herramienta adecuada.** `README.md` explica el proyecto; `AGENTS.md` orienta el trabajo en él; una [Agent Skill](/articulos/agent-skills/) puede reunir un procedimiento reutilizable cuando el entorno la admite.

### Ejemplo de AGENTS.md

Este ejemplo reúne reglas habituales para un proyecto ficticio de documentación. Los comandos y las rutas son ilustrativos: antes de usar el archivo, hay que adaptarlos al proyecto y comprobar que funcionan.

```md
# AGENTS.md

## Proyecto

- Sitio de documentación construido con Astro y TypeScript.
- Los artículos están en `src/content/articles/`.

## Comandos

- Instalar dependencias: `pnpm install`
- Iniciar el servidor de desarrollo: `pnpm dev`
- Ejecutar pruebas: `pnpm test`
- Generar el sitio: `pnpm build`

## Estilo de código

- Usar TypeScript en modo estricto.
- Usar comillas simples y omitir el punto y coma.
- Seguir los patrones existentes antes de introducir otros nuevos.

## Glosario

- Los términos y sus destinos se definen en el frontmatter de los artículos,
  en `src/content/articles/`.
- Al cambiar un destino, comprueba que el ancla exista y que la sección
  corresponda al término.

## Límites y entrega

- Pide aprobación antes de añadir dependencias o publicar cambios.
- Ejecuta las pruebas pertinentes y `pnpm build` antes de entregar.
- Si no puedes ejecutar una comprobación, informa cuál faltó y por qué.
```

**Aplicación al caso ficticio.** En una copia de prueba, «Tool Calling» apunta a `#tokens`, una sección que existe pero explica otro concepto. Con estas instrucciones, el agente sabe que debe investigar el frontmatter de `src/content/articles/`. Si la tarea autoriza la corrección, puede cambiar el `sectionId` de la entrada pertinente a `tool-calling` y comprobar que el ancla existe y lleva a la sección correcta. La construcción por sí sola no demuestra esa correspondencia. Antes de editar o ejecutar comandos, el agente sigue sujeto a los permisos efectivos del entorno.

Para comprobar la carga, abre una sesión desde el directorio adecuado y utiliza la vista de instrucciones o contexto que ofrezca la herramienta. Confirma las rutas de los archivos cargados; si solo puedes pedir un resumen al agente, trátalo como una pista y contrástalo con el diagnóstico disponible. Si hay un conflicto o falta el archivo esperado, revisa la configuración antes de continuar.

### Aplicación en agentes concretos

Estas notas resumen la documentación consultada; la versión, la configuración y el directorio de trabajo pueden cambiar el resultado. Las instrucciones son Markdown; los mecanismos de descubrimiento y diagnóstico pertenecen a cada producto.

#### Claude Code

Su archivo habitual es `CLAUDE.md`. La lectura directa de `AGENTS.md` requiere la versión 2.1.277 o posterior y depende de la sesión y de la configuración. Por defecto, si existe un archivo `CLAUDE.md`, `.claude/CLAUDE.md` o `CLAUDE.local.md` en el directorio de trabajo o sus antecesores, se prefieren las instrucciones de Claude. También se puede configurar la lectura de ambos o importar `AGENTS.md` desde `CLAUDE.md`. `/context all` permite revisar los archivos de memoria cargados; los archivos de subdirectorios pueden cargarse al acceder a ellos. [Documentación de Claude Code](https://code.claude.com/docs/en/memory).

#### Codex

Lee instrucciones del ámbito de usuario y después recorre el proyecto desde la raíz hasta el directorio de trabajo. En cada nivel usa como máximo un archivo, dando prioridad a `AGENTS.override.md` sobre `AGENTS.md`; las instrucciones más próximas aparecen después. La documentación describe cómo auditar los archivos cargados mediante registros y señala que la cadena se construye al iniciar la ejecución. [Instrucciones de Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md).

#### Command Code

Combina instrucciones de usuario, proyecto y subdirectorios. En el proyecto busca primero `AGENTS.md` y, si no existe, `.commandcode/AGENTS.md`; las instrucciones de subdirectorios se incorporan al mencionar o leer archivos de esa zona. `/memory` abre el selector de archivos y `/context` muestra información de la memoria; consultar esos datos ayuda a revisar la configuración, sin demostrar por sí solo que se haya cumplido cada pauta. [Memoria de Command Code](https://commandcode.ai/docs/memory).

#### OpenCode

Carga instrucciones globales y archivos `AGENTS.md` según el ámbito de trabajo, y puede descubrir instrucciones adicionales al acceder a subdirectorios. También admite `CLAUDE.md` como alternativa en las condiciones documentadas. Combina instrucciones sin garantizar una resolución automática de contradicciones: conviene mantenerlas compatibles y revisar las rutas configuradas. [Instrucciones de OpenCode](https://opencode.ai/docs/instructions/).

## Diferencias respecto al artículo actual

1. Sustituye la regla general de «gana siempre el archivo más cercano» por ámbitos y comportamiento específico de cada implementación.
2. Corrige la idea de que todos los agentes leen automáticamente el archivo más próximo: distingue directorio de trabajo y descubrimiento durante la tarea.
3. Explica que las instrucciones del repositorio no son necesariamente instrucciones del sistema, no conceden permisos y no garantizan cumplimiento.
4. Amplía la comparación entre README, documentación extensa e instrucciones; evita afirmar que los detalles del proyecto solo interesan al agente.
5. Amplía el ejemplo genérico con límites, entrega y una regla del glosario; aplica esa regla al caso transversal ficticio con comprobación semántica además de existencia del ancla.
6. Introduce una pauta verificable, tratamiento de comprobaciones no ejecutadas y una forma de revisar las instrucciones cargadas.
7. Precisa la compatibilidad de Claude Code por versión y configuración y conserva una sección breve por cada uno de los cuatro productos.
8. Retira la cifra de adopción, que no es necesaria para comprender el concepto, y añade enlaces a fuentes primarias.

## Fuentes y alcance de la revisión

Consultadas para esta propuesta el 27 de diciembre de 2026. La documentación puede cambiar; los ejemplos no se ejecutaron en los cuatro productos durante esta revisión.

- [AGENTS.md: formato, ejemplos y FAQ](https://agents.md/): formato abierto, Markdown y organización sugerida. Sus recomendaciones generales de proximidad se contrastan con el comportamiento de cada producto.
- [Claude Code: memoria e instrucciones](https://code.claude.com/docs/en/memory): compatibilidad desde la versión 2.1.277, selección de archivos, configuración, carga en subdirectorios y diagnóstico.
- [Codex: instrucciones con AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md): orden de descubrimiento, archivo de sustitución y verificación.
- [Command Code: memoria](https://commandcode.ai/docs/memory): ámbitos, selección entre rutas, carga bajo demanda y comandos de inspección.
- [OpenCode: instrucciones](https://opencode.ai/docs/instructions/): ámbitos, descubrimiento, alternativas y combinación de instrucciones.

**Pendiente para fase 3:** probar las variantes ejecutables por producto en un proyecto de prueba, documentar el entorno, distinguir pruebas reales de ilustraciones y comprobar un caso de error. **Pendiente para fase 4:** evaluar el árbol de archivos propuesto por el plan y cualquier interacción opcional.
