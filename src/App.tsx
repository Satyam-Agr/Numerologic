import { Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { ModalProvider } from '@/context/ModalContext';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { NumbersPage } from '@/pages/NumbersPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { PricingPage } from '@/pages/PricingPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { TestimonialsPage } from '@/pages/TestimonialsPage';
import { ROUTES } from '@/router/routes';

export function App() {
  return (
    <ModalProvider>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.numbers} element={<NumbersPage />} />
          <Route path={ROUTES.numbersLegacyAlias} element={<NumbersPage />} />
          <Route path={ROUTES.services} element={<ServicesPage />} />
          <Route path={ROUTES.serviceDetail} element={<ServicesPage />} />
          <Route path={ROUTES.testimonials} element={<TestimonialsPage />} />
          <Route path={ROUTES.pricing} element={<PricingPage />} />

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
    </ModalProvider>
  );
}
