import type { CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { PageClosingCta } from '@/components/ui/PageClosingCta';
import { PageHero } from '@/components/ui/PageHero';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { TESTIMONIALS_SEO, VERIFIED_CLIENTELE } from '@/data/testimonialsData';
import { useTestimonialsCatalog } from '@/hooks/useContentResource';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';
import { ClienteleSection } from './ClienteleSection';
import { StoriesSection } from './StoriesSection';
import './testimonials.css';

export function TestimonialsPage() {
  usePageMeta(TESTIMONIALS_SEO);

  const { hash } = useLocation();
  const targetId = hash ? hash.slice(1) : '';
  const { data, loading, error, refresh } = useTestimonialsCatalog();

  return (
    <div className="testimonials-page">
      <ScrollProgress />

      <PageHero
        kicker="CLIENT REFLECTIONS & CLIENTELE"
        title={
          <>
            Trusted guidance, <em>lasting resonance.</em>
          </>
        }
        subtitle="From personal name alignment and family consultations to global enterprises in India, the UAE, Canada, Germany, and the United Kingdom—explore reflections and our verified clientele roster since 1997."
        glowOrigin="bottom-left"
      >
        <dl
          className="testimonials-metrics scroll-reveal"
          style={{ '--reveal-delay': '230ms' } as CSSProperties}
          aria-label="Consultancy trust highlights"
        >
          <div className="testimonials-metric">
            <dt>Journey Began</dt>
            <dd>1997</dd>
          </div>
          <div className="testimonials-metric">
            <dt>Named Clients</dt>
            <dd>{VERIFIED_CLIENTELE.length}+</dd>
          </div>
          <div className="testimonials-metric">
            <dt>International Presence</dt>
            <dd>4 Countries</dd>
          </div>
          <div className="testimonials-metric">
            <dt>Social Mission</dt>
            <dd>100% NGO Pledge</dd>
          </div>
        </dl>

        <nav className="testimonials-hero__anchors" aria-label="Jump to section">
          <a href="#client-stories" className="testimonials-hero__jump">
            Client Reflections
          </a>
          <span aria-hidden="true">·</span>
          <a href="#verified-clientele" className="testimonials-hero__jump">
            Verified Clientele ({VERIFIED_CLIENTELE.length})
          </a>
          <span aria-hidden="true">·</span>
          <a href="#press-recognition" className="testimonials-hero__jump">
            Press Archive
          </a>
        </nav>
      </PageHero>

      <StoriesSection
        data={data}
        loading={loading}
        error={error}
        refresh={refresh}
        targetId={targetId}
      />

      <ClienteleSection />

      <PageClosingCta
        kicker="BEGIN YOUR OWN CHAPTER"
        heading={
          <>
            Ready to explore your <em>numbers?</em>
          </>
        }
        description="Review our transparent consultation fees or schedule a private reading with Dr. Abhaey A Kripalani—every consultation directly supports the Mother & Child special school."
        primaryLabel="BOOK A CONSULTATION"
        primaryTo="/#booking"
        secondaryLabel="VIEW CONSULTATION FEES"
        secondaryTo={ROUTES.pricing}
      />
    </div>
  );
}
