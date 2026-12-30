import { useState } from 'react';
import { Briefcase, ChevronDown, GraduationCap, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import type { TimelineEntry } from '../../types/portfolio';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

type TrackFilter = 'all' | 'experience' | 'education';

export function Timeline() {
  const { timeline } = portfolioData;
  const [filter, setFilter] = useState<TrackFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'team-envision': true,
    'srmist-btech': true,
  });
  const shouldReduceMotion = useReducedMotion();

  const visibleEntries =
    filter === 'all'
      ? timeline.entries
      : timeline.entries.filter((entry) => entry.track === filter);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={timeline.eyebrow}
          title={timeline.title}
          subtitle={timeline.subtitle}
          id="timeline-heading"
        />

        <div
          role="group"
          aria-label="Filter timeline tracks"
          className="mb-8 flex flex-wrap gap-1.5 rounded-xl border border-ink/10 bg-surface/50 p-1 dark:border-white/[0.08] dark:bg-white/[0.03]"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'experience', label: 'Experience' },
              { id: 'education', label: 'Education' },
            ] as Array<{ id: TrackFilter; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={filter === tab.id}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-accent text-accent-foreground'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative space-y-4 pl-6 sm:pl-8">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-2 top-4 w-px bg-gradient-to-b from-accent/60 via-ink/15 to-transparent dark:via-white/15"
        />

        {visibleEntries.map((entry: TimelineEntry, index: number) => {
          const isOpen = Boolean(expandedIds[entry.id]);
          const Icon = entry.track === 'education' ? GraduationCap : Briefcase;
          const detailsPanelId = `timeline-details-${entry.id}`;

          return (
            <div key={entry.id} className="relative">
              {/* Node indicator */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-7 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-8 ${
                  entry.isPlaceholder
                    ? 'border-dashed border-accent/60 bg-canvas'
                    : 'border-accent bg-accent/20'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <GlassCard
                delay={index * 0.04}
                className={`p-5 sm:p-6 ${
                  entry.isPlaceholder ? 'border-dashed border-accent/35' : ''
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {entry.track}
                        </span>
                        <span className="font-mono text-xs text-ink-subtle">&middot; {entry.period}</span>
                        {entry.highlightBadge ? (
                          <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                            {entry.highlightBadge}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                        {entry.title}{' '}
                        <span className="font-medium text-ink-muted">— {entry.organization}</span>
                      </h3>

                      {entry.location ? (
                        <p className="inline-flex items-center gap-1 text-xs text-ink-subtle">
                          <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                          <span>{entry.location}</span>
                        </p>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpanded(entry.id)}
                      aria-expanded={isOpen}
                      aria-controls={detailsPanelId}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-ink/10 bg-surface/60 px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <span>{isOpen ? 'Hide details' : 'Details'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-muted">{entry.summary}</p>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={detailsPanelId}
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={shouldReduceMotion ? undefined : { opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-1 space-y-1.5 border-t border-ink/10 pt-3 text-xs leading-relaxed text-ink-muted sm:text-sm dark:border-white/[0.08]">
                          {entry.details.map((detail, detailIdx) => (
                            <li key={detailIdx} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                              />
                              <span className={entry.isPlaceholder ? 'font-mono text-xs text-accent' : ''}>
                                {detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
