import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { MissingData } from "@/components/MissingData";
import {
  administrator,
  dataProtection,
  filled,
  getEmail,
  getPhone,
  routes,
  site,
} from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Polityka prywatności",
  description:
    "Projekt polityki prywatności strony Kancelarii Radcy Prawnego Oliwia Specjalska. Zakres danych, prawa osób i informacje wymagające uzupełnienia przez kancelarię.",
  path: routes.privacy,
});

function Value({ value, detail }: { value: string; detail: string }) {
  const text = filled(value);
  if (!text) return <MissingData detail={detail} />;
  return <span>{text}</span>;
}

const contents = [
  ["administrator", "Administrator danych"],
  ["kontakt-odo", "Kontakt w sprawach ochrony danych"],
  ["iod", "Inspektor ochrony danych"],
  ["zakres", "Jakie dane dotyczą tej strony"],
  ["cele", "Cele i podstawy prawne"],
  ["okres", "Okres przechowywania"],
  ["odbiorcy", "Odbiorcy danych"],
  ["transfer", "Przekazywanie poza EOG"],
  ["prawa", "Prawa osób"],
  ["skarga", "Skarga do Prezesa UODO"],
  ["cookies", "Pliki cookies i localStorage"],
  ["automatyzacja", "Zautomatyzowane decyzje"],
  ["dobrowolnosc", "Dobrowolność podania danych"],
  ["zmiany", "Zmiany dokumentu"],
];

export default function PrivacyPage() {
  const publicPhone = getPhone();
  const publicEmail = getEmail();
  const adminPhone = getPhone(administrator.phone);
  const adminEmail = getEmail(administrator.email);

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pt-14 pb-20 md:px-8 md:pt-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "Polityka prywatności", path: routes.privacy },
        ])}
      />
      <Breadcrumbs
        items={[{ label: "Strona główna", href: routes.home }, { label: "Polityka prywatności" }]}
      />
      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Dokument</p>
      <h1 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] font-medium text-navy">
        Polityka prywatności
      </h1>
      <p className="mt-6 text-lg leading-relaxed">
        To projekt dokumentu dla strony {site.name}. Został przygotowany do weryfikacji przez kancelarię i nie
        zastępuje własnej oceny prawnej. Miejsca bez danych oznaczono jako [DO UZUPEŁNIENIA].
      </p>
      <p className="mt-4 border border-line bg-ivory-deep p-4 text-sm leading-relaxed">
        Strona nie ma formularza kontaktowego. Nie opisano więc przetwarzania danych wpisywanych w formularz.
        Uwzględniono kontakt telefoniczny, korespondencję e-mail, logi serwera oraz zapis decyzji o cookies w
        przeglądarce.
      </p>

      <nav aria-label="Spis treści" className="mt-8">
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          {contents.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="text-navy underline decoration-navy/30 underline-offset-4">
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="legal mt-4">
        <h2 id="administrator">Administrator danych</h2>
        <p>
          Administratorem danych osobowych jest podmiot odpowiedzialny za ich przetwarzanie. Dane rejestrowe nie
          zostały wpisane w konfiguracji strony.
        </p>
        <ul>
          <li>
            Nazwa albo imię i nazwisko: <Value value={administrator.name} detail="administrator" />
          </li>
          <li>
            Forma działalności: <Value value={administrator.legalForm} detail="forma działalności" />
          </li>
          <li>
            Adres do korespondencji:{" "}
            <Value value={administrator.correspondenceAddress} detail="adres do korespondencji" />
          </li>
          <li>
            NIP: <Value value={administrator.nip} detail="NIP" />
          </li>
          <li>
            REGON: <Value value={administrator.regon} detail="REGON" />
          </li>
        </ul>
        <p>
          Na stronie publicznej nie publikuje się adresu zamieszkania. Adres do korespondencji w sprawach ochrony
          danych powinien być adresem, który kancelaria świadomie chce ujawnić.
        </p>

        <h2 id="kontakt-odo">Kontakt w sprawach ochrony danych</h2>
        <p>W sprawach dotyczących danych osobowych można skontaktować się z administratorem:</p>
        <ul>
          <li>
            E-mail administratora:{" "}
            {adminEmail ? <a href={adminEmail.href}>{adminEmail.display}</a> : <MissingData detail="e-mail administratora" />}
          </li>
          <li>
            Telefon administratora:{" "}
            {adminPhone ? <a href={adminPhone.href}>{adminPhone.display}</a> : <MissingData detail="telefon administratora" />}
          </li>
        </ul>
        <p>
          Publiczny telefon strony:{" "}
          {publicPhone ? <a href={publicPhone.href}>{publicPhone.display}</a> : <MissingData detail="numer telefonu kancelarii" />}
          . Publiczny e-mail strony:{" "}
          {publicEmail ? <a href={publicEmail.href}>{publicEmail.display}</a> : <MissingData detail="e-mail kancelarii" />}
          . Te dane służą do umawiania konsultacji. Nie zastępują automatycznie danych administratora, jeżeli
          kancelaria wskaże inny kontakt do spraw ochrony danych.
        </p>

        <h2 id="iod">Inspektor ochrony danych</h2>
        {dataProtection.dpoAppointed === "tak" ? (
          <p>
            Administrator powołał inspektora ochrony danych. Kontakt:{" "}
            <Value value={dataProtection.dpoContact} detail="kontakt do inspektora" />.
          </p>
        ) : dataProtection.dpoAppointed === "nie" ? (
          <p>Administrator nie powołał inspektora ochrony danych.</p>
        ) : (
          <p>
            Informacja, czy powołano inspektora ochrony danych:{" "}
            <MissingData detail="czy powołano inspektora ochrony danych" />. Jeżeli inspektor został powołany,
            należy podać kontakt: <Value value={dataProtection.dpoContact} detail="kontakt do inspektora" />.
          </p>
        )}

        <h2 id="zakres">Jakie dane dotyczą tej strony</h2>
        <h3>Korespondencja telefoniczna i e-mail</h3>
        <p>
          Gdy osoba dzwoni albo pisze na adres kancelarii, przetwarzane mogą być dane, które sama przekaże:
          imię i nazwisko, numer telefonu, adres e-mail, treść sprawy oraz inne informacje zawarte w rozmowie
          albo wiadomości. Strona nie zbiera tych danych formularzem, bo formularza nie ma.
        </p>
        <h3>Logi serwera</h3>
        <p>
          Serwer utrzymujący stronę może zapisywać dane techniczne połączenia, takie jak adres IP, data i godzina,
          żądany adres oraz identyfikator przeglądarki. Dostawca hostingu:{" "}
          <Value value={dataProtection.hostingProvider} detail="dostawca hostingu" />. Zakres tych logów i czas ich
          przechowywania nie zostały w tej polityce potwierdzone.
        </p>
        <h3>Zapis decyzji o cookies</h3>
        <p>
          Po wybraniu jednej z opcji w informacji o cookies przeglądarka zapisuje w localStorage wpis{" "}
          <span className="text-navy">os-cookie-consent</span>. Zawiera on wersję mechanizmu, rodzaj decyzji i
          czas jej zapisania. Nie zawiera imienia, nazwiska ani treści sprawy. Zapis nie powstaje przez samo
          wyświetlenie informacji.
        </p>
        <h3>Czego strona nie używa</h3>
        <p>
          Kod strony nie włącza Google Analytics, Google Maps, Meta Pixel, Google Ads ani Google reCAPTCHA. Nie
          prowadzi kont użytkowników i nie publikuje opinii klientów.
        </p>

        <h2 id="cele">Cele i podstawy prawne</h2>
        <p>
          Podstawę prawną każdego celu wskazuje art. 6 ust. 1 RODO. Kancelaria musi samodzielnie przypisać
          podstawę do swojego sposobu działania. Poniżej opisano cele wynikające z działania tej strony. Podstawy
          pozostawiono do uzupełnienia. Nie przyjęto ich z góry.
        </p>
        <ul>
          <li>
            Odpowiedź na telefon lub e-mail i prowadzenie korespondencji w sprawie zgłoszenia. Podstawa:{" "}
            <Value value={dataProtection.legalBasisContact} detail="podstawa kontaktu" />.
          </li>
          <li>
            Zapewnienie bezpieczeństwa i działania serwera, w tym odczyt logów technicznych, jeżeli hosting je
            tworzy. Podstawa: <Value value={dataProtection.legalBasisLogs} detail="podstawa logów" />.
          </li>
          <li>
            Zapamiętanie decyzji dotyczącej cookies, żeby nie pytać przy każdej odsłonie i żeby nie uruchamiać
            technologii opcjonalnych bez zgody. Podstawa:{" "}
            <Value value={dataProtection.legalBasisConsentStorage} detail="podstawa zapisu decyzji" />.
          </li>
        </ul>
        <p>
          Jeżeli z kontaktu powstanie zlecenie pomocy prawnej, dalsze cele, podstawy, obowiązki tajemnicy
          zawodowej i okresy przechowywania akt określa kancelaria w dokumentacji sprawy. Ten tekst ich nie
          zastępuje: <MissingData detail="zasady przetwarzania w sprawie zleconej" />.
        </p>

        <h2 id="okres">Okres przechowywania</h2>
        <ul>
          <li>
            Korespondencja telefoniczna i e-mailowa przed zleceniem sprawy:{" "}
            <Value value={dataProtection.retentionCorrespondence} detail="okres przechowywania korespondencji" />.
          </li>
          <li>
            Logi serwera: <Value value={dataProtection.retentionLogs} detail="okres przechowywania logów" />.
          </li>
          <li>
            Zapis decyzji o cookies w przeglądarce: 12 miesięcy od zapisania. Po tym czasie informacja o cookies
            pojawia się ponownie. Użytkownik może też usunąć zapis w ustawieniach przeglądarki.
          </li>
          <li>
            Akta sprawy prowadzonej na zlecenie: <MissingData detail="okres przechowywania akt sprawy" />.
          </li>
        </ul>

        <h2 id="odbiorcy">Odbiorcy danych</h2>
        <p>
          Poniżej wskazano hosting i pocztę używane przy tej stronie. Innych odbiorców nie wpisano.
        </p>
        <ul>
          <li>
            Dostawca hostingu: <Value value={dataProtection.hostingProvider} detail="dostawca hostingu" />.
          </li>
          <li>
            Dostawca poczty: <Value value={dataProtection.emailProvider} detail="dostawca poczty" />.
          </li>
          <li>
            Inni odbiorcy: <Value value={dataProtection.recipients} detail="pozostali odbiorcy" />.
          </li>
        </ul>
        <p>Strona nie przekazuje danych do narzędzi analitycznych ani reklamowych, bo ich nie używa.</p>

        <h2 id="transfer">Przekazywanie poza EOG</h2>
        <p>
          Informacja o przekazywaniu danych poza Europejski Obszar Gospodarczy:{" "}
          <Value value={dataProtection.internationalTransfers} detail="transfer poza EOG" />.
        </p>

        <h2 id="prawa">Prawa osób</h2>
        <p>
          Osobie, której dane dotyczą, przysługują prawa przewidziane w RODO. Część z nich zależy od podstawy
          przetwarzania w konkretnej sprawie.
        </p>
        <ul>
          <li>prawo dostępu do danych (art. 15 RODO),</li>
          <li>prawo sprostowania danych (art. 16 RODO),</li>
          <li>prawo usunięcia danych (art. 17 RODO),</li>
          <li>prawo ograniczenia przetwarzania (art. 18 RODO),</li>
          <li>prawo przenoszenia danych, gdy przetwarzanie odbywa się na podstawie zgody albo umowy i w sposób zautomatyzowany (art. 20 RODO),</li>
          <li>prawo sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21 RODO),</li>
          <li>prawo wycofania zgody w dowolnym momencie, jeżeli podstawą jest zgoda; wycofanie nie wpływa na zgodność z prawem przetwarzania sprzed wycofania (art. 7 ust. 3 RODO).</li>
        </ul>
        <p>
          Żądanie można zgłosić na dane kontaktowe administratora. Odpowiedź powinna nastąpić w terminie
          wynikającym z art. 12 RODO, co do zasady w ciągu miesiąca.
        </p>

        <h2 id="skarga">Skarga do Prezesa UODO</h2>
        <p>
          Osobie, której dane dotyczą, przysługuje prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych
          Osobowych, ul. Stawki 2, 00-193 Warszawa,{" "}
          <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer">
            uodo.gov.pl
          </a>
          .
        </p>

        <h2 id="cookies">Pliki cookies i localStorage</h2>
        <p>
          Szczegóły zapisów w urządzeniu użytkownika opisuje{" "}
          <Link href={routes.cookies}>polityka cookies</Link>. Ustawienia decyzji można otworzyć ponownie ze
          stopki, w pozycji „Ustawienia cookies”.
        </p>

        <h2 id="automatyzacja">Zautomatyzowane decyzje</h2>
        <p>
          Ta strona nie podejmuje decyzji w sposób zautomatyzowany i nie tworzy profilu osoby odwiedzającej.
          Kancelaria nie wskazała innych procesów tego rodzaju:{" "}
          <MissingData detail="inne zautomatyzowane decyzje, jeżeli występują" />.
        </p>

        <h2 id="dobrowolnosc">Dobrowolność podania danych</h2>
        <p>
          Odwiedzenie strony nie wymaga podania imienia, telefonu ani adresu e-mail. Podanie tych danych jest
          potrzebne wtedy, gdy osoba chce, aby kancelaria mogła odebrać połączenie albo odpowiedzieć na wiadomość.
          Skutek niepodania danych przy kontakcie: kancelaria nie będzie mogła odpowiedzieć na wybranym kanale.
          Konsekwencje w sprawie już zleconej: <MissingData detail="skutek niepodania danych w sprawie zleconej" />.
        </p>

        <h2 id="zmiany">Zmiany dokumentu</h2>
        <p>
          Dokument obowiązuje od {dataProtection.policyEffectiveDate}. Po zmianie sposobu przetwarzania danych
          tekst należy zaktualizować. Miejsca oznaczone jako [DO UZUPEŁNIENIA] nadal nie są potwierdzonym opisem
          faktu.
        </p>
      </div>
    </article>
  );
}
