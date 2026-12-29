import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import { categories } from '../data/categories';
import { learningPath } from '../data/learning-path';
import { slugifyHeading } from '../lib/slugify';

interface SearchIndexItem {
  type: 'article' | 'term' | 'section';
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

  const groups = await Promise.all(
    articles
      .sort((a, b) => (order.get(a.id as never) ?? 0) - (order.get(b.id as never) ?? 0))
      .map(async (article) => {
        const category = categoryById.get(article.data.category);
        if (!category) throw new Error(`Categoría desconocida: ${article.data.category}`);
        const { headings } = await render(article);
        const terms: SearchIndexItem[] = article.data.glossary.map((term) => ({
          type: 'term',
          title: term.term,
          description: term.definition,
          category: category.name,
          keywords: term.aliases ?? [],
          href: `/articulos/${article.id}/#${term.sectionId}`,
        }));
        const sections: SearchIndexItem[] = headings
          .filter((heading) => heading.depth === 2 || heading.depth === 3)
          .map((heading) => ({
            type: 'section',
            title: heading.text,
            description: `Sección de ${article.data.title}`,
            category: category.name,
            keywords: [article.data.title],
            href: `/articulos/${article.id}/#${slugifyHeading(heading.text)}`,
          }));

        const entries: SearchIndexItem[] = [
          {
            type: 'article',
            title: article.data.title,
            description: article.data.description,
            category: category.name,
            keywords: article.data.keywords,
            href: `/articulos/${article.id}/`,
          },
          ...terms,
          ...sections,
        ];
        const byHref = new Map<string, SearchIndexItem>();
        for (const item of entries) {
          const existing = byHref.get(item.href);
          if (existing) existing.keywords.push(item.title, ...item.keywords);
          else byHref.set(item.href, item);
        }
        return [...byHref.values()];
      }),
  );
  const items = groups.flat();

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
