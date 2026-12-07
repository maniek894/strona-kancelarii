import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Portrait } from "@/components/Portrait";
import { JsonLd } from "@/components/JsonLd";
import { MissingData } from "@/components/MissingData";
import { filled, profile, routes, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "O kancelarii radcy prawnego",
  description:
    "Jak pracuje Kancelaria Radcy Prawnego Oliwia Specjalska: indywidualne podejście, rzetelność, profesjonalizm oraz pomoc stacjonarna i zdalna.",
  path: routes.about,
});

const values = [
  {
    title: "Indywidualne podejście",
    text: "Zakres pomocy jest ustalany po omówieniu konkretnej sprawy, a nie według jednego schematu dla wszystkich zgłoszeń.",
  },
  {
    title: "Rzetelność",
    text: "Kancelaria opiera się na dokumentach i przepisach. Nie składa obietnic co do wyniku postępowania.",
  },
  {
    title: "Profesjonalizm",
    text: "Pisma, analiza i kontakt w sprawie są prowadzone ze starannością wymaganą przy pomocy prawnej.",
  },
];

const profileFields = [
  { label: "Wykształcenie", value: profile.education, detail: "wykształcenie" },
  { label: "Przebieg praktyki", value: profile.career, detail: "przebieg praktyki" },
  {
    label: "Numer wpisu na listę radców prawnych",
    value: profile.barRegistration,
    detail: "numer wpisu",
  },
];

export default function AboutPage() {
  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "O kancelarii", path: routes.about },
        ])}
      />
      <header className="mx-auto w-full max-w-6xl px-5 pt-14 md:px-8 md:pt-20">
        <Breadcrumbs items={[{ label: "Strona główna", href: routes.home }, { label: "O kancelarii" }]} />
        <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">O kancelarii</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-medium text-navy">
          Pomoc prawna prowadzona spokojnie i konkretnie.
        </h1>
      </header>

      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-12 px-5 py-14 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              {site.name} świadczy pomoc prawną w sprawach z zakresu prawa administracyjnego, prawa pracy, prawa
              medycznego i prawa cywilnego.
            </p>
            <p>
              Rozmowa o sprawie zaczyna się od jej okoliczności. Dopiero na tej podstawie można ustalić, jakiej
              pomocy potrzeba i czy kancelaria tę sprawę przyjmie. Przyjęcie sprawy nie jest automatyczne.
            </p>
            <p>
              Strona nie podaje lat praktyki, ukończonych szkół ani listy osiągnięć, ponieważ tych informacji nie
              opublikowano. Miejsce na nie jest niżej i zostanie uzupełnione przez kancelarię.
            </p>
          </div>
        </div>
        <Portrait className="mx-auto lg:col-span-5 lg:col-start-8 lg:mx-0 lg:ml-auto" />
      </div>

      <section aria-labelledby="wartosci-naglowek" className="border-t border-line bg-ivory-deep">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 id="wartosci-naglowek" className="font-serif text-4xl text-navy md:text-5xl">
            Sposób prowadzenia spraw
          </h2>
          <ul className="mt-10 grid gap-px bg-line md:grid-cols-3">
            {values.map((value, index) => (
              <li key={value.title} className="bg-ivory-deep p-7">
                <p className="font-serif text-3xl text-navy" aria-hidden="true">
                  0{index + 1}
                </p>
                <h3 className="mt-6 font-serif text-3xl text-navy">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="forma-naglowek" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
          <h2 id="forma-naglowek" className="font-serif text-4xl text-navy lg:col-span-4">
            Stacjonarnie i zdalnie
          </h2>
          <div className="space-y-5 leading-relaxed lg:col-span-7 lg:col-start-6">
            <p>
              Konsultacja może odbyć się na spotkaniu albo na odległość. Wybór formy następuje przy kontakcie,
              stosownie do sprawy i możliwości stron.
            </p>
            <p>
              Adres spotkania stacjonarnego nie jest publikowany na stronie. Nie ma tu również mapy. Dane do
              połączenia zdalnego są przekazywane osobie, która umawia konsultację, a nie umieszczane publicznie.
            </p>
            <p>
              <Link
                href={routes.contact}
                className="text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
              >
                Umów konsultację
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="uzupelnienie-naglowek" className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 id="uzupelnienie-naglowek" className="font-serif text-4xl text-navy">
            Informacje do uzupełnienia
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed">
            Poniższe dane nie zostały przekazane do publikacji. Do czasu uzupełnienia nie są podawane jako fakty.
          </p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {profileFields.map((field) => {
              const value = filled(field.value);
              return (
                <div key={field.label} className="grid gap-2 py-5 md:grid-cols-12">
                  <dt className="text-navy md:col-span-4">{field.label}</dt>
                  <dd className="md:col-span-8">{value ?? <MissingData detail={field.detail} />}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
    </article>
  );
}
