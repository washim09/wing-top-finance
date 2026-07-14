// ============================================================
// API Endpoint Definitions
// ============================================================

export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    CSRF: '/sanctum/csrf-cookie',
  },

  // Leads
  LEADS: {
    LIST: '/leads',
    CREATE: '/leads',
    SHOW: (id: number) => `/leads/${id}`,
    UPDATE: (id: number) => `/leads/${id}`,
    DELETE: (id: number) => `/leads/${id}`,
    STATUS: (id: number) => `/leads/${id}/status`,
    ASSIGN: (id: number) => `/leads/${id}/assign`,
    NOTES: (id: number) => `/leads/${id}/notes`,
    ACTIVITIES: (id: number) => `/leads/${id}/activities`,
    EXPORT: '/leads/export',
  },

  // Loans
  LOANS: {
    LIST: '/loans',
    CREATE: '/loans',
    SHOW: (id: number) => `/loans/${id}`,
    UPDATE: (id: number) => `/loans/${id}`,
    DELETE: (id: number) => `/loans/${id}`,
    BY_SLUG: (slug: string) => `/loans/slug/${slug}`,
    PUBLIC: '/public/loans',
  },

  // Banks
  BANKS: {
    LIST: '/banks',
    CREATE: '/banks',
    SHOW: (id: number) => `/banks/${id}`,
    UPDATE: (id: number) => `/banks/${id}`,
    DELETE: (id: number) => `/banks/${id}`,
    PUBLIC: '/public/banks',
  },

  // Blog
  BLOG: {
    LIST: '/blog',
    CREATE: '/blog',
    SHOW: (id: number) => `/blog/${id}`,
    UPDATE: (id: number) => `/blog/${id}`,
    DELETE: (id: number) => `/blog/${id}`,
    BY_SLUG: (slug: string) => `/blog/slug/${slug}`,
    CATEGORIES: '/blog/categories',
    PUBLIC: '/public/blog',
  },

  // CMS / Pages
  PAGES: {
    LIST: '/pages',
    CREATE: '/pages',
    SHOW: (id: number) => `/pages/${id}`,
    UPDATE: (id: number) => `/pages/${id}`,
    DELETE: (id: number) => `/pages/${id}`,
    BY_SLUG: (slug: string) => `/pages/slug/${slug}`,
  },

  // Contact
  CONTACT: {
    SUBMIT: '/public/contact',
    LIST: '/contact',
    SHOW: (id: number) => `/contact/${id}`,
    UPDATE: (id: number) => `/contact/${id}`,
  },

  // Testimonials
  TESTIMONIALS: {
    LIST: '/testimonials',
    CREATE: '/testimonials',
    SHOW: (id: number) => `/testimonials/${id}`,
    UPDATE: (id: number) => `/testimonials/${id}`,
    DELETE: (id: number) => `/testimonials/${id}`,
    PUBLIC: '/public/testimonials',
  },

  // FAQs
  FAQS: {
    LIST: '/faqs',
    CREATE: '/faqs',
    SHOW: (id: number) => `/faqs/${id}`,
    UPDATE: (id: number) => `/faqs/${id}`,
    DELETE: (id: number) => `/faqs/${id}`,
    PUBLIC: '/public/faqs',
  },

  // Dashboard
  DASHBOARD: {
    STATS: '/dashboard/stats',
    CHART_DATA: '/dashboard/charts',
    RECENT_ACTIVITIES: '/dashboard/activities',
  },

  // Users
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    SHOW: (id: number) => `/users/${id}`,
    UPDATE: (id: number) => `/users/${id}`,
    DELETE: (id: number) => `/users/${id}`,
  },

  // Media
  MEDIA: {
    LIST: '/media',
    UPLOAD: '/media/upload',
    DELETE: (id: number) => `/media/${id}`,
  },

  // Newsletter
  NEWSLETTER: {
    SUBSCRIBE: '/public/newsletter/subscribe',
    UNSUBSCRIBE: '/public/newsletter/unsubscribe',
  },

  // Settings
  SETTINGS: {
    GET: '/settings',
    UPDATE: '/settings',
  },
} as const;
