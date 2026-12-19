import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#121214] px-5 pt-16">
      <div className="max-w-md rounded-3xl border-2 border-white bg-[#17171b] p-10 text-center shadow-[6px_6px_0_0_#6c72ff]">
        <p className="font-mono text-sm font-bold tracking-[0.2em] text-[#d5f66f]">
          404
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold uppercase tracking-tight text-white">
          Page not found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#b4b4bc]">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-7 flex justify-center">
          <LinkButton href="/" variant="primary">
            Return Home
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
