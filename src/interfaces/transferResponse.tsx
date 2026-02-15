export interface TransferType {
  id: number;
  user_id: number;
  reference: string;
  transfer_code: string;
  amount: string;
  fee: string;
  total_amount: string;
  currency: string;
  recipient_code: string;
  recipient_name: string;
  account_number: string;
  bank_name: string;
  bank_code: string;
  status: 'success' | 'failed' | 'pending';
  reason: string | null;
  failure_reason: string | null;
  processed_at: string;
  failed_at: string | null;
  paystack_response: PaystackResponse;
  created_at: string;
  updated_at: string;
}

/* ---------------- Paystack ---------------- */

export interface PaystackResponse {
  event: string;
  data: PaystackTransferData;
}

export interface PaystackTransferData {
  id: number;
  amount: number;
  domain: string;
  reason: string;
  source: string;
  status: string;
  session: {
    id: string | null;
    provider: string | null;
  };
  currency: string;
  failures: string | null;
  createdAt: string;
  recipient: PaystackRecipient;
  reference: string;
  updatedAt: string;
  titan_code: string | null;
  fee_charged: number;
  integration: PaystackIntegration;
  transfer_code: string;
  source_details: string | null;
  transferred_at: string | null;
  gateway_response: string | null;
}

/* ---------------- Recipient ---------------- */

export interface PaystackRecipient {
  id: number;
  name: string;
  type: string;
  email: string | null;
  active: boolean;
  domain: string;
  details: RecipientDetails;
  currency: string;
  metadata: any | null;
  createdAt: string;
  updatedAt: string;
  is_deleted: boolean;
  description: string | null;
  integration: number;
  recipient_code: string;
}

export interface RecipientDetails {
  bank_code: string;
  bank_name: string;
  account_name: string;
  account_number: string;
  authorization_code: string | null;
}

/* ---------------- Integration ---------------- */

export interface PaystackIntegration {
  id: number;
  is_live: boolean;
  logo_path: string;
  business_name: string;
}
