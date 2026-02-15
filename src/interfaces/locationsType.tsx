export interface Address {
  id: number;
  model_id: number;
  model_type: string;
  street_address: string;
  address_landmark: string | null;
  local_government_id: number | null;
  city_id: number;
  state_id?: number;
  phone_1: string | null;
  phone_2: string | null;
  website_url: string | null;
  latitude: number | null;
  longitude: number | null;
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
  local_government: LocalGovernment | null;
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
  state_id: number;
  name: string;
  is_active: boolean;
  created_at: string | null;
  updated_at: string | null;
  deleted_at: string | null;
}
