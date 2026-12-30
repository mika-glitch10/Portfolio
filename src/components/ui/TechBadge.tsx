interface TechBadgeProps {
  label: string;
  isPlaceholder?: boolean;
}

export function TechBadge({ label, isPlaceholder = false }: TechBadgeProps) {
  return (
    <span
      className={
        isPlaceholder
          ? 'inline-flex items-center rounded-lg border border-dashed border-accent/45 bg-accent/5 px-2.5 py-1 font-mono text-xs text-accent'
          : 'inline-flex items-center rounded-lg border border-ink/10 bg-surface/60 px-2.5 py-1 font-mono text-xs font-medium text-ink-muted transition-colors hover:border-accent/40 hover:text-ink dark:border-white/10 dark:bg-white/[0.04]'
      }
    >
      {label}
    </span>
  );
}
