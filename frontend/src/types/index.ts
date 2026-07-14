// ============================================================
// Core Application Types
// ============================================================

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// Auth Types
export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Lead Types
export interface Lead {
  id: number;
  full_name: string;
  email: string;
  mobile: string;
  gender: string;
  loan_amount: number;
  employment_type: string;
  company_name: string;
  monthly_income: number;
  city: string;
  state: string;
  existing_emi: number;
  credit_score?: number;
  loan_purpose: string;
  preferred_bank?: string;
  loan_tenure: number;
  existing_loans: number;
  pan_number?: string;
  loan_type: string;
  status: LeadStatus;
  assigned_to?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'in_progress'
  | 'documents_pending'
  | 'approved'
  | 'rejected'
  | 'disbursed'
  | 'closed';

export interface LeadActivity {
  id: number;
  lead_id: number;
  user_id: number;
  action: string;
  notes?: string;
  created_at: string;
  user?: User;
}

// Loan Types
export interface Loan {
  id: number;
  title: string;
  slug: string;
  type: string;
  description: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image?: string;
  interest_rate_min: number;
  interest_rate_max: number;
  processing_fee_min: number;
  processing_fee_max: number;
  min_amount: number;
  max_amount: number;
  min_tenure: number;
  max_tenure: number;
  eligibility: string[];
  documents: string[];
  features: string[];
  faqs: FAQ[];
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Bank Types
export interface Bank {
  id: number;
  name: string;
  slug: string;
  logo: string;
  description?: string;
  website?: string;
  display_order: number;
  is_active: boolean;
  loan_products?: BankLoanProduct[];
  created_at: string;
  updated_at: string;
}

export interface BankLoanProduct {
  id: number;
  bank_id: number;
  loan_id: number;
  interest_rate: number;
  processing_fee: number;
  max_amount: number;
  max_tenure: number;
  is_active: boolean;
}

// Blog Types
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string;
  category: BlogCategory;
  tags: string[];
  author: User;
  status: 'draft' | 'published' | 'scheduled';
  published_at?: string;
  reading_time: number;
  views: number;
  created_at: string;
  updated_at: string;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  posts_count?: number;
}

// CMS Types
export interface Page {
  id: number;
  title: string;
  slug: string;
  content: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
}

export interface ContentBlock {
  id: number;
  page_id: number;
  type: string;
  title?: string;
  content: string;
  image?: string;
  order: number;
  is_active: boolean;
}

// Testimonial Types
export interface Testimonial {
  id: number;
  name: string;
  designation?: string;
  company?: string;
  content: string;
  rating: number;
  avatar?: string;
  is_active: boolean;
  display_order: number;
}

// FAQ Types
export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category?: string;
  order: number;
  is_active: boolean;
}

// Contact Types
export interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  created_at: string;
}

// Dashboard Types
export interface DashboardStats {
  total_leads: number;
  total_applications: number;
  daily_applications: number;
  monthly_applications: number;
  conversion_rate: number;
  total_visitors: number;
  loan_wise_stats: Record<string, number>;
  bank_wise_stats: Record<string, number>;
  recent_activities: LeadActivity[];
}

// EMI Calculator Types
export interface EMICalculation {
  loan_amount: number;
  interest_rate: number;
  tenure: number;
  monthly_emi: number;
  total_interest: number;
  total_payment: number;
}

// Form Step Types (Multi-Step Loan Application)
export interface LoanApplicationStep1 {
  full_name: string;
  mobile: string;
  email: string;
  gender: 'male' | 'female' | 'other';
  loan_amount: number;
}

export interface LoanApplicationStep2 {
  employment_type: string;
  company_name: string;
  monthly_income: number;
  city: string;
  state: string;
  existing_emi: number;
  credit_score?: number;
}

export interface LoanApplicationStep3 {
  loan_purpose: string;
  preferred_bank?: string;
  loan_tenure: number;
  existing_loans: number;
  pan_number?: string;
}

export interface LoanApplication extends LoanApplicationStep1, LoanApplicationStep2, LoanApplicationStep3 {
  loan_type: string;
  terms_accepted: boolean;
}
