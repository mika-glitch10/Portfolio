import { Layers, Sparkles, Trophy } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

const INTEREST_ICONS = {
  sparkles: Sparkles,
  trophy: Trophy,
  layers: Layers,
};

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader eyebrow={about.eyebrow} title={about.title} id="about-heading" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Main Bio Card */}
        <GlassCard className="p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4">
            <p className="text-base font-medium leading-relaxed text-ink sm:text-lg">
              {about.summary}
            </p>
            <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Quick Snapshot Card */}
        <GlassCard delay={0.06} className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {about.quickSnapshot.label}
            </p>
            <dl className="divide-y divide-ink/10 dark:divide-white/[0.08]">
              {about.quickSnapshot.items.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    {item.key}
                  </dt>
                  <dd className="text-sm font-medium text-ink sm:text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </GlassCard>

        {/* Interest Pillars */}
        {about.interests.map((interest, index) => {
          const Icon = INTEREST_ICONS[interest.icon];
          return (
            <GlassCard
              key={interest.title}
              delay={0.08 + index * 0.05}
              className="p-6 lg:col-span-4"
            >
              <div className="space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  {interest.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{interest.description}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
