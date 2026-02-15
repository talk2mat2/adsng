export interface ReferralCommissionsResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    referral_commissions: ReferralCommissions;
  };
}

export interface ReferralCommissions {
  current_page: number;
  data: ReferralCommissionItem[];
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

export interface ReferralCommissionItem {
  id: number;
  referee_id: number;
  referred_id: number;
  payment_transaction_id: number;
  commission_level: number;
  original_amount: string;
  commission_rate: string;
  commission_amount: string;
  currency: string;
  status: string;
  approved_by: number | null;
  approved_at: string | null;
  paid_by: number | null;
  paid_at: string | null;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}
