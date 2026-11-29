import { HOME_SEO } from '@/data/homeData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { BookingSection } from './BookingSection';
import { HeroSection } from './HeroSection';
import { NumerologySection } from './NumerologySection';
import { ReadingsSection } from './ReadingsSection';
import { TestimonialsSection } from './TestimonialsSection';
import './home.css';

export function HomePage() {
  usePageMeta(HOME_SEO);

  return (
    <>
      <HeroSection />
      <NumerologySection />
      <ReadingsSection />
      <TestimonialsSection />
      <BookingSection />
    </>
  );
}
