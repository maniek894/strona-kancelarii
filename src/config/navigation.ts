import { routes } from "@/config/site";

export const mainNav = [
  { href: routes.about, label: "O kancelarii" },
  { href: routes.services, label: "Zakres usług" },
  { href: routes.journal, label: "Okiem Radcy Prawnego" },
  { href: routes.contact, label: "Kontakt" },
] as const;

export const legalNav = [
  { href: routes.privacy, label: "Polityka prywatności" },
  { href: routes.cookies, label: "Polityka cookies" },
] as const;
