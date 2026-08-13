export type CategoryType = 
  | 'all'
  | 'general_store'
  | 'jewellery'
  | 'fashion_cloth'
  | 'utensil_shoe'
  | 'legal_lawyer'
  | 'hospital_clinic'
  | 'corporate_realestate'
  | 'raw_materials_construction'
  | 'tour_travel_transport'
  | 'music_dance_coaching'
  | 'school_admission'
  | 'mobile_electronics'
  | 'jobs_other';

export type CardFormat = 'visiting_card' | 'poster' | 'banner' | 'digital_vcard';

export interface BusinessCard {
  id: string;
  title: string;
  ownerName: string;
  category: CategoryType;
  cardFormat: CardFormat;
  tagline: string;
  description: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  timing?: string;
  servicesOrProducts: string[];
  specifications?: Record<string, string>;
  badge: 'Me + U Verified' | 'Featured' | 'New Registration' | 'Pending Verification';
  paidFee: number; // Mandatory ₹500
  paymentStatus: 'pending' | 'verified';
  paymentTxnId?: string;
  upiRef?: string;
  createdAt: string;
  themeColor: string;
  designTemplate: 'modern' | 'luxury' | 'corporate' | 'creative' | 'industrial' | 'classic';
  registrationCode: string; // "MEU-XXXXXX"
}

export interface RegistrationForm {
  title: string;
  ownerName: string;
  category: CategoryType;
  cardFormat: CardFormat;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  timing: string;
  servicesOrProductsString: string; // Comma separated
  specificationsString: string; // Key-value pairs
  themeColor: string;
  designTemplate: 'modern' | 'luxury' | 'corporate' | 'creative' | 'industrial' | 'classic';
  // Payment fields
  upiRef: string;
  paymentTxnId: string;
  paymentMethod: 'upi_qr' | 'account_transfer' | 'gpay_phonepe';
}

export interface AiGenerateRequest {
  businessName: string;
  category: string;
  keywords?: string;
  targetAudience?: string;
  type: 'tagline' | 'full_card_details' | 'poster_copy';
}

export interface AiGenerateResponse {
  tagline?: string;
  description?: string;
  suggestedServices?: string[];
  suggestedTheme?: string;
  posterHeadline?: string;
  posterBullets?: string[];
  callToAction?: string;
  error?: string;
}

export interface PaymentDetails {
  accountName: string;
  accountNumber?: string;
  bankName?: string;
  branchName?: string;
  ifscCode?: string;
  upiId?: string;
  qrImageUrl: string;
  feeAmount: number;
  currency: string;
  adminKeyConfigured?: boolean;
}
