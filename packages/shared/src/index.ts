export type TenantId = string;
export type LocationId = string;
export type ProviderId = string;
export type ClientId = string;
export type ConversationId = string;
export type AppointmentId = string;

export interface TenantConfig {
  id: TenantId;
  name: string;
  domain?: string;
  theme?: {
    primary: string;
    secondary: string;
    logoUrl?: string;
    fontFamily?: string;
  };
  ai?: {
    tone?: "professional" | "friendly" | "authoritative";
    languages?: ("en" | "es")[];
  };
}

export interface AvailabilityQuery {
  tenantId: TenantId;
  locationId?: LocationId;
  providerId?: ProviderId;
  startIso: string;
  endIso: string;
  timezone?: string;
}

export interface AvailabilitySlot {
  startIso: string;
  endIso: string;
  providerId: ProviderId;
  locationId: LocationId;
}

export interface AppointmentRequest {
  tenantId: TenantId;
  clientId: ClientId;
  providerId?: ProviderId;
  locationId?: LocationId;
  startIso: string;
  endIso: string;
  note?: string;
}

export interface ChatMessage {
  id: string;
  conversationId: ConversationId;
  role: "user" | "assistant" | "system";
  content: string;
  language?: "en" | "es";
  sentiment?: "positive" | "neutral" | "negative";
  intents?: string[];
  createdAtIso: string;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

// Referral & Loyalty
export interface ReferralCreateRequest {
  tenantId: TenantId;
  referrerClientId: ClientId;
  refereeEmailOrPhone: string;
}
export interface ReferralCreateResult {
  referralCode: string;
  rewardAmountCents: number;
}
export interface LoyaltyPoints {
  clientId: ClientId;
  points: number;
  tier: "bronze" | "silver" | "gold";
}
export interface LoyaltyRedeemRequest {
  clientId: ClientId;
  pointsToRedeem: number;
}
export interface LoyaltyRedeemResult {
  success: boolean;
  remainingPoints: number;
}

// Social
export interface SocialUtmLinkRequest {
  tenantId: TenantId;
  campaign: string;
  medium: "instagram" | "facebook" | "tiktok";
}
export interface SocialUtmLink {
  url: string;
}

// Finance
export interface InvoiceCreateRequest {
  tenantId: TenantId;
  clientId: ClientId;
  amountCents: number;
  description: string;
}
export interface InvoiceCreateResult {
  invoiceId: string;
  status: "created" | "sent";
}
