import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { routes, site } from "@/config/site";
import { articles, getArticle, type ArticleBlock } from "@/content/articles";
import { formatDate } from "@/lib/format";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const emptyExportSlug = "brak-publikacji";

export function generateStaticParams() {
  if (articles.length === 0) return [{ slug: emptyExportSlug }];
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Publikacja" };

  const title = article.title;
  const description = article.excerpt;

  return {
    title,
    description,
    alternates: { canonical: `${routes.journal}/${article.slug}` },
    openGraph: {
      title: `${title} | ${site.shortName}`,
      description,
      type: "article",
      locale: "pl_PL",
      url: `${routes.journal}/${article.slug}`,
      publishedTime: article.date,
    },
  };
}

function Block({ block }: { block: ArticleBlock }) {
  if (block.type === "h2") {
    return <h2 className="font-serif text-3xl text-navy">{block.text}</h2>;
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `${routes.journal}/${article.slug}`;

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pt-14 pb-20 md:px-8 md:pt-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "Okiem Radcy Prawnego", path: routes.journal },
          { name: article.title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          excerpt: article.excerpt,
          date: article.date,
          path,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Strona główna", href: routes.home },
          { label: "Okiem Radcy Prawnego", href: routes.journal },
          { label: article.title },
        ]}
      />
      <p className="text-[0.72rem] uppercase tracking-[0.16em] text-ink">
        {article.category}
        <span aria-hidden="true"> · </span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </p>
      <h1 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] font-medium text-navy">
        {article.title}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-ink">{article.excerpt}</p>
      <div className="mt-10 space-y-6 border-t border-line pt-8 text-base leading-relaxed">
        {article.blocks.map((block, index) => (
          <Block key={`${block.type}-${index}`} block={block} />
        ))}
      </div>
      <p className="mt-12 text-sm leading-relaxed text-ink">
        Tekst ma charakter ogólny i nie jest poradą prawną w indywidualnej sprawie.{" "}
        <Link href={routes.contact} className="text-navy underline decoration-navy/30 underline-offset-4">
          Umów konsultację
        </Link>
        .
      </p>
    </article>
  );
}
