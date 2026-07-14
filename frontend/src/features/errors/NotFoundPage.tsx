import { Link } from 'react-router-dom';
import SEOHead from '@/components/seo/SEOHead';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found" description="The page you're looking for doesn't exist." noIndex />
      <div className="flex min-h-screen flex-col items-center justify-center py-16 text-center">
        <h1 className="text-7xl font-bold text-primary-600">404</h1>
        <p className="mt-4 text-xl font-semibold text-neutral-900">Page Not Found</p>
        <p className="mt-2 text-neutral-600">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          Go Home
        </Link>
      </div>
    </>
  );
}
