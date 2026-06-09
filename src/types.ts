/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Spec {
  name: string;
  value: string;
}

export interface Review {
  author: string;
  rating: number;
  comment: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  date: string;
}

export interface StoreOffer {
  storeId: string;
  storeName: string;
  storeLogo: string;
  url: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  deliveryDays: number;
  deliveryCharge: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
}

export interface PriceHistoryPoint {
  date: string; // YYYY-MM-DD
  price: number;
  storeName: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: 'smartphones' | 'laptops' | 'headphones' | 'smartwatches' | 'appliances';
  imageUrl: string;
  imageGallery: string[];
  description: string;
  specs: Spec[];
  reviews: Review[];
  overallRating: number;
  totalReviewsCount: number;
  offers: StoreOffer[];
  priceHistory: PriceHistoryPoint[];
}

export interface ComparisonSummary {
  productId: string;
  productTitle: string;
  cheapestOffer: StoreOffer;
  bestRatedOffer: StoreOffer;
  bestValueOffer: StoreOffer;
  recommendationScore: number; // 0 - 100
  aiRecommendation: string;
  scoreBreakdown: {
    price: number;
    rating: number;
    reviewsCount: number;
    discount: number;
    delivery: number;
  };
}

export interface PriceAlert {
  id: string;
  productId: string;
  productTitle: string;
  imageUrl: string;
  targetPrice: number;
  currentPrice: number;
  storeName: string;
  isActive: boolean;
  createdAt: string;
}

export interface SavedComparison {
  id: string;
  productId: string;
  productTitle: string;
  imageUrl: string;
  savedAt: string;
}

export interface RecentSearch {
  id: string;
  query: string;
  timestamp: string;
}

export interface DashboardState {
  favorites: string[]; // List of product IDs
  recentSearches: RecentSearch[];
  priceAlerts: PriceAlert[];
  savedComparisons: SavedComparison[];
}
