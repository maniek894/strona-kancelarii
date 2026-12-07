import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Portrait } from "@/components/Portrait";
import { Reveal } from "@/components/Reveal";
import { getEmail, getPhone, routes } from "@/config/site";
import { getLatestArticles } from "@/content/articles";
import { services } from "@/content/services";
import { formatDate } from "@/lib/format";
import { legalServiceJsonLd, websiteJsonLd } from "@/lib/schema";
import { MissingData } from "@/components/MissingData";

export default function HomePage() {
  const phone = getPhone();
  const email = getEmail();
  const latest = getLatestArticles(3);

  return (
    <>
      <JsonLd data={legalServiceJsonLd()} />
      <JsonLd data={websiteJsonLd()} />

      <section className="grid lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
        <div className="flex flex-col justify-center px-5 py-16 md:px-8 md:py-24 lg:py-20 lg:pr-16 lg:pl-8">
          <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-2xl">
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-ink">Kancelaria radcy prawnego</p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,6.4vw,5.4rem)] leading-[0.96] font-medium text-balance text-navy">
              Pomoc prawna oparta na staranności.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink">
              Kancelaria radcy prawnego Oliwii Specjalskiej prowadzi sprawy z zakresu prawa administracyjnego,
              prawa pracy, prawa medycznego i prawa cywilnego. Konsultacje odbywają się stacjonarnie albo zdalnie.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={routes.about}
                className="inline-flex min-h-12 items-center justify-center border border-navy px-6 text-[0.75rem] uppercase tracking-[0.16em] text-navy transition-colors hover:bg-navy hover:text-ivory"
              >
                Poznaj kancelarię
              </Link>
              <Link
                href={routes.contact}
                className="inline-flex min-h-12 items-center justify-center bg-navy px-6 text-[0.75rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-graphite"
              >
                Umów konsultację
              </Link>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-[0.7rem] uppercase tracking-[0.16em] text-ink">
              {services.map((service) => (
                <li key={service.id}>{service.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center border-t border-line bg-ivory-deep px-6 py-16 sm:px-10 lg:border-t-0 lg:border-l lg:py-20">
          <Portrait priority />
        </div>
      </section>

      <section aria-labelledby="o-kancelarii-naglowek" className="border-t border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-5">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">O kancelarii</p>
            <h2
              id="o-kancelarii-naglowek"
              className="mt-4 font-serif text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.05] font-medium text-navy"
            >
              Sprawa jest omawiana indywidualnie, zanim zapadnie decyzja o jej prowadzeniu.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-5 text-base leading-relaxed">
              <p>
                Kancelaria świadczy pomoc prawną w czterech obszarach: prawie administracyjnym, prawie pracy,
                prawie medycznym i prawie cywilnym. Nie publikuje na tej stronie historii działalności ani
                wykazu zakończonych spraw.
              </p>
              <p>
                Pomoc jest dostępna stacjonarnie i zdalnie. Forma kontaktu jest ustalana przy umawianiu
                konsultacji. Miejsce spotkania stacjonarnego nie jest podawane publicznie.
              </p>
              <p>
                Informacje na stronie mają charakter ogólny. Nie zastępują porady w konkretnej sprawie i nie
                są zapewnieniem określonego wyniku.
              </p>
            </div>
            <Link
              href={routes.about}
              className="mt-8 inline-flex min-h-11 items-center text-[0.75rem] uppercase tracking-[0.16em] text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
            >
              Więcej o sposobie pracy
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="uslugi-naglowek" className="bg-ivory-deep">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Zakres usług</p>
              <h2
                id="uslugi-naglowek"
                className="mt-4 max-w-xl font-serif text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.05] font-medium text-navy"
              >
                Cztery obszary, w których kancelaria udziela pomocy.
              </h2>
            </div>
            <Link
              href={routes.services}
              className="inline-flex min-h-11 items-center text-[0.75rem] uppercase tracking-[0.16em] text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
            >
              Cały zakres
            </Link>
          </div>

          <ul className="mt-12 grid gap-px bg-line md:grid-cols-2">
            {services.map((service, index) => (
              <li key={service.id} className="flex flex-col bg-ivory p-8 md:min-h-72">
                <p className="font-serif text-4xl text-navy" aria-hidden="true">
                  0{index + 1}
                </p>
                <h3 className="mt-8 font-serif text-3xl leading-tight text-navy">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink">{service.summary}</p>
                <Link
                  href={`${routes.services}#${service.id}`}
                  className="mt-8 inline-flex min-h-11 items-center self-start text-[0.75rem] uppercase tracking-[0.16em] text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                >
                  Szczegóły
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="publikacje-naglowek" className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 lg:py-28">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Okiem Radcy Prawnego</p>
          <h2
            id="publikacje-naglowek"
            className="mt-4 max-w-2xl font-serif text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.05] font-medium text-navy"
          >
            Komentarze i informacje o przepisach.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed">
            W tym dziale kancelaria będzie publikować własne teksty. Nie są tu pokazywane artykuły, których
            kancelaria nie przygotowała.
          </p>

          {latest.length === 0 ? (
            <div className="mt-10 border-t border-line pt-8">
              <p className="max-w-2xl text-lg leading-relaxed text-navy">
                Obecnie nie opublikowano żadnego tekstu.
              </p>
              <Link
                href={routes.journal}
                className="mt-6 inline-flex min-h-11 items-center text-[0.75rem] uppercase tracking-[0.16em] text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
              >
                Przejdź do działu
              </Link>
            </div>
          ) : (
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {latest.map((article) => (
                <li key={article.slug}>
                  <article className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline">
                    <p className="text-[0.72rem] uppercase tracking-[0.16em] text-ink md:col-span-3">
                      <time dateTime={article.date}>{formatDate(article.date)}</time>
                      <span className="mt-1 block">{article.category}</span>
                    </p>
                    <div className="md:col-span-9">
                      <h3 className="font-serif text-3xl leading-tight text-navy">
                        <Link href={`${routes.journal}/${article.slug}`} className="hover:underline">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-3 max-w-2xl leading-relaxed">{article.excerpt}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="kontakt-naglowek" className="bg-navy text-ivory">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-gold">Kontakt</p>
            <h2
              id="kontakt-naglowek"
              className="mt-4 font-serif text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.05] font-medium"
            >
              Konsultację można umówić telefonicznie albo e-mailem.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/80">
              Spotkanie może odbyć się stacjonarnie lub zdalnie. Na stronie nie ma formularza ani mapy.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <dl className="space-y-6">
              <div>
                <dt className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">Telefon</dt>
                <dd className="mt-2 font-serif text-3xl">
                  {phone ? (
                    <a href={phone.href} className="hover:text-ivory/80">
                      {phone.display}
                    </a>
                  ) : (
                    <MissingData tone="dark" detail="numer telefonu" />
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">E-mail</dt>
                <dd className="mt-2 font-serif text-3xl break-all">
                  {email ? (
                    <a href={email.href} className="hover:text-ivory/80">
                      {email.display}
                    </a>
                  ) : (
                    <MissingData tone="dark" detail="adres e-mail" />
                  )}
                </dd>
              </div>
            </dl>
            <Link
              href={routes.contact}
              className="mt-10 inline-flex min-h-12 items-center justify-center border border-ivory px-6 text-[0.75rem] uppercase tracking-[0.16em] transition-colors hover:bg-ivory hover:text-navy"
            >
              Przejdź do kontaktu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
