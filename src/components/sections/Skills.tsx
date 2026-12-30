import { useState } from 'react';
import { Code2, Cpu, Layers, Wrench } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  tools: Wrench,
  others: Cpu,
};

export function Skills() {
  const { skills } = portfolioData;
  const [activeGroup, setActiveGroup] = useState<string>('all');

  const visibleGroups =
    activeGroup === 'all' ? skills.groups : skills.groups.filter((g) => g.id === activeGroup);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeader
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
          id="skills-heading"
        />

        {/* Accessible category filter */}
        <div
          role="group"
          aria-label="Filter skill groups"
          className="mb-8 flex flex-wrap gap-1.5 rounded-xl border border-ink/10 bg-surface/50 p-1 dark:border-white/[0.08] dark:bg-white/[0.03]"
        >
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            aria-pressed={activeGroup === 'all'}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
              activeGroup === 'all'
                ? 'bg-accent text-accent-foreground'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            All
          </button>
          {skills.groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroup(group.id)}
              aria-pressed={activeGroup === group.id}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                activeGroup === group.id
                  ? 'bg-accent text-accent-foreground'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {group.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {visibleGroups.map((group, index) => {
          const Icon = GROUP_ICONS[group.id] ?? Cpu;
          return (
            <GlassCard
              key={group.id}
              delay={index * 0.05}
              className={`p-6 sm:p-7 ${visibleGroups.length === 1 ? 'md:col-span-2' : ''}`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                      {group.title}
                    </h3>
                    <p className="text-xs text-ink-subtle sm:text-sm">{group.subtitle}</p>
                  </div>
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.items.map((item) => (
                    <TechBadge
                      key={item.name}
                      label={item.name}
                      isPlaceholder={item.isPlaceholder}
                    />
                  ))}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
