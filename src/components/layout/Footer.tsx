import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 px-4 py-8 sm:px-6 dark:border-white/[0.08]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-ink">
            {portfolioData.brand.copyrightOwner}
          </p>
          <p className="font-mono text-xs text-ink-subtle">
            &copy; {year} &middot; Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {portfolioData.socials.map((social) => (
            <a
              key={social.platform}
              href={social.href}
              target={social.platform === 'email' ? undefined : '_blank'}
              rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
