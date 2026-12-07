import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { routes } from "@/config/site";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Zakres usług radcy prawnego",
  description:
    "Prawo administracyjne, prawo pracy, prawo medyczne i prawo cywilne. Informacyjny opis pomocy świadczonej przez Kancelarię Radcy Prawnego Oliwia Specjalska.",
  path: routes.services,
});

export default function ServicesPage() {
  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "Zakres usług", path: routes.services },
        ])}
      />
      <header className="mx-auto w-full max-w-6xl px-5 pt-14 md:px-8 md:pt-20">
        <Breadcrumbs items={[{ label: "Strona główna", href: routes.home }, { label: "Zakres usług" }]} />
        <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Zakres usług</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-medium text-navy">
          Cztery dziedziny prawa.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Opis ma charakter informacyjny. Nie jest poradą prawną w indywidualnej sprawie i nie stanowi
          zapewnienia określonego wyniku. Przyjęcie sprawy jest ustalane po zapoznaniu się z jej przedmiotem.
        </p>
      </header>

      <div className="mx-auto w-full max-w-6xl px-5 pt-8 pb-20 md:px-8">
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-naglowek`}
            className="grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:py-20"
          >
            <div className="lg:col-span-4">
              <p className="font-serif text-5xl text-navy" aria-hidden="true">
                0{index + 1}
              </p>
              <h2
                id={`${service.id}-naglowek`}
                className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl"
              >
                {service.title}
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-5 text-base leading-relaxed">
                {service.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h3 className="mt-8 font-serif text-2xl text-navy">Przykładowe obszary pomocy</h3>
              <ul className="mt-4 space-y-3">
                {service.areas.map((area) => (
                  <li key={area} className="border-l border-gold pl-4 leading-relaxed">
                    {area}
                  </li>
                ))}
              </ul>
              <Link
                href={routes.contact}
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-navy px-6 text-[0.75rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-graphite"
              >
                Umów konsultację
              </Link>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
