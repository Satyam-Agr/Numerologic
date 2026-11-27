import { HOME_SEO } from '@/data/homeData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { BookingSection } from './home/BookingSection';
import { HeroSection } from './home/HeroSection';
import { NumerologySection } from './home/NumerologySection';
import { ReadingsSection } from './home/ReadingsSection';
import { TestimonialsSection } from './home/TestimonialsSection';
import '@/styles/home.css';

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
