/**
 * Favicon Generator Utility
 * 
 * CURRENT IMPLEMENTATION:
 * The NetGains favicon is loaded dynamically at runtime via /src/utils/faviconLoader.ts
 * This solves the limitation where static files in /public cannot use the figma:asset scheme.
 * 
 * ASSET SOURCE:
 * - Image: @/assets/9d987fc27ed463c64428b6248cf51d1d8093bba6.png
 * - Size: 32 × 32 px (with transparent background)
 * - Features: Blue "N" lettermark, yellow curved arc, green curved strokes
 * 
 * DYNAMIC LOADING PROCESS:
 * 1. main.tsx imports and initializes the faviconLoader utility
 * 2. faviconLoader imports the NetGains logo via figma:asset
 * 3. On page load, it dynamically creates <link> elements in the document head
 * 4. The favicon is set to the imported asset URL
 * 
 * This approach ensures the correct NetGains logo displays in browser tabs
 * instead of any service-specific icons (like WAFence).
 */

export const FAVICON_SPECS = {
  size: 32,
  format: 'png',
  background: 'transparent',
  source: '@/assets/9d987fc27ed463c64428b6248cf51d1d8093bba6.png',
  loader: '/src/utils/faviconLoader.ts',
  features: [
    'Blue "N" lettermark (center)',
    'Yellow curved arc (bottom)',
    'Green curved strokes (left and right)',
    'Transparent background'
  ]
} as const;