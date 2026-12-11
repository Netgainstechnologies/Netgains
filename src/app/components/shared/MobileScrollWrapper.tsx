import { ReactNode } from 'react';

interface MobileScrollWrapperProps {
  header: ReactNode;
  children: ReactNode;
}

/**
 * Mobile Scroll Wrapper - Renders header and content
 * 
 * Updated to use normal document scrolling on all devices.
 * No custom scroll containers - allows anchor navigation to work properly.
 */
export function MobileScrollWrapper({ header, children }: MobileScrollWrapperProps) {
  return (
    <>
      {header}
      {children}
    </>
  );
}