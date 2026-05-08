export function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-forestGreen via-emerald-700 to-forestGreen px-4 py-2 text-center text-xs font-semibold text-emerald-50 sm:text-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white/20 to-transparent" />
      <p>
        Free shipping above $79 | Flash Sale live now - up to 40% off premium kids collections
      </p>
    </div>
  );
}
