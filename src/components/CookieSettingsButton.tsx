"use client";

import { openCookieSettings } from "@/components/cookie-store";
import { cn } from "@/lib/cn";

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={cn("underline decoration-gold/80 underline-offset-4 hover:text-ivory", className)}
      onClick={openCookieSettings}
    >
      Ustawienia cookies
    </button>
  );
}
