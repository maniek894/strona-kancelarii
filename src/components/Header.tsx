"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/config/navigation";
import { routes, site } from "@/config/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []).filter(
        (element) => !element.hasAttribute("disabled"),
      );

    focusable()[0]?.focus();
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (menuButton && menuButton.offsetParent !== null) {
        menuButton.focus();
      }
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          href={routes.home}
          className="min-w-0 rounded-none"
          aria-label={`${site.name} — strona główna`}
        >
          <Logo />
        </Link>

        <nav aria-label="Główne" className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-[0.72rem] uppercase tracking-[0.16em] text-navy",
                  active
                    ? "underline decoration-navy decoration-1 underline-offset-8"
                    : "hover:text-graphite",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={routes.contact}
            className="hidden min-h-11 items-center bg-navy px-5 text-[0.72rem] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-graphite lg:inline-flex"
          >
            Umów konsultację
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-navy text-[0.72rem] uppercase tracking-[0.14em] text-navy lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? "Zamknij" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-navy px-6 py-5 text-ivory lg:hidden"
        >
          <div className="flex items-center justify-between gap-4">
            <Logo variant="light" />
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-ivory/50 px-4 text-[0.72rem] uppercase tracking-[0.14em]"
              onClick={() => setOpenPath(null)}
            >
              Zamknij
            </button>
          </div>
          <nav aria-label="Mobilne" className="mt-12 flex flex-col">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="border-b border-ivory/15 py-5 font-serif text-4xl leading-none text-ivory"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href={routes.contact}
            className="mt-10 inline-flex min-h-12 items-center justify-center border border-ivory px-6 text-[0.75rem] uppercase tracking-[0.16em]"
          >
            Umów konsultację
          </Link>
        </div>
      ) : null}
    </header>
  );
}
