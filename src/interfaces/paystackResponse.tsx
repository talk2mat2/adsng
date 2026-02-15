export interface PaystackPaymentIntentResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}
