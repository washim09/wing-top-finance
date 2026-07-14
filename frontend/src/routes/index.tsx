import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import PublicLayout from '@/components/layout/PublicLayout';
import AdminLayout from '@/components/layout/AdminLayout';
import AuthGuard from '@/components/guards/AuthGuard';
import PageLoader from '@/components/ui/PageLoader';

// Lazy-loaded public pages
const HomePage = lazy(() => import('@/features/home/HomePage'));
const AboutPage = lazy(() => import('@/features/about/AboutPage'));
const ContactPage = lazy(() => import('@/features/contact/ContactPage'));
const PersonalLoanPage = lazy(() => import('@/features/loans/PersonalLoanPage'));
const BusinessLoanPage = lazy(() => import('@/features/loans/BusinessLoanPage'));
const HomeLoanPage = lazy(() => import('@/features/loans/HomeLoanPage'));
const CarLoanPage = lazy(() => import('@/features/loans/CarLoanPage'));
const LoanAgainstPropertyPage = lazy(() => import('@/features/loans/LoanAgainstPropertyPage'));
const BlogListPage = lazy(() => import('@/features/blog/BlogListPage'));
const BlogDetailPage = lazy(() => import('@/features/blog/BlogDetailPage'));
const ThankYouPage = lazy(() => import('@/features/thank-you/ThankYouPage'));
const NotFoundPage = lazy(() => import('@/features/errors/NotFoundPage'));

// Lazy-loaded admin pages
const AdminLoginPage = lazy(() => import('@/features/admin/auth/AdminLoginPage'));
const DashboardPage = lazy(() => import('@/features/admin/dashboard/DashboardPage'));
const LeadsPage = lazy(() => import('@/features/admin/leads/LeadsPage'));
const LoansManagementPage = lazy(() => import('@/features/admin/loans/LoansManagementPage'));
const BanksManagementPage = lazy(() => import('@/features/admin/banks/BanksManagementPage'));
const BlogManagementPage = lazy(() => import('@/features/admin/blog/BlogManagementPage'));
const PagesManagementPage = lazy(() => import('@/features/admin/pages/PagesManagementPage'));
const UsersManagementPage = lazy(() => import('@/features/admin/users/UsersManagementPage'));
const SettingsPage = lazy(() => import('@/features/admin/settings/SettingsPage'));

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  // Public Routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <SuspenseWrapper><HomePage /></SuspenseWrapper>,
      },
      {
        path: 'about',
        element: <SuspenseWrapper><AboutPage /></SuspenseWrapper>,
      },
      {
        path: 'contact',
        element: <SuspenseWrapper><ContactPage /></SuspenseWrapper>,
      },
      {
        path: 'personal-loan',
        element: <SuspenseWrapper><PersonalLoanPage /></SuspenseWrapper>,
      },
      {
        path: 'business-loan',
        element: <SuspenseWrapper><BusinessLoanPage /></SuspenseWrapper>,
      },
      {
        path: 'home-loan',
        element: <SuspenseWrapper><HomeLoanPage /></SuspenseWrapper>,
      },
      {
        path: 'car-loan',
        element: <SuspenseWrapper><CarLoanPage /></SuspenseWrapper>,
      },
      {
        path: 'loan-against-property',
        element: <SuspenseWrapper><LoanAgainstPropertyPage /></SuspenseWrapper>,
      },
      {
        path: 'blog',
        element: <SuspenseWrapper><BlogListPage /></SuspenseWrapper>,
      },
      {
        path: 'blog/:slug',
        element: <SuspenseWrapper><BlogDetailPage /></SuspenseWrapper>,
      },
      {
        path: 'thank-you',
        element: <SuspenseWrapper><ThankYouPage /></SuspenseWrapper>,
      },
    ],
  },

  // Admin Auth Routes
  {
    path: '/admin/login',
    element: <SuspenseWrapper><AdminLoginPage /></SuspenseWrapper>,
  },

  // Admin Protected Routes
  {
    path: '/admin',
    element: (
      <AuthGuard>
        <AdminLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <SuspenseWrapper><DashboardPage /></SuspenseWrapper>,
      },
      {
        path: 'leads',
        element: <SuspenseWrapper><LeadsPage /></SuspenseWrapper>,
      },
      {
        path: 'loans',
        element: <SuspenseWrapper><LoansManagementPage /></SuspenseWrapper>,
      },
      {
        path: 'banks',
        element: <SuspenseWrapper><BanksManagementPage /></SuspenseWrapper>,
      },
      {
        path: 'blog',
        element: <SuspenseWrapper><BlogManagementPage /></SuspenseWrapper>,
      },
      {
        path: 'pages',
        element: <SuspenseWrapper><PagesManagementPage /></SuspenseWrapper>,
      },
      {
        path: 'users',
        element: <SuspenseWrapper><UsersManagementPage /></SuspenseWrapper>,
      },
      {
        path: 'settings',
        element: <SuspenseWrapper><SettingsPage /></SuspenseWrapper>,
      },
    ],
  },

  // 404
  {
    path: '*',
    element: <SuspenseWrapper><NotFoundPage /></SuspenseWrapper>,
  },
]);
