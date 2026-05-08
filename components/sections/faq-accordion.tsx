"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;
        return (
          <article key={item.question} className="rounded-2xl border border-forestGreen/10 bg-white p-4">
            <button
              onClick={() => setActiveIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-3 text-left"
            >
              <span className="font-semibold text-forestGreen">{item.question}</span>
              <span className="rounded-full border border-forestGreen/20 px-2 py-0.5 text-xs text-forestGreen">
                {isOpen ? "-" : "+"}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden text-sm leading-relaxed text-forestGreen/75"
                >
                  {item.answer}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
