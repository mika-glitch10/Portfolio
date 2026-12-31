import { Award, BadgeCheck, Gauge, Trophy } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import type { CertificationItem } from '../../types/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

const KIND_ICONS: Record<CertificationItem['kind'], typeof Award> = {
  Benchmark: Gauge,
  Hackathon: Trophy,
  Award: Award,
  Certification: BadgeCheck,
};

export function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader
        eyebrow={certifications.eyebrow}
        title={certifications.title}
        subtitle={certifications.subtitle}
        id="certifications-heading"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {certifications.items.map((item, index) => {
          const Icon = KIND_ICONS[item.kind];
          return (
            <GlassCard
              key={item.id}
              delay={index * 0.05}
              as="article"
              className={`flex flex-col justify-between p-6 ${item.isPlaceholder ? 'border-dashed border-accent/35' : ''
                }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <span className="rounded-full border border-ink/10 bg-surface/60 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted dark:border-white/10 dark:bg-white/[0.04]">
                    {item.kind}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-accent">
                    {item.issuer} &middot; {item.date}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
