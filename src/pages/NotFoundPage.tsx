import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — NUMEROLOGIC',
    description: 'The page you requested could not be found on NUMEROLOGIC.',
    canonicalPath: '/',
    noIndex: true,
  });

  return (
    <section className="page-shell">
      <div className="page-shell__inner scroll-reveal">
        <p className="page-shell__label">404 — PAGE NOT FOUND</p>
        <h1 className="page-shell__heading">
          This path is not in the <em>pattern.</em>
        </h1>
        <p className="page-shell__desc">
          The page you are looking for does not exist or has been moved. Return to the
          home page to explore readings and notes.
        </p>
        <Link to={ROUTES.home} viewTransition className="cta-section__btn">
          BACK TO HOME &nbsp;<span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
