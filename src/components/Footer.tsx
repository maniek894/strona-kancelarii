import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { Logo } from "@/components/Logo";
import { MissingData } from "@/components/MissingData";
import { legalNav, mainNav } from "@/config/navigation";
import { getEmail, getPhone, routes, site } from "@/config/site";

export function Footer() {
  const phone = getPhone();
  const email = getEmail();

  return (
    <footer className="relative z-40 bg-navy text-ivory">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href={routes.home} aria-label={`${site.name} — strona główna`}>
            <Logo variant="light" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/80">
            Pomoc prawna w sprawach z zakresu prawa administracyjnego, prawa pracy, prawa medycznego i prawa
            cywilnego. Konsultacje stacjonarne i zdalne.
          </p>
        </div>

        <nav aria-label="Stopka" className="lg:col-span-3">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">Nawigacja</p>
          <ul className="mt-4 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ivory/80">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold">Kontakt</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            <li>
              <span className="block text-ivory/60">Telefon</span>
              {phone ? (
                <a href={phone.href} className="hover:text-ivory/80">
                  {phone.display}
                </a>
              ) : (
                <MissingData tone="dark" detail="numer telefonu" />
              )}
            </li>
            <li>
              <span className="block text-ivory/60">E-mail</span>
              {email ? (
                <a href={email.href} className="break-all hover:text-ivory/80">
                  {email.display}
                </a>
              ) : (
                <MissingData tone="dark" detail="adres e-mail" />
              )}
            </li>
          </ul>
          <ul className="mt-6 space-y-2 text-sm">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline decoration-ivory/30 underline-offset-4 hover:decoration-gold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-5 text-xs leading-relaxed text-ivory/70 md:px-8">
          <p>
            © {site.copyrightYear} {site.name}. Wszelkie prawa zastrzeżone.
          </p>
          <p>
            Treści na stronie mają charakter ogólny i nie stanowią porady prawnej w indywidualnej sprawie.
          </p>
        </div>
      </div>
    </footer>
  );
}
