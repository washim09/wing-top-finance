import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';

const loanLinks = [
  { label: 'Personal Loan', href: '/personal-loan' },
  { label: 'Business Loan', href: '/business-loan' },
  { label: 'Home Loan', href: '/home-loan' },
  { label: 'Car Loan', href: '/car-loan' },
  { label: 'Loan Against Property', href: '/loan-against-property' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loansDropdownOpen, setLoansDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <div className="container-app">
        {/* Top Bar */}
        <div className="hidden border-b border-neutral-100 py-2 lg:flex lg:items-center lg:justify-between">
          <p className="text-xs text-neutral-500">
            India's Trusted Loan Comparison Platform
          </p>
          <div className="flex items-center gap-4">
            <a
              href="tel:+911234567890"
              className="flex items-center gap-1 text-xs text-neutral-600 hover:text-primary-600"
            >
              <Phone className="h-3 w-3" />
              +91 123 456 7890
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex h-16 items-center justify-between lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
              <span className="text-lg font-bold text-white">W</span>
            </div>
            <span className="text-lg font-semibold text-neutral-900 font-heading">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                )
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                )
              }
            >
              About Us
            </NavLink>

            {/* Loans Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setLoansDropdownOpen(true)}
              onMouseLeave={() => setLoansDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                aria-expanded={loansDropdownOpen}
                aria-haspopup="true"
              >
                Loans
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform',
                    loansDropdownOpen && 'rotate-180'
                  )}
                />
              </button>

              {loansDropdownOpen && (
                <div className="absolute left-0 top-full z-50 mt-1 w-56 rounded-xl border border-neutral-200 bg-white p-2 shadow-elevated animate-slide-down">
                  {loanLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg px-4 py-2.5 text-sm text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/blog"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                )
              }
            >
              Blog
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                )
              }
            >
              Contact Us
            </NavLink>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/personal-loan"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-50 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-neutral-100 pb-4 lg:hidden">
            <div className="flex flex-col gap-1 pt-3">
              <NavLink
                to="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                About Us
              </NavLink>

              {/* Mobile Loans Sub-Menu */}
              <div className="px-4 py-2">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Loans
                </p>
                {loanLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-primary-50 hover:text-primary-700"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <NavLink
                to="/blog"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                Blog
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                Contact Us
              </NavLink>

              <div className="mt-3 px-4">
                <Link
                  to="/personal-loan"
                  target="_blank"
                  className="block w-full rounded-xl bg-primary-600 py-3 text-center text-sm font-semibold text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
