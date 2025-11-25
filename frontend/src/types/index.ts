export interface Article {
  _id: string;
  title: string;
  summary: string;
  body: string;
  language: string;
  category: string;
  urls: string[];
  created_at: string;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  language?: string;
  start_date?: string;
  end_date?: string;
  limit?: number;
  skip?: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface UserProfile {
  username: string;
  email: string;
  subscribed_categories: string[];
}

export interface User {
  _id: string;
  username: string;
  email: string;
  password: string;
  subscribed_categories: string[];
}

export interface ApiError {
  response?: {
    data?: {
      detail?: string;
    };
  };
}
