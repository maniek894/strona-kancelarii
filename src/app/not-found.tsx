import Link from "next/link";
import { routes } from "@/config/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col px-5 py-24 md:px-8 md:py-32">
      <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink">404</p>
      <h1 className="mt-4 font-serif text-5xl text-navy md:text-6xl">Nie znaleziono strony.</h1>
      <p className="mt-6 max-w-xl leading-relaxed">
        Ten adres nie prowadzi do podstrony kancelarii. Można wrócić na początek albo przejść do kontaktu.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href={routes.home}
          className="inline-flex min-h-12 items-center justify-center bg-navy px-6 text-[0.75rem] uppercase tracking-[0.16em] text-ivory"
        >
          Strona główna
        </Link>
        <Link
          href={routes.contact}
          className="inline-flex min-h-12 items-center justify-center border border-navy px-6 text-[0.75rem] uppercase tracking-[0.16em] text-navy"
        >
          Kontakt
        </Link>
      </div>
    </section>
  );
}
