import SEOHead from '@/components/seo/SEOHead';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Home"
        description="Wing's Top Finance - India's trusted loan comparison platform. Compare personal, business, home, and car loans from top banks."
        keywords="loan comparison, personal loan, business loan, home loan, car loan"
      />
      <section className="gradient-hero py-20 lg:py-32">
        <div className="container-app text-center text-white">
          <h1 className="text-4xl font-bold text-white lg:text-6xl">
            Find the Best Loan for You
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
            Compare loan products from India's top banks and financial institutions.
            Get the lowest interest rates and fastest approvals.
          </p>
        </div>
      </section>
    </>
  );
}
