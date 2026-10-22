export interface ServiceItem {
  id: string;
  name: string;
  unit: string;
  price: number;
  cost: number;
  freelanceCost: number;
  category: string;
}

export const SERVICES: ServiceItem[] = [
  { id: 'gw', name: 'Ghostwriting', unit: 'page', price: 14, cost: 5.5, freelanceCost: 11, category: 'Ghostwriting' },
  { id: 'de', name: 'Developmental edit', unit: '1k', price: 20, cost: 8, freelanceCost: 16, category: 'Editing' },
  { id: 'le', name: 'Line editing', unit: '1k', price: 14, cost: 5.5, freelanceCost: 12, category: 'Editing' },
  { id: 'ce', name: 'Copy editing', unit: '1k', price: 10, cost: 4, freelanceCost: 8, category: 'Editing' },
  { id: 'pr', name: 'Proofreading', unit: '1k', price: 5, cost: 2, freelanceCost: 4, category: 'Editing' },
  { id: 'fe', name: 'Ebook formatting', unit: 'flat', price: 200, cost: 70, freelanceCost: 150, category: 'Formatting' },
  { id: 'fp', name: 'Print formatting', unit: 'flat', price: 250, cost: 90, freelanceCost: 200, category: 'Formatting' },
  { id: 'ke', name: 'Ebook cover', unit: 'flat', price: 250, cost: 90, freelanceCost: 200, category: 'Covers' },
  { id: 'kp', name: 'Print cover wrap', unit: 'flat', price: 300, cost: 110, freelanceCost: 250, category: 'Covers' },
  { id: 'ps', name: 'Upload and platform setup', unit: 'flat', price: 300, cost: 100, freelanceCost: 250, category: 'Setup' },
  { id: 'is', name: 'ISBN setup', unit: 'flat', price: 100, cost: 40, freelanceCost: 50, category: 'Setup' },
  { id: 'ap', name: 'Author profile pages', unit: 'flat', price: 150, cost: 50, freelanceCost: 100, category: 'Setup' },
  { id: 'md', name: 'Metadata and categories', unit: 'flat', price: 100, cost: 35, freelanceCost: 100, category: 'Setup' },
  { id: 'dc', name: 'Own distribution channel setup', unit: 'flat', price: 800, cost: 300, freelanceCost: 600, category: 'Setup' },
];

export interface PlatformItem {
  id: string;
  name: string;
  formats: string;
  markets: number;
  audience: number;
  setup: string;
  notes: string;
  defaultActive: boolean;
}

export const PLATFORMS: PlatformItem[] = [
  { id: 'kdp', name: 'Amazon KDP', formats: 'ebook/paperback/hardcover', markets: 14, audience: 300, setup: 'Low', notes: 'Biggest retail discovery, ad and promo tools', defaultActive: true },
  { id: 'apple', name: 'Apple Books', formats: 'ebook/audiobook', markets: 50, audience: 100, setup: 'Low', notes: 'Pre orders, Apple device readers', defaultActive: true },
  { id: 'google', name: 'Google Play Books', formats: 'ebook/audiobook', markets: 70, audience: 50, setup: 'Low', notes: 'Found through Google search', defaultActive: true },
  { id: 'kobo', name: 'Kobo', formats: 'ebook/audiobook', markets: 60, audience: 20, setup: 'Low', notes: 'Strong in Canada, UK, Australia', defaultActive: true },
  { id: 'bn', name: 'Barnes & Noble Press', formats: 'ebook/paperback', markets: 1, audience: 20, setup: 'Low', notes: 'US retail credibility', defaultActive: true },
  { id: 'd2d', name: 'Draft2Digital', formats: 'ebook/paperback', markets: 100, audience: 40, setup: 'Medium', notes: 'One upload to many stores, overlaps others', defaultActive: false },
  { id: 'ingram', name: 'IngramSpark', formats: 'paperback/hardcover', markets: 100, audience: 60, setup: 'High', notes: 'Bookstore and library ordering, overlaps others', defaultActive: false },
  { id: 'audible', name: 'Audible / Findaway Voices', formats: 'audiobook', markets: 10, audience: 100, setup: 'High', notes: 'Audiobook retail and library reach', defaultActive: false },
  { id: 'web', name: 'Own author website', formats: 'ebook/paperback', markets: 1, audience: 0.1, setup: 'Medium', notes: 'Owned audience, direct margin, customer data', defaultActive: true },
];

export interface RoyaltyLine {
  id: string;
  platformId: string;
  name: string;
  type: 'e' | 'p' | 'a';
  defaultListPrice: number;
  defaultPlatformCostPct: number;
  defaultFees: number;
  defaultUnits: number;
}

export const ROYALTY_LINES: RoyaltyLine[] = [
  { id: 'kde', platformId: 'kdp', name: 'Amazon KDP ebook', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 30, defaultFees: 0.15, defaultUnits: 20 },
  { id: 'kdpp', platformId: 'kdp', name: 'Amazon KDP paperback', type: 'p', defaultListPrice: 17.99, defaultPlatformCostPct: 40, defaultFees: 0, defaultUnits: 15 },
  { id: 'ape', platformId: 'apple', name: 'Apple Books ebook', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 30, defaultFees: 0, defaultUnits: 4 },
  { id: 'goe', platformId: 'google', name: 'Google Play ebook', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 30, defaultFees: 0, defaultUnits: 3 },
  { id: 'koe', platformId: 'kobo', name: 'Kobo ebook', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 30, defaultFees: 0, defaultUnits: 3 },
  { id: 'bne', platformId: 'bn', name: 'Barnes & Noble ebook', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 30, defaultFees: 0, defaultUnits: 2 },
  { id: 'd2e', platformId: 'd2d', name: 'Draft2Digital ebook', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 40, defaultFees: 0, defaultUnits: 0 },
  { id: 'inp', platformId: 'ingram', name: 'IngramSpark paperback', type: 'p', defaultListPrice: 17.99, defaultPlatformCostPct: 40, defaultFees: 0, defaultUnits: 5 },
  { id: 'aua', platformId: 'audible', name: 'Audiobook (placeholder terms)', type: 'a', defaultListPrice: 19.95, defaultPlatformCostPct: 60, defaultFees: 0, defaultUnits: 0 },
  { id: 'wbe', platformId: 'web', name: 'Website ebook (card fees)', type: 'e', defaultListPrice: 7.99, defaultPlatformCostPct: 2.9, defaultFees: 0.3, defaultUnits: 3 },
  { id: 'wbp', platformId: 'web', name: 'Website paperback (from Own channel)', type: 'p', defaultListPrice: 0, defaultPlatformCostPct: 0, defaultFees: 0, defaultUnits: 0 },
];

export interface WebsiteComponent {
  id: string;
  name: string;
  purpose: string;
  tier: number;
  price: number;
  cost: number;
  marketMin: number;
  marketMax: number;
}

export const WEBSITE_COMPONENTS: WebsiteComponent[] = [
  { id: '0', name: 'WordPress CMS setup', purpose: 'Owned platform you control', tier: 0, price: 250, cost: 90, marketMin: 400, marketMax: 1200 },
  { id: '1', name: 'Premium theme or page builder', purpose: 'Professional look, no code', tier: 0, price: 150, cost: 50, marketMin: 60, marketMax: 300 },
  { id: '2', name: 'Managed hosting setup', purpose: 'Speed and uptime', tier: 0, price: 150, cost: 60, marketMin: 300, marketMax: 960 },
  { id: '3', name: 'Domain and SSL guidance', purpose: 'Brand name you own', tier: 0, price: 50, cost: 15, marketMin: 10, marketMax: 100 },
  { id: '4', name: 'Author homepage', purpose: 'Credibility in two seconds', tier: 0, price: 300, cost: 100, marketMin: 800, marketMax: 2500 },
  { id: '5', name: 'Book landing page', purpose: 'Converts searchers into buyers', tier: 0, price: 200, cost: 70, marketMin: 300, marketMax: 800 },
  { id: '6', name: 'Contact form and speaking page', purpose: 'Media and booking enquiries', tier: 0, price: 150, cost: 50, marketMin: 200, marketMax: 800 },
  { id: '7', name: 'SEO plugin (Rank Math or Yoast)', purpose: 'Findable on Google', tier: 0, price: 150, cost: 50, marketMin: 500, marketMax: 2000 },
  { id: '8', name: 'Security and backup plugin', purpose: 'Protects the asset', tier: 0, price: 100, cost: 40, marketMin: 100, marketMax: 500 },
  { id: '9', name: 'Google Analytics 4', purpose: 'Shows what readers do', tier: 0, price: 100, cost: 30, marketMin: 200, marketMax: 800 },
  { id: '10', name: 'Email capture and lead magnet', purpose: 'Builds an owned list', tier: 1, price: 300, cost: 100, marketMin: 500, marketMax: 2000 },
  { id: '11', name: 'Email integration (Mailchimp, Kit or Brevo)', purpose: 'Newsletter and automation', tier: 1, price: 150, cost: 50, marketMin: 200, marketMax: 800 },
  { id: '12', name: 'Blog and news module', purpose: 'Fresh content for search', tier: 1, price: 150, cost: 50, marketMin: 200, marketMax: 600 },
  { id: '13', name: 'Review and social proof section', purpose: 'Trust at the buying moment', tier: 1, price: 100, cost: 30, marketMin: 100, marketMax: 400 },
  { id: '14', name: 'Author media kit page', purpose: 'Press and podcast ready', tier: 1, price: 200, cost: 70, marketMin: 300, marketMax: 900 },
  { id: '15', name: 'Microsoft Clarity', purpose: 'Heatmaps and session replay', tier: 1, price: 50, cost: 15, marketMin: 0, marketMax: 200 },
  { id: '16', name: 'Store integration (WooCommerce or Shopify)', purpose: 'Sell direct', tier: 2, price: 600, cost: 200, marketMin: 2000, marketMax: 6000 },
  { id: '17', name: 'Stripe and PayPal setup', purpose: 'Get paid directly', tier: 2, price: 150, cost: 50, marketMin: 200, marketMax: 800 },
  { id: '18', name: 'Bookstore page', purpose: 'Direct sales page', tier: 2, price: 250, cost: 80, marketMin: 500, marketMax: 1500 },
  { id: '19', name: 'Bundles and discount codes', purpose: 'Raises order value', tier: 2, price: 200, cost: 70, marketMin: 300, marketMax: 1000 },
  { id: '20', name: 'Email automation', purpose: 'Welcome and launch sequences', tier: 2, price: 300, cost: 100, marketMin: 500, marketMax: 2000 },
  { id: '21', name: 'Multilingual option', purpose: 'New markets, optional', tier: 3, price: 300, cost: 100, marketMin: 500, marketMax: 2500 },
];

export interface BundleItem {
  name: string;
  defaultPrice: number;
  defaultCost: number;
}

export const BUNDLES: BundleItem[] = [
  { name: 'Book plus workbook', defaultPrice: 12, defaultCost: 3 },
  { name: 'Signed copy', defaultPrice: 5, defaultCost: 1 },
  { name: 'Book plus course access', defaultPrice: 49, defaultCost: 8 },
  { name: 'Book plus consultation call', defaultPrice: 150, defaultCost: 60 },
  { name: 'Book plus email template pack', defaultPrice: 15, defaultCost: 1 },
];

export interface ObjectionConfig {
  type: string;
  clientSays: string;
  primaryLever: string;
  secondaryLever: string;
}

export const OBJECTIONS: ObjectionConfig[] = [
  {
    type: 'Price',
    clientSays: 'Your price is high. Can you do something on price? I found someone cheaper.',
    primaryLever: 'Fast Payment Lever',
    secondaryLever: 'Referral and Visibility, or a verified corporate or employee coupon'
  },
  {
    type: 'Volume',
    clientSays: 'I have more than one book. We have several authors. Can you do a bulk rate? This is for a team.',
    primaryLever: 'Volume and Corporate Coupon Lever',
    secondaryLever: 'Fast Payment Lever'
  },
  {
    type: 'Terms',
    clientSays: 'The payment schedule is difficult. I need better terms or more flexibility.',
    primaryLever: 'Payment Terms Lever',
    secondaryLever: 'Full Commitment Lever'
  },
  {
    type: 'Length',
    clientSays: 'This is taking too long. Can we launch sooner? I need it faster.',
    primaryLever: 'Timeline and Priority Lever',
    secondaryLever: 'Full Commitment Lever'
  },
  {
    type: 'Timing',
    clientSays: 'I am not ready yet. I need to think about it. Can we begin next quarter?',
    primaryLever: 'Commitment and Reservation Lever',
    secondaryLever: 'Launch Window Offer'
  }
];

export interface ConditionOption {
  label: string;
  discountPct: number;
  verify?: string;
}

export const PAYMENT_CONDITIONS: ConditionOption[] = [
  { label: 'Standard payment schedule', discountPct: 0 },
  { label: '50% deposit + balanced milestones', discountPct: 2 },
  { label: '60% deposit + two payments only', discountPct: 3 },
  { label: '70% deposit', discountPct: 4 },
  { label: '100% upfront', discountPct: 5 },
  { label: '100% upfront within 7 days', discountPct: 6 },
];

export const COMMITMENT_CONDITIONS: ConditionOption[] = [
  { label: 'None', discountPct: 0 },
  { label: 'Signed multi book or platform commitment', discountPct: 2 },
  { label: 'Phase One signed with checkpoint', discountPct: 1 },
];

export const OBJECTION_CONDITIONS: ConditionOption[][] = [
  PAYMENT_CONDITIONS,
  [
    { label: 'Single book standard client', discountPct: 0 },
    { label: 'Returning client', discountPct: 5, verify: 'Existing client record' },
    { label: 'Two book commitment', discountPct: 7, verify: 'Signed intent or deposit' },
    { label: '3 to 5 authors, one organization', discountPct: 8, verify: 'Signed agreement or confirmed author list' },
    { label: '6+ authors, one organization', discountPct: 10, verify: 'Signed agreement or confirmed author list' },
    { label: 'HR / L&D sponsored program', discountPct: 11, verify: 'Corporate contract' },
    { label: 'Nonprofit / community program', discountPct: 6, verify: 'Registration or official letter' },
  ],
  PAYMENT_CONDITIONS,
  [
    { label: 'Standard production timeline', discountPct: 0 },
    { label: 'Confirmed start date within 7 days', discountPct: 2 },
    { label: 'Materials provided on schedule', discountPct: 1 },
    { label: 'Accepts a defined production calendar', discountPct: 1 },
    { label: 'Needs rush delivery', discountPct: 0, verify: 'Rush price applies, no discount' },
    { label: 'Wants a timeline below realistic capacity', discountPct: 0, verify: 'Rush fee or revised timeline' },
  ],
  [
    { label: 'No commitment', discountPct: 0 },
    { label: 'Signs within 14 days', discountPct: 1 },
    { label: 'Signs within 7 days', discountPct: 2 },
    { label: 'Confirms start date within 7 days', discountPct: 2.5 },
    { label: 'Reserves a future slot, adjustable fee', discountPct: 1, verify: 'Reservation fee paid' },
    { label: 'Signed agreement for a defined future quarter', discountPct: 2, verify: 'Signed agreement' },
    { label: 'Launch Window Offer, signed in window', discountPct: 3, verify: 'Signed inside the campaign window' },
  ]
];

export const SECONDARY_LEVERS: ConditionOption[][] = [
  [
    { label: 'None', discountPct: 0 },
    { label: 'Referral and visibility', discountPct: 2 },
    { label: 'Verified corporate or employee coupon', discountPct: 3 },
  ],
  PAYMENT_CONDITIONS,
  COMMITMENT_CONDITIONS,
  COMMITMENT_CONDITIONS,
  [
    { label: 'None', discountPct: 0 },
    { label: 'Launch Window Offer, signed in window', discountPct: 3 },
  ]
];
