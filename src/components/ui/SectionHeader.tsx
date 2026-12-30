interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({ eyebrow, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div className="mb-8 max-w-2xl space-y-2.5">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{subtitle}</p>
      ) : null}
    </div>
  );
}
