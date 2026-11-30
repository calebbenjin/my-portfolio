"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { TfiEmail } from "react-icons/tfi";

const email = "calebbenjin@gmail.com";
const fieldClass =
  "w-full rounded-lg border border-zinc-300 bg-background px-3 py-2 text-sm focus:outline-2 focus:outline-emerald-600 dark:border-zinc-700";
const genericError = "Your message couldn’t be sent. Try again or email me directly.";

type Status = "idle" | "sending" | "sent";

export default function EmailContact({ className }: { className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  const [sender, setSender] = useState<{ name: string; email: string } | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function resetFeedback() {
    if (status === "sent") setStatus("idle");
    if (error) setError("");
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      extra_notes: String(data.get("extra_notes") ?? ""), // honeypot
    };

    setError("");
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(typeof result?.error === "string" ? result.error : genericError);
      }
      form.reset();
      setSender({ name: payload.name, email: payload.email });
      setStatus("sent");
    } catch (failure) {
      setError(failure instanceof Error && failure.message ? failure.message : genericError);
      setStatus("idle");
    }
  }

  const busy = status === "sending";

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          resetFeedback();
          dialog.current?.showModal();
        }}
      >
        <TfiEmail size={14} aria-hidden="true" /> Email me
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="contact-dialog m-auto max-h-[85dvh] w-[min(92vw,30rem)] overflow-y-auto rounded-2xl border border-zinc-200 bg-background p-6 text-foreground shadow-2xl backdrop:bg-zinc-950/65 dark:border-zinc-800 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl font-semibold tracking-tight">
            {status === "sent" ? "Your note is on its way." : "What are you working on?"}
          </h2>
          <button
            type="button"
            aria-label="Close email form"
            onClick={() => dialog.current?.close()}
            className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-muted focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p role="status" className="sr-only">
          {status === "sent" ? "Your note is on its way." : ""}
        </p>
        {status === "sent" ? (
          <div className="contact-dialog-enter mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/50">
            <span className="mb-3 grid size-10 place-items-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
              <Check size={20} aria-hidden="true" />
            </span>
            <p id={descriptionId} className="text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">
              Thanks, {sender?.name}. I’ll reply to <strong className="break-all">{sender?.email}</strong>.
            </p>
            <button type="button" onClick={() => dialog.current?.close()} className="mt-4 rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
              Back to the portfolio
            </button>
          </div>
        ) : (
          <>
            <p id={descriptionId} className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Hiring for your team, building something, or just saying hello? Tell me what’s on your mind and I’ll get back to you.
            </p>
            <form onSubmit={sendMessage} onChange={resetFeedback} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm font-medium">
                  <span>Name</span>
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={fieldClass}
                    placeholder="Your name"
                    readOnly={busy}
                    required
                    maxLength={100}
                  />
                </label>
                <label className="block space-y-1.5 text-sm font-medium">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={fieldClass}
                    placeholder="you@example.com"
                    readOnly={busy}
                    required
                    maxLength={254}
                  />
                </label>
              </div>
              <label className="block space-y-1.5 text-sm font-medium">
                <span>Your note</span>
                <textarea
                  name="message"
                  className={fieldClass}
                  rows={5}
                  placeholder="Hey Caleb, I’m reaching out because…"
                  readOnly={busy}
                  required
                  maxLength={2000}
                  onChange={(event) => {
                    const el = event.currentTarget;
                    el.setCustomValidity(el.value && !el.value.trim() ? "Enter a message." : "");
                  }}
                />
              </label>
              {/* Honeypot: hidden from people, filled in by naive bots. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Leave this empty
                  <input name="extra_notes" type="text" tabIndex={-1} autoComplete="one-time-code" defaultValue="" />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-60 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  {busy ? "Sending…" : "Send message"}
                </button>
                <a
                  href={`mailto:${email}`}
                  className="break-all text-xs text-zinc-600 underline underline-offset-4 dark:text-zinc-400"
                >
                  {email}
                </a>
              </div>
              {error && (
                <p role="alert" className="text-sm text-red-700 dark:text-red-300">
                  {error}
                </p>
              )}
            </form>
          </>
        )}
      </dialog>
    </>
  );
}
