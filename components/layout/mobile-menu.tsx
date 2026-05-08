"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  activePath: string;
};

export function MobileMenu({ open, onClose, links, activePath }: MobileMenuProps) {
  function isActive(href: string) {
    if (href === "/") return activePath === "/";
    return activePath.startsWith(href);
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            aria-label="Close menu overlay"
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col border-l border-forestGreen/10 bg-white p-6 shadow-2xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <p className="text-lg font-black text-forestGreen">Menu</p>
              <button
                onClick={onClose}
                className="rounded-full border border-forestGreen/20 px-3 py-1 text-sm font-semibold text-forestGreen"
              >
                Close
              </button>
            </div>
            <nav className="grid gap-2">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive(link.href)
                        ? "bg-forestGreen/10 text-forestGreen"
                        : "text-forestGreen hover:bg-forestGreen/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
