import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';

export default function ThankYouPage() {
  return (
    <>
      <SEOHead title="Thank You" description="Your loan application has been submitted successfully." noIndex />
      <div className="container-app flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="h-16 w-16 text-success" />
        <h1 className="mt-6 text-3xl font-bold">Thank You!</h1>
        <p className="mt-3 max-w-md text-neutral-600">
          Your loan application has been submitted successfully. Our team will contact you within 24 hours.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}
