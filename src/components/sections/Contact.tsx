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
      className="bg-subtle-dots relative scroll-mt-20 overflow-hidden py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border-2 border-white bg-[#17171b] p-6 shadow-[8px_8px_0_0_#d5f66f] sm:p-10 lg:p-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                index="06"
                label="Contact"
                title="Let's build something awesome."
                description="Open to Fullstack & Frontend Developer roles, freelance projects, and product collaborations."
              />

              <div className="mt-8 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-white/20 bg-[#121214] p-3.5 pl-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#d5f66f]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-sm font-semibold text-white transition-colors hover:text-[#d5f66f]"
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
                        <Check className="h-3.5 w-3.5 text-[#d5f66f]" aria-hidden="true" />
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
                  className="flex items-center gap-3 rounded-2xl border-2 border-white/20 bg-[#121214] p-4 transition-colors hover:border-[#f78bc8]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f78bc8] text-[#121214]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f78bc8]">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-white">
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
                      className="inline-flex items-center gap-2 rounded-full border-2 border-white/20 bg-[#121214] px-4 py-2 text-xs font-bold text-white transition-all hover:border-[#d5f66f] hover:text-[#d5f66f]"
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
                className="rounded-2xl border-2 border-white/20 bg-[#121214] p-6 sm:p-7"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-300"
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
                      className="h-11 w-full rounded-xl border-2 border-white/15 bg-[#18181d] px-3.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#d5f66f] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-300"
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
                      className="h-11 w-full rounded-xl border-2 border-white/15 bg-[#18181d] px-3.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#d5f66f] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-300"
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
                    className="w-full resize-none rounded-xl border-2 border-white/15 bg-[#18181d] px-3.5 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#d5f66f] focus:outline-none"
                  />
                </div>

                {submitState.status === "error" ? (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border-2 border-red-400/50 bg-red-500/15 px-3.5 py-2.5 text-xs font-medium text-red-200"
                  >
                    {submitState.message}
                  </p>
                ) : null}

                {submitState.status === "success" ? (
                  <p
                    role="status"
                    className="mt-4 rounded-xl border-2 border-[#d5f66f] bg-[#d5f66f]/15 px-3.5 py-2.5 text-xs font-medium text-[#d5f66f]"
                  >
                    {submitState.message}
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-[11px] text-zinc-400">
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
