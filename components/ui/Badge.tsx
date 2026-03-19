import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'accent';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-white/[0.04] text-muted border border-white/[0.06]',
    primary: 'bg-primary/10 text-lichen border border-primary/15',
    secondary: 'bg-lichen/8 text-lichen-dim border border-lichen/12',
    accent: 'bg-accent/10 text-accent border border-accent/15',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
