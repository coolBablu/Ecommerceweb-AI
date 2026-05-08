export function SkeletonProductGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-3xl border border-forestGreen/10 bg-white p-5 shadow-sm"
        >
          <div className="h-40 rounded-2xl bg-forestGreen/10" />
          <div className="mt-4 h-4 w-2/3 rounded bg-forestGreen/10" />
          <div className="mt-2 h-3 w-full rounded bg-forestGreen/10" />
          <div className="mt-2 h-3 w-4/5 rounded bg-forestGreen/10" />
          <div className="mt-5 h-9 w-28 rounded-full bg-forestGreen/10" />
        </div>
      ))}
    </div>
  );
}
