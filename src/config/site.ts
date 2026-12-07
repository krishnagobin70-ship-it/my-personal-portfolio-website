/**
 * EDIT THIS FILE FIRST.
 * All personal, business, booking, social, and optional integration settings live here.
 * Values containing "PLACEHOLDER" must be replaced before public launch.
 */
export const siteConfig = {
  name: 'YOUR NAME', // PLACEHOLDER: replace with your full name
  brand: 'Digital Madhu',
  title: 'AI Marketing Expert',
  description:
    'Practical AI-powered digital marketing for small and medium-sized businesses that want more qualified leads, better conversions, and sustainable growth.',
  siteUrl: 'https://ai-marketing-expert-madhu.perkyknot32.chatgpt.site',
  email: 'krishna.gobin70@gmail.com',
  phone: 'YOUR_PHONE_OR_WHATSAPP', // PLACEHOLDER
  location: 'YOUR SERVICE AREA', // PLACEHOLDER
  businessHours: 'YOUR BUSINESS HOURS', // PLACEHOLDER
  booking: {
    // Every consultation CTA uses this single value. Replace with Calendly, Cal.com, etc. when ready.
    url: '/contact/#booking',
    configurationKey: 'CONSULTATION_BOOKING_URL',
    external: false,
  },
  socials: {
    linkedin: '#', // PLACEHOLDER
    facebook: '#', // PLACEHOLDER
    instagram: '#', // PLACEHOLDER
  },
  integrations: {
    // Web3Forms public access keys are designed to be used in browser-side forms.
    contactFormEndpoint: 'https://api.web3forms.com/submit',
    contactFormAccessKey: 'ad76b3c6-77f1-4e61-9a88-48dd3b76dd59',
    newsletterEndpoint: '', // email platform form endpoint; blank keeps submissions disabled
    analyticsId: '',
    searchConsoleVerification: '',
    metaPixelId: '',
    crmWebhookUrl: '',
  },
  legal: {
    effectiveDate: 'December 7, 2026',
  },
} as const;

export type SiteConfig = typeof siteConfig;
