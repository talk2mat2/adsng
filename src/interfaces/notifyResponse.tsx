export interface NotificationsResponse {
  response: {
    data: {
      success: boolean;
      code: number;
      locale: string;
      message: string;
      data: NotificationPagination;
    };
    status: number;
    headers: NotificationHeaders;
    config: NotificationConfig;
    request: NotificationRequest;
  };
}

export interface NotificationPagination {
  current_page: number;
  data: NotificationItem[];
  first_page_url: string;
  from: number | null;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}

export interface NotificationItem {
  // fill this based on your API schema when notifications actually contain data
  [key: string]: any;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface NotificationHeaders {
  [key: string]: string;
}

export interface NotificationConfig {
  transitional: {
    silentJSONParsing: boolean;
    forcedJSONParsing: boolean;
    clarifyTimeoutError: boolean;
  };
  adapter: string[];
  transformRequest: (null | any)[];
  transformResponse: (null | any)[];
  timeout: number;
  xsrfCookieName: string;
  xsrfHeaderName: string;
  maxContentLength: number;
  maxBodyLength: number;
  env: Record<string, any>;
  headers: {
    Accept: string;
    "Content-Type": string;
    Authorization: string;
  };
  baseURL: string;
  method: string;
  url: string;
  allowAbsoluteUrls: boolean;
}

export interface NotificationRequest {
  UNSENT: number;
  OPENED: number;
  HEADERS_RECEIVED: number;
  LOADING: number;
  DONE: number;
  readyState: number;
  status: number;
  timeout: number;
  withCredentials: boolean;
  upload: Record<string, any>;
  _aborted: boolean;
  _hasError: boolean;
  _method: string;
  _perfKey: string;
  _response: string;
  _url: string;
  _timedOut: boolean;
  _incrementalEvents: boolean;
  _startTime: number;
  _performanceLogger: Record<string, any>;
  responseHeaders: Record<string, string>;
  _headers: Record<string, string>;
  _responseType: string;
  _sent: boolean;
  _lowerCaseResponseHeaders: Record<string, string>;
  _subscriptions: any[];
  responseURL: string;
}
