import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = '', id }: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      {children}
    </section>
  );
}

export function SectionTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-tight ${className}`}>
      {children}
    </h2>
  );
}

export function SectionSubtitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-lg text-muted max-w-2xl leading-relaxed ${className}`}>
      {children}
    </p>
  );
}
