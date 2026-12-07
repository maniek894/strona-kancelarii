/**
 * Zgody na zapis w urządzeniu użytkownika.
 *
 * Strona nie korzysta z Google Analytics, Google Maps, Meta Pixel, Google Ads
 * ani reCAPTCHA. Jedyny zapis tworzony przez stronę to decyzja o cookies
 * w localStorage. Nie jest to zgoda domniemana: zapis powstaje dopiero po
 * wyborze jednego z przycisków.
 *
 * Po dodaniu technologii opcjonalnej:
 * 1. Dopisz kategorię do optionalCategories.
 * 2. Zwiększ CONSENT_VERSION, żeby wcześniejsza decyzja nie obejmowała nowej kategorii.
 * 3. Uruchom skrypt tylko wtedy, gdy hasCategory(record, id) zwraca true.
 */

export const CONSENT_STORAGE_KEY = "os-cookie-consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 365;

export type OptionalCategory = {
  id: string;
  label: string;
  description: string;
};

export const optionalCategories: readonly OptionalCategory[] = [];

export type ConsentChoice = "all" | "rejected-optional" | "custom";

export type ConsentRecord = {
  version: number;
  necessary: true;
  choice: ConsentChoice;
  optional: Record<string, boolean>;
  decidedAt: string;
};

export function hasCategory(record: ConsentRecord | null, categoryId: string) {
  if (!record || record.version !== CONSENT_VERSION) return false;
  return record.optional[categoryId] === true;
}

export function createConsent(
  choice: ConsentChoice,
  custom: Record<string, boolean> = {},
  now = new Date(),
): ConsentRecord {
  const optional: Record<string, boolean> = {};

  for (const category of optionalCategories) {
    if (choice === "all") optional[category.id] = true;
    else if (choice === "rejected-optional") optional[category.id] = false;
    else optional[category.id] = custom[category.id] === true;
  }

  return {
    version: CONSENT_VERSION,
    necessary: true,
    choice,
    optional,
    decidedAt: now.toISOString(),
  };
}

export function parseConsent(raw: string | null): ConsentRecord | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;

    const record = value as Partial<ConsentRecord>;
    if (record.version !== CONSENT_VERSION || record.necessary !== true) return null;
    if (record.choice !== "all" && record.choice !== "rejected-optional" && record.choice !== "custom") {
      return null;
    }
    if (typeof record.decidedAt !== "string" || Number.isNaN(Date.parse(record.decidedAt))) return null;
    if (!record.optional || typeof record.optional !== "object") return null;

    return {
      version: CONSENT_VERSION,
      necessary: true,
      choice: record.choice,
      optional: record.optional,
      decidedAt: record.decidedAt,
    };
  } catch {
    return null;
  }
}

export function isConsentCurrent(record: ConsentRecord | null, now = Date.now()) {
  if (!record) return false;
  const decided = Date.parse(record.decidedAt);
  return now - decided < CONSENT_MAX_AGE_MS;
}
