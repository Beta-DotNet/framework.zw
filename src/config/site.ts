/**
 * Centralised business configuration for Frameworkz.
 * All WhatsApp destinations, Instagram handles, sizes, and compliance gates
 * originate from this single source of truth so numbers and legal statuses
 * never drift across pages.
 */

export const SITE_CONFIG = {
  brandName: 'Frameworkz',
  wordmarkAlt: 'Frame Workz — Frameworkz custom wooden framing studio logo',
  establishedYear: 2026,
  country: 'Zimbabwe',

  // Primary sales & enquiry channel (single source of truth)
  whatsapp: {
    displayNumber: '071 924 5537',
    internationalDigits: '263719245537',
    baseUrl: 'https://wa.me/263719245537',
  },

  instagram: {
    handle: '@frame_workz.zw',
    url: 'https://www.instagram.com/frame_workz.zw/',
  },

  collection: {
    locationName: 'Vassan Building, Harare CBD',
    isWalkInShop: false,
  },

  standardSizes: ['A4', 'A3', 'A2', 'A1', 'A0'] as const,

  paymentMethods: ['Cash', 'EcoCash', 'InnBucks'] as const,

  /**
   * Delivery fee range ($5–$12) currency is pending owner confirmation (OD-08).
   * Keep false until owner explicitly confirms USD/ZiG currency and covered zones.
   */
  deliveryRangeCurrencyConfirmed: false,

  /**
   * Statutory legal & POTRAZ compliance launch gates (OD-01, OD-02, OD-03, OD-10, OD-12).
   * Do not replace placeholders with invented legal details.
   */
  legalLaunchGates: {
    controllerName: '[PENDING OWNER CONFIRMATION — OD-01: Verified Legal / Controller Name]',
    controllerAddress: '[PENDING OWNER CONFIRMATION — OD-01: Verified Registered Legal Address (Vassan Building is collection-only)]',
    privacyContact: '[PENDING OWNER CONFIRMATION — OD-01: Dedicated Privacy / Data-Subject Rights Contact]',
    potrazClassificationConfirmed: false,
    shonaLegalCopyReviewed: false,
  },

  /**
   * Third-party analytics must remain disabled until privacy & cross-border assessment
   * is approved by the owner (PRD FR-19).
   */
  analyticsEnabled: import.meta.env.PUBLIC_ANALYTICS_ENABLED === 'true',
  enquiryEnabled: import.meta.env.PUBLIC_ENQUIRY_ENABLED !== 'false',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return SITE_CONFIG.whatsapp.baseUrl;
  }
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}
