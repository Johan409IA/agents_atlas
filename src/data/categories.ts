export interface Category {
  id: string;
  number: string;
  name: string;
  description: string;
  topics: string[];
  preview: 'loop' | 'context' | 'protocol' | 'harness';
}

export const categories: Category[] = [
  {
    id: 'fundamentos',
    number: '01',
    name: 'Fundamentos de agentes',
    description:
      'Comprende cómo funcionan los agentes y cómo interactúan con modelos y herramientas.',
    topics: ['AI Agents', 'Agent Loop', 'Tool Calling'],
    preview: 'loop',
  },
  {
    id: 'instrucciones',
    number: '02',
    name: 'Instrucciones y capacidades',
    description: 'Aprende a proporcionar contexto, instrucciones y conocimientos especializados.',
    topics: ['AGENTS.md', 'Agent Skills'],
    preview: 'context',
  },
  {
    id: 'integraciones',
    number: '03',
    name: 'Integraciones y automatización',
    description: 'Conecta agentes con servicios externos y automatiza acciones.',
    topics: ['MCP', 'Hooks'],
    preview: 'protocol',
  },
  {
    id: 'coordinacion',
    number: '04',
    name: 'Coordinación y arquitectura',
    description:
      'Descubre cómo los agentes delegan tareas y cómo se organiza su entorno de ejecución.',
    topics: ['Subagents', 'Harness Engineering'],
    preview: 'harness',
  },
];
