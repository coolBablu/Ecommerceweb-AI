"use client";

import { motion } from "framer-motion";

export function NewsletterSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-forestGreen/10 bg-gradient-to-br from-white via-emerald-50 to-yellow-50 p-8 shadow-lg shadow-emerald-100/60 sm:p-10">
      <div className="pointer-events-none absolute -top-10 right-0 size-44 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 left-0 size-44 rounded-full bg-yellow-200/60 blur-3xl" />
      <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-forestGreen/70">
            Join the nest
          </p>
          <h3 className="mt-2 text-2xl font-black text-forestGreen sm:text-3xl">
            Get early access to premium drops & festive deals
          </h3>
          <p className="mt-2 text-sm text-forestGreen/75">
            Weekly curation, parenting picks, and member-only launch discounts.
          </p>
        </div>
        <motion.form whileHover={{ y: -2 }} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="h-12 flex-1 rounded-full border border-forestGreen/20 bg-white px-5 text-sm outline-none ring-forestGreen focus:ring-2"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-forestGreen px-6 text-sm font-bold uppercase tracking-wide text-white transition hover:opacity-90"
          >
            Subscribe
          </button>
        </motion.form>
      </div>
    </section>
  );
}
