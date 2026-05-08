"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Palette, X } from "lucide-react";

const themes = [
  { id: "forest-premium", label: "Forest Premium", swatch: ["#0B6623", "#A8CFA8", "#FFD66B"] },
  {
    id: "scandinavian-luxury",
    label: "Scandinavian Luxury",
    swatch: ["#556B2F", "#DCC7A1", "#E8B86D"],
  },
  { id: "modern-playful", label: "Modern Playful", swatch: ["#059669", "#7DD3FC", "#FB7185"] },
  { id: "soft-luxury", label: "Soft Luxury", swatch: ["#6C8EBF", "#FFD6C9", "#FFE8A3"] },
  {
    id: "premium-dark-kids",
    label: "Premium Dark Kids",
    swatch: ["#123524", "#6EE7B7", "#EADBC8"],
  },
  { id: "fun-colorful", label: "Fun & Colorful", swatch: ["#FF6B6B", "#4ECDC4", "#FFE66D"] },
  { id: "candy-pop", label: "Candy Pop", swatch: ["#FF4D8D", "#8B5CF6", "#FFD93D"] },
  { id: "sunny-day", label: "Sunny Day", swatch: ["#F59E0B", "#38BDF8", "#F97316"] },
  { id: "ocean-kids", label: "Ocean Kids", swatch: ["#0EA5E9", "#14B8A6", "#FACC15"] },
  {
    id: "strawberry-milk",
    label: "Strawberry Milk",
    swatch: ["#FB7185", "#FDA4AF", "#FDE68A"],
  },
  {
    id: "space-adventure",
    label: "Space Adventure",
    swatch: ["#6366F1", "#22D3EE", "#F472B6"],
  },
  {
    id: "toy-store-classic",
    label: "Toy Store Classic",
    swatch: ["#EF4444", "#3B82F6", "#FACC15"],
  },
  { id: "eco-kids", label: "Eco Kids", swatch: ["#16A34A", "#86EFAC", "#FCD34D"] },
  { id: "royal-purple", label: "Royal Purple", swatch: ["#5B21B6", "#C4B5FD", "#FBBF24"] },
  { id: "minty-fresh", label: "Minty Fresh", swatch: ["#10B981", "#A7F3D0", "#FDE68A"] },
] as const;

type ThemeId = (typeof themes)[number]["id"];

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === "undefined") return "forest-premium";
    return (localStorage.getItem("kiddynest-theme") as ThemeId | null) ?? "forest-premium";
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function handleThemeChange(nextTheme: ThemeId) {
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("kiddynest-theme", nextTheme);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-4 top-1/2 z-40 inline-flex -translate-y-1/2 items-center rounded-full bg-forestGreen px-3 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-2xl shadow-forestGreen/40"
      >
        <Palette className="mr-1.5 size-4" />
        Theme
      </button>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              aria-label="Close theme panel"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/25"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="fixed right-4 top-1/2 z-50 w-[290px] -translate-y-1/2 rounded-3xl border border-forestGreen/15 bg-white/95 p-4 shadow-2xl backdrop-blur"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-black text-foreground">Choose Theme</p>
                <button onClick={() => setOpen(false)} className="rounded-full p-1 text-muted hover:bg-black/5">
                  <X className="size-4" />
                </button>
              </div>
              <div className="space-y-2">
                {themes.map((item) => {
                  const active = item.id === theme;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleThemeChange(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left ${
                        active ? "border-forestGreen bg-forestGreen/5" : "border-black/10"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.label}</p>
                        <div className="mt-1 flex gap-1">
                          {item.swatch.map((color) => (
                            <span key={color} className="size-3 rounded-full border border-black/10" style={{ backgroundColor: color }} />
                          ))}
                        </div>
                      </div>
                      {active ? <Check className="size-4 text-forestGreen" /> : null}
                    </button>
                  );
                })}
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
