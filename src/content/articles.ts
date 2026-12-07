export const articleCategories = ["Komentarz", "Zmiana przepisów", "Informacja"] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  /** Data w formacie RRRR-MM-DD. */
  date: string;
  category: ArticleCategory;
  excerpt: string;
  blocks: ArticleBlock[];
};

/**
 * Publikacje kancelarii.
 * Tablica jest pusta, bo nie dostarczono tekstów do publikacji.
 * Aby dodać artykuł, wstaw obiekt zgodny z typem Article, na przykład:
 *
 * {
 *   slug: "tytul-z-myslnikami",
 *   title: "Tytuł publikacji",
 *   date: "2026-11-27",
 *   category: "Komentarz",
 *   excerpt: "Krótkie wprowadzenie widoczne na liście.",
 *   blocks: [
 *     { type: "p", text: "Akapit." },
 *     { type: "h2", text: "Śródtytuł" },
 *     { type: "ul", items: ["Punkt pierwszy", "Punkt drugi"] },
 *   ],
 * }
 */
export const articles: Article[] = [];

const slugs = new Set<string>();

for (const article of articles) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error(`Nieprawidłowy adres publikacji: ${article.slug}`);
  }
  if (slugs.has(article.slug)) {
    throw new Error(`Powtórzony adres publikacji: ${article.slug}`);
  }
  slugs.add(article.slug);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(article.date) || Number.isNaN(Date.parse(`${article.date}T12:00:00Z`))) {
    throw new Error(`Nieprawidłowa data publikacji: ${article.slug}`);
  }
  if (!articleCategories.includes(article.category)) {
    throw new Error(`Nieprawidłowa kategoria publikacji: ${article.slug}`);
  }
  if (!article.title.trim() || !article.excerpt.trim() || article.blocks.length === 0) {
    throw new Error(`Niekompletna publikacja: ${article.slug}`);
  }

  for (const block of article.blocks) {
    if (block.type === "ul" && block.items.length === 0) {
      throw new Error(`Pusta lista w publikacji: ${article.slug}`);
    }
    if (block.type !== "ul" && !block.text.trim()) {
      throw new Error(`Pusty blok w publikacji: ${article.slug}`);
    }
  }
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug) ?? null;
}

export function getLatestArticles(limit: number) {
  return [...articles]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title, "pl")))
    .slice(0, limit);
}
