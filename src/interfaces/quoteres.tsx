export interface QuoteRequestsResponse2 {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  allServiceProviders: ServiceProvider[];
  data: {
    quote_requests: QuoteRequests;
  };
}

export interface QuoteRequests {
  current_page: number;
  data: QuoteRequest[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface QuoteRequest {
  id: number;
  user_id: number;
  sub_category_id: number;
  expertise: string;
  budget: number;
  start_date: string;
  end_date: string;
  address: string;
  is_open: boolean;
  description: string;
  is_active: number;
  activated_at: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  service_providers: ServiceProvider[];
}

export interface ServiceProvider {
  id: number;
  quote_request_id: number;
  business_id: number;
  is_accepted: boolean;
  response: string | null;
  created_at: string;
  updated_at: string;
  business: Business;
  sp_budget?: any;
}

export interface Business {
  id: number;
  id_number: string;
  business_type_id: number;
  owner_id: number;
  parent_id: number | null;
  category_id: number;
  name: string;
  slug: string;
  profile: string;
  verified_at: string | null;
  sms_credit: number | null;
  creator_id: number | null;
  creator_type: string | null;
  has_changed_logo: boolean;
  health: number | null;
  is_blocked: boolean;
  is_active: boolean;
  is_verified: boolean;
  is_confirmed: boolean;
  blocked_at: string | null;
  activated_at: string | null;
  confirmed_at: string | null;
  average_rating: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  is_featured: boolean;
  logo: string;
  reviews_count: number;
  category?: BusinessCategory;
}

export interface BusinessCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
  featured_image: string;
  icon: string;
}
