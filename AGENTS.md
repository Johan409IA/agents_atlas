# AGENTS.md — Agent Atlas

Sitio educativo estático sobre el ecosistema de agentes de IA, en español, para principiantes y perfiles intermedios. Sin backend.

## Stack y estructura

- Astro 7 + TypeScript estricto + Tailwind CSS v4 (`@tailwindcss/vite`) + MDX. Contenido en Content Collections.
- `src/styles/global.css`: único entry de Tailwind; tokens de diseño en `@theme`.
- `src/pages/`, `src/components/`, `src/layouts/`, `src/content/`: rutas, UI, layouts y artículos.
- `DESIGN.md`: fuente de verdad visual. `interfaces/`: mockups de referencia, no producción.
- `public/assets/`: marca y hero optimizados.

## Comandos

- `pnpm dev` · `pnpm build` · `pnpm preview`
- Servidor en segundo plano: `astro dev --background`; `astro dev stop`, `astro dev status`, `astro dev logs`.
- Calidad: `pnpm check` · `pnpm format` · `pnpm format:check`

## Convenciones

- Contenido y UI en español; términos técnicos en inglés (Agent Loop, Tool Calling, MCP).
- Sentence case en títulos y botones; mayúsculas mono solo para eyebrows técnicos.
- Solo utilidades Tailwind con los tokens existentes; nada de CSS suelto fuera de `global.css`.
- Iconos con `astro-icon` + Material Symbols; nunca dibujar SVG a mano para iconos.
- La marca se escribe "Agent Atlas", nunca "Agents Atlas".
- Consulta [https://docs.astro.build](https://docs.astro.build) (routing, components, content collections, styling) antes de implementar.

## Reglas de dominio / trampas conocidas

- El glosario se deriva del frontmatter de los artículos: no duplicar términos en otra fuente.
- 4 categorías y 8 artículos con orden de aprendizaje fijo; no salirse del alcance del MVP.
- Los mockups usan Tailwind CDN, fuentes externas y enlaces `#`: migrar a Astro, no copiar tal cual.

## Forma de trabajar

- Entrega paso a paso: cada paso se confirma antes de continuar con el siguiente.
- Puedes usar playwright cli con su skill que esta a nivel global para que compruebes el diseño y la funcionalidad de la pagina web.
- Usa la skill 'design-taste-frontend' para la interfaz de la pagina web.
- Usa 'taste-copywriting' para lo que viene hacer el contenido de texto para las cabeceras, parrafos, etc para no se note que fue redactado por una IA y le de un tono de formalismo.
- El sitio web ya esta desplegado, esta en: [Agent Atlas — The AI Agent Ecosystem](https://agent-atlas-1i6.pages.dev/)

## Memoria

- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones tomadas.
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo aquí en lugar de dejarlo en la memoria.
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Límites

- ✅ Siempre: actualizar `MEMORY.md` al terminar cada tarea.
- ⚠️ Pregunta antes: dependencias nuevas o cambios de alcance o de tokens de diseño.
- 🚫 Nunca: tratar `interfaces/` como código de producción; añadir backend, DB o auth.

## Verificación

- Antes de dar algo por terminado: `pnpm check` y `pnpm build` sin errores, y `pnpm format:check` limpio.
