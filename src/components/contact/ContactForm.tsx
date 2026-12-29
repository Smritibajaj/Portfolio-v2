"use client";

import { type FormEvent, useState } from "react";
import { validateContact, type ContactErrors } from "@/lib/contact";

const CONFIRMATION = "Thanks — I'll get back to you shortly.";
const SEND_ERROR =
  "Something went wrong sending your message. Please try again or email simmybajaj1603@gmail.com directly.";
const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_API_URL ||
  "https://simmy-portfolio-contact.simmybajaj1603.workers.dev/contact";

type ContactResponse = {
  ok?: boolean;
  error?: string;
};

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const website = String(data.get("website") ?? "");
    const result = validateContact({ name, email, message });

    if (!result.ok) {
      setSubmitted(false);
      setSendError(null);
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSendError(null);
    setSubmitted(false);
    setSubmitting(true);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          source: "simmybajaj.dev",
        }),
      });

      let payload: ContactResponse = {};
      try {
        payload = (await response.json()) as ContactResponse;
      } catch {
        payload = {};
      }

      if (!response.ok || payload.ok === false) {
        setSendError(payload.error?.trim() || SEND_ERROR);
        return;
      }

      setSubmitted(true);
      form.reset();
    } catch {
      setSendError(SEND_ERROR);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-slate-300">
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300/70"
        />
        {errors.name ? (
          <p className="mt-2 text-sm text-rose-300">{errors.name}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300/70"
        />
        {errors.email ? (
          <p className="mt-2 text-sm text-rose-300">{errors.email}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-slate-300">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full resize-y rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan-300/70"
        />
        {errors.message ? (
          <p className="mt-2 text-sm text-rose-300">{errors.message}</p>
        ) : null}
      </div>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? "Sending…" : "Send message"}
      </button>
      {sendError ? (
        <p role="alert" className="text-sm text-rose-300">
          {sendError}
        </p>
      ) : null}
      {submitted ? (
        <p role="status" className="text-sm text-cyan-200">
          {CONFIRMATION}
        </p>
      ) : null}
    </form>
  );
}
