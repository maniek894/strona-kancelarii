import { cn } from "@/lib/cn";

type MissingDataProps = {
  tone?: "light" | "dark";
  detail?: string;
};

export function MissingData({ tone = "light", detail }: MissingDataProps) {
  const label = detail ? `DO UZUPEŁNIENIA: ${detail}` : "DO UZUPEŁNIENIA";

  return (
    <span
      className={cn(
        "mx-0.5 inline-flex items-center border border-dashed px-1.5 py-0.5 align-baseline text-[0.72rem] font-medium uppercase leading-tight tracking-[0.08em]",
        tone === "light" ? "border-navy/40 text-navy" : "border-gold text-ivory",
      )}
    >
      [{label}]
    </span>
  );
}
