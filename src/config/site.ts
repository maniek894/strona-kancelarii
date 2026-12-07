/**
 * Jedno miejsce na dane kancelarii.
 *
 * Puste pola są pokazywane na stronie jako [DO UZUPEŁNIENIA].
 * Nie wpisuj adresu zamieszkania, jeżeli nie ma być publikowany.
 * Przed wdrożeniem ustaw też prawdziwy adres strony (poniżej albo NEXT_PUBLIC_SITE_URL).
 */

const configuredSiteUrl = "https://kancelariaspecjalska.pl";

export const site = {
  name: "Kancelaria Radcy Prawnego Oliwia Specjalska",
  shortName: "Oliwia Specjalska",
  lawyerName: "Oliwia Specjalska",
  role: "Radca prawny",
  description:
    "Kancelaria radcy prawnego Oliwii Specjalskiej. Pomoc w prawie administracyjnym, prawie pracy, prawie medycznym i prawie cywilnym. Konsultacje stacjonarne i zdalne.",
  phone: "+48 663 974 157",
  email: "specjalskaoliwia@gmail.com",
  /** Rok w stopce. Nie oznacza roku rozpoczęcia działalności. */
  copyrightYear: 2026,
} as const;

export const profile = {
  education: "",
  career: "",
  barRegistration: "",
} as const;

/** Dane administratora do polityki prywatności. Puste pola zostają oznaczone na stronie. */
export const administrator = {
  name: "Karol Kolczyński",
  legalForm: "",
  correspondenceAddress: "",
  nip: "",
  regon: "",
  email: "karolkolczynski2@gmail.com",
  phone: "+48 731 141 106",
} as const;

export const dataProtection: {
  /** "tak", "nie" albo pusty string, gdy brak decyzji. */
  dpoAppointed: "" | "tak" | "nie";
  dpoContact: string;
  hostingProvider: string;
  emailProvider: string;
  retentionCorrespondence: string;
  retentionLogs: string;
  legalBasisContact: string;
  legalBasisLogs: string;
  legalBasisConsentStorage: string;
  recipients: string;
  internationalTransfers: string;
  policyEffectiveDate: string;
} = {
  dpoAppointed: "nie",
  dpoContact: "",
  hostingProvider: "OVHcloud",
  emailProvider: "Google (Gmail)",
  retentionCorrespondence: "",
  retentionLogs: "",
  legalBasisContact:
    "art. 6 ust. 1 lit. b RODO, gdy osoba prosi o konsultację przed ewentualnym zleceniem, oraz art. 6 ust. 1 lit. f RODO, gdy wiadomość nie dotyczy zlecenia, a odpowiedź wynika z prawnie uzasadnionego interesu administratora polegającego na prowadzeniu korespondencji",
  legalBasisLogs:
    "art. 6 ust. 1 lit. f RODO, prawnie uzasadniony interes administratora polegający na bezpieczeństwie i działaniu strony",
  legalBasisConsentStorage:
    "art. 6 ust. 1 lit. f RODO, prawnie uzasadniony interes administratora polegający na zapamiętaniu wyboru, żeby nie pytać przy każdej odsłonie i nie uruchamiać narzędzi opcjonalnych bez zgody",
  recipients: "",
  internationalTransfers:
    "korespondencja przez Gmail (Google) może być przetwarzana poza Europejskim Obszarem Gospodarczym. Zabezpieczenia tego przekazania nie zostały sprawdzone w umowach z Google. Przekazania po stronie hostingu OVHcloud również nie sprawdzono",
  policyEffectiveDate: "3 grudnia 2026",
};

function hostingUrl() {
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ?? "";
  const deployment = process.env.VERCEL_URL?.trim() ?? "";
  const host = (production || deployment).replace(/^https?:\/\//, "");
  return host ? `https://${host}` : "";
}

function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
  const raw = (fromEnv || configuredSiteUrl || hostingUrl()).trim().replace(/\/$/, "");

  if (!raw) {
    return { url: "http://localhost:3000", configured: false };
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(
      "Adres strony jest nieprawidłowy. Wpisz pełny adres w configuredSiteUrl albo w NEXT_PUBLIC_SITE_URL.",
    );
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Adres strony musi zaczynać się od https:// albo http://.");
  }

  const path = parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/$/, "");
  return { url: `${parsed.origin}${path}`, configured: true };
}

const resolved = resolveSiteUrl();

export const siteUrl = resolved.url;
export const siteUrlConfigured = resolved.configured;

export const routes = {
  home: "/",
  about: "/o-kancelarii",
  services: "/zakres-uslug",
  journal: "/okiem-radcy-prawnego",
  contact: "/kontakt",
  privacy: "/polityka-prywatnosci",
  cookies: "/polityka-cookies",
} as const;

export function isValidPhone(value: string) {
  const compact = value.replace(/[\s()-]/g, "");
  return /^\+[1-9]\d{7,14}$/.test(compact);
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function assertOptional(value: string, label: string, valid: (value: string) => boolean) {
  if (!value.trim()) return;
  if (!valid(value.trim())) {
    throw new Error(`${label} w src/config/site.ts ma nieprawidłowy format albo zostaw to pole puste.`);
  }
}

assertOptional(site.phone, "Numer telefonu", isValidPhone);
assertOptional(site.email, "Adres e-mail", isValidEmail);
assertOptional(administrator.email, "E-mail administratora", isValidEmail);
assertOptional(administrator.phone, "Telefon administratora", isValidPhone);
assertOptional(dataProtection.dpoContact, "Kontakt do inspektora ochrony danych", isValidEmail);

export function getPhone(value: string = site.phone) {
  const raw = value.trim();
  if (!raw || !isValidPhone(raw)) return null;
  const compact = raw.replace(/[\s()-]/g, "");
  return { display: raw, href: `tel:${compact}` };
}

export function getEmail(value: string = site.email) {
  const raw = value.trim();
  if (!raw || !isValidEmail(raw)) return null;
  return { display: raw, href: `mailto:${raw}` };
}

export function filled(value: string) {
  const raw = value.trim();
  return raw.length > 0 ? raw : null;
}
