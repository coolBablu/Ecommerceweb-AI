"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/mock-data";

type TestimonialCardProps = {
  item: Testimonial;
  noShadow?: boolean;
  className?: string;
};

export function TestimonialCard({ item, noShadow = false, className = "" }: TestimonialCardProps) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className={`testimonial-card rounded-3xl border border-forestGreen/10 bg-white p-6 ${noShadow ? "" : "shadow-lg shadow-emerald-100/60"} ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="inline-flex items-center">
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star key={idx} className="size-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <Quote className="size-5 text-forestGreen/30" />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-forestGreen/80">
        &ldquo;{item.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3">
        <Image
          src={item.avatar}
          alt={item.name}
          width={44}
          height={44}
          className="rounded-full object-cover"
        />
        <div>
          <p className="font-bold text-forestGreen">{item.name}</p>
          <p className="text-xs text-forestGreen/65">{item.role}</p>
        </div>
      </div>
    </motion.article>
  );
}
