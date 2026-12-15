export type CurrencyCode = 'KES' | 'USD';

export type CatalogueCategoryId =
  | 'web-development'
  | 'ecommerce'
  | 'custom-software'
  | 'hosting'
  | 'domains'
  | 'seo'
  | 'maintenance'
  | 'graphic-design';

export type BillingCycle = 'one-time' | 'monthly' | 'annual';

export type ServiceCategory =
  | 'business-website'
  | 'web-application'
  | 'ecommerce'
  | 'landing-page'
  | 'maintenance'
  | 'redesign';

export interface PackagePrice {
  kes: {
    amount: number;
    display: string;
    isFrom?: boolean;
  };
  usd: {
    amount: number;
    display: string;
    isFrom?: boolean;
  };
}

export interface PricingPackage {
  id: string;
  categoryId: CatalogueCategoryId;
  name: string;
  tagline: string;
  badge?: 'Most Popular' | 'Best Value';
  billingCycle: BillingCycle;
  price: PackagePrice;
  pageOrServiceLimit: string;
  supportLevel: string;
  idealCustomer: string;
  timeline: string;
  features: string[];
  deliverablesNote?: string;
}

export interface ServiceCategoryMeta {
  id: CatalogueCategoryId;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  billingNote: string;
  policyNote: string;
  route: string;
}

export interface DomainPricingItem {
  id: string;
  extension: string;
  kesDisplay: string;
  kesAmount: number | null;
  usdDisplay: string;
  usdAmount: number | null;
  notes: string;
}

export interface AddonServiceItem {
  id: string;
  name: string;
  description: string;
  kesAmount: number;
  kesDisplay: string;
  usdAmount: number;
  usdDisplay: string;
  isFrom: boolean;
}

export interface ServiceItem {
  id: ServiceCategory;
  title: string;
  tagline: string;
  problemSolved: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  startingPriceKES: string;
  startingPriceUSD: string;
  idealFor: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: ServiceCategory;
  categoryLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  featured: boolean;
  deliverables: string[];
  year: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  inquiryType: 'consultation' | 'general' | 'custom-quote';
  message: string;
  preferredContact: 'email' | 'whatsapp' | 'phone';
  privacyConsent: boolean;
}

export interface QuoteFormData {
  contactName: string;
  businessName?: string;
  email: string;
  phone: string;
  selectedService: string;
  selectedPackage: string;
  budgetRange: string;
  currency: CurrencyCode;
  timeline?: string;
  projectDescription: string;
  privacyConsent: boolean;
}
