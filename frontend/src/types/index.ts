export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
}

export interface Policy {
  id: string;
  policyNumber: string;
  productName: string;
  productType: 'TERM' | 'WHOLE_LIFE' | 'ENDOWMENT' | 'ULIP';
  coverageAmount: number;
  premiumAmount: number;
  policyTerm: number;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'EXPIRED' | 'LAPSED' | 'MATURED';
  userId: string;
}

export interface Product {
  id: string;
  name: string;
  type: 'TERM' | 'WHOLE_LIFE' | 'ENDOWMENT' | 'ULIP';
  description: string;
  features: string[];
  benefits: string[];
  minCoverage: number;
  maxCoverage: number;
  minTerm: number;
  maxTerm: number;
  minAge: number;
  maxAge: number;
  baseRate: number;
}

export interface PremiumCalculation {
  age: number;
  coverageAmount: number;
  policyTerm: number;
  productType: string;
  smoker: boolean;
  gender: 'MALE' | 'FEMALE';
  monthlyPremium: number;
  annualPremium: number;
  totalPremium: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED';
  createdAt: string;
}

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  policyNumber: string;
  claimAmount: number;
  claimType: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'PAID';
  submittedDate: string;
  description: string;
  documents: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface Achievement {
  id: string;
  title: string;
  value: string;
  icon: string;
  description: string;
}
