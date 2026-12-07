"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { optionalCategories } from "@/config/cookies";
import { routes } from "@/config/site";
import {
  getCookieUiServerSnapshot,
  getCookieUiSnapshot,
  saveCookieChoice,
  setCookieMode,
  subscribeCookieUi,
  toggleOptionalCategory,
} from "@/components/cookie-store";

export function CookieBanner() {
  const state = useSyncExternalStore(subscribeCookieUi, getCookieUiSnapshot, getCookieUiServerSnapshot);
  const visible = state.forced || !state.record;

  if (!visible) return null;

  return (
    <div className={`cookie-banner fixed inset-x-0 bottom-0 z-[60] p-4 md:p-6 ${state.forced ? "is-forced" : ""}`}>
      <section
        aria-label="Informacja o plikach cookies"
        className="mx-auto max-h-[min(70vh,32rem)] w-full max-w-4xl overflow-y-auto border border-line bg-ivory p-4 text-navy shadow-[0_16px_40px_rgba(16,28,44,0.12)] md:p-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl leading-none">Cookies</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              Strona nie używa narzędzi analitycznych ani marketingowych. Zapis decyzji powstaje dopiero po
              wyborze przycisku. Samo wyświetlenie tej informacji nie jest zgodą.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center bg-navy px-5 text-[0.72rem] uppercase tracking-[0.14em] text-ivory hover:bg-graphite"
              onClick={() => saveCookieChoice("all")}
            >
              Akceptuj wszystkie
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center border border-navy px-5 text-[0.72rem] uppercase tracking-[0.14em] hover:bg-navy hover:text-ivory"
              onClick={() => saveCookieChoice("rejected-optional")}
            >
              Odrzuć opcjonalne
            </button>
            {state.mode === "settings" ? (
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center border border-navy px-5 text-[0.72rem] uppercase tracking-[0.14em] hover:bg-navy hover:text-ivory"
                onClick={() => saveCookieChoice("custom")}
              >
                Zapisz ustawienia
              </button>
            ) : (
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center border border-navy px-5 text-[0.72rem] uppercase tracking-[0.14em] hover:bg-navy hover:text-ivory"
                onClick={() => setCookieMode("settings")}
              >
                Ustawienia
              </button>
            )}
          </div>
        </div>

        {state.mode === "settings" ? (
          <div className="mt-4 border-t border-line pt-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-medium text-navy">Niezbędne</p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink">
                  Zapis decyzji w localStorage przeglądarki. Jest potrzebny, aby pamiętać wybór i nie pokazywać
                  tej informacji przy każdej wizycie. Nie można go wyłączyć z poziomu strony.
                </p>
              </div>
              <p className="text-[0.72rem] uppercase tracking-[0.14em] text-navy">Zawsze aktywne</p>
            </div>

            {optionalCategories.length === 0 ? (
              <p className="mt-5 text-sm leading-relaxed text-ink">
                Nie ma obecnie kategorii analitycznych ani marketingowych. Gdy takie technologie zostaną dodane,
                pojawią się tu osobne przełączniki i nie uruchomią się przed zgodą.
              </p>
            ) : (
              <ul className="mt-5 space-y-4">
                {optionalCategories.map((category) => (
                  <li key={category.id} className="flex items-start justify-between gap-4">
                    <span>
                      <span className="block font-medium text-navy">{category.label}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink">{category.description}</span>
                    </span>
                    <label className="inline-flex min-h-11 items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={state.custom[category.id] === true}
                        onChange={(event) => toggleOptionalCategory(category.id, event.target.checked)}
                      />
                      {state.custom[category.id] ? "Włączone" : "Wyłączone"}
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}

        <p className="mt-3 text-sm">
          <Link href={routes.cookies} className="text-navy underline decoration-navy/40 underline-offset-4">
            Polityka cookies
          </Link>
        </p>
      </section>
    </div>
  );
}
