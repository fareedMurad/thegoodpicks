// ─── Product ──────────────────────────────────────────────────────────────────
export interface IProduct {
  _id?: string;
  externalId: string;
  sourceNetwork: "cj" | "awin" | "rakuten" | "impact" | "direct" | "manual";
  merchantId: string;
  merchantName: string;
  title: string;
  description: string;
  images: string[];
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  discountPercent?: number;
  availability: "in_stock" | "out_of_stock" | "limited" | "unknown";
  productUrl: string;
  affiliateUrl: string;
  specifications?: Record<string, string>;
  rating?: number;
  reviewCount?: number;
  tags?: string[];
  isFeatured?: boolean;
  isHidden?: boolean;
  rewardsEligible?: boolean;
  rewardPercent?: number;
  commissionPercent?: number;
  feedUpdatedAt: Date;
  lastCheckedAt?: Date;
  status: "active" | "expired" | "deleted" | "out_of_stock";
  createdAt?: Date;
  updatedAt?: Date;
}

// ─── Category ─────────────────────────────────────────────────────────────────
export interface ICategory {
  _id?: string;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  image?: string;
  parentSlug?: string;
  sortOrder?: number;
  isActive: boolean;
}

// ─── User / Account ───────────────────────────────────────────────────────────
export interface IUser {
  _id?: string;
  email: string;
  passwordHash: string;
  firstName?: string;
  lastName?: string;
  role: "user" | "admin";
  emailVerified: boolean;
  emailVerificationToken?: string;
  passwordResetToken?: string;
  passwordResetExpiry?: Date;
  favoriteProducts?: string[];
  marketingEmailConsent: boolean;
  marketingSmsConsent: boolean;
  consentTimestamp?: Date;
  consentSource?: string;
  phoneNumber?: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletionRequestedAt?: Date;
}

// ─── Rewards ──────────────────────────────────────────────────────────────────
export type RewardStatus = "pending" | "confirmed" | "rejected" | "payable" | "paid" | "reversed";

export interface IRewardTransaction {
  _id?: string;
  userId: string;
  conversionId: string;
  affiliateNetwork: string;
  merchantName: string;
  productTitle?: string;
  saleAmount: number;
  commissionAmount: number;
  rewardAmount: number;
  rewardPercent: number;
  currency: string;
  status: RewardStatus;
  statusHistory: { status: RewardStatus; timestamp: Date; note?: string }[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IRewardBalance {
  _id?: string;
  userId: string;
  pendingBalance: number;
  confirmedBalance: number;
  paidBalance: number;
  currency: string;
  updatedAt?: Date;
}

// ─── Affiliate / Click Tracking ───────────────────────────────────────────────
export interface IClickEvent {
  _id?: string;
  sessionId: string;
  userId?: string;
  productId: string;
  affiliateNetwork: string;
  merchantId: string;
  affiliateUrl: string;
  referrer?: string;
  userAgent?: string;
  ipHash?: string;
  createdAt?: Date;
}

export interface IConversionEvent {
  _id?: string;
  clickEventId?: string;
  userId?: string;
  affiliateNetwork: string;
  networkTransactionId: string;
  merchantId: string;
  merchantName: string;
  saleAmount: number;
  commissionAmount: number;
  currency: string;
  status: "pending" | "approved" | "rejected" | "reversed";
  rewardCreated: boolean;
  rawPayload?: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
}

// ─── Affiliate Network ────────────────────────────────────────────────────────
export interface IAffiliateNetwork {
  _id?: string;
  name: string;
  slug: string;
  apiStatus: "active" | "pending" | "disabled";
  lastSyncAt?: Date;
  lastSyncStatus?: "success" | "partial" | "failed";
  productCount?: number;
  totalClicks?: number;
  totalConversions?: number;
  totalCommission?: number;
  config?: Record<string, string>;
}

// ─── Subscriber ───────────────────────────────────────────────────────────────
export interface ISubscriber {
  _id?: string;
  email: string;
  firstName?: string;
  emailConsent: boolean;
  smsConsent: boolean;
  phoneNumber?: string;
  consentTimestamp: Date;
  consentSource: string;
  verificationToken?: string;
  emailVerified: boolean;
  status: "active" | "unsubscribed" | "bounced" | "complained";
  preferences?: {
    deals: boolean;
    weeklyDigest: boolean;
    promotions: boolean;
  };
  unsubscribedAt?: Date;
  createdAt?: Date;
}

// ─── Lead Campaign ────────────────────────────────────────────────────────────
export interface ILeadCampaign {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  advertiser: string;
  affiliateNetwork: string;
  trackedUrl: string;
  campaignType: "free_trial" | "registration" | "financial" | "insurance" | "subscription" | "other";
  payoutAmount?: number;
  currency: string;
  isActive: boolean;
  requiresDisclosure?: string;
  geoTargets?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

// ─── Feed Sync Log ─────────────────────────────────────────────────────────────
export interface IFeedSyncLog {
  _id?: string;
  network: string;
  startedAt: Date;
  finishedAt?: Date;
  status: "running" | "success" | "partial" | "failed";
  productsProcessed: number;
  productsAdded: number;
  productsUpdated: number;
  productsDeactivated: number;
  errors: string[];
}
