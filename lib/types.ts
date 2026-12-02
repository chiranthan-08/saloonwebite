export type BranchStatus = "operational" | "upcoming";

export interface Branch {
  id: string;
  name: string;
  slug: string;
  status: BranchStatus;
  landmark: string;
  streetAddress: string;
  addressVerified: boolean;
  phone: string;
  secondaryPhone?: string;
  whatsappNumber: string;
  whatsappVerified: boolean;
  openingHours: string;
  hoursVerified: boolean;
  googleMapsUrl: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  googleRating?: number;
  instagramUrl?: string;
  image: string;
  notes?: string;
}

export type ServiceAudience = "women" | "men" | "skincare" | "haircare";

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceAudience;
  categoryLabel: string;
  description: string;
  priceLabel: string;
  priceVerified: boolean;
  durationLabel: string;
  durationVerified: boolean;
  availableBranchIds: string[];
  availabilityVerified: boolean;
  image: string;
  featuredOnHome?: boolean;
  managementNote?: string;
}

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  badge: string;
  eligibleBranchIds: string[];
  eligibilityLabel: string;
  terms: string[];
  requiresManagementApproval: boolean;
  published: boolean;
  startsAt?: string;
  expiresAt?: string;
  featuredOnHome?: boolean;
  serviceId?: string;
}

export interface PrivilegeTier {
  id: "silver" | "gold" | "diamond";
  name: string;
  priceInr: number;
  tagline: string;
  accentColor: string;
  benefits: string[];
  benefitsConfirmed: boolean;
  validityPeriod: string;
  renewalConditions: string;
  discountEligibility: string;
  branchAvailability: string;
  terms: string[];
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  branchId: string;
  branchName: string;
  quote: string;
  rating?: number;
  verifiedByManagement: boolean;
  published: boolean;
  sourceLabel?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  isBrandPlaceholder: boolean;
  captionNote: string;
}

export interface BrandSettings {
  brandName: string;
  tagline: string;
  city: string;
  centralWhatsappNumber: string;
  centralWhatsappConfirmed: boolean;
  contactEmail: string;
  instagramUrl: string;
  youtubeUrl: string;
  aboutIntro: string;
  aboutPhilosophy: string;
  aboutConfirmationNote: string;
  heroAnnouncement: string;
  showUpcomingBranch: boolean;
  upcomingBranchConfirmed: boolean;
  kannadaEnabled: boolean;
}

export interface CmsData {
  updatedAt: string;
  brand: BrandSettings;
  branches: Branch[];
  services: ServiceItem[];
  offers: OfferItem[];
  privilegeTiers: PrivilegeTier[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
}

export type SubmissionStatus =
  | "Awaiting Confirmation"
  | "Contacted"
  | "Confirmed"
  | "Cancelled";

export interface AppointmentSubmission {
  id: string;
  referenceNumber: string;
  branchId: string;
  branchName: string;
  serviceName: string;
  customerName: string;
  mobile: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  consentAccepted: boolean;
  status: SubmissionStatus;
  createdAt: string;
}

export interface MembershipSubmission {
  id: string;
  referenceNumber: string;
  tierId: "silver" | "gold" | "diamond";
  tierName: string;
  preferredBranchId: string;
  preferredBranchName: string;
  customerName: string;
  mobile: string;
  email?: string;
  notes?: string;
  consentAccepted: boolean;
  status: SubmissionStatus;
  createdAt: string;
}

export type AnalyticsEventName =
  | "branch_select"
  | "phone_click"
  | "whatsapp_click"
  | "appointment_submit"
  | "offer_view"
  | "membership_enquiry";

export interface AnalyticsEvent {
  id: string;
  event: AnalyticsEventName;
  label: string;
  branchId?: string;
  path: string;
  createdAt: string;
}

export interface SubmissionsStore {
  appointments: AppointmentSubmission[];
  memberships: MembershipSubmission[];
  analytics: AnalyticsEvent[];
}
