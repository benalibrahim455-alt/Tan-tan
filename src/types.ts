export type Language = 'ar' | 'fr' | 'en' | 'es';

export type CategoryId =
  | 'all'
  | 'mechanics'
  | 'carpentry'
  | 'electricity'
  | 'plumbing'
  | 'tailoring'
  | 'painting'
  | 'materials'
  | 'hotels'
  | 'cafes';

export type SortOption = 'default' | 'rating' | 'distance' | 'favorites';

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  image: string;
  available: boolean;
  heritage?: boolean;
  verified: boolean;
  emergency?: boolean;
  staleWarning?: boolean;
  rating: number;
  reviewCount: number;
  reviewsList?: Review[];
  location: string;
  distanceKm: number;
  coords?: string;
  description: string;
  phone: string;
  whatsapp: string;
  updatedAt: string;
}

export type RequestStatus = 'pending' | 'assigned' | 'in_progress' | 'completed';

export interface ServiceRequest {
  id: string;
  title: string;
  category: string;
  clientName: string;
  clientPhone: string;
  location: string;
  description: string;
  providerId?: string;
  providerName?: string;
  isUrgent?: boolean;
  isDemo?: boolean;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  phone: string;
  wa: string;
  pass: string;
  role: 'worker' | 'client';
  service?: string;
  desc?: string;
  need?: string;
  needDesc?: string;
  available?: boolean;
  createdAt: string;
}

export interface ReportedIssue {
  id: string;
  providerId: string;
  providerName: string;
  reason: string;
  details: string;
  createdAt: string;
  resolved: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}
