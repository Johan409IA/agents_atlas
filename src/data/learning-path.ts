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

export type ArticleId = (typeof learningPath)[number];
