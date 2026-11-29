import type { CSSProperties, ReactNode } from 'react';

interface PageHeroProps {
  kicker: string;
  title: ReactNode;
  subtitle: string;
  glowOrigin?: 'top-right' | 'bottom-left';
  compact?: boolean;
  className?: string;
  children?: ReactNode;
}

export function PageHero({
  kicker,
  title,
  subtitle,
  glowOrigin = 'top-right',
  compact = false,
  className,
  children,
}: PageHeroProps) {
  const classes = [
    'page-hero',
    glowOrigin === 'bottom-left' ? 'page-hero--glow-bl' : 'page-hero--glow-tr',
    compact ? 'page-hero--compact' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={classes}>
      <div className="page-hero__inner">
        <p
          className="page-hero__label scroll-reveal"
          style={{ '--reveal-delay': '40ms' } as CSSProperties}
        >
          {kicker}
        </p>
        <h1
          className="page-hero__heading scroll-reveal"
          style={{ '--reveal-delay': '110ms' } as CSSProperties}
        >
          {title}
        </h1>
        <p
          className="page-hero__sub scroll-reveal"
          style={{ '--reveal-delay': '180ms' } as CSSProperties}
        >
          {subtitle}
        </p>
        {children}
      </div>
    </section>
  );
}
