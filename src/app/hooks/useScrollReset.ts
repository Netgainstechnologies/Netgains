import { useEffect } from 'react';

/**
 * Custom hook to aggressively reset scroll position to top
 * Designed to work with sticky headers and overcome browser scroll restoration
 */
export function useScrollReset() {
  useEffect(() => {
    // Immediate reset
    const resetScroll = () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.scrollTop = 0;
      }
      
      const mainElement = document.querySelector('main');
      if (mainElement) {
        mainElement.scrollTop = 0;
      }
    };

    // Reset immediately
    resetScroll();

    // Reset after RAF (for React render)
    requestAnimationFrame(() => {
      resetScroll();
      
      // Second RAF for paint
      requestAnimationFrame(() => {
        resetScroll();
        
        // Third RAF for composite
        requestAnimationFrame(() => {
          resetScroll();
          
          // Final setTimeout to catch browser restoration
          setTimeout(() => {
            resetScroll();
          }, 0);
          
          // Extra timeout for sticky header scenarios
          setTimeout(() => {
            resetScroll();
          }, 10);
        });
      });
    });

    // Listen for any scroll events shortly after mount and force reset
    const scrollListener = () => {
      if (window.scrollY !== 0 || document.documentElement.scrollTop !== 0 || document.body.scrollTop !== 0) {
        resetScroll();
      }
    };

    // Add listener briefly to catch unwanted scrolls
    window.addEventListener('scroll', scrollListener, { passive: true });
    
    // Remove after a short time
    const timeoutId = setTimeout(() => {
      window.removeEventListener('scroll', scrollListener);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('scroll', scrollListener);
    };
  }, []);
}
