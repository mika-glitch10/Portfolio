import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import type { SocialPlatform } from '../../types/portfolio';
import { GlassCard } from '../ui/GlassCard';

const SOCIAL_ICONS: Record<SocialPlatform, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function Hero() {
  const { hero, socials } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || hero.animatedRoles.length <= 1) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % hero.animatedRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [hero.animatedRoles.length, shouldReduceMotion]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Primary Editorial Hero Bento Card */}
        <GlassCard className="relative overflow-hidden p-6 sm:p-9 lg:col-span-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative z-10 flex h-full flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-accent">{hero.badgeText}</span>
              </div>

              <div className="space-y-3">
                <h1
                  id="hero-heading"
                  className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl"
                >
                  Hi, I&apos;m <span className="text-accent">{hero.name}</span>.
                </h1>

                <div
                  className="flex min-h-[2.25rem] items-center gap-2 font-display text-lg font-semibold text-ink-muted sm:text-2xl"
                  aria-live="polite"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {shouldReduceMotion ? (
                    <span>{hero.animatedRoles[0]}</span>
                  ) : (
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={hero.animatedRoles[roleIndex]}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {hero.animatedRoles[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  )}
                </div>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {hero.oneLineIntro}
              </p>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-surface/60 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent dark:border-white/10 dark:bg-white/[0.04]"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>

              <div className="flex items-center gap-2" aria-label="Social links">
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.platform];
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target={social.platform === 'email' ? undefined : '_blank'}
                      rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={`${social.label}: ${social.handle}`}
                      title={`${social.label} (${social.handle})`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10 bg-surface/60 text-ink-muted transition-colors hover:border-accent/45 hover:text-accent dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Companion Status Bento Tile */}
        <GlassCard
          delay={0.08}
          className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:col-span-4"
        >
          <div className="space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              {hero.statusCard.eyebrow}
            </p>
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                {hero.statusCard.title}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{hero.statusCard.location}</span>
              </p>
            </div>

            <div className="rounded-xl border border-ink/10 bg-surface/50 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                Core Stack
              </p>
              <p className="mt-1 text-sm font-medium text-ink">{hero.statusCard.focus}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 border-t border-ink/10 pt-5 dark:border-white/[0.08]">
            {hero.statusCard.metrics.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <p className="font-display text-lg font-bold text-ink sm:text-xl">{metric.value}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
