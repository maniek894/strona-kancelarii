"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col px-5 py-24 md:px-8 md:py-32">
      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">Błąd</p>
      <h1 className="mt-4 font-serif text-5xl text-navy">Nie udało się wczytać strony.</h1>
      <p className="mt-6 max-w-xl leading-relaxed">
        Odświeżenie zwykle rozwiązuje chwilowy problem. Jeżeli komunikat wraca, spróbuj ponownie później.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex min-h-12 w-fit items-center justify-center bg-navy px-6 text-[0.75rem] uppercase tracking-[0.16em] text-ivory"
      >
        Spróbuj ponownie
      </button>
    </section>
  );
}
