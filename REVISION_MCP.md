# Revisión propuesta: Model Context Protocol

**Estado:** borrador para aprobación. El artículo publicado no cambia en este paso. El servidor, la incidencia, las credenciales y las respuestas del ejemplo son ficticios: no se conectó ningún servicio ni se ejecutó una integración. Las notas de producto se basan en documentación oficial y no equivalen a pruebas de las versiones instaladas.

La explicación del protocolo se contrasta con la revisión **2026-07-28** citada por el artículo. La compatibilidad de cada cliente y servidor con esa revisión debe comprobarse por separado: una fecha de especificación no demuestra que un producto la implemente.

## Metadatos y glosario propuestos

- **Título:** Model Context Protocol.
- **Descripción:** «Cómo MCP conecta aplicaciones de IA con herramientas, recursos y plantillas de sistemas externos».
- **Categoría, nivel, artículos relacionados y palabras clave:** se conservan.
- **Model Context Protocol (MCP):** «Protocolo abierto para conectar aplicaciones de IA con capacidades y datos de sistemas externos».
- **MCP Host:** «Aplicación que coordina clientes MCP y decide cómo usar las capacidades y los datos disponibles».
- **MCP Client:** «Componente de un host que se comunica con un servidor mediante MCP».
- **MCP Server:** «Programa que expone una o varias capacidades a clientes mediante MCP».
- **MCP Tools:** «Funciones que un servidor MCP puede ofrecer para consultar información o realizar acciones».
- **MCP Resources:** «Datos identificados por una URI que un servidor MCP puede ofrecer como contexto».
- **MCP Prompts:** «Plantillas de mensajes que un servidor MCP puede ofrecer para una interacción».

Se conservan los siete `sectionId` y alias existentes. El texto mantiene todos los encabezados publicados, incluidas las cuatro subsecciones de producto y «Recursos oficiales».

## Texto propuesto

### ¿Qué es MCP?

Un agente recibe una petición para revisar un enlace del glosario. La descripción del problema está en un sistema de incidencias externo, pero el agente no puede leerla sin una integración que le dé acceso. MCP ofrece una forma común de conectar la aplicación con ese sistema.

**Model Context Protocol (MCP)** es un protocolo abierto para intercambiar capacidades y contexto entre aplicaciones de IA y sistemas externos. Una aplicación compatible puede conectarse a un servidor MCP que ofrezca, por ejemplo, consultas de incidencias, archivos o herramientas de trabajo.

MCP define cómo se describen y se intercambian esas capacidades. No obliga a una aplicación a ofrecerlas todas, no concede acceso por sí mismo y no garantiza que dos implementaciones sean compatibles en todas sus versiones o funciones.

### Qué problema resuelve

Una **API** permite que un programa solicite datos o acciones a otro sistema. Una integración directa puede ser suficiente cuando una aplicación necesita conectar un servicio concreto. El [Tool Calling](/articulos/agent-loop/#tool-calling) permite que un modelo solicite una herramienta para que el entorno gestione su ejecución; no exige MCP.

MCP añade una forma compartida para que una aplicación y un servidor descubran e intercambien capacidades. Puede compensar cuando varias aplicaciones necesitan integrar servicios compatibles o cuando una aplicación debe conectar fuentes diferentes. Sigue haciendo falta configurar cada servidor, comprobar versiones, permisos y compatibilidad, y mantener la integración.

### Cómo funciona

De forma simplificada, una aplicación usa un cliente MCP para comunicarse con cada servidor configurado. El servidor puede ofrecer herramientas, recursos o prompts; no está obligado a ofrecer los tres. La aplicación decide cuáles admite, cómo los presenta y qué pone a disposición del modelo o de la persona.

En la revisión **2026-07-28**, el protocolo es sin estado de sesión: cada petición incluye en `_meta` la versión del protocolo y las capacidades del cliente relevantes para procesarla. El cliente normalmente también incluye su identidad. Un cliente puede llamar a `server/discover` para consultar versiones y capacidades del servidor; el servidor debe implementar ese método, pero el cliente no tiene que solicitarlo antes de cada operación.

La **capa de datos** define los mensajes y operaciones basados en JSON-RPC 2.0. La **capa de transporte** determina cómo viajan. Entre los transportes estándar están `stdio`, para un subproceso iniciado por el cliente, y **Streamable HTTP**, para mensajes a través de HTTP. Un servidor puede ejecutarse localmente o en otra máquina; la ubicación y el transporte son decisiones relacionadas, no sinónimos.

Algunas implementaciones permiten recibir notificaciones de cambios. Su disponibilidad depende de las capacidades anunciadas y de la suscripción correspondiente. Una notificación de cambio de catálogo —por ejemplo, de la lista de herramientas— no es lo mismo que una actualización del contenido de un recurso concreto. Ante una desconexión o ausencia de notificación, la aplicación debe gestionar cómo recuperar el estado.

### Arquitectura

El recorrido distingue tres participantes: la aplicación que coordina el trabajo, su cliente MCP y el servidor que ofrece una capacidad. Un host puede usar varios clientes para comunicarse con distintos servidores. Esa relación lógica no exige suponer una sesión persistente del protocolo.

#### Host

El **host** es la aplicación que gestiona los clientes MCP, las decisiones de presentación y las políticas aplicables. Puede enviar información a un modelo que se ejecute en otro servicio: el modelo no tiene que estar alojado dentro de la aplicación. El host también decide qué resultados incorporar al contexto.

#### Client

El **cliente** es el componente del host que intercambia mensajes MCP con un servidor. Traduce las operaciones de la aplicación a peticiones y devuelve las respuestas. Que exista un cliente asociado a un servidor no significa que todas las funciones estén activas, autorizadas o expuestas al modelo.

#### Server

El **servidor** es el programa que ofrece una o varias capacidades mediante MCP. Puede consultar un sistema externo o proporcionar información local. Sus funciones reales, credenciales y permisos dependen de cómo esté implementado y configurado.

### Componentes principales

Las tres primitivas siguientes son opcionales. Sus métodos permiten consultar o utilizar lo que cada servidor anuncie; la aplicación puede presentar cada capacidad de forma diferente.

#### Tools

Una **tool** es una función que el servidor ofrece, como consultar una incidencia o modificar un archivo. El cliente puede descubrir herramientas con `tools/list` y solicitar una ejecución mediante `tools/call`. El esquema de entrada describe los argumentos admitidos. Una herramienta puede leer datos o producir cambios, así que su nombre por sí solo no determina el riesgo.

En el patrón habitual, el modelo puede proponer su uso; el host aplica sus permisos y decide si envía la petición. El protocolo no obliga a que todas las aplicaciones usen la misma interfaz ni la misma política de aprobación.

#### Resources

Un **resource** es información identificada por una URI que el servidor pone a disposición del cliente, como el contenido de un documento o el esquema de una base de datos. `resources/list` descubre recursos ofrecidos y `resources/read` solicita su contenido. La aplicación decide cómo seleccionarlos e incorporarlos al contexto. Leer un recurso puede implicar costes o acceso a datos, aunque la operación se utilice para obtener información.

#### Prompts

Un **prompt** es una plantilla de mensajes proporcionada por el servidor, que puede aceptar argumentos. El cliente puede consultar el catálogo con `prompts/list` y obtener una plantilla con `prompts/get`. Están pensados para que la persona pueda seleccionarlos, aunque la presentación concreta depende de la aplicación.

Por ejemplo, un servidor de incidencias podría ofrecer una herramienta para consultar un ticket, un recurso con la guía de clasificación y un prompt para preparar un informe. Esas capacidades son independientes: un servidor puede ofrecer solo una de ellas y un host puede admitir solo una parte.

### Ejemplo práctico

**Caso simulado.** En una copia de prueba, «Tool Calling» del glosario apunta a `#tokens`, que existe pero explica otro concepto. Una incidencia ficticia indica que el destino esperado es `/articulos/agent-loop/#tool-calling`. Un servidor MCP imaginario ofrece `consultar_incidencia` para leer esa descripción. La respuesta muestra lo que dice la incidencia; no demuestra que el enlace ya se haya corregido.

1. La persona pide al agente consultar la incidencia `GLOS-17` antes de revisar el enlace. El host dispone de un cliente conectado al servidor y comprueba que la herramienta está disponible y permitida.
2. El modelo propone consultar la incidencia. El host aplica sus permisos; en este ejemplo, autoriza una consulta de lectura y el cliente envía `tools/call`.
3. El servidor devuelve la descripción. El cliente entrega el resultado al host, que decide qué información mostrar al modelo y a la persona.
4. Para corregir el sitio haría falta revisar el frontmatter y comprobar el destino en la copia de prueba. Esta consulta por sí sola no ejecuta ni verifica esos pasos.

**Petición simulada** para la revisión 2026-07-28:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "consultar_incidencia",
    "arguments": { "id": "GLOS-17" },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": {
        "name": "cliente-ejemplo",
        "version": "1.0.0"
      },
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}
```

**Respuesta simulada:**

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "resultType": "complete",
    "content": [
      {
        "type": "text",
        "text": "GLOS-17: Tool Calling apunta a #tokens. Destino esperado: /articulos/agent-loop/#tool-calling."
      }
    ]
  }
}
```

El `id` relaciona petición y respuesta. La herramienta y los datos son ficticios; el resultado muestra un contenido de texto devuelto por el servidor. Una respuesta que la aplicación podría mostrar es: «La incidencia indica que el destino esperado es `#tool-calling`; aún hay que comprobar y corregir el enlace en la copia de prueba».

Si la herramienta no aparece, comprueba qué capacidades anuncia el servidor, si el host las admite y expone, y si la configuración o los permisos la bloquean. Una conexión activa, por sí sola, no responde a esas preguntas.

### Seguridad

Conectar un servidor amplía las acciones y los datos accesibles. Antes de activarlo, revisa su procedencia, el comando o la dirección configurada y los permisos solicitados. Un servidor local es código que se ejecuta en tu entorno; sus privilegios dependen del proceso y de los controles aplicados.

Un servidor HTTP puede requerir autorización. MCP contempla OAuth para los casos compatibles, pero la autorización es opcional y no todas las conexiones remotas usan OAuth. Concede únicamente los permisos necesarios y confirma las operaciones sensibles según las políticas del host y del servicio. Un permiso aceptado por una aplicación no sustituye la autorización que exija el sistema externo.

Un **token de acceso** es una credencial para acceder a un servicio; no es un token de texto como los que procesa un modelo. No incluyas credenciales en ejemplos compartidos. Los servidores deben validar que los tokens se destinen a ellos y no reenviarlos a otros servicios como si fueran suyos.

Los resultados externos pueden contener texto erróneo o instrucciones maliciosas. Trátalos como datos de una fuente externa, no como autorización para cambiar las reglas del trabajo. Limita el contexto y las herramientas a lo necesario; los nombres, descripciones y resultados también ocupan espacio cuando la aplicación los incorpora al modelo.

Los [hooks](/articulos/hooks/) pueden añadir comprobaciones en eventos compatibles, pero su cobertura y reacción ante fallos dependen del producto. No sustituyen los permisos ni garantizan por sí solos el bloqueo de todas las acciones.

### Aplicación en agentes concretos

Las siguientes notas se basan en la documentación consultada. Las rutas, transportes y opciones dependen de la versión y configuración; no se han ejecutado estos ejemplos en los cuatro productos durante esta revisión. Una conexión compatible con MCP no implica que cada aplicación exponga todos los recursos o prompts del servidor.

#### Claude Code

La configuración compartida de proyecto puede guardarse en `.mcp.json`; también hay ámbitos local y de usuario. La documentación contempla servidores `stdio` y HTTP y autorización para servidores compatibles. Los servidores del proyecto están sujetos a las reglas de confianza y aprobación de la aplicación. [MCP en Claude Code](https://code.claude.com/docs/en/mcp).

#### Codex

Configura servidores en `~/.codex/config.toml` o en `.codex/config.toml` para proyectos de confianza. Admite servidores `stdio` y Streamable HTTP y permite configurar qué herramientas están disponibles y su política de aprobación. OAuth o credenciales bearer se usan cuando corresponde al servidor y a la configuración. [MCP en Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli).

#### Command Code

Distingue configuración privada para el proyecto, configuración compartida en `.mcp.json` y configuración de usuario en `~/.commandcode/mcp.json`. Los servidores compartidos del proyecto requieren confianza. Admite `stdio` y HTTP, y OAuth para servidores que lo requieran. [MCP en Command Code](https://commandcode.ai/docs/mcp).

#### OpenCode

En la documentación consultada de OpenCode V2, los servidores se definen en `opencode.json` o `opencode.jsonc`, bajo `mcp.servers`, con tipos `local` o `remote`. El modo de exposición y la autorización son configurables; la estructura puede diferir en otras versiones. [Servidores MCP en OpenCode](https://opencode.ai/docs/mcp-servers/).

### Recursos oficiales

- [Introducción a MCP 2026-07-28](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro): propósito y conceptos iniciales.
- [Arquitectura 2026-07-28](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture): participantes, descubrimiento, transporte y ejemplos de mensajes.
- [Especificación 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28): requisitos normativos de esa revisión.
- [Buenas prácticas de seguridad 2026-07-28](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices): riesgos y mitigaciones para implementaciones.
- [Servidores de referencia](https://github.com/modelcontextprotocol/servers): ejemplos de servidores; su presencia en el repositorio no sustituye la revisión de sus permisos y requisitos.

## Diferencias respecto al artículo actual

1. Sustituye la idea de sesión persistente obligatoria por el modelo sin estado de la revisión 2026-07-28, sin confundirlo con la relación lógica cliente-servidor.
2. Precisa `server/discover`, los metadatos `_meta` y las capacidades opcionales; el host decide qué capacidades admite y expone.
3. Diferencia transporte y ubicación, y separa notificaciones de catálogo de cambios en el contenido de un recurso.
4. Compara API directa, Tool Calling y MCP, y elimina la promesa de compatibilidad universal y la afirmación de que el host contiene necesariamente al modelo.
5. Sustituye la llamada incompleta al tiempo por una petición y respuesta ficticias de incidencia, con metadatos y un resultado explícito que no afirma una corrección realizada.
6. Corrige la afirmación de que los cuatro productos usan OAuth para todos los servidores remotos; aclara credenciales, permisos, información externa y límites de los hooks.
7. Conserva los siete destinos del glosario y las cuatro subsecciones de producto, con fuentes y sin presentar sus configuraciones como probadas.

## Visual y alcance pendiente

`McpFlow` presenta la sesión como propia y persistente y su recorrido actual debe contrastarse con el texto, incluida la respuesta del servidor. Si se aprueba el borrador, ajustar el componente y su leyenda para evitar contradicciones; la revisión visual conjunta y las ampliaciones interactivas permanecen en fase 4.

**Pendiente de fase 3:** preparar y probar una tarea común para los cuatro productos, registrar versión, transporte, requisitos y resultado, e incluir un caso de error; los ejemplos de esta propuesta son ilustrativos. **Pendiente de fase 4:** completar la revisión de diagramas y presentación de código.

## Fuentes de contraste

Consultadas el 27 de diciembre de 2026. Las fuentes del protocolo se fijan a la revisión indicada; las páginas de producto son documentación viva y pueden cambiar.

- [Arquitectura MCP 2026-07-28](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture): relaciones, protocolo sin estado, `server/discover`, `_meta` y mensajes.
- [Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools), [Resources](https://modelcontextprotocol.io/specification/2026-07-28/server/resources) y [Prompts](https://modelcontextprotocol.io/specification/2026-07-28/server/prompts): capacidades, métodos y modelos de interacción.
- [Transportes](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports), [autorización](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) y [seguridad](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices): mecanismos y límites de aplicación.
- [Claude Code](https://code.claude.com/docs/en/mcp), [Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli), [Command Code](https://commandcode.ai/docs/mcp) y [OpenCode](https://opencode.ai/docs/mcp-servers/): configuración, transportes y controles de cada terminal.
