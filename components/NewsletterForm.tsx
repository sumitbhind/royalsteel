"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const email = new FormData(form).get("email");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      <input
        name="email"
        type="email"
        required
        placeholder="Your Email Address"
        className="w-full rounded-full border-none bg-white px-5 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-red"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-brand-red px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-red-dark disabled:opacity-60"
      >
        {status === "sending" ? "..." : "Subscribe"}
      </button>
      {status === "sent" && <p className="text-xs text-green-400">Subscribed!</p>}
      {status === "error" && <p className="text-xs text-brand-red">Something went wrong.</p>}
    </form>
  );
}
