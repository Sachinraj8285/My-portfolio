import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#18181c] px-3.5 py-1">
        <span className="h-2 w-2 rounded-full bg-[#d5f66f]" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold text-[#d5f66f]">
          {index}
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          {label}
        </span>
      </div>
      <h2 className="font-display text-balance text-3xl font-bold uppercase leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-pretty text-sm leading-relaxed text-[#b4b4bc] sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
