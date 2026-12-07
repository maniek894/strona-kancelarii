import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationActions } from "@/components/ConsultationActions";
import { JsonLd } from "@/components/JsonLd";
import { MissingData } from "@/components/MissingData";
import { getEmail, getPhone, routes } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Kontakt z kancelarią",
  description:
    "Telefon i e-mail Kancelarii Radcy Prawnego Oliwia Specjalska. Konsultację stacjonarną lub zdalną można umówić telefonicznie albo wiadomością e-mail.",
  path: routes.contact,
});

export default function ContactPage() {
  const phone = getPhone();
  const email = getEmail();

  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Strona główna", path: routes.home },
          { name: "Kontakt", path: routes.contact },
        ])}
      />
      <header className="mx-auto w-full max-w-6xl px-5 pt-14 md:px-8 md:pt-20">
        <Breadcrumbs items={[{ label: "Strona główna", href: routes.home }, { label: "Kontakt" }]} />
        <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Kontakt</p>
        <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-medium text-navy">
          Umów konsultację.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Konsultacja może odbyć się stacjonarnie albo zdalnie. Na tej stronie nie ma formularza, mapy ani adresu.
          Wiadomość można przekazać telefonicznie lub e-mailem.
        </p>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="space-y-10 lg:col-span-7">
          <div id="telefon" className="border-t border-line pt-6">
            <h2 className="text-[0.72rem] uppercase tracking-[0.16em] text-ink">Telefon</h2>
            <p className="mt-3 font-serif text-4xl text-navy md:text-5xl">
              {phone ? (
                <a href={phone.href} className="hover:underline">
                  {phone.display}
                </a>
              ) : (
                <MissingData detail="numer telefonu" />
              )}
            </p>
          </div>
          <div id="email" className="border-t border-line pt-6">
            <h2 className="text-[0.72rem] uppercase tracking-[0.16em] text-ink">E-mail</h2>
            <p className="mt-3 font-serif text-4xl break-all text-navy md:text-5xl">
              {email ? (
                <a href={email.href} className="hover:underline">
                  {email.display}
                </a>
              ) : (
                <MissingData detail="adres e-mail" />
              )}
            </p>
          </div>
          <ConsultationActions />
          <p className="max-w-xl text-sm leading-relaxed">
            „Zadzwoń” otwiera połączenie z numerem kancelarii. „Napisz wiadomość” otwiera wiadomość e-mail.
          </p>
        </div>

        <aside className="h-fit border border-line bg-ivory-deep p-7 lg:col-span-4 lg:col-start-9">
          <h2 className="font-serif text-3xl text-navy">Forma spotkania</h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed">
            <li className="border-l border-gold pl-4">
              Konsultacja stacjonarna. Miejsce nie jest publikowane na stronie.
            </li>
            <li className="border-l border-gold pl-4">
              Konsultacja zdalna. Sposób połączenia jest ustalany indywidualnie.
            </li>
          </ul>
          <p className="mt-6 text-sm leading-relaxed">
            Godziny przyjęć nie zostały podane do publikacji. Termin konsultacji jest ustalany przy kontakcie.
          </p>
        </aside>
      </div>
    </article>
  );
}
