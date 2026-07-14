export const APP_NAME = "Wing's Top Finance";
export const APP_DESCRIPTION = 'Compare loan products from multiple banks. Apply for Personal, Business, Home, Car loans with the best interest rates.';
export const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:3000';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const LOAN_TYPES = {
  PERSONAL: 'personal-loan',
  BUSINESS: 'business-loan',
  HOME: 'home-loan',
  CAR: 'car-loan',
  LOAN_AGAINST_PROPERTY: 'loan-against-property',
} as const;

export const LEAD_STATUS = {
  NEW: 'new',
  CONTACTED: 'contacted',
  IN_PROGRESS: 'in_progress',
  DOCUMENTS_PENDING: 'documents_pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  DISBURSED: 'disbursed',
  CLOSED: 'closed',
} as const;

export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  CONTENT_MANAGER: 'content_manager',
  SALES_EXECUTIVE: 'sales_executive',
} as const;

export const EMPLOYMENT_TYPES = [
  { value: 'salaried', label: 'Salaried' },
  { value: 'self_employed', label: 'Self Employed' },
  { value: 'business_owner', label: 'Business Owner' },
  { value: 'professional', label: 'Professional' },
] as const;

export const LOAN_PURPOSES = [
  { value: 'debt_consolidation', label: 'Debt Consolidation' },
  { value: 'home_renovation', label: 'Home Renovation' },
  { value: 'medical', label: 'Medical Expenses' },
  { value: 'education', label: 'Education' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'travel', label: 'Travel' },
  { value: 'business_expansion', label: 'Business Expansion' },
  { value: 'working_capital', label: 'Working Capital' },
  { value: 'property_purchase', label: 'Property Purchase' },
  { value: 'vehicle_purchase', label: 'Vehicle Purchase' },
  { value: 'other', label: 'Other' },
] as const;

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Chandigarh', 'Puducherry',
] as const;
