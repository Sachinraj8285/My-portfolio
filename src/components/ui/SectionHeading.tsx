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
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-xs text-cyan-400">{index}</span>
        <span
          className="h-px w-8 bg-gradient-to-r from-blue-500/70 to-violet-500/30"
          aria-hidden="true"
        />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
          {label}
        </span>
      </div>
      <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
