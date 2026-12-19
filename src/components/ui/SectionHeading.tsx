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
      <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 backdrop-blur-sm">
        <span className="font-mono text-[11px] font-medium text-cyan-400">
          {index}
        </span>
        <span className="h-3 w-px bg-white/15" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
          {label}
        </span>
      </div>
      <h2 className="font-display text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-slate-50 sm:text-4xl md:text-[2.65rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-pretty text-sm leading-relaxed text-slate-400 sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
