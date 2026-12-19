import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface ProjectPreviewProps {
  title: string;
  image?: string;
  imageAlt?: string;
  slug: string;
}

export function ProjectPreview({
  title,
  image,
  imageAlt,
  slug,
}: ProjectPreviewProps) {
  if (image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0a0c12]">
        <Image
          src={image}
          alt={imageAlt ?? `${title} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-white/[0.06] bg-[#0a0c14] p-6 text-center"
      aria-label={`${title} screenshot placeholder`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.16),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-60" />

      <div className="relative z-10 flex flex-col items-center rounded-xl border border-dashed border-white/[0.14] bg-[#0d0f17]/80 px-5 py-4 backdrop-blur-sm transition-transform duration-300 group-hover:scale-[1.03] group-hover:border-blue-400/35">
        <ImageIcon className="mb-2 h-5 w-5 text-cyan-400/80" />
        <p className="font-mono text-[11px] font-medium text-slate-200">
          Add Project Screenshot
        </p>
        <p className="mt-1 font-mono text-[10px] text-slate-500">
          /public/images/projects/{slug}.png
        </p>
      </div>
    </div>
  );
}
