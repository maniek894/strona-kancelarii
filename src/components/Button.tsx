import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  solid: "bg-navy text-ivory hover:bg-graphite",
  outline: "border border-navy text-navy hover:bg-navy hover:text-ivory",
  light: "border border-ivory/80 text-ivory hover:bg-ivory hover:text-navy",
} as const;

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({ href, children, variant = "solid", className }: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center px-6 text-center text-[0.75rem] font-medium uppercase tracking-[0.16em] transition-colors duration-200",
    variants[variant],
    className,
  );

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
