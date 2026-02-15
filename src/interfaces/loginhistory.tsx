export interface LoginHistoryResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: LoginHistoryPagination;
}

export interface LoginHistoryPagination {
  login_histories: {
    current_page: number;
    data: LoginHistoryItem[];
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
}

export interface LoginHistoryItem {
  id: number;
  user_id: number;
  ip_address: string;
  user_agent: string;
  device: string;
  location: string;
  platform: string;
  browser: string;
  created_at: string;
  updated_at: string;
  is_logged_in: boolean;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}
