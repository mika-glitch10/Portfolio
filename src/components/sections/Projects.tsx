import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { useTiltGlow } from '../../hooks/useTiltGlow';
import type { ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const tilt = useTiltGlow(4);

  const transformStyle =
    !tilt.disabled && tilt.isHovered
      ? `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translateY(-2px)`
      : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      {...tilt.handlers}
      style={{
        transform: shouldReduceMotion ? undefined : transformStyle,
        transition: tilt.isHovered
          ? 'transform 120ms ease-out, border-color 200ms ease'
          : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease',
        willChange: tilt.disabled ? undefined : 'transform',
      }}
      className={`liquid-glass group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 ${
        project.featured ? 'lg:col-span-2' : ''
      } hover:border-accent/40`}
    >
      {/* Interactive cursor-tracking radial glow */}
      {!tilt.disabled ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.isHovered ? 1 : 0,
            background: `radial-gradient(460px circle at ${tilt.glowX}% ${tilt.glowY}%, rgb(var(--accent-rgb) / 0.15), transparent 65%)`,
          }}
        />
      ) : null}

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-accent">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {project.category}
            </span>

            {project.statusNote ? (
              <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                {project.statusNote}
              </span>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-ink-muted">{project.tagline}</p>
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.description}
          </p>

          {project.highlights.length > 0 ? (
            <ul className="space-y-2 border-l border-accent/30 pl-3.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="space-y-5 border-t border-ink/10 pt-5 dark:border-white/[0.08]">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live deployment for ${project.title}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95 sm:text-sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title} on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-ink/15 bg-surface/60 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent/45 hover:text-accent sm:text-sm dark:border-white/10 dark:bg-white/[0.04]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader
        eyebrow={projects.eyebrow}
        title={projects.title}
        subtitle={projects.subtitle}
        id="projects-heading"
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        {projects.items.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
