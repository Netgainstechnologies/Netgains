import { useEffect, ReactNode } from 'react';

interface ScrollResetWrapperProps {
  children: ReactNode;
}

/**
 * ScrollResetWrapper - Ensures page starts at scroll position 0
 * Wraps page components to aggressively reset scroll on mount
 */
export function ScrollResetWrapper({ children }: ScrollResetWrapperProps) {
  useEffect(() => {
    // Immediate reset function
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

    // Execute immediately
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
          
          // Extra timeout for problematic cases
          setTimeout(() => {
            resetScroll();
          }, 10);
          
          // Final safety net
          setTimeout(() => {
            resetScroll();
          }, 50);
        });
      });
    });

    // Monitor scroll for first 150ms and force reset if needed
    const scrollListener = () => {
      const currentScroll = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;
      if (currentScroll > 0) {
        resetScroll();
      }
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    
    const timeoutId = setTimeout(() => {
      window.removeEventListener('scroll', scrollListener);
    }, 150);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('scroll', scrollListener);
    };
  }, []);

  return <>{children}</>;
}
