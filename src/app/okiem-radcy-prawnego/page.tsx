import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { routes } from "@/config/site";
import { articleCategories, getLatestArticles } from "@/content/articles";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Okiem Radcy Prawnego",
  description:
    "Miejsce na komentarze, informacje o zmianach w przepisach i inne publikacje Kancelarii Radcy Prawnego Oliwia Specjalska.",
  path: routes.journal,
});

export default function JournalPage() {
  const articles = getLatestArticles(100);

  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "Okiem Radcy Prawnego", path: routes.journal },
        ])}
      />
      <header className="mx-auto w-full max-w-6xl px-5 pt-14 md:px-8 md:pt-20">
        <Breadcrumbs
          items={[{ label: "Strona główna", href: routes.home }, { label: "Okiem Radcy Prawnego" }]}
        />
        <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Publikacje</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-medium text-navy">
          Okiem Radcy Prawnego
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Dział jest przygotowany na artykuły, komentarze i informacje o zmianach w przepisach. Tekst pojawia
          się tutaj dopiero wtedy, gdy kancelaria go opublikuje.
        </p>
      </header>

      <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.72rem] uppercase tracking-[0.16em] text-ink">
          {articleCategories.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>

        {articles.length === 0 ? (
          <div className="mt-10 max-w-2xl border-t border-line pt-8">
            <h2 className="font-serif text-4xl text-navy">Brak opublikowanych tekstów</h2>
            <p className="mt-4 leading-relaxed">
              Nie dodano jeszcze żadnej publikacji. Ta strona nie zawiera przykładowych artykułów przedstawianych
              jako wypowiedzi radcy prawnego.
            </p>
            <p className="mt-4 leading-relaxed">
              Pytanie o konkretną sprawę można skierować{" "}
              <Link href={routes.contact} className="text-navy underline decoration-navy/30 underline-offset-4">
                telefonicznie albo e-mailem
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {articles.map((article) => (
              <li key={article.slug}>
                <article className="grid gap-4 py-8 md:grid-cols-12">
                  <p className="text-[0.72rem] uppercase tracking-[0.16em] text-ink md:col-span-3">
                    <time dateTime={article.date}>{formatDate(article.date)}</time>
                    <span className="mt-2 block text-navy">{article.category}</span>
                  </p>
                  <div className="md:col-span-9">
                    <h2 className="font-serif text-4xl leading-tight text-navy">
                      <Link href={`${routes.journal}/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-2xl leading-relaxed">{article.excerpt}</p>
                    <Link
                      href={`${routes.journal}/${article.slug}`}
                      className="mt-5 inline-flex min-h-11 items-center text-[0.75rem] uppercase tracking-[0.16em] text-navy underline decoration-navy/30 underline-offset-4"
                    >
                      Czytaj publikację
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
