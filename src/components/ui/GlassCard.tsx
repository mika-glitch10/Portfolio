import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'article' | 'section';
}

export function GlassCard({ children, className = '', delay = 0, as = 'div' }: GlassCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`liquid-glass rounded-2xl transition-colors duration-200 ${className}`}
    >
      {children}
    </Component>
  );
}
