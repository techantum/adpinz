// Generated from the Adpinz database schema.
import type { Decimal, InputJsonValue, JsonValue } from "./values";

export type KycStatus = "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
export type ListingStatus = "DRAFT" | "ACTIVE" | "PAUSED";
export type ApprovalStatus = "PENDING" | "APPROVED" | "REJECTED";
export type AvailabilityStatus = "AVAILABLE" | "BOOKED" | "BLOCKED";
export type BookingStatus = "PENDING" | "CONFIRMED" | "IN_EXECUTION" | "COMPLETED" | "CANCELLED";
export type PaymentMethod = "UPI" | "CARD" | "NETBANKING" | "PO_NEFT";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type EnquiryStatus = "NEW" | "QUOTED" | "CLOSED";
export type QuotationStatus = "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED";
export type AccountStatus = "ACTIVE" | "SUSPENDED" | "INACTIVE";
export type OnboardingStatus = "PENDING_ROLE" | "PENDING_PROFILE" | "COMPLETE";
export type ProviderOnboardingStatus =
  | "PROFILE_INCOMPLETE"
  | "DRAFT"
  | "VERIFICATION_PENDING"
  | "SUBMITTED_FOR_APPROVAL"
  | "UNDER_REVIEW"
  | "CHANGES_REQUIRED"
  | "RESUBMITTED"
  | "APPROVED"
  | "REJECTED"
  | "SUSPENDED"
  | "INACTIVE"
  | "ARCHIVED";
export type PartnerAccountStatus = "ACTIVE" | "SUSPENDED" | "INACTIVE" | "ARCHIVED";
export type PartnerDocumentStatus =
  | "NOT_UPLOADED"
  | "UPLOADED"
  | "UNDER_REVIEW"
  | "VERIFIED"
  | "CORRECTION_REQUIRED"
  | "REJECTED"
  | "EXPIRED"
  | "NOT_APPLICABLE";
export type PartnerChangeRequestType = "ADDITIONAL_SERVICES" | "SENSITIVE_PROFILE_CHANGE" | "DOCUMENT_RENEWAL";
export type PartnerChangeRequestStatus = "PENDING" | "APPROVED" | "REJECTED" | "CHANGES_REQUIRED";
export type OtpPurpose = "EMAIL_LOGIN" | "MOBILE_VERIFY" | "EMAIL_CHANGE" | "MOBILE_CHANGE" | "STEP_UP" | "IDENTITY_CHECK";
export type InvitationStatus = "PENDING" | "ACCEPTED" | "EXPIRED" | "REVOKED";
export type CatalogStatus = "DRAFT" | "ACTIVE" | "INACTIVE" | "ARCHIVED";
export type AgentRelationshipStatus = "INVITED" | "ACTIVE" | "INACTIVE" | "SUSPENDED" | "REMOVED";
export type BookingSource = "ADPINZ_B2C" | "PARTNER_ONLINE" | "PARTNER_MANUAL" | "AGENT" | "EXTERNAL_API" | "PARTNER_MICROSITE";
export type BookingChannel = "B2C" | "B2B_AGENT" | "B2B_PARTNER";

export type User = {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  phoneCountryCode: string | null;
  phoneVerifiedAt: Date | null;
  avatarUrl: string | null;
  googleId: string | null;
  emailVerified: Date | null;
  activeRoleId: string | null;
  status: AccountStatus;
  onboardingStatus: OnboardingStatus;
  city: string | null;
  companyName: string | null;
  termsAcceptedAt: Date | null;
  pendingEmail: string | null;
  createdAt: Date;
};

export type UserRole = {
  userId: string;
  roleId: string;
};

export type OtpToken = {
  id: string;
  destination: string;
  purpose: OtpPurpose;
  code: string;
  expiresAt: Date;
  attempts: number;
  consumedAt: Date | null;
  createdAt: Date;
};

export type OtpThrottle = {
  id: string;
  destination: string;
  purpose: OtpPurpose;
  sendCount: number;
  windowStart: Date;
  lastSentAt: Date;
  lockedUntil: Date | null;
};

export type AuthActivity = {
  id: string;
  userId: string | null;
  email: string | null;
  action: string;
  detail: string | null;
  createdAt: Date;
};

export type StepUpGrant = {
  id: string;
  userId: string;
  expiresAt: Date;
  createdAt: Date;
};

export type ProviderMembership = {
  id: string;
  providerId: string;
  userId: string;
  roleTitle: string;
  status: string;
  createdAt: Date;
};

export type Invitation = {
  id: string;
  email: string;
  providerId: string;
  roleTitle: string;
  invitedById: string;
  status: InvitationStatus;
  expiresAt: Date;
  createdAt: Date;
};

export type Role = {
  id: string;
  name: string;
  slug: string;
  description: string;
  isSystem: boolean;
};

export type FeaturePermission = {
  id: string;
  roleId: string;
  moduleKey: string;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
};

export type ServiceCategory = {
  id: string;
  name: string;
  slug: string;
  code: string;
  icon: string;
  imagePath: string | null;
  description: string;
  displayOrder: number;
  isActive: boolean;
  isFeatured: boolean;
  status: CatalogStatus;
};

export type Genre = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  icon: string;
  filterSchemaJson: JsonValue;
  isActive: boolean;
  webNav: boolean;
  providerEnabled: boolean;
};

export type ListingTemplate = {
  id: string;
  genreId: string;
  categoryId: string;
  name: string;
  fieldsSchemaJson: JsonValue;
};

export type ServiceProvider = {
  id: string;
  userId: string;
  companyName: string;
  slug: string;
  partnerCode: string | null;
  previousSlug: string | null;
  contactName: string;
  partnerType: string;
  primaryCategory: string;
  servicesJson: JsonValue;
  gstNumber: string;
  panNumber: string;
  kycStatus: KycStatus;
  onboardingStatus: ProviderOnboardingStatus;
  accountStatus: string;
  applicationId: string | null;
  businessType: string;
  brandName: string;
  designation: string;
  alternatePhone: string;
  gstStatus: string;
  onboardingDataJson: JsonValue;
  approvedServicesJson: JsonValue;
  submittedAt: Date | null;
  submissionVersion: number;
  approvedAt: Date | null;
  approvedById: string | null;
  approvalComments: string;
  rejectedAt: Date | null;
  rejectedById: string | null;
  rejectionReason: string;
  rejectionNotes: string;
  resubmissionAllowed: boolean;
  approvalWelcomeSeenAt: Date | null;
  commissionRate: Decimal;
  address: string;
  state: string;
  city: string;
  pinCode: string;
  loginEnabled: boolean;
  manageOrdersViewOnly: boolean;
  isDraft: boolean;
  bankAccount: string;
  logoPath: string | null;
  heroPath: string | null;
  description: string;
  isVerified: boolean;
  preferencesJson: JsonValue;
};

export type PartnerDocumentRequirement = {
  id: string;
  name: string;
  code: string;
  description: string;
  businessTypesJson: JsonValue;
  categoriesJson: JsonValue;
  subcategoriesJson: JsonValue;
  gstRequiredOnly: boolean;
  isMandatory: boolean;
  acceptedFormatsJson: JsonValue;
  maxFileSizeMb: number;
  expiryDateRequired: boolean;
  documentNumberRequired: boolean;
  acceptedAlternatives: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type PartnerDocument = {
  id: string;
  providerId: string;
  requirementId: string | null;
  documentCode: string;
  documentName: string;
  fileName: string;
  storageKey: string;
  mimeType: string;
  fileSize: number;
  documentNumber: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  status: string;
  reviewerId: string | null;
  reviewedAt: Date | null;
  reviewerComments: string;
  correctionReason: string;
  version: number;
  isCurrent: boolean;
  uploadedById: string | null;
  uploadedAt: Date;
};

export type PartnerChangeRequest = {
  id: string;
  providerId: string;
  requestType: string;
  status: string;
  payloadJson: JsonValue;
  supportingDocsJson: JsonValue;
  requestedById: string;
  reviewedById: string | null;
  reviewerComments: string;
  createdAt: Date;
  reviewedAt: Date | null;
};

export type PartnerCommissionRule = {
  id: string;
  locationScope: string;
  state: string;
  city: string;
  mediumType: string;
  mediaType: string;
  partnerScope: string;
  partnerIdsJson: JsonValue;
  commissionType: string;
  commissionRate: Decimal;
  validFrom: Date | null;
  validTo: Date | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Subcategory = {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  code: string;
  icon: string;
  coverImagePath: string | null;
  description: string;
  displayOrder: number;
  status: CatalogStatus;
  usesDynamicListingForm: boolean;
  configJson: JsonValue;
  createdAt: Date;
  updatedAt: Date;
};

export type CatalogMaterial = {
  id: string;
  name: string;
  code: string;
  description: string;
  imagePath: string | null;
  isActive: boolean;
};

export type CatalogInclusion = {
  id: string;
  name: string;
  code: string;
  description: string;
  displayOrder: number;
  isActive: boolean;
};

export type MediaListing = {
  id: string;
  providerId: string;
  categoryId: string;
  genreId: string;
  subcategoryId: string | null;
  title: string;
  slug: string;
  city: string;
  area: string;
  address: string;
  dimensions: string;
  illumination: string;
  pricePerMonth: Decimal;
  status: ListingStatus;
  approvalStatus: ApprovalStatus;
  attributesJson: JsonValue;
  imagesJson: JsonValue;
  createdAt: Date;
};

export type ListingAvailability = {
  id: string;
  listingId: string;
  startDate: Date;
  endDate: Date;
  status: AvailabilityStatus;
};

export type Customer = {
  id: string;
  providerId: string | null;
  userId: string | null;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  city: string | null;
  address: string | null;
};

export type Partner = {
  id: string;
  providerId: string;
  userId: string | null;
  name: string;
  email: string;
  phone: string | null;
  roleTitle: string;
  status: string;
};

export type Agent = {
  id: string;
  userId: string;
  agentCode: string | null;
  slug: string;
  previousSlug: string | null;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  city: string | null;
  address: string | null;
  status: AccountStatus;
  createdAt: Date;
};

export type PartnerAgentRelationship = {
  id: string;
  partnerId: string;
  agentId: string;
  status: AgentRelationshipStatus;
  invitedAt: Date;
  acceptedAt: Date | null;
  activatedAt: Date | null;
  deactivatedAt: Date | null;
  createdById: string;
  notes: string | null;
  permissionsJson: JsonValue;
  loginEnabled: boolean;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  body: string;
  href: string | null;
  readAt: Date | null;
  createdAt: Date;
};

export type AuditEvent = {
  id: string;
  actorId: string | null;
  partnerId: string | null;
  action: string;
  entityType: string;
  entityId: string | null;
  detail: string | null;
  createdAt: Date;
};

export type MasterDropdown = {
  id: string;
  groupKey: string;
  groupLabel: string;
  moduleName: string;
  label: string;
  value: string;
  parentValue: string;
  displayOrder: number;
  metaJson: JsonValue;
  isActive: boolean;
};

export type Enquiry = {
  id: string;
  providerId: string;
  customerId: string | null;
  listingId: string | null;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: Date;
};

export type Quotation = {
  id: string;
  enquiryId: string | null;
  providerId: string;
  customerId: string | null;
  title: string;
  status: QuotationStatus;
  subtotal: Decimal;
  gstAmount: Decimal;
  total: Decimal;
  createdAt: Date;
};

export type QuotationItem = {
  id: string;
  quotationId: string;
  listingId: string | null;
  description: string;
  months: number;
  unitPrice: Decimal;
  amount: Decimal;
};

export type CartItem = {
  id: string;
  userId: string;
  listingId: string;
  durationMonths: number;
  startDate: Date;
  customOptionsJson: JsonValue | null;
};

export type Campaign = {
  id: string;
  name: string;
  advertiserId: string;
  brandName: string;
  status: string;
  createdAt: Date;
};

export type Booking = {
  id: string;
  campaignId: string | null;
  campaignName: string;
  advertiserId: string;
  providerId: string;
  listingId: string;
  customerId: string | null;
  startDate: Date;
  endDate: Date;
  subtotal: Decimal;
  discount: Decimal;
  gstAmount: Decimal;
  totalAmount: Decimal;
  status: BookingStatus;
  source: BookingSource;
  channel: BookingChannel;
  agentId: string | null;
  createdAt: Date;
};

export type Payment = {
  id: string;
  bookingId: string;
  providerId: string | null;
  transactionId: string;
  paymentMethod: PaymentMethod;
  amount: Decimal;
  status: PaymentStatus;
  paidAt: Date | null;
  notes: string | null;
};

export type Invoice = {
  id: string;
  bookingId: string;
  invoiceNumber: string;
  amount: Decimal;
  gstAmount: Decimal;
  issuedAt: Date;
};

export type SiteProof = {
  id: string;
  bookingId: string;
  imagePath: string;
  gpsCoords: string | null;
  notes: string | null;
  uploadedAt: Date;
};

export type SiteBranding = {
  id: string;
  logoLightPath: string;
  logoDarkPath: string;
  faviconPath: string;
  primaryColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  phone: string;
  email: string;
  address: string;
  socialLinksJson: JsonValue;
  configJson: JsonValue;
};

export type CmsPage = {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  ogImagePath: string | null;
  sectionsJson: JsonValue;
  footerScripts: string | null;
  isPublished: boolean;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  createdAt: Date;
};

export type PlatformSetting = {
  id: string;
  gstRate: Decimal;
  defaultCommission: Decimal;
  currency: string;
  otpExpiryMinutes: number;
  otpMaxAttempts: number;
  otpMaxResends: number;
  resendCooldownSeconds: number;
  stepUpMinutes: number;
  highValueBookingAmount: Decimal;
};

export type CheckoutIntent = {
  id: string;
  userId: string;
  razorpayOrderId: string;
  campaignName: string;
  brandName: string;
  paymentMethod: PaymentMethod;
  amount: Decimal;
  status: string;
  resultJson: JsonValue | null;
  createdAt: Date;
};

export type Models = {
  User: {
    row: User;
    relations: {
      activeRole: { target: "Role"; list: false; optional: true };
      roles: { target: "UserRole"; list: true; optional: false };
      provider: { target: "ServiceProvider"; list: false; optional: true };
      memberships: { target: "ProviderMembership"; list: true; optional: false };
      customer: { target: "Customer"; list: false; optional: true };
      partner: { target: "Partner"; list: false; optional: true };
      agent: { target: "Agent"; list: false; optional: true };
      cartItems: { target: "CartItem"; list: true; optional: false };
      campaigns: { target: "Campaign"; list: true; optional: false };
      bookings: { target: "Booking"; list: true; optional: false };
      activities: { target: "AuthActivity"; list: true; optional: false };
      invitations: { target: "Invitation"; list: true; optional: false };
      createdAgentLinks: { target: "PartnerAgentRelationship"; list: true; optional: false };
      notifications: { target: "Notification"; list: true; optional: false };
      auditEvents: { target: "AuditEvent"; list: true; optional: false };
      stepUpGrants: { target: "StepUpGrant"; list: true; optional: false };
      checkoutIntents: { target: "CheckoutIntent"; list: true; optional: false };
    };
    create: {
      id?: string;
      email: string;
      name: string;
      phone?: string | null;
      phoneCountryCode?: string | null;
      phoneVerifiedAt?: Date | string | null;
      avatarUrl?: string | null;
      googleId?: string | null;
      emailVerified?: Date | string | null;
      activeRoleId?: string | null;
      status?: AccountStatus;
      onboardingStatus?: OnboardingStatus;
      city?: string | null;
      companyName?: string | null;
      termsAcceptedAt?: Date | string | null;
      pendingEmail?: string | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      email?: string;
      name?: string;
      phone?: string | null;
      phoneCountryCode?: string | null;
      phoneVerifiedAt?: Date | string | null;
      avatarUrl?: string | null;
      googleId?: string | null;
      emailVerified?: Date | string | null;
      activeRoleId?: string | null;
      status?: AccountStatus;
      onboardingStatus?: OnboardingStatus;
      city?: string | null;
      companyName?: string | null;
      termsAcceptedAt?: Date | string | null;
      pendingEmail?: string | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  UserRole: {
    row: UserRole;
    relations: {
      user: { target: "User"; list: false; optional: false };
      role: { target: "Role"; list: false; optional: false };
    };
    create: {
      userId: string;
      roleId: string;
    };
    update: {
      userId?: string;
      roleId?: string;
    };
    compound: {
      userId_roleId?: { userId: string; roleId: string };
    };
  };
  OtpToken: {
    row: OtpToken;
    relations: Record<never, never>;
    create: {
      id?: string;
      destination: string;
      purpose?: OtpPurpose;
      code: string;
      expiresAt: Date | string;
      attempts?: number;
      consumedAt?: Date | string | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      destination?: string;
      purpose?: OtpPurpose;
      code?: string;
      expiresAt?: Date | string;
      attempts?: number | { increment: number } | { decrement: number };
      consumedAt?: Date | string | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  OtpThrottle: {
    row: OtpThrottle;
    relations: Record<never, never>;
    create: {
      id?: string;
      destination: string;
      purpose: OtpPurpose;
      sendCount?: number;
      windowStart?: Date | string;
      lastSentAt?: Date | string;
      lockedUntil?: Date | string | null;
    };
    update: {
      id?: string;
      destination?: string;
      purpose?: OtpPurpose;
      sendCount?: number | { increment: number } | { decrement: number };
      windowStart?: Date | string;
      lastSentAt?: Date | string;
      lockedUntil?: Date | string | null;
    };
    compound: {
      destination_purpose?: { destination: string; purpose: OtpPurpose };
    };
  };
  AuthActivity: {
    row: AuthActivity;
    relations: {
      user: { target: "User"; list: false; optional: true };
    };
    create: {
      id?: string;
      userId?: string | null;
      email?: string | null;
      action: string;
      detail?: string | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      userId?: string | null;
      email?: string | null;
      action?: string;
      detail?: string | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  StepUpGrant: {
    row: StepUpGrant;
    relations: {
      user: { target: "User"; list: false; optional: false };
    };
    create: {
      id?: string;
      userId: string;
      expiresAt: Date | string;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      userId?: string;
      expiresAt?: Date | string;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  ProviderMembership: {
    row: ProviderMembership;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
      user: { target: "User"; list: false; optional: false };
    };
    create: {
      id?: string;
      providerId: string;
      userId: string;
      roleTitle?: string;
      status?: string;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      providerId?: string;
      userId?: string;
      roleTitle?: string;
      status?: string;
      createdAt?: Date | string;
    };
    compound: {
      providerId_userId?: { providerId: string; userId: string };
    };
  };
  Invitation: {
    row: Invitation;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
      invitedBy: { target: "User"; list: false; optional: false };
    };
    create: {
      id?: string;
      email: string;
      providerId: string;
      roleTitle: string;
      invitedById: string;
      status?: InvitationStatus;
      expiresAt: Date | string;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      email?: string;
      providerId?: string;
      roleTitle?: string;
      invitedById?: string;
      status?: InvitationStatus;
      expiresAt?: Date | string;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  Role: {
    row: Role;
    relations: {
      permissions: { target: "FeaturePermission"; list: true; optional: false };
      users: { target: "UserRole"; list: true; optional: false };
      activeUsers: { target: "User"; list: true; optional: false };
    };
    create: {
      id?: string;
      name: string;
      slug: string;
      description: string;
      isSystem?: boolean;
    };
    update: {
      id?: string;
      name?: string;
      slug?: string;
      description?: string;
      isSystem?: boolean;
    };
    compound: Record<never, never>;
  };
  FeaturePermission: {
    row: FeaturePermission;
    relations: {
      role: { target: "Role"; list: false; optional: false };
    };
    create: {
      id?: string;
      roleId: string;
      moduleKey: string;
      canView?: boolean;
      canCreate?: boolean;
      canEdit?: boolean;
      canDelete?: boolean;
    };
    update: {
      id?: string;
      roleId?: string;
      moduleKey?: string;
      canView?: boolean;
      canCreate?: boolean;
      canEdit?: boolean;
      canDelete?: boolean;
    };
    compound: {
      roleId_moduleKey?: { roleId: string; moduleKey: string };
    };
  };
  ServiceCategory: {
    row: ServiceCategory;
    relations: {
      genres: { target: "Genre"; list: true; optional: false };
      listings: { target: "MediaListing"; list: true; optional: false };
      templates: { target: "ListingTemplate"; list: true; optional: false };
      subcategories: { target: "Subcategory"; list: true; optional: false };
    };
    create: {
      id?: string;
      name: string;
      slug: string;
      code?: string;
      icon: string;
      imagePath?: string | null;
      description?: string;
      displayOrder?: number;
      isActive?: boolean;
      isFeatured?: boolean;
      status?: CatalogStatus;
    };
    update: {
      id?: string;
      name?: string;
      slug?: string;
      code?: string;
      icon?: string;
      imagePath?: string | null;
      description?: string;
      displayOrder?: number | { increment: number } | { decrement: number };
      isActive?: boolean;
      isFeatured?: boolean;
      status?: CatalogStatus;
    };
    compound: Record<never, never>;
  };
  Genre: {
    row: Genre;
    relations: {
      category: { target: "ServiceCategory"; list: false; optional: false };
      listings: { target: "MediaListing"; list: true; optional: false };
      templates: { target: "ListingTemplate"; list: true; optional: false };
    };
    create: {
      id?: string;
      name: string;
      slug: string;
      categoryId: string;
      icon?: string;
      filterSchemaJson: InputJsonValue;
      isActive?: boolean;
      webNav?: boolean;
      providerEnabled?: boolean;
    };
    update: {
      id?: string;
      name?: string;
      slug?: string;
      categoryId?: string;
      icon?: string;
      filterSchemaJson?: InputJsonValue;
      isActive?: boolean;
      webNav?: boolean;
      providerEnabled?: boolean;
    };
    compound: Record<never, never>;
  };
  ListingTemplate: {
    row: ListingTemplate;
    relations: {
      genre: { target: "Genre"; list: false; optional: false };
      category: { target: "ServiceCategory"; list: false; optional: false };
    };
    create: {
      id?: string;
      genreId: string;
      categoryId: string;
      name: string;
      fieldsSchemaJson: InputJsonValue;
    };
    update: {
      id?: string;
      genreId?: string;
      categoryId?: string;
      name?: string;
      fieldsSchemaJson?: InputJsonValue;
    };
    compound: Record<never, never>;
  };
  ServiceProvider: {
    row: ServiceProvider;
    relations: {
      user: { target: "User"; list: false; optional: false };
      memberships: { target: "ProviderMembership"; list: true; optional: false };
      invitations: { target: "Invitation"; list: true; optional: false };
      listings: { target: "MediaListing"; list: true; optional: false };
      bookings: { target: "Booking"; list: true; optional: false };
      customers: { target: "Customer"; list: true; optional: false };
      partners: { target: "Partner"; list: true; optional: false };
      agentLinks: { target: "PartnerAgentRelationship"; list: true; optional: false };
      enquiries: { target: "Enquiry"; list: true; optional: false };
      payments: { target: "Payment"; list: true; optional: false };
      auditEvents: { target: "AuditEvent"; list: true; optional: false };
      documents: { target: "PartnerDocument"; list: true; optional: false };
      changeRequests: { target: "PartnerChangeRequest"; list: true; optional: false };
    };
    create: {
      id?: string;
      userId: string;
      companyName: string;
      slug: string;
      partnerCode?: string | null;
      previousSlug?: string | null;
      contactName?: string;
      partnerType?: string;
      primaryCategory?: string;
      servicesJson?: InputJsonValue;
      gstNumber: string;
      panNumber?: string;
      kycStatus?: KycStatus;
      onboardingStatus?: ProviderOnboardingStatus;
      accountStatus?: string;
      applicationId?: string | null;
      businessType?: string;
      brandName?: string;
      designation?: string;
      alternatePhone?: string;
      gstStatus?: string;
      onboardingDataJson?: InputJsonValue;
      approvedServicesJson?: InputJsonValue;
      submittedAt?: Date | string | null;
      submissionVersion?: number;
      approvedAt?: Date | string | null;
      approvedById?: string | null;
      approvalComments?: string;
      rejectedAt?: Date | string | null;
      rejectedById?: string | null;
      rejectionReason?: string;
      rejectionNotes?: string;
      resubmissionAllowed?: boolean;
      approvalWelcomeSeenAt?: Date | string | null;
      commissionRate: Decimal | number | string;
      address: string;
      state?: string;
      city?: string;
      pinCode?: string;
      loginEnabled?: boolean;
      manageOrdersViewOnly?: boolean;
      isDraft?: boolean;
      bankAccount?: string;
      logoPath?: string | null;
      heroPath?: string | null;
      description?: string;
      isVerified?: boolean;
      preferencesJson?: InputJsonValue;
    };
    update: {
      id?: string;
      userId?: string;
      companyName?: string;
      slug?: string;
      partnerCode?: string | null;
      previousSlug?: string | null;
      contactName?: string;
      partnerType?: string;
      primaryCategory?: string;
      servicesJson?: InputJsonValue;
      gstNumber?: string;
      panNumber?: string;
      kycStatus?: KycStatus;
      onboardingStatus?: ProviderOnboardingStatus;
      accountStatus?: string;
      applicationId?: string | null;
      businessType?: string;
      brandName?: string;
      designation?: string;
      alternatePhone?: string;
      gstStatus?: string;
      onboardingDataJson?: InputJsonValue;
      approvedServicesJson?: InputJsonValue;
      submittedAt?: Date | string | null;
      submissionVersion?: number | { increment: number } | { decrement: number };
      approvedAt?: Date | string | null;
      approvedById?: string | null;
      approvalComments?: string;
      rejectedAt?: Date | string | null;
      rejectedById?: string | null;
      rejectionReason?: string;
      rejectionNotes?: string;
      resubmissionAllowed?: boolean;
      approvalWelcomeSeenAt?: Date | string | null;
      commissionRate?: Decimal | number | string | { increment: number } | { decrement: number };
      address?: string;
      state?: string;
      city?: string;
      pinCode?: string;
      loginEnabled?: boolean;
      manageOrdersViewOnly?: boolean;
      isDraft?: boolean;
      bankAccount?: string;
      logoPath?: string | null;
      heroPath?: string | null;
      description?: string;
      isVerified?: boolean;
      preferencesJson?: InputJsonValue;
    };
    compound: Record<never, never>;
  };
  PartnerCommissionRule: {
    row: PartnerCommissionRule;
    relations: Record<never, never>;
    create: {
      id?: string;
      locationScope?: string;
      state?: string;
      city?: string;
      mediumType?: string;
      mediaType?: string;
      partnerScope?: string;
      partnerIdsJson?: InputJsonValue;
      commissionType?: string;
      commissionRate: Decimal | number | string;
      validFrom?: Date | string | null;
      validTo?: Date | string | null;
      isActive?: boolean;
      createdAt?: Date | string;
      updatedAt?: Date | string;
    };
    update: {
      id?: string;
      locationScope?: string;
      state?: string;
      city?: string;
      mediumType?: string;
      mediaType?: string;
      partnerScope?: string;
      partnerIdsJson?: InputJsonValue;
      commissionType?: string;
      commissionRate?: Decimal | number | string | { increment: number } | { decrement: number };
      validFrom?: Date | string | null;
      validTo?: Date | string | null;
      isActive?: boolean;
      createdAt?: Date | string;
      updatedAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  Subcategory: {
    row: Subcategory;
    relations: {
      category: { target: "ServiceCategory"; list: false; optional: false };
      listings: { target: "MediaListing"; list: true; optional: false };
    };
    create: {
      id?: string;
      categoryId: string;
      name: string;
      slug: string;
      code: string;
      icon?: string;
      coverImagePath?: string | null;
      description?: string;
      displayOrder?: number;
      status?: CatalogStatus;
      usesDynamicListingForm?: boolean;
      configJson?: InputJsonValue;
      createdAt?: Date | string;
      updatedAt?: Date | string;
    };
    update: {
      id?: string;
      categoryId?: string;
      name?: string;
      slug?: string;
      code?: string;
      icon?: string;
      coverImagePath?: string | null;
      description?: string;
      displayOrder?: number | { increment: number } | { decrement: number };
      status?: CatalogStatus;
      usesDynamicListingForm?: boolean;
      configJson?: InputJsonValue;
      createdAt?: Date | string;
      updatedAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  CatalogMaterial: {
    row: CatalogMaterial;
    relations: Record<never, never>;
    create: {
      id?: string;
      name: string;
      code: string;
      description?: string;
      imagePath?: string | null;
      isActive?: boolean;
    };
    update: {
      id?: string;
      name?: string;
      code?: string;
      description?: string;
      imagePath?: string | null;
      isActive?: boolean;
    };
    compound: Record<never, never>;
  };
  CatalogInclusion: {
    row: CatalogInclusion;
    relations: Record<never, never>;
    create: {
      id?: string;
      name: string;
      code: string;
      description?: string;
      displayOrder?: number;
      isActive?: boolean;
    };
    update: {
      id?: string;
      name?: string;
      code?: string;
      description?: string;
      displayOrder?: number | { increment: number } | { decrement: number };
      isActive?: boolean;
    };
    compound: Record<never, never>;
  };
  MediaListing: {
    row: MediaListing;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
      category: { target: "ServiceCategory"; list: false; optional: false };
      genre: { target: "Genre"; list: false; optional: false };
      subcategory: { target: "Subcategory"; list: false; optional: true };
      availability: { target: "ListingAvailability"; list: true; optional: false };
      cartItems: { target: "CartItem"; list: true; optional: false };
      bookings: { target: "Booking"; list: true; optional: false };
      quotations: { target: "QuotationItem"; list: true; optional: false };
    };
    create: {
      id?: string;
      providerId: string;
      categoryId: string;
      genreId: string;
      subcategoryId?: string | null;
      title: string;
      slug: string;
      city: string;
      area: string;
      address: string;
      dimensions: string;
      illumination: string;
      pricePerMonth: Decimal | number | string;
      status?: ListingStatus;
      approvalStatus?: ApprovalStatus;
      attributesJson: InputJsonValue;
      imagesJson: InputJsonValue;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      providerId?: string;
      categoryId?: string;
      genreId?: string;
      subcategoryId?: string | null;
      title?: string;
      slug?: string;
      city?: string;
      area?: string;
      address?: string;
      dimensions?: string;
      illumination?: string;
      pricePerMonth?: Decimal | number | string | { increment: number } | { decrement: number };
      status?: ListingStatus;
      approvalStatus?: ApprovalStatus;
      attributesJson?: InputJsonValue;
      imagesJson?: InputJsonValue;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  ListingAvailability: {
    row: ListingAvailability;
    relations: {
      listing: { target: "MediaListing"; list: false; optional: false };
    };
    create: {
      id?: string;
      listingId: string;
      startDate: Date | string;
      endDate: Date | string;
      status?: AvailabilityStatus;
    };
    update: {
      id?: string;
      listingId?: string;
      startDate?: Date | string;
      endDate?: Date | string;
      status?: AvailabilityStatus;
    };
    compound: Record<never, never>;
  };
  Customer: {
    row: Customer;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: true };
      user: { target: "User"; list: false; optional: true };
      enquiries: { target: "Enquiry"; list: true; optional: false };
      bookings: { target: "Booking"; list: true; optional: false };
    };
    create: {
      id?: string;
      providerId?: string | null;
      userId?: string | null;
      name: string;
      email: string;
      phone?: string | null;
      company?: string | null;
      city?: string | null;
      address?: string | null;
    };
    update: {
      id?: string;
      providerId?: string | null;
      userId?: string | null;
      name?: string;
      email?: string;
      phone?: string | null;
      company?: string | null;
      city?: string | null;
      address?: string | null;
    };
    compound: Record<never, never>;
  };
  Partner: {
    row: Partner;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
      user: { target: "User"; list: false; optional: true };
    };
    create: {
      id?: string;
      providerId: string;
      userId?: string | null;
      name: string;
      email: string;
      phone?: string | null;
      roleTitle: string;
      status?: string;
    };
    update: {
      id?: string;
      providerId?: string;
      userId?: string | null;
      name?: string;
      email?: string;
      phone?: string | null;
      roleTitle?: string;
      status?: string;
    };
    compound: Record<never, never>;
  };
  Agent: {
    row: Agent;
    relations: {
      user: { target: "User"; list: false; optional: false };
      relationships: { target: "PartnerAgentRelationship"; list: true; optional: false };
      bookings: { target: "Booking"; list: true; optional: false };
    };
    create: {
      id?: string;
      userId: string;
      agentCode?: string | null;
      slug: string;
      previousSlug?: string | null;
      name: string;
      email: string;
      phone?: string | null;
      company?: string | null;
      city?: string | null;
      address?: string | null;
      status?: AccountStatus;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      userId?: string;
      agentCode?: string | null;
      slug?: string;
      previousSlug?: string | null;
      name?: string;
      email?: string;
      phone?: string | null;
      company?: string | null;
      city?: string | null;
      address?: string | null;
      status?: AccountStatus;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  PartnerAgentRelationship: {
    row: PartnerAgentRelationship;
    relations: {
      partner: { target: "ServiceProvider"; list: false; optional: false };
      agent: { target: "Agent"; list: false; optional: false };
      createdBy: { target: "User"; list: false; optional: false };
    };
    create: {
      id?: string;
      partnerId: string;
      agentId: string;
      status?: AgentRelationshipStatus;
      invitedAt?: Date | string;
      acceptedAt?: Date | string | null;
      activatedAt?: Date | string | null;
      deactivatedAt?: Date | string | null;
      createdById: string;
      notes?: string | null;
      permissionsJson?: InputJsonValue;
      loginEnabled?: boolean;
    };
    update: {
      id?: string;
      partnerId?: string;
      agentId?: string;
      status?: AgentRelationshipStatus;
      invitedAt?: Date | string;
      acceptedAt?: Date | string | null;
      activatedAt?: Date | string | null;
      deactivatedAt?: Date | string | null;
      createdById?: string;
      notes?: string | null;
      permissionsJson?: InputJsonValue;
      loginEnabled?: boolean;
    };
    compound: {
      partnerId_agentId?: { partnerId: string; agentId: string };
    };
  };
  Notification: {
    row: Notification;
    relations: {
      user: { target: "User"; list: false; optional: false };
    };
    create: {
      id?: string;
      userId: string;
      title: string;
      body: string;
      href?: string | null;
      readAt?: Date | string | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      userId?: string;
      title?: string;
      body?: string;
      href?: string | null;
      readAt?: Date | string | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  AuditEvent: {
    row: AuditEvent;
    relations: {
      actor: { target: "User"; list: false; optional: true };
      partner: { target: "ServiceProvider"; list: false; optional: true };
    };
    create: {
      id?: string;
      actorId?: string | null;
      partnerId?: string | null;
      action: string;
      entityType: string;
      entityId?: string | null;
      detail?: string | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      actorId?: string | null;
      partnerId?: string | null;
      action?: string;
      entityType?: string;
      entityId?: string | null;
      detail?: string | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  MasterDropdown: {
    row: MasterDropdown;
    relations: Record<never, never>;
    create: {
      id?: string;
      groupKey: string;
      groupLabel?: string;
      moduleName?: string;
      label: string;
      value: string;
      parentValue?: string;
      displayOrder?: number;
      metaJson?: InputJsonValue;
      isActive?: boolean;
    };
    update: {
      id?: string;
      groupKey?: string;
      groupLabel?: string;
      moduleName?: string;
      label?: string;
      value?: string;
      parentValue?: string;
      displayOrder?: number;
      metaJson?: InputJsonValue;
      isActive?: boolean;
    };
    compound: {
      groupKey_value?: { groupKey: string; value: string };
    };
  };
  Enquiry: {
    row: Enquiry;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
      customer: { target: "Customer"; list: false; optional: true };
      quotations: { target: "Quotation"; list: true; optional: false };
    };
    create: {
      id?: string;
      providerId: string;
      customerId?: string | null;
      listingId?: string | null;
      subject: string;
      message: string;
      status?: EnquiryStatus;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      providerId?: string;
      customerId?: string | null;
      listingId?: string | null;
      subject?: string;
      message?: string;
      status?: EnquiryStatus;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  Quotation: {
    row: Quotation;
    relations: {
      enquiry: { target: "Enquiry"; list: false; optional: true };
      items: { target: "QuotationItem"; list: true; optional: false };
    };
    create: {
      id?: string;
      enquiryId?: string | null;
      providerId: string;
      customerId?: string | null;
      title: string;
      status?: QuotationStatus;
      subtotal: Decimal | number | string;
      gstAmount: Decimal | number | string;
      total: Decimal | number | string;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      enquiryId?: string | null;
      providerId?: string;
      customerId?: string | null;
      title?: string;
      status?: QuotationStatus;
      subtotal?: Decimal | number | string | { increment: number } | { decrement: number };
      gstAmount?: Decimal | number | string | { increment: number } | { decrement: number };
      total?: Decimal | number | string | { increment: number } | { decrement: number };
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  QuotationItem: {
    row: QuotationItem;
    relations: {
      quotation: { target: "Quotation"; list: false; optional: false };
      listing: { target: "MediaListing"; list: false; optional: true };
    };
    create: {
      id?: string;
      quotationId: string;
      listingId?: string | null;
      description: string;
      months?: number;
      unitPrice: Decimal | number | string;
      amount: Decimal | number | string;
    };
    update: {
      id?: string;
      quotationId?: string;
      listingId?: string | null;
      description?: string;
      months?: number | { increment: number } | { decrement: number };
      unitPrice?: Decimal | number | string | { increment: number } | { decrement: number };
      amount?: Decimal | number | string | { increment: number } | { decrement: number };
    };
    compound: Record<never, never>;
  };
  CartItem: {
    row: CartItem;
    relations: {
      user: { target: "User"; list: false; optional: false };
      listing: { target: "MediaListing"; list: false; optional: false };
    };
    create: {
      id?: string;
      userId: string;
      listingId: string;
      durationMonths?: number;
      startDate: Date | string;
      customOptionsJson?: InputJsonValue | null;
    };
    update: {
      id?: string;
      userId?: string;
      listingId?: string;
      durationMonths?: number | { increment: number } | { decrement: number };
      startDate?: Date | string;
      customOptionsJson?: InputJsonValue | null;
    };
    compound: {
      userId_listingId?: { userId: string; listingId: string };
    };
  };
  Campaign: {
    row: Campaign;
    relations: {
      advertiser: { target: "User"; list: false; optional: false };
      bookings: { target: "Booking"; list: true; optional: false };
    };
    create: {
      id?: string;
      name: string;
      advertiserId: string;
      brandName: string;
      status?: string;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      name?: string;
      advertiserId?: string;
      brandName?: string;
      status?: string;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  Booking: {
    row: Booking;
    relations: {
      campaign: { target: "Campaign"; list: false; optional: true };
      advertiser: { target: "User"; list: false; optional: false };
      agent: { target: "Agent"; list: false; optional: true };
      provider: { target: "ServiceProvider"; list: false; optional: false };
      listing: { target: "MediaListing"; list: false; optional: false };
      customer: { target: "Customer"; list: false; optional: true };
      payments: { target: "Payment"; list: true; optional: false };
      invoice: { target: "Invoice"; list: false; optional: true };
      proofs: { target: "SiteProof"; list: true; optional: false };
    };
    create: {
      id?: string;
      campaignId?: string | null;
      campaignName: string;
      advertiserId: string;
      providerId: string;
      listingId: string;
      customerId?: string | null;
      startDate: Date | string;
      endDate: Date | string;
      subtotal: Decimal | number | string;
      discount?: Decimal | number | string;
      gstAmount: Decimal | number | string;
      totalAmount: Decimal | number | string;
      status?: BookingStatus;
      source?: BookingSource;
      channel?: BookingChannel;
      agentId?: string | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      campaignId?: string | null;
      campaignName?: string;
      advertiserId?: string;
      providerId?: string;
      listingId?: string;
      customerId?: string | null;
      startDate?: Date | string;
      endDate?: Date | string;
      subtotal?: Decimal | number | string | { increment: number } | { decrement: number };
      discount?: Decimal | number | string | { increment: number } | { decrement: number };
      gstAmount?: Decimal | number | string | { increment: number } | { decrement: number };
      totalAmount?: Decimal | number | string | { increment: number } | { decrement: number };
      status?: BookingStatus;
      source?: BookingSource;
      channel?: BookingChannel;
      agentId?: string | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  Payment: {
    row: Payment;
    relations: {
      booking: { target: "Booking"; list: false; optional: false };
      provider: { target: "ServiceProvider"; list: false; optional: true };
    };
    create: {
      id?: string;
      bookingId: string;
      providerId?: string | null;
      transactionId: string;
      paymentMethod: PaymentMethod;
      amount: Decimal | number | string;
      status?: PaymentStatus;
      paidAt?: Date | string | null;
      notes?: string | null;
    };
    update: {
      id?: string;
      bookingId?: string;
      providerId?: string | null;
      transactionId?: string;
      paymentMethod?: PaymentMethod;
      amount?: Decimal | number | string | { increment: number } | { decrement: number };
      status?: PaymentStatus;
      paidAt?: Date | string | null;
      notes?: string | null;
    };
    compound: Record<never, never>;
  };
  Invoice: {
    row: Invoice;
    relations: {
      booking: { target: "Booking"; list: false; optional: false };
    };
    create: {
      id?: string;
      bookingId: string;
      invoiceNumber: string;
      amount: Decimal | number | string;
      gstAmount: Decimal | number | string;
      issuedAt?: Date | string;
    };
    update: {
      id?: string;
      bookingId?: string;
      invoiceNumber?: string;
      amount?: Decimal | number | string | { increment: number } | { decrement: number };
      gstAmount?: Decimal | number | string | { increment: number } | { decrement: number };
      issuedAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  SiteProof: {
    row: SiteProof;
    relations: {
      booking: { target: "Booking"; list: false; optional: false };
    };
    create: {
      id?: string;
      bookingId: string;
      imagePath: string;
      gpsCoords?: string | null;
      notes?: string | null;
      uploadedAt?: Date | string;
    };
    update: {
      id?: string;
      bookingId?: string;
      imagePath?: string;
      gpsCoords?: string | null;
      notes?: string | null;
      uploadedAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  SiteBranding: {
    row: SiteBranding;
    relations: Record<never, never>;
    create: {
      id?: string;
      logoLightPath: string;
      logoDarkPath: string;
      faviconPath: string;
      primaryColor: string;
      secondaryColor: string;
      fontHeading: string;
      fontBody: string;
      phone: string;
      email: string;
      address: string;
      socialLinksJson: InputJsonValue;
      configJson?: InputJsonValue;
    };
    update: {
      id?: string;
      logoLightPath?: string;
      logoDarkPath?: string;
      faviconPath?: string;
      primaryColor?: string;
      secondaryColor?: string;
      fontHeading?: string;
      fontBody?: string;
      phone?: string;
      email?: string;
      address?: string;
      socialLinksJson?: InputJsonValue;
      configJson?: InputJsonValue;
    };
    compound: Record<never, never>;
  };
  CmsPage: {
    row: CmsPage;
    relations: Record<never, never>;
    create: {
      id?: string;
      slug: string;
      title: string;
      metaTitle: string;
      metaDescription: string;
      ogImagePath?: string | null;
      sectionsJson: InputJsonValue;
      footerScripts?: string | null;
      isPublished?: boolean;
    };
    update: {
      id?: string;
      slug?: string;
      title?: string;
      metaTitle?: string;
      metaDescription?: string;
      ogImagePath?: string | null;
      sectionsJson?: InputJsonValue;
      footerScripts?: string | null;
      isPublished?: boolean;
    };
    compound: Record<never, never>;
  };
  NewsletterSubscriber: {
    row: NewsletterSubscriber;
    relations: Record<never, never>;
    create: {
      id?: string;
      email: string;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      email?: string;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  PlatformSetting: {
    row: PlatformSetting;
    relations: Record<never, never>;
    create: {
      id?: string;
      gstRate: Decimal | number | string;
      defaultCommission: Decimal | number | string;
      currency?: string;
      otpExpiryMinutes?: number;
      otpMaxAttempts?: number;
      otpMaxResends?: number;
      resendCooldownSeconds?: number;
      stepUpMinutes?: number;
      highValueBookingAmount?: Decimal | number | string;
    };
    update: {
      id?: string;
      gstRate?: Decimal | number | string | { increment: number } | { decrement: number };
      defaultCommission?: Decimal | number | string | { increment: number } | { decrement: number };
      currency?: string;
      otpExpiryMinutes?: number | { increment: number } | { decrement: number };
      otpMaxAttempts?: number | { increment: number } | { decrement: number };
      otpMaxResends?: number | { increment: number } | { decrement: number };
      resendCooldownSeconds?: number | { increment: number } | { decrement: number };
      stepUpMinutes?: number | { increment: number } | { decrement: number };
      highValueBookingAmount?: Decimal | number | string | { increment: number } | { decrement: number };
    };
    compound: Record<never, never>;
  };
  CheckoutIntent: {
    row: CheckoutIntent;
    relations: {
      user: { target: "User"; list: false; optional: false };
    };
    create: {
      id?: string;
      userId: string;
      razorpayOrderId: string;
      campaignName: string;
      brandName: string;
      paymentMethod: PaymentMethod;
      amount: Decimal | number | string;
      status?: string;
      resultJson?: InputJsonValue | null;
      createdAt?: Date | string;
    };
    update: {
      id?: string;
      userId?: string;
      razorpayOrderId?: string;
      campaignName?: string;
      brandName?: string;
      paymentMethod?: PaymentMethod;
      amount?: Decimal | number | string | { increment: number } | { decrement: number };
      status?: string;
      resultJson?: InputJsonValue | null;
      createdAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  PartnerDocumentRequirement: {
    row: PartnerDocumentRequirement;
    relations: {
      documents: { target: "PartnerDocument"; list: true; optional: false };
    };
    create: {
      id?: string;
      name: string;
      code: string;
      description?: string;
      businessTypesJson?: InputJsonValue;
      categoriesJson?: InputJsonValue;
      subcategoriesJson?: InputJsonValue;
      gstRequiredOnly?: boolean;
      isMandatory?: boolean;
      acceptedFormatsJson?: InputJsonValue;
      maxFileSizeMb?: number;
      expiryDateRequired?: boolean;
      documentNumberRequired?: boolean;
      acceptedAlternatives?: string;
      displayOrder?: number;
      isActive?: boolean;
      createdAt?: Date | string;
      updatedAt?: Date | string;
    };
    update: {
      id?: string;
      name?: string;
      code?: string;
      description?: string;
      businessTypesJson?: InputJsonValue;
      categoriesJson?: InputJsonValue;
      subcategoriesJson?: InputJsonValue;
      gstRequiredOnly?: boolean;
      isMandatory?: boolean;
      acceptedFormatsJson?: InputJsonValue;
      maxFileSizeMb?: number;
      expiryDateRequired?: boolean;
      documentNumberRequired?: boolean;
      acceptedAlternatives?: string;
      displayOrder?: number;
      isActive?: boolean;
      createdAt?: Date | string;
      updatedAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  PartnerDocument: {
    row: PartnerDocument;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
      requirement: { target: "PartnerDocumentRequirement"; list: false; optional: true };
    };
    create: {
      id?: string;
      providerId: string;
      requirementId?: string | null;
      documentCode: string;
      documentName: string;
      fileName: string;
      storageKey: string;
      mimeType: string;
      fileSize?: number;
      documentNumber?: string;
      issueDate?: Date | string | null;
      expiryDate?: Date | string | null;
      status?: string;
      reviewerId?: string | null;
      reviewedAt?: Date | string | null;
      reviewerComments?: string;
      correctionReason?: string;
      version?: number;
      isCurrent?: boolean;
      uploadedById?: string | null;
      uploadedAt?: Date | string;
    };
    update: {
      id?: string;
      providerId?: string;
      requirementId?: string | null;
      documentCode?: string;
      documentName?: string;
      fileName?: string;
      storageKey?: string;
      mimeType?: string;
      fileSize?: number;
      documentNumber?: string;
      issueDate?: Date | string | null;
      expiryDate?: Date | string | null;
      status?: string;
      reviewerId?: string | null;
      reviewedAt?: Date | string | null;
      reviewerComments?: string;
      correctionReason?: string;
      version?: number;
      isCurrent?: boolean;
      uploadedById?: string | null;
      uploadedAt?: Date | string;
    };
    compound: Record<never, never>;
  };
  PartnerChangeRequest: {
    row: PartnerChangeRequest;
    relations: {
      provider: { target: "ServiceProvider"; list: false; optional: false };
    };
    create: {
      id?: string;
      providerId: string;
      requestType: string;
      status?: string;
      payloadJson?: InputJsonValue;
      supportingDocsJson?: InputJsonValue;
      requestedById: string;
      reviewedById?: string | null;
      reviewerComments?: string;
      createdAt?: Date | string;
      reviewedAt?: Date | string | null;
    };
    update: {
      id?: string;
      providerId?: string;
      requestType?: string;
      status?: string;
      payloadJson?: InputJsonValue;
      supportingDocsJson?: InputJsonValue;
      requestedById?: string;
      reviewedById?: string | null;
      reviewerComments?: string;
      createdAt?: Date | string;
      reviewedAt?: Date | string | null;
    };
    compound: Record<never, never>;
  };
};
