import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ReviewPlatform = 'google' | 'trustpilot' | 'facebook' | 'yelp' | 'tripadvisor' | 'yell';

export interface Client {
  id: string;
  businessName: string;
  category: string;
  email: string;
  phone: string;
  address: string;
  googlePlaceId?: string;
  platforms: ReviewPlatform[];
  createdAt: string;
  plan: 'starter' | 'growth' | 'pro';
}

export interface ReviewRequest {
  id: string;
  clientId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  platform: ReviewPlatform;
  sentAt: string;
  status: 'pending' | 'sent' | 'opened' | 'completed' | 'expired';
  reviewUrl?: string;
  rating?: number;
  reminderCount: number;
}

export interface Review {
  id: string;
  clientId: string;
  platform: ReviewPlatform;
  author: string;
  rating: number;
  text: string;
  date: string;
  replied: boolean;
  replyText?: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface Campaign {
  id: string;
  clientId: string;
  name: string;
  type: 'sms' | 'email' | 'qr' | 'nfc';
  platform: ReviewPlatform;
  message: string;
  active: boolean;
  sentCount: number;
  completedCount: number;
  createdAt: string;
}

export interface ReputationScore {
  clientId: string;
  overall: number;
  google: number;
  trustpilot: number;
  facebook: number;
  trend: 'up' | 'down' | 'stable';
  totalReviews: number;
  avgRating: number;
  responseRate: number;
}

interface AppState {
  clients: Client[];
  reviewRequests: ReviewRequest[];
  reviews: Review[];
  campaigns: Campaign[];
  scores: ReputationScore[];
  addClient: (c: Client) => void;
  addReviewRequest: (r: ReviewRequest) => void;
  addReview: (r: Review) => void;
  addCampaign: (c: Campaign) => void;
  updateReviewRequest: (id: string, data: Partial<ReviewRequest>) => void;
  updateReview: (id: string, data: Partial<Review>) => void;
  updateCampaign: (id: string, data: Partial<Campaign>) => void;
  deleteClient: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      clients: [],
      reviewRequests: [],
      reviews: [],
      campaigns: [],
      scores: [],
      addClient: (c) => set(s => ({ clients: [...s.clients, c] })),
      addReviewRequest: (r) => set(s => ({ reviewRequests: [...s.reviewRequests, r] })),
      addReview: (r) => set(s => ({ reviews: [...s.reviews, r] })),
      addCampaign: (c) => set(s => ({ campaigns: [...s.campaigns, c] })),
      updateReviewRequest: (id, data) => set(s => ({
        reviewRequests: s.reviewRequests.map(r => r.id === id ? { ...r, ...data } : r),
      })),
      updateReview: (id, data) => set(s => ({
        reviews: s.reviews.map(r => r.id === id ? { ...r, ...data } : r),
      })),
      updateCampaign: (id, data) => set(s => ({
        campaigns: s.campaigns.map(c => c.id === id ? { ...c, ...data } : c),
      })),
      deleteClient: (id) => set(s => ({
        clients: s.clients.filter(c => c.id !== id),
        reviews: s.reviews.filter(r => r.clientId !== id),
        reviewRequests: s.reviewRequests.filter(r => r.clientId !== id),
        campaigns: s.campaigns.filter(c => c.clientId !== id),
      })),
    }),
    { name: 'reviewboost-store' }
  )
);
