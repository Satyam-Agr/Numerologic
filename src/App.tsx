import { Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { HomePage } from '@/pages/home';
import { LegalPage } from '@/pages/legal';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { NumbersPage } from '@/pages/numbers';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { PricingPage } from '@/pages/pricing';
import { ServicesPage } from '@/pages/services';
import { TestimonialsPage } from '@/pages/testimonials';
import { ROUTES } from '@/router/routes';

export function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTES.numbers} element={<NumbersPage />} />
        <Route path={ROUTES.numbersLegacyAlias} element={<NumbersPage />} />
        <Route path={ROUTES.services} element={<ServicesPage />} />
        <Route path={ROUTES.serviceDetail} element={<ServicesPage />} />
        <Route path={ROUTES.testimonials} element={<TestimonialsPage />} />
        <Route path={ROUTES.pricing} element={<PricingPage />} />
        <Route path={ROUTES.privacy} element={<LegalPage documentKey="privacy" />} />
        <Route path={ROUTES.terms} element={<LegalPage documentKey="terms" />} />

        {/* Upcoming pages */}
        <Route
          path={ROUTES.contact}
          element={
            <PlaceholderPage
              kicker="CONTACT"
              title="Get in"
              accentWord="touch."
              description="Office locations, appointment policy, and direct contact details will be published here."
            />
          }
        />
        <Route
          path={ROUTES.blog}
          element={
            <PlaceholderPage
              kicker="ARCHIVE"
              title="Notes &"
              accentWord="articles."
              description="Additional editorial guides and archives will be connected here."
            />
          }
        />
        <Route
          path={ROUTES.blogPost}
          element={
            <PlaceholderPage
              kicker="ARTICLE"
              title="Archive"
              accentWord="entry."
              description="This article route is scaffolded and ready for its content."
            />
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
