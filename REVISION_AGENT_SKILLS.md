# Revisión propuesta: Agent Skills

**Estado:** borrador para aprobación. El artículo publicado permanece sin cambios. Las carpetas, las peticiones y el informe del ejemplo son ilustrativos y no se ejecutaron como una skill. Las diferencias entre productos se basan en sus respectivas documentaciones; su prueba práctica corresponde a la fase 3.

## Metadatos y glosario propuestos

- **Título:** Agent Skills.
- **Descripción:** «Cómo organizar instrucciones y recursos reutilizables para tareas concretas de un agente».
- **Categoría y nivel:** se conservan `instrucciones` e `intermedio`.
- **Artículos relacionados y palabras clave:** se conservan.
- **Agent Skill:** «Carpeta que reúne instrucciones y, opcionalmente, recursos para que un agente compatible realice una tarea».
- **SKILL.md:** «Archivo principal de una skill, con metadatos e instrucciones para la tarea».
- **Metadatos de la skill:** «Datos que identifican y describen una skill y pueden ayudar a descubrirla o seleccionarla».
- **Carga progresiva (Progressive Disclosure):** «Organización de instrucciones y recursos para incorporar detalles a medida que se necesitan».

Se mantienen los cuatro `sectionId`, sus alias y los encabezados existentes, incluidas las cuatro subsecciones de producto.

## Texto propuesto

### Qué son las Agent Skills

Una revisión de cambios suele repetir las mismas preguntas: qué se modificó, qué archivos se revisaron y cómo se comprobó el resultado. Una skill puede reunir ese procedimiento para que el agente lo consulte en tareas similares sin tener que escribirlo desde cero cada vez.

Una **Agent Skill** es una carpeta que contiene un archivo `SKILL.md` con instrucciones y puede incluir documentos, plantillas o scripts. La [especificación abierta](https://agentskills.io/specification) describe una forma común de organizarla. Cada producto decide dónde buscarla, cómo seleccionarla y qué funciones adicionales admite.

Una instrucción breve en [AGENTS.md](/articulos/agents-md/) puede bastar para una regla permanente del proyecto. Una skill resulta útil cuando hay un procedimiento reutilizable con varios pasos o recursos. Una **herramienta** realiza una acción, como leer un archivo; una skill puede explicar cuándo usarla, pero no es la herramienta en sí. Un [subagente](/articulos/subagents/) puede recibir una tarea separada y, según la implementación, disponer de skills; una skill no implica delegar ni crear un contexto aislado.

### Estructura de una skill

La especificación parte de una carpeta con `SKILL.md`. Los demás recursos son opcionales:

```text
revisar-cambios/
├── SKILL.md
├── references/
│   └── criterios.md
├── assets/
│   └── plantilla-informe.md
└── scripts/                 # Solo si se necesitan
```

`references/` puede reunir criterios que conviene consultar durante la tarea; `assets/`, plantillas o recursos para el resultado; `scripts/`, código que automatice una parte del trabajo. La existencia de una carpeta no hace que sus archivos se lean o ejecuten automáticamente.

Una skill es portable solo en la medida en que el destino admita su formato y pueda usar sus recursos. Un script puede depender de un intérprete, paquetes, rutas, sistema operativo, permisos o acceso a red. Documenta esas condiciones y prueba el procedimiento en el entorno donde vaya a usarse.

### SKILL.md

`SKILL.md` comienza con metadatos en YAML delimitados por `---`, seguidos de instrucciones en Markdown. El frontmatter describe la skill; el cuerpo explica cómo realizar la tarea. El formato abierto exige `name` y `description`; cada producto puede admitir campos adicionales o aplicar sus propias extensiones.

El cuerpo puede incluir pasos, criterios, ejemplos y rutas a recursos. Conviene mantenerlo fácil de consultar y trasladar los detalles largos a archivos auxiliares. La especificación recomienda mantener el archivo por debajo de 500 líneas; es una recomendación de organización, no una garantía de selección ni de calidad.

### Metadatos de la skill

En el formato abierto, los dos campos obligatorios son:

- **`name`:** identificador de hasta 64 caracteres, con letras minúsculas, números y guiones; no puede comenzar o terminar con guion ni contener guiones consecutivos y debe coincidir con la carpeta.
- **`description`:** texto no vacío de hasta 1024 caracteres que describe qué hace la skill y cuándo usarla.

Entre los campos opcionales están `license`, `compatibility` y `metadata`. `allowed-tools` es experimental: su interpretación y soporte dependen del producto. No asumas que limita o concede permisos de la misma forma en todos los entornos; revisa además las políticas y permisos efectivos de las herramientas.

Una descripción concreta ayuda a seleccionar la skill, pero no obliga al agente a usarla. Por ejemplo, «revisa cambios y comprueba sus evidencias» comunica mejor el alcance que «ayuda con código»; también conviene indicar qué peticiones quedan fuera.

### Carga bajo demanda

La **carga progresiva** organiza la información para no incorporar todos los detalles desde el principio. Un patrón habitual tiene tres momentos:

1. **Descubrimiento:** el entorno pone a disposición una descripción de las skills que puede usar.
2. **Selección:** la persona o el agente solicita una skill y se incorporan sus instrucciones, según la implementación y sus permisos.
3. **Uso de recursos:** el agente consulta referencias o usa otros archivos si la tarea y las instrucciones lo requieren.

La especificación propone este patrón como guía y ofrece cifras aproximadas para organizar el contenido. La cantidad de tokens, el momento de carga y la selección real dependen del producto y de la configuración. Una descripción relevante no asegura que una skill se active ni que sus recursos se consulten. La ruta de cada referencia debe resolverse según el entorno que la carga.

### Crear una skill

1. **Define la tarea y su límite.** Decide qué petición debe activar el procedimiento y cuál no necesita esta skill.
2. **Crea la carpeta y `SKILL.md`.** Para el formato abierto, usa un `name` que coincida con la carpeta y una `description` específica.
3. **Escribe los pasos y resultados esperados.** Distingue observaciones, decisiones y comprobaciones. Indica qué hacer cuando falte un recurso o una herramienta no pueda ejecutarse.
4. **Añade recursos necesarios.** Enlaza criterios o plantillas con rutas relativas; si incluyes scripts, documenta sus requisitos y permisos.
5. **Comprueba tres cosas por separado.** La validez del formato, la selección en el producto elegido y la calidad del resultado ante tareas de prueba son comprobaciones distintas. El validador de referencia `skills-ref`, si está instalado, puede comprobar metadatos y nombres; no prueba que el agente la use ni que el resultado sea correcto.

Antes de incorporar una skill externa, revisa su procedencia, sus instrucciones, los scripts y los permisos o conexiones que solicita. Un archivo de instrucciones o un script de terceros puede proponer acciones no deseadas; trátalo como material que necesita revisión, no como una autorización automática.

### Ejemplo de una skill

El siguiente ejemplo es **ilustrativo**: muestra una skill de revisión de cambios con una lista de criterios y una plantilla. No se ha instalado ni ejecutado en los cuatro productos. El directorio debe colocarse en una ruta que el producto elegido descubra.

```text
revisar-cambios/
├── SKILL.md
├── references/
│   └── criterios.md
└── assets/
    └── plantilla-informe.md
```

**`SKILL.md`**

```md
---
name: revisar-cambios
description: Revisar cambios de código o contenido y sus comprobaciones. Usar cuando se solicite una revisión de cambios o un informe de hallazgos.
---

# Revisar cambios

1. Delimita los archivos y el objetivo de la revisión.
2. Lee `references/criterios.md` y contrasta los cambios con esos criterios.
3. Si hay hallazgos, reúne ubicación, evidencia y efecto observable.
4. Usa `assets/plantilla-informe.md` para organizar el informe.
5. Indica qué comprobaciones se realizaron y cuáles quedaron pendientes.

Si falta una referencia o plantilla, informa de ello y no afirmes que la
revisión siguió ese recurso. Pregunta o continúa solo con el alcance autorizado.
No modifiques archivos durante una revisión de solo lectura.
```

**`references/criterios.md`**

```md
# Criterios de revisión

- Comprueba que el cambio responda a la petición y respete su alcance.
- Busca errores observables y efectos sobre rutas o contenido relacionado.
- Para enlaces, comprueba que el destino exista y corresponda al término.
- Distingue un defecto comprobado de una hipótesis que necesita verificarse.
```

**`assets/plantilla-informe.md`**

```md
# Informe de revisión

## Hallazgos

- Ubicación:
- Evidencia:
- Efecto:

## Comprobaciones

- Realizadas:
- Pendientes y motivo:
```

Una petición que **podría seleccionarla** es «revisa estos cambios y señala errores con evidencia». Una petición fuera de su alcance sería «cambia el color del botón»: es una solicitud de edición, no una revisión. La selección automática depende del entorno; si no se elige, consulta su diagnóstico o invócala como indique el producto.

**Aplicación al caso ficticio:** en una copia de prueba, «Tool Calling» apunta a `#tokens`. La lista de criterios guía al agente para observar que el ancla existe pero que la sección no corresponde al término. El informe señalaría la entrada del glosario, el destino observado y la corrección esperada `#tool-calling`. El ejemplo describe una revisión simulada, no un fallo verificado del sitio ni una edición realizada.

### Aplicación en agentes concretos

Las ubicaciones y formas de invocación siguientes proceden de la documentación consultada. Los ejemplos no se han probado en estos productos; la configuración, la versión y los permisos pueden cambiar la selección.

#### Claude Code

Busca skills de proyecto en `.claude/skills/` y personales en `~/.claude/skills/`. Se puede invocar `/nombre-de-skill`; el agente también puede seleccionarla si está habilitada. Los campos `disable-model-invocation` y `user-invocable` controlan quién puede invocarla en este producto. [Documentación de skills](https://code.claude.com/docs/en/skills).

#### Codex

Busca `.agents/skills/` desde el directorio de trabajo hasta la raíz del repositorio y también en ubicaciones de usuario. Una persona puede mencionar la skill como `$nombre-de-skill` o describir la tarea; la selección automática depende de la descripción y del entorno. [Documentación de skills](https://learn.chatgpt.com/docs/build-skills).

#### Command Code

Busca skills de proyecto en `.commandcode/skills/` y también admite `.agents/skills/`. Para una colisión de nombres en el mismo ámbito, la ubicación `.commandcode/` tiene prioridad; la documentación detalla el orden completo. Una skill puede invocarse con `/nombre-de-skill`, con una forma específica si el nombre coincide con otro comando. [Documentación de skills](https://commandcode.ai/docs/skills).

#### OpenCode

Admite `.opencode/skills/` y `.agents/skills/`, entre otras fuentes. El identificador deriva de la ruta y puede mencionarse como `@id-de-skill`. La herramienta comprueba permisos antes de cargarla; el campo `name` funciona como etiqueta de presentación en esta implementación. Para portabilidad con el formato abierto, conviene alinear el nombre y la carpeta. [Documentación de skills](https://opencode.ai/docs/skills/).

## Diferencias respecto al artículo actual

1. Sustituye las promesas de activación automática y compatibilidad universal por condiciones de selección, permisos y entorno.
2. Separa los requisitos del formato de las recomendaciones sobre longitud y carga progresiva. La cifra aproximada de tokens deja de presentarse como medida de cada implementación.
3. Aclara que `allowed-tools` es experimental y no describe una política de permisos universal.
4. Distingue skill, instrucción permanente, herramienta y subagente; añade la revisión de procedencia y dependencias de recursos externos.
5. Sustituye el dado basado en Bash por una skill completa de revisión con criterios, plantilla, peticiones dentro y fuera de alcance y tratamiento de recursos ausentes. Así evita presentar un comando dependiente de shell como portable.
6. Añade el caso ficticio del enlace como revisión simulada y distingue validez del formato, selección efectiva y calidad del resultado.
7. Conserva los cuatro productos y precisa sus rutas, invocaciones y límites según su documentación.

## Recursos visuales y alcance

`SkillLoading` presenta como universales el coste aproximado de tokens, el momento de carga y la activación al coincidir una tarea. Si se aprueba el texto, habrá que ajustar sus etiquetas y leyenda para que describan un patrón ilustrativo y no prometan selección ni un ahorro fijo. La revisión visual conjunta y cualquier interacción quedan en fase 4.

## Fuentes consultadas

Consultadas el 27 de diciembre de 2026; las reglas de producto pueden cambiar. No se ejecutaron las skills en los productos durante esta revisión.

- [Especificación Agent Skills](https://agentskills.io/specification): estructura, campos, restricciones, recomendaciones de carga y validador de referencia.
- [Claude Code: skills](https://code.claude.com/docs/en/skills): ubicaciones, invocación, restricciones y configuración.
- [Codex: crear skills](https://learn.chatgpt.com/docs/build-skills): descubrimiento de carpetas, usos y recursos.
- [Command Code: Agent Skills](https://commandcode.ai/docs/skills): ubicaciones, prioridad e invocación.
- [OpenCode: skills](https://opencode.ai/docs/skills/): ubicaciones, identificador, carga y permisos.

**Pendiente de fase 3:** probar ejemplos en un entorno de prueba para cada producto, registrar requisitos y resultados, e incluir un caso de error por tema. **Pendiente de fase 4:** alinear el visual con el texto aprobado y revisar su presentación conjunta.
