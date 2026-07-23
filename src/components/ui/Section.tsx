import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export function Section({
  id,
  className,
  children,
  wide = false,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 px-6 py-28 md:py-36", className)}>
      <div className={cn("mx-auto w-full", wide ? "max-w-7xl" : "max-w-6xl")}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  num,
  tag,
  title,
  description,
  center = false,
}: {
  num: string;
  tag: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={cn("mb-14 md:mb-20", center && "text-center")}>
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-500">
        <span className="text-gradient font-semibold">{num}</span>
        <span className="mx-2 text-zinc-700">//</span>
        {tag}
      </p>
      <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 max-w-2xl leading-relaxed text-zinc-400", center && "mx-auto")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
