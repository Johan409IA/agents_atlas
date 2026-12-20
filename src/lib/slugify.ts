/**
 * Slug de heading según el contrato de CONTENT_MODEL.md §6:
 * minúsculas, kebab-case, sin acentos ni puntuación.
 * Ej.: "Qué es MCP" -> "que-es-mcp"; "SKILL.md" -> "skillmd".
 */
export function slugifyHeading(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/** Extrae el texto plano de los children de un heading MDX. */
export function headingText(node: unknown): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(headingText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return headingText((node as { props?: { children?: unknown } }).props?.children);
  }
  return '';
}
