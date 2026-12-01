/**
 * Fixed USD list prices for the English and Arabic pricing pages (world-market levels).
 * Toman prices in pricing-data.ts stay the source for the Persian pages and Zibal checkout.
 * Set per product from its toman tier band; edit here to change the dollar list.
 */
export interface UsdPricing { basic: number; pro: number; customFrom: number; customTo: number }

export const LABS_PRICING_USD: Record<string, UsdPricing> = {
  "smart-size-finder": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "ai-product-finder": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "interactive-gift-box": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "beauty-shade-matcher": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "furniture-bundle-builder": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "smart-product-comparison": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "interactive-unboxing": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "3d-food-menu": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "ai-outfit-advisor": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "jewelry-engraving-studio": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "interactive-fabric-gallery": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "smart-bundle-discounts": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "interactive-property-selector": { basic: 99, pro: 249, customFrom: 7000, customTo: 12000 },
  "ai-service-estimator": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "cinematic-product-story": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "shoppable-reels": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
  "3d-configurator": { basic: 79, pro: 199, customFrom: 3500, customTo: 7000 },
  "ai-room-studio": { basic: 79, pro: 199, customFrom: 3500, customTo: 7000 },
  "3d-exploded-view": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "ai-virtual-try-on": { basic: 99, pro: 249, customFrom: 7000, customTo: 12000 },
  "virtual-clothing-rack": { basic: 49, pro: 129, customFrom: 1500, customTo: 3500 },
  "coffee-flavor-slider": { basic: 29, pro: 79, customFrom: 800, customTo: 2000 },
};
