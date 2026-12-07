import Image from "next/image";
import { images } from "@/content/images";
import { cn } from "@/lib/cn";

type PortraitProps = {
  priority?: boolean;
  className?: string;
};

export function Portrait({ priority = false, className }: PortraitProps) {
  return (
    <figure className={cn("w-full max-w-[22rem]", className)}>
      <div className="relative">
        <div className="absolute top-3 left-3 h-full w-full border border-gold" aria-hidden="true" />
        <div className="relative bg-ivory p-1.5">
          <Image
            src={images.portrait.src}
            alt={images.portrait.alt}
            width={741}
            height={1024}
            priority={priority}
            sizes="(max-width: 640px) 88vw, 352px"
            className="h-auto w-full"
          />
        </div>
      </div>
      <figcaption className="mt-7">
        <span className="block h-px w-10 bg-gold" aria-hidden="true" />
        <span className="mt-4 block font-serif text-[1.85rem] leading-none text-navy">{images.portrait.name}</span>
        <span className="mt-2 block text-[0.72rem] uppercase tracking-[0.18em] text-ink">{images.portrait.role}</span>
      </figcaption>
    </figure>
  );
}
