export interface NotificationResponse2 {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: NotificationData;
}

export interface NotificationData {
  current_page: number;
  data: NotificationItem[];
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

export interface NotificationItem {
  id: string;
  type: string;
  notifiable_type: string;
  notifiable_id: number;
  data: NotificationContent;
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface NotificationContent {
  type: string;
  data: NotificationInnerData;
}

export interface NotificationInnerData {
  action_type: string;
  quote_id: number;
  title: string;
  message: string;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}
