type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="inline-flex rounded-full bg-black/[0.05] px-3 py-1 text-xs font-bold uppercase tracking-widest text-foreground">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {description ? <p className="mt-3 text-sm text-muted sm:text-base">{description}</p> : null}
    </div>
  );
}
