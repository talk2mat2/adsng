export interface ActiveSubscriptionResponse {
  success: boolean;
  code: number;
  locale: string;
  message: string;
  data: {
    active_subscription: ActiveSubscription;
  };
}

export interface ActiveSubscription {
  id: number;
  subscriber_type: string;
  subscriber_id: number;
  quote_request_subscription_plan_id: number;
  payment_transaction_id: number;
  charging_price: string;
  number_of_quotes: number;
  charging_currency: string;
  is_recurring: number;
  is_paused: boolean;
  is_terminated: boolean;
  termination_reason: string | null;
  expired_at: string;
  paused_at: string | null;
  terminated_at: string | null;
  created_at: string;
  updated_at: string;
  is_expired: boolean;
  quote_request_subscription_plan: QuoteRequestSubscriptionPlan;
}

export interface QuoteRequestSubscriptionPlan {
  id: number;
  name: string;
  description: string;
  price_in_ngn: string;
  duration_in_days: number;
  is_active: boolean;
  number_of_quotes: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
