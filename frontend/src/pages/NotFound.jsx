import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import PageTransition from '../components/animations/PageTransition';
import Container from '../components/ui/Container';

export default function NotFound() {
  return (
    <PageTransition>
      <Helmet>
        <title>Page Not Found | CKBS</title>
      </Helmet>

      <main className="ckbs-hero-surface flex min-h-screen items-center justify-center py-24 text-white">
        <Container className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#18BDEB] uppercase">
            404 Error
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Page Not Found
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm sm:text-base text-white/75">
            The page you requested could not be found. Return to the CKBS homepage to explore our accounting, tax, and advisory services.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#105991] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#18BDEB] hover:text-[#061535]"
            >
              Return to Homepage
            </Link>
          </div>
        </Container>
      </main>
    </PageTransition>
  );
}
