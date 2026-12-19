import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-5 pt-16">
      <div className="max-w-md text-center">
        <p className="text-gradient-futuristic font-mono text-sm font-semibold tracking-[0.2em]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100">
          Page not found.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-7 flex justify-center">
          <LinkButton href="/" variant="secondary">
            Return Home
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
