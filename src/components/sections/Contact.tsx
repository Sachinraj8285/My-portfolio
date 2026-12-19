"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Phone, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: data.error ?? "Please check your inputs and try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: data.message ?? "Message received. I will get back to you soon.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitState({
        status: "error",
        message: "Something went wrong. Please email me directly instead.",
      });
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(ellipse_55%_65%_at_50%_100%,rgba(59,130,246,0.16),rgba(139,92,246,0.12)_45%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                index="06"
                label="Contact"
                title="Let's build something great together."
                description="Open to Fullstack & Frontend Developer opportunities, freelance projects, and product collaborations."
              />

              <div className="mt-8 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-black/25 p-3.5 pl-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-sm font-medium text-slate-100 transition-colors hover:text-cyan-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>
                </div>

                <a
                  href={profile.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-black/25 p-4 transition-colors hover:border-blue-400/35"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-cyan-300">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      {profile.phone}
                    </p>
                  </div>
                </a>

                <div className="flex flex-wrap gap-2 pt-2">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.name} (opens in a new tab)`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                    >
                      <SocialIcon icon={social.icon} className="h-3.5 w-3.5" />
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/[0.08] bg-black/30 p-6 sm:p-7"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-11 w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-blue-400/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="h-11 w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-blue-400/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role or project..."
                    className="w-full resize-none rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-3 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-blue-400/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {submitState.status === "error" ? (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                  >
                    {submitState.message}
                  </p>
                ) : null}

                {submitState.status === "success" ? (
                  <p
                    role="status"
                    className="mt-4 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2.5 text-xs text-cyan-200"
                  >
                    {submitState.message}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    {profile.location} · {profile.timezone}
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitState.status === "submitting"}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitState.status === "submitting"
                        ? "Sending..."
                        : "Send Message"}
                    </span>
                  </Button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
