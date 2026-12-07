import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { MissingData } from "@/components/MissingData";
import { CONSENT_STORAGE_KEY, CONSENT_VERSION, optionalCategories } from "@/config/cookies";
import { administrator, dataProtection, filled, routes, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Polityka cookies",
  description:
    "Informacja o cookies i localStorage na stronie Kancelarii Radcy Prawnego Oliwia Specjalska. Strona nie używa narzędzi analitycznych ani marketingowych.",
  path: routes.cookies,
});

export default function CookiePolicyPage() {
  const hosting = filled(dataProtection.hostingProvider);

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pt-14 pb-20 md:px-8 md:pt-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "Polityka cookies", path: routes.cookies },
        ])}
      />
      <Breadcrumbs items={[{ label: "Strona główna", href: routes.home }, { label: "Polityka cookies" }]} />
      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Dokument</p>
      <h1 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] font-medium text-navy">
        Polityka cookies
      </h1>
      <p className="mt-6 text-lg leading-relaxed">
        Dokument opisuje zapisy w urządzeniu osoby odwiedzającej stronę {site.name}. Jest przygotowany do
        weryfikacji przez kancelarię. Nieznane informacje oznaczono jako [DO UZUPEŁNIENIA].
      </p>

      <div className="legal">
        <h2>Czym są cookies i podobne technologie</h2>
        <p>
          Cookies to niewielkie informacje zapisywane przez stronę w przeglądarce. Podobny skutek może mieć
          localStorage: dane zostają w urządzeniu, ale nie są automatycznie wysyłane z każdym żądaniem tak jak
          cookie HTTP. Przepisy o prywatności w łączności elektronicznej obejmują także taki zapis, jeżeli nie
          jest niezbędny do działania strony.
        </p>

        <h2>Co ta strona wykorzystuje teraz</h2>
        <p>
          Kod strony nie uruchamia Google Analytics, Google Maps, Meta Pixel, Google Ads ani Google reCAPTCHA.
          Nie ma kategorii analitycznej ani marketingowej, bo nie ma takich narzędzi. Nie są one pokazywane w
          banerze jako przełączniki.
        </p>
        <p>
          Jedyny zapis tworzony przez kod strony powstaje w localStorage pod kluczem{" "}
          <span className="text-navy">{CONSENT_STORAGE_KEY}</span>, i tylko po kliknięciu „Akceptuj wszystkie”,
          „Odrzuć opcjonalne” albo „Zapisz ustawienia”. Samo wyświetlenie banera nie tworzy tego zapisu i nie
          jest zgodą.
        </p>

        <h2>Zestawienie</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">Zapisy tworzone przez stronę</caption>
            <thead>
              <tr className="border-b border-line text-[0.72rem] uppercase tracking-[0.12em] text-navy">
                <th scope="col" className="py-3 pr-4 font-medium">Nazwa</th>
                <th scope="col" className="py-3 pr-4 font-medium">Rodzaj</th>
                <th scope="col" className="py-3 pr-4 font-medium">Cel</th>
                <th scope="col" className="py-3 font-medium">Okres</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line align-top">
                <th scope="row" className="py-3 pr-4 font-medium text-navy">{CONSENT_STORAGE_KEY}</th>
                <td className="py-3 pr-4">localStorage, niezbędny</td>
                <td className="py-3 pr-4">
                  Zapamiętanie decyzji. Wersja mechanizmu: {CONSENT_VERSION}. Wpis zawiera rodzaj wyboru i czas
                  zapisania. Nie zawiera danych sprawy.
                </td>
                <td className="py-3">12 miesięcy</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Dostawca tego zapisu to przeglądarka użytkownika. Kod strony nie wysyła treści decyzji na serwer.
        </p>
        <p>
          Dostawca hostingu: {hosting ? hosting : <MissingData detail="dostawca hostingu" />}. Nie sprawdzono, czy
          ten hosting ustawia własne cookies techniczne. Jeżeli takie cookies istnieją, trzeba je tu dopisać.
        </p>

        <h2>Trzy możliwości w banerze</h2>
        <ul>
          <li>
            <strong className="font-medium text-navy">Akceptuj wszystkie</strong> zapisuje zgodę na kategorie,
            które w danej wersji mechanizmu istnieją. Obecnie nie ma kategorii opcjonalnych, więc decyzja
            obejmuje wyłącznie zapis niezbędny.
          </li>
          <li>
            <strong className="font-medium text-navy">Odrzuć opcjonalne</strong> zapisuje odmowę kategorii
            opcjonalnych. Zapis niezbędny pozostaje, bo bez niego strona nie mogłaby pamiętać odmowy.
          </li>
          <li>
            <strong className="font-medium text-navy">Ustawienia</strong> pokazuje kategorię niezbędną, której
            nie można wyłączyć z poziomu strony, oraz kategorie opcjonalne, jeżeli zostały dodane. Zapis następuje
            po „Zapisz ustawienia”.
          </li>
        </ul>

        <h2>Zmiana i wycofanie decyzji</h2>
        <p>
          Link „Ustawienia cookies” w stopce otwiera panel ponownie. Można wtedy zapisać inną decyzję. Wycofanie
          dotyczy kategorii opcjonalnych. Przy obecnej wersji strony nie ma skryptów opcjonalnych, więc obie
          decyzje mają ten sam skutek techniczny: żaden taki skrypt się nie uruchamia.
        </p>
        <p>
          Zapis można też usunąć w ustawieniach przeglądarki, czyszcząc dane witryny albo localStorage. Po
          usunięciu baner pojawi się przy kolejnej wizycie.
        </p>

        <h2>Przyszłe kategorie</h2>
        {optionalCategories.length === 0 ? (
          <p>
            Lista kategorii opcjonalnych jest pusta. Jeżeli kancelaria doda narzędzie analityczne, reklamowe albo
            inną technologię wymagającą zgody, kategoria ma dostać osobny przełącznik, a numer wersji mechanizmu
            ma zostać zwiększony. Dzięki temu wcześniejsze „Akceptuj wszystkie” nie będzie traktowane jako zgoda
            na nową technologię. Skrypt opcjonalny może wystartować dopiero po zgodzie na jego kategorię.
          </p>
        ) : (
          <ul>
            {optionalCategories.map((category) => (
              <li key={category.id}>
                {category.label}: {category.description}
              </li>
            ))}
          </ul>
        )}

        <h2>Ustawienia przeglądarki</h2>
        <p>
          Przeglądarka pozwala blokować cookies i czyścić localStorage. Zablokowanie zapisu niezbędnego sprawi,
          że informacja o cookies będzie pokazywana przy kolejnych odwiedzinach. Instrukcje producentów
          przeglądarek różnią się między sobą i nie są tu odtwarzane.
        </p>

        <h2>Kontakt</h2>
        <p>
          Pytania o ten mechanizm można kierować na dane wskazane w{" "}
          <Link href={routes.privacy}>polityce prywatności</Link>. Administrator:{" "}
          {filled(administrator.name) ?? <MissingData detail="administrator" />}.
        </p>
      </div>
    </article>
  );
}
