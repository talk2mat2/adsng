export interface QuoteRequestServiceProvidersResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    service_providers: ServiceProviders;
  };
}

export interface ServiceProviders {
  current_page: number;
  data: ServiceProvider[];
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

export interface ServiceProvider {
  id: number;
  quote_request_id: number;
  business_id: number;
  is_accepted: boolean;
  response: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}
