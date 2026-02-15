export interface PrivacySettingsResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    privacy: {
      id: number;
      user_id: number;
      show_email: boolean;
      show_phone: boolean;
      collect_cookies: boolean;
      personalized_ads: boolean;
      created_at: string;
      updated_at: string;
    };
  };
}
