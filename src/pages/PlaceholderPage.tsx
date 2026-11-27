import { Link, useLocation, useParams } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/router/routes';

interface PlaceholderPageProps {
  kicker: string;
  title: string;
  accentWord: string;
  description: string;
}

export function PlaceholderPage({
  kicker,
  title,
  accentWord,
  description,
}: PlaceholderPageProps) {
  const { slug } = useParams();
  const { pathname } = useLocation();

  usePageMeta({
    title: `${title} ${accentWord} — NUMEROLOGIC`,
    description,
    canonicalPath: pathname,
    noIndex: true,
  });

  return (
    <section className="page-shell">
      <div className="page-shell__inner scroll-reveal">
        <p className="page-shell__label">
          {kicker}
          {slug ? ` / ${slug.replace(/-/g, ' ')}` : ''}
        </p>
        <h1 className="page-shell__heading">
          {title} <em>{accentWord}</em>
        </h1>
        <p className="page-shell__desc">{description}</p>
        <Link to={ROUTES.home} className="cta-section__btn">
          RETURN HOME &nbsp;<span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
