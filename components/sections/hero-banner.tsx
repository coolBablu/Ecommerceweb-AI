"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { heroImages } from "@/lib/mock-data";

export function HeroBanner() {
  return (
    <section className="w-full px-0 py-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-[1320px] items-stretch gap-5 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-white to-[#f8f4e8] p-7 shadow-xl shadow-black/5 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-forestGreen/10 blur-3xl" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex rounded-full border border-forestGreen/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-forestGreen"
          >
            New Season Drop
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display mt-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Premium essentials designed for little explorers.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base"
          >
            Discover elevated toys, fashion, and learning collections curated with safety, design,
            and comfort in mind.
          </motion.p>

          <div className="mt-6 inline-flex items-center rounded-2xl border border-forestGreen/15 bg-white px-4 py-2">
            <p className="text-sm font-semibold text-foreground">
              Starting from <span className="text-xl font-black text-forestGreen">$29</span>
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/shop"
              className="inline-flex items-center rounded-full bg-forestGreen px-6 py-3 text-sm font-bold text-white shadow-lg shadow-forestGreen/30 transition hover:opacity-90"
            >
              Shop Collection
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link
              href="/offers"
              className="rounded-full border border-foreground/15 bg-white px-6 py-3 text-sm font-bold text-foreground transition hover:bg-foreground hover:text-white"
            >
              Explore Offers
            </Link>
          </motion.div>

          <div className="mt-9 grid max-w-lg grid-cols-3 gap-3 text-center">
            {[
              { label: "Happy Parents", value: "12K+" },
              { label: "Premium Products", value: "500+" },
              { label: "Avg Rating", value: "4.9" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-black/10 bg-white p-3">
                <p className="text-lg font-black text-foreground">{stat.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xl shadow-black/5">
          <div className="relative h-full min-h-[28rem]">
            <Image src={heroImages.main} alt="Kids playing with products" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute left-5 top-5 rounded-2xl border border-white/30 bg-white/15 p-3 text-white backdrop-blur"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-white/90">Trending This Week</p>
            <p className="mt-1 text-lg font-black">Back to School Picks</p>
            <p className="text-sm text-white/80">Save up to 35%</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-5 right-5 rounded-2xl border border-white/40 bg-white/20 px-4 py-3 shadow-xl backdrop-blur"
          >
            <p className="flex items-center text-xs font-bold uppercase tracking-widest text-white">
              <BadgeCheck className="mr-1 size-3.5" />
              Rated 4.9
            </p>
            <p className="text-sm font-semibold text-white/90">Loved by 12,000+ parents</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
