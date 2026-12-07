"use client";

import {
  CONSENT_STORAGE_KEY,
  type ConsentRecord,
  createConsent,
  isConsentCurrent,
  parseConsent,
} from "@/config/cookies";

export type BannerMode = "notice" | "settings";

export type CookieUiState = {
  record: ConsentRecord | null;
  forced: boolean;
  mode: BannerMode;
  custom: Record<string, boolean>;
};

const serverState: CookieUiState = {
  record: null,
  forced: false,
  mode: "notice",
  custom: {},
};

let clientState: CookieUiState | null = null;
const listeners = new Set<() => void>();

function readConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const record = parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
    return isConsentCurrent(record) ? record : null;
  } catch {
    return null;
  }
}

function ensureState() {
  if (!clientState) {
    const record = readConsent();
    clientState = {
      record,
      forced: false,
      mode: "notice",
      custom: { ...(record?.optional ?? {}) },
    };
  }
  return clientState;
}

function setState(next: CookieUiState) {
  clientState = next;
  listeners.forEach((listener) => listener());
}

export function subscribeCookieUi(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getCookieUiSnapshot() {
  return ensureState();
}

export function getCookieUiServerSnapshot() {
  return serverState;
}

export function openCookieSettings() {
  const record = readConsent();
  setState({
    record,
    forced: true,
    mode: "settings",
    custom: { ...(record?.optional ?? {}) },
  });
}

export function setCookieMode(mode: BannerMode) {
  const current = ensureState();
  setState({ ...current, mode, forced: true });
}

export function toggleOptionalCategory(id: string, enabled: boolean) {
  const current = ensureState();
  setState({ ...current, custom: { ...current.custom, [id]: enabled } });
}

export function saveCookieChoice(choice: "all" | "rejected-optional" | "custom") {
  const current = ensureState();
  const record = createConsent(choice, current.custom);
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  document.documentElement.dataset.consent = "set";
  setState({
    record,
    forced: false,
    mode: "notice",
    custom: { ...record.optional },
  });
}
