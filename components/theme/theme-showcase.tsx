"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles, Star } from "lucide-react";

type ThemePalette = {
  id: string;
  name: string;
  subtitle: string;
  recommended?: boolean;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    footer: string;
    badge: string;
  };
};

const themes: ThemePalette[] = [
  {
    id: "forest-premium",
    name: "Forest Premium",
    subtitle: "Warm trust + premium softness",
    recommended: true,
    colors: {
      primary: "#0B6623",
      secondary: "#A8CFA8",
      accent: "#FFD66B",
      background: "#FFF9F1",
      text: "#1F2937",
      footer: "#1A4025",
      badge: "#F5C84C",
    },
  },
  {
    id: "scandinavian-luxury",
    name: "Scandinavian Luxury",
    subtitle: "Muted elegance and calm clarity",
    colors: {
      primary: "#556B2F",
      secondary: "#DCC7A1",
      accent: "#E8B86D",
      background: "#FAFAF7",
      text: "#3A312A",
      footer: "#3F4734",
      badge: "#C8A15C",
    },
  },
  {
    id: "modern-playful",
    name: "Modern Playful",
    subtitle: "Fresh, lively, startup-forward energy",
    colors: {
      primary: "#059669",
      secondary: "#7DD3FC",
      accent: "#FB7185",
      background: "#FAF7F2",
      text: "#111827",
      footer: "#0E5E43",
      badge: "#FF8C7A",
    },
  },
  {
    id: "soft-luxury",
    name: "Soft Luxury",
    subtitle: "Editorial softness with premium depth",
    colors: {
      primary: "#6C8EBF",
      secondary: "#FFD6C9",
      accent: "#FFE8A3",
      background: "#FFFDF8",
      text: "#2C3E50",
      footer: "#4E6584",
      badge: "#F1CB66",
    },
  },
  {
    id: "premium-dark-kids",
    name: "Premium Dark Kids",
    subtitle: "Bold, modern and high-contrast premium",
    colors: {
      primary: "#123524",
      secondary: "#6EE7B7",
      accent: "#E8C89B",
      background: "#111827",
      text: "#F9FAFB",
      footer: "#0F172A",
      badge: "#68FFD0",
    },
  },
  {
    id: "fun-colorful",
    name: "Fun & Colorful",
    subtitle: "Bold youthful contrast with playful trust",
    colors: {
      primary: "#FF6B6B",
      secondary: "#4ECDC4",
      accent: "#FFE66D",
      background: "#FFF8E7",
      text: "#2D3436",
      footer: "#2D3436",
      badge: "#FFE66D",
    },
  },
  {
    id: "candy-pop",
    name: "Candy Pop",
    subtitle: "Fashion-forward candy inspired premium pop",
    colors: {
      primary: "#FF4D8D",
      secondary: "#8B5CF6",
      accent: "#FFD93D",
      background: "#FFF5FB",
      text: "#2B2D42",
      footer: "#2B2D42",
      badge: "#FFD93D",
    },
  },
  {
    id: "sunny-day",
    name: "Sunny Day",
    subtitle: "Warm bright day tones with friendly contrast",
    colors: {
      primary: "#F59E0B",
      secondary: "#38BDF8",
      accent: "#F97316",
      background: "#FFF7ED",
      text: "#1E293B",
      footer: "#1E293B",
      badge: "#FACC15",
    },
  },
  {
    id: "ocean-kids",
    name: "Ocean Kids",
    subtitle: "Cool modern aquatic palette for clean ecommerce",
    colors: {
      primary: "#0EA5E9",
      secondary: "#14B8A6",
      accent: "#FACC15",
      background: "#F0FDFF",
      text: "#0F172A",
      footer: "#0F172A",
      badge: "#FACC15",
    },
  },
  {
    id: "strawberry-milk",
    name: "Strawberry Milk",
    subtitle: "Soft editorial pink palette with premium calm",
    colors: {
      primary: "#FB7185",
      secondary: "#FDA4AF",
      accent: "#FDE68A",
      background: "#FFF1F2",
      text: "#374151",
      footer: "#374151",
      badge: "#FDE68A",
    },
  },
  {
    id: "space-adventure",
    name: "Space Adventure",
    subtitle: "Futuristic playful blend for modern kids brands",
    colors: {
      primary: "#6366F1",
      secondary: "#22D3EE",
      accent: "#F472B6",
      background: "#EEF2FF",
      text: "#111827",
      footer: "#1F2A44",
      badge: "#F472B6",
    },
  },
  {
    id: "toy-store-classic",
    name: "Toy Store Classic",
    subtitle: "Classic toy-store energy with cleaner premium polish",
    colors: {
      primary: "#EF4444",
      secondary: "#3B82F6",
      accent: "#FACC15",
      background: "#FEFCE8",
      text: "#1F2937",
      footer: "#1F2937",
      badge: "#FACC15",
    },
  },
  {
    id: "eco-kids",
    name: "Eco Kids",
    subtitle: "Natural, sustainable and trust-building green theme",
    colors: {
      primary: "#16A34A",
      secondary: "#86EFAC",
      accent: "#FCD34D",
      background: "#F7FEE7",
      text: "#14532D",
      footer: "#14532D",
      badge: "#FCD34D",
    },
  },
  {
    id: "royal-purple",
    name: "Royal Purple",
    subtitle: "Premium regal tone with standout luxury contrast",
    colors: {
      primary: "#5B21B6",
      secondary: "#C4B5FD",
      accent: "#FBBF24",
      background: "#F8F7FF",
      text: "#1E1B4B",
      footer: "#1E1B4B",
      badge: "#FBBF24",
    },
  },
  {
    id: "minty-fresh",
    name: "Minty Fresh",
    subtitle: "Soft mint premium with clean wellness aesthetic",
    colors: {
      primary: "#10B981",
      secondary: "#A7F3D0",
      accent: "#FDE68A",
      background: "#F0FDF4",
      text: "#064E3B",
      footer: "#064E3B",
      badge: "#FDE68A",
    },
  },
];

function ColorChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/40 bg-white/50 p-2 backdrop-blur">
      <div className="mb-2 h-8 rounded-lg" style={{ backgroundColor: value }} />
      <p className="text-[10px] font-bold uppercase tracking-wider text-black/60">{label}</p>
      <p className="truncate text-[10px] font-semibold text-black/70">{value}</p>
    </div>
  );
}

function ThemeMiniPreview({ theme }: { theme: ThemePalette }) {
  const gradient = `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary}, ${theme.colors.accent})`;
  const dark = theme.id === "premium-dark-kids";
  const cardBg = dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.72)";
  const stroke = dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.08)";

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-3 shadow-lg"
      style={{ backgroundColor: theme.colors.background, borderColor: stroke }}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full blur-2xl" style={{ backgroundColor: theme.colors.accent }} />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-20 w-20 rounded-full blur-2xl" style={{ backgroundColor: theme.colors.secondary }} />

      <div
        className="relative mb-3 flex items-center justify-between rounded-xl border px-3 py-2 text-[11px] font-semibold"
        style={{ backgroundColor: cardBg, borderColor: stroke, color: theme.colors.text }}
      >
        <span>KiddyNest</span>
        <span>Shop | Offers | Cart</span>
      </div>

      <div className="relative mb-3 overflow-hidden rounded-xl p-3 text-white" style={{ backgroundImage: gradient }}>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90">Hero Preview</p>
        <p className="mt-1 text-sm font-black">Premium Kids Collection</p>
        <button
          className="mt-2 rounded-full px-3 py-1 text-[10px] font-bold"
          style={{ backgroundColor: "#ffffff", color: theme.colors.primary }}
        >
          Explore Now
        </button>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: cardBg, borderColor: stroke }}>
        <div className="mb-2 h-16 rounded-lg" style={{ backgroundImage: gradient }} />
        <div className="mb-1 flex items-center justify-between">
          <p className="text-[11px] font-bold" style={{ color: theme.colors.text }}>
            Product Card
          </p>
          <span
            className="rounded-full px-2 py-0.5 text-[9px] font-bold"
            style={{ backgroundColor: theme.colors.badge, color: dark ? "#11231A" : "#14351F" }}
          >
            -25%
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold" style={{ color: `${theme.colors.text}CC` }}>
            $49 Premium Kit
          </p>
          <button
            className="rounded-full px-2.5 py-1 text-[9px] font-bold"
            style={{ backgroundColor: theme.colors.primary, color: "#FFFFFF" }}
          >
            Add
          </button>
        </div>
      </div>

      <div
        className="relative mt-3 rounded-xl border px-3 py-2 text-[10px] font-semibold"
        style={{ backgroundColor: theme.colors.footer, borderColor: stroke, color: dark ? "#F6EEDC" : "#FFFDF6" }}
      >
        Footer Preview
      </div>
    </div>
  );
}

export function ThemeShowcase() {
  const [activeId, setActiveId] = useState(themes[0].id);
  const activeTheme = useMemo(() => themes.find((item) => item.id === activeId) ?? themes[0], [activeId]);
  const gradient = `linear-gradient(135deg, ${activeTheme.colors.primary}, ${activeTheme.colors.secondary}, ${activeTheme.colors.accent})`;

  return (
    <div className="section-shell py-10 sm:py-14">
      <div className="mb-8 text-center">
        <p className="mx-auto inline-flex items-center rounded-full border border-forestGreen/20 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-forestGreen backdrop-blur">
          <Sparkles className="mr-2 size-3.5" />
          Premium Theme Lab
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-forestGreen sm:text-5xl">
          KiddyNest Color Direction Showcase
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-forestGreen/80 sm:text-base">
          Compare curated luxury palettes with mini ecommerce UI previews before development lock.
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={activeTheme.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="relative mb-8 overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-5 shadow-2xl shadow-emerald-100/70 backdrop-blur-xl sm:p-7"
        >
          <div className="pointer-events-none absolute -left-14 -top-14 h-40 w-40 rounded-full blur-3xl" style={{ backgroundColor: activeTheme.colors.secondary }} />
          <div className="pointer-events-none absolute -bottom-14 -right-12 h-44 w-44 rounded-full blur-3xl" style={{ backgroundColor: activeTheme.colors.accent }} />

          <div className="relative grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-forestGreen">
                Active Theme
              </p>
              <h2 className="mt-3 text-2xl font-black text-forestGreen sm:text-3xl">{activeTheme.name}</h2>
              <p className="mt-2 text-sm text-forestGreen/75">{activeTheme.subtitle}</p>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
                <ColorChip label="Primary" value={activeTheme.colors.primary} />
                <ColorChip label="Secondary" value={activeTheme.colors.secondary} />
                <ColorChip label="Accent" value={activeTheme.colors.accent} />
                <ColorChip label="Background" value={activeTheme.colors.background} />
                <ColorChip label="Text" value={activeTheme.colors.text} />
              </div>

              <div className="mt-4 rounded-xl border border-white/50 bg-white/65 p-3">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-black/60">Gradient Preview</p>
                <div className="h-16 rounded-xl" style={{ backgroundImage: gradient }} />
              </div>
            </div>

            <ThemeMiniPreview theme={activeTheme} />
          </div>
        </motion.section>
      </AnimatePresence>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {themes.map((theme) => {
          const selected = theme.id === activeId;
          const cardGradient = `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary}, ${theme.colors.accent})`;

          return (
            <motion.article
              key={theme.id}
              whileHover={{ y: -4 }}
              onClick={() => setActiveId(theme.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveId(theme.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              className={`group relative overflow-hidden rounded-3xl border bg-white/70 p-4 text-left shadow-lg backdrop-blur ${
                selected
                  ? "border-forestGreen ring-2 ring-forestGreen/25 shadow-emerald-200/70"
                  : "border-forestGreen/10"
              }`}
            >
              {theme.recommended ? (
                <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-forestGreen px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  <Star className="mr-1 size-3" />
                  Recommended
                </span>
              ) : null}

              <div className="mb-3 flex items-center justify-between pr-28">
                <div>
                  <p className="text-lg font-black text-forestGreen">{theme.name}</p>
                  <p className="text-xs text-forestGreen/75">{theme.subtitle}</p>
                </div>
                {selected ? (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-forestGreen text-white">
                    <Check className="size-4" />
                  </span>
                ) : null}
              </div>

              <div className="mb-3 grid grid-cols-5 gap-2">
                {[theme.colors.primary, theme.colors.secondary, theme.colors.accent, theme.colors.background, theme.colors.text].map(
                  (color) => (
                    <span
                      key={color}
                      className="h-8 rounded-lg border border-white/50 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ),
                )}
              </div>

              <div className="mb-3 h-11 rounded-xl border border-white/60 shadow-inner" style={{ backgroundImage: cardGradient }} />

              <ThemeMiniPreview theme={theme} />
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
