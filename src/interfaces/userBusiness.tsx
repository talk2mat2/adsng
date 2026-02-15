export interface BusinessResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    businesses: {
      current_page: number;
      data: Business[];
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
    };
  };
}

export interface Business {
  id: number;
  id_number: string;
  locations: BusinessAddress[];
  category?: BusinessCategory;
  business_type_id: number;
  owner_id: number;
  category_id: number;
  name: string;
  slug: string;
  profile: string;
  verified_at: string | null;
  sms_credit: number | null;
  creator_id: number | null;
  creator_type: string | null;
  has_changed_logo: boolean;
  qr_enable_request_status: any;
  is_blocked: boolean;
  is_active: boolean;
  is_verified: boolean;
  is_confirmed: boolean;
  blocked_at: string | null;
  activated_at: string | null;
  confirmed_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  is_featured: boolean;
  logo: string;
  average_rating: number | string; // could be number or string ("4.5000")
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface BusinessCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
  is_quote_request_enabled: boolean;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  deleted_at: string | null;
  featured_image: string;
  icon: string;
}

export interface City {
  id: number;
  state_id: number;
  name: string;
  is_active: boolean;
  created_at: string | null;
  updated_at: string | null;
  deleted_at: string | null;
}

export interface LocalGovernment {
  id: number;
  city_id: number;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface BusinessAddress {
  id: number;
  model_id: number;
  model_type: string;
  street_address: string;
  address_landmark: string | null;
  local_government_id: number;
  city_id: number;
  phone_1: string | null;
  phone_2: string | null;
  website_url: string | null;
  latitude: string | null;
  longitude: string | null;
  postal_code: string | null;
  enable_sms_feedback: boolean;
  enable_email_feedback: boolean;
  is_primary: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  email: string | null;
  full_address: string;

  city: City;
  local_government: LocalGovernment;
}
