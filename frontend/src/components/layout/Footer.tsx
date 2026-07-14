import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Blog', href: '/blog' },
];

const loanLinks = [
  { label: 'Personal Loan', href: '/personal-loan' },
  { label: 'Business Loan', href: '/business-loan' },
  { label: 'Home Loan', href: '/home-loan' },
  { label: 'Car Loan', href: '/car-loan' },
  { label: 'Loan Against Property', href: '/loan-against-property' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-neutral-900">
      <div className="container-app py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
                <span className="text-lg font-bold text-white">W</span>
              </div>
              <span className="text-lg font-semibold text-white font-heading">
                {APP_NAME}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              India's trusted loan comparison platform. Compare loan products
              from multiple banks and get the best interest rates.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="tel:+911234567890"
                className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                +91 123 456 7890
              </a>
              <a
                href="mailto:info@wingstopfinance.com"
                className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                info@wingstopfinance.com
              </a>
              <p className="flex items-start gap-2 text-sm text-neutral-400">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                123 Finance Tower, Mumbai, Maharashtra 400001
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Loan Products */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Loan Products
            </h4>
            <ul className="space-y-2.5">
              {loanLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h4>
            <p className="mb-4 text-sm text-neutral-400">
              Subscribe to our newsletter for the latest financial tips and loan offers.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-8 md:flex-row">
          <p className="text-sm text-neutral-500">
            © {currentYear} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-sm text-neutral-500 hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-neutral-500 hover:text-white">
              Terms of Service
            </Link>
            <Link to="/disclaimer" className="text-sm text-neutral-500 hover:text-white">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
