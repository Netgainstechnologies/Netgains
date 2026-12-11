/**
 * Dynamic Favicon Loader
 * 
 * Loads the NetGains logo from figma:asset and sets it as the browser favicon.
 * This solves the issue where static files in /public can't use the figma:asset scheme.
 */

import netgainsLogo from '@/assets/9d987fc27ed463c64428b6248cf51d1d8093bba6.png';

/**
 * Loads and sets the NetGains logo as the browser favicon
 */
export function loadFavicon(): void {
  // Remove any existing favicon links
  const existingLinks = document.querySelectorAll('link[rel*="icon"]');
  existingLinks.forEach(link => link.remove());

  // Add cache buster to ensure fresh load
  const cacheBuster = `?v=${Date.now()}`;
  const faviconUrl = netgainsLogo + cacheBuster;

  // Create new favicon link elements
  const createFaviconLink = (rel: string, type?: string, sizes?: string) => {
    const link = document.createElement('link');
    link.rel = rel;
    if (type) link.type = type;
    if (sizes) link.setAttribute('sizes', sizes);
    link.href = faviconUrl;
    document.head.appendChild(link);
  };

  // Add favicon links with proper fallbacks
  createFaviconLink('icon', 'image/png', '32x32');
  createFaviconLink('icon', 'image/png');
  createFaviconLink('shortcut icon');
  
  console.log('✓ NetGains favicon loaded:', netgainsLogo);
}

/**
 * Initialize favicon immediately
 */
export function initializeFavicon(): void {
  // Run immediately
  loadFavicon();
  
  // Also run on DOMContentLoaded as fallback
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadFavicon);
  }
}