"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-white/10 bg-asphalt-light p-8 text-center">
        <h3 className="font-display text-xl font-semibold uppercase text-yellow">Message received</h3>
        <p className="mt-2 text-sm text-steel">We'll get back to you as soon as we can.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5 border border-white/10 bg-asphalt-light p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-steel">Name</label>
          <input required type="text" className="w-full border border-white/15 bg-asphalt px-4 py-2.5 text-sm text-chalk outline-none focus:border-yellow" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-steel">Phone</label>
          <input required type="tel" className="w-full border border-white/15 bg-asphalt px-4 py-2.5 text-sm text-chalk outline-none focus:border-yellow" />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-steel">What do you need?</label>
        <input type="text" placeholder="e.g. 4 new tires for a 2019 Civic" className="w-full border border-white/15 bg-asphalt px-4 py-2.5 text-sm text-chalk outline-none placeholder:text-steel-dark focus:border-yellow" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-steel">Message</label>
        <textarea required rows={5} className="w-full border border-white/15 bg-asphalt px-4 py-2.5 text-sm text-chalk outline-none focus:border-yellow" />
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 bg-yellow px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-asphalt transition-transform hover:-translate-y-0.5 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}
