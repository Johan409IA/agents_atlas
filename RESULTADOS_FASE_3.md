# Fase 3 · Resultado de la aplicación y verificación

## Alcance

Se aplicaron los textos comunes aprobados en los ocho artículos y se añadieron ejercicios por producto en las 20 subsecciones. Los ejercicios se identifican como basados en documentación: no incluyen configuraciones listas para copiar cuando aún no se ha comprobado su contrato. El caso del enlace y los informes del relato son simulados.

Las 20 aplicaciones se contrastaron con sus fuentes oficiales y se documentaron en `REVISION_DOCUMENTAL_FASE_3.md`, con el alcance y límite de cada combinación. La revisión documental no equivale a ejecutar los ejercicios ni valida todas las opciones de producto. Versiones, configuraciones y permisos deben comprobarse en el entorno elegido.

## Resultado por producto

| Producto     | AGENTS.md                                                                                                            | Skills                                                                                                    | MCP                          | Hooks                        | Subagents                    |
| ------------ | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------- | ---------------------------- | ---------------------------- |
| Claude Code  | Documentación; no ejecutado.                                                                                         | Documentación; no ejecutado.                                                                              | Documentación; no ejecutado. | Documentación; no ejecutado. | Documentación; no ejecutado. |
| Codex        | La versión 0.180.0 devolvió el identificador de un `AGENTS.md` de prueba; no se verificó precedencia ni diagnóstico. | La skill se detectó, pero el entorno bloqueó los comandos de lectura; contenido y destino no verificados. | Documentación; no ejecutado. | Documentación; no ejecutado. | Documentación; no ejecutado. |
| Command Code | Documentación; no ejecutado.                                                                                         | Documentación; no ejecutado.                                                                              | Documentación; no ejecutado. | Documentación; no ejecutado. | Documentación; no ejecutado. |
| OpenCode     | Documentación; no ejecutado.                                                                                         | Documentación; no ejecutado.                                                                              | Documentación; no ejecutado. | Documentación; no ejecutado. | Documentación; no ejecutado. |

Antes de que el usuario indicara que no era necesario utilizar Codex, Command Code ni OpenCode, se detectaron Codex 0.180.0 y OpenCode 2.6.7 fuera del sandbox. El intento de consultar la versión de Command Code no terminó y se interrumpió. Claude Code no apareció en la búsqueda de comandos; esto no demuestra que no esté instalado por otra vía. No se volvieron a usar esos tres productos después de la indicación del usuario.

La prueba de instrucciones de Codex empleó una copia sintética en modo de solo lectura y obtuvo el identificador `atlas-fase3-lectura`. Esto no prueba edición, la precedencia de archivos ni el cumplimiento general de las instrucciones. Una prueba posterior de la skill detectó su nombre, pero el intento de leer el archivo fue rechazado por la política del proceso no interactivo; no se comprobó su contenido ni el destino del glosario.

## Harness: prueba independiente de la tabla

Se ejecutó una comprobación local de Node sobre tres archivos HTML **sintéticos**, con la expectativa independiente `/articulos/agent-loop/#tool-calling`:

| Fixture                                | Salida observada                           | Código |
| -------------------------------------- | ------------------------------------------ | ------ |
| Enlace a `#tokens` con ambas anclas    | `FAIL: destino o ancla incorrectos`        | 1      |
| Enlace a `#tool-calling` sin esa ancla | `FAIL: destino o ancla incorrectos`        | 1      |
| Enlace a `#tool-calling` con esa ancla | `PASS: destino esperado y ancla presentes` | 0      |

Esta comprobación no usa el sitio generado por Astro ni prueba la correspondencia semántica. La prueba de regresión integrada en el proyecto sigue sin implementarse.

## Pendiente

La fase 3 no queda cerrada hasta la revisión y confirmación del usuario. El criterio actualizado acepta ejemplos basados en documentación oficial sin ejecutar los cuatro agentes. Los perfiles añadidos son ilustrativos, los esquemas MCP requieren un servidor ficticio no proporcionado y los hooks no incluyen manejadores listos para ejecutar. No se utilizaron Claude Code, Codex, Command Code ni OpenCode durante la revisión documental.

La revisión local con Playwright comprobó los ocho artículos a 1440 y 390 píxeles: sin desbordamiento horizontal de página ni anclas ausentes en los índices. Se inspeccionaron capturas de la tabla de Harness en ambos tamaños; la consola no registró errores ni advertencias durante esa navegación. No es una auditoría visual integral de todos los artículos.
