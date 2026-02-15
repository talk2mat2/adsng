export interface QuoteRequestsResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: QuoteRequestResponseData;
}

export interface QuoteRequestResponseData {
  quote_requests: QuoteRequests;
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

export interface QuoteRequest {
  id: number;
  user_id: number;
  sub_category_id: number | null;
  keyword: string | null;
  expertise: string;
  budget: number;
  start_date: string; // ISO string (e.g., "2025-10-23T05:58:00.000000Z")
  end_date: string | null;
  address: string;
  is_open: boolean;
  status: string;
  description: string;
  is_active: boolean;
  activated_at: string | null; // formatted datetime
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user: QuoteUser;
}

export interface QuoteUser {
  id: number;
  first_name: string;
  last_name: string;
  profile_picture: string;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface ReferralStatsResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: ReferralStatsData;
}

export interface ReferralStatsData {
  total_commissions_count: number;
  total_commissions: string;
  pending_commissions: string;
  approved_commissions: string;
  paid_commissions: string;
  cancelled_commissions: string;

  pending_commissions_count: number;
  approved_commissions_count: number;
  paid_commissions_count: number;
  cancelled_commissions_count: number;

  level_1_commissions_count: number;
  level_2_commissions_count: number;
  level_1_commissions: string;
  level_2_commissions: string;

  total_referrals: number;
  referrals_last_30_days: number;
  referrals_last_7_days: number;

  profile_picture: string;
  referral_code: string;
}
