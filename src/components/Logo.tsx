import { site } from "@/config/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

export function Logo({ variant = "dark", className }: LogoProps) {
  const ink = variant === "light" ? "text-ivory" : "text-navy";
  const muted = variant === "light" ? "text-ivory/75" : "text-ink";
  const frame = variant === "light" ? "border-gold/80" : "border-navy";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn("grid h-11 w-11 shrink-0 place-items-center border", frame)}
      >
        <span className={cn("font-serif text-[1.35rem] leading-none tracking-[0.04em]", ink)}>OS</span>
      </span>
      <span className="flex min-w-0 flex-col text-left leading-none">
        <span className={cn("text-[0.62rem] uppercase tracking-[0.16em] sm:tracking-[0.18em]", muted)}>
          Kancelaria Radcy Prawnego
        </span>
        <span className={cn("mt-1 font-serif text-[1.15rem] leading-tight sm:text-[1.28rem]", ink)}>
          {site.shortName}
        </span>
      </span>
    </span>
  );
}
