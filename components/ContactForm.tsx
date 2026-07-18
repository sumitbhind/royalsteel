"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

type ContactFormProps = {
  heading?: string;
  /** Adds a Subject field and lays Name/Phone out in two-column rows, matching the dedicated Contact page. */
  showSubject?: boolean;
};

function RecaptchaLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path d="M12 3a9 9 0 0 1 8.5 6" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M21 3v6h-6" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 21a9 9 0 0 1-8.5-6" stroke="#9AA0A6" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M3 21v-6h6" stroke="#6d7276ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ContactForm({
  heading = "How can we help your business?",
  showSubject = false,
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClasses =
    "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm focus:border-brand-red focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className={
        showSubject
          ? "space-y-4 rounded-xl border border-slate-300 bg-slate-200 p-6 md:p-8"
          : "space-y-4 rounded-xl bg-white p-6 shadow-md md:p-8"
      }
    >
      <h3 className={`text-xl font-bold ${showSubject ? "text-slate-900" : "text-brand-navy"}`}>{heading}</h3>

      {showSubject ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" type="text" required placeholder="Your Name" className={inputClasses} />
            <input name="email" type="email" required placeholder="Your Email Id" className={inputClasses} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="phone" type="tel" placeholder="Phone" className={inputClasses} />
            <input name="subject" type="text" placeholder="Subject" className={inputClasses} />
          </div>
        </>
      ) : (
        <>
          <input name="name" type="text" required placeholder="Your Name" className={inputClasses} />
          <input name="email" type="email" required placeholder="Your Email Address" className={inputClasses} />
          <input name="phone" type="tel" placeholder="Contact Number" className={inputClasses} />
        </>
      )}

      <textarea
        name="message"
        required
        rows={4}
        placeholder={showSubject ? "Your Message..." : "Describe your request"}
        className={`resize-none ${inputClasses}`}
      />

      {showSubject && (
        // Placeholder only — swap for a real Google reCAPTCHA widget once a
        // site key is available, this doesn't verify anything yet.
        <div className="flex items-center justify-between rounded-md border border-slate-300 bg-white px-4 py-3">
          <label className="flex items-center gap-3 text-sm text-slate-700">
            <input type="checkbox" className="h-5 w-5 rounded border-slate-400 accent-brand-red" />
            I&apos;m not a robot
          </label>
          <div className="flex flex-col items-center gap-1">
            <RecaptchaLogo />
            <span className="text-[10px] text-slate-400">reCAPTCHA</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={`w-full bg-brand-red px-7 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark hover:shadow-lg hover:shadow-brand-red/40 disabled:opacity-60 ${
          showSubject ? "rounded-md" : "rounded-full"
        }`}
      >
        {status === "sending" ? "Sending..." : "Submit"}
      </button>

      {status === "sent" && (
        <p className="text-sm font-medium text-green-600">
          Thanks! We&apos;ll get back to you shortly.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm font-medium text-brand-red">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
