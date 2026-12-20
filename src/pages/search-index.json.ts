import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { categories } from '../data/categories';
import { learningPath } from '../data/learning-path';

interface SearchIndexItem {
  type: 'article' | 'term';
  title: string;
  description: string;
  category: string;
  keywords: string[];
  href: string;
}

/** Índice estático del buscador global: artículos y términos del glosario (CONTENT_MODEL.md §10). */
export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const order = new Map(learningPath.map((id, index) => [id, index]));

  const items: SearchIndexItem[] = articles
    .sort((a, b) => (order.get(a.id as never) ?? 0) - (order.get(b.id as never) ?? 0))
    .flatMap((article) => {
      const category = categoryById.get(article.data.category);
      if (!category) throw new Error(`Categoría desconocida: ${article.data.category}`);

      return [
        {
          type: 'article',
          title: article.data.title,
          description: article.data.description,
          category: category.name,
          keywords: article.data.keywords,
          href: `/articulos/${article.id}/`,
        },
        ...article.data.glossary.map((term): SearchIndexItem => ({
          type: 'term',
          title: term.term,
          description: term.definition,
          category: category.name,
          keywords: term.aliases ?? [],
          href: `/articulos/${article.id}/#${term.sectionId}`,
        })),
      ];
    });

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
