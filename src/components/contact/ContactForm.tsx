"use client";

import { type FormEvent, useState } from "react";
import { validateContact, type ContactErrors } from "@/lib/contact";

const CONFIRMATION = "Thanks — I'll get back to you shortly.";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = validateContact({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });

    if (!result.ok) {
      setSubmitted(false);
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    form.reset();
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
      <button
        type="submit"
        className="inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
      >
        Send message
      </button>
      {submitted ? (
        <p role="status" className="text-sm text-cyan-200">
          {CONFIRMATION}
        </p>
      ) : null}
    </form>
  );
}
