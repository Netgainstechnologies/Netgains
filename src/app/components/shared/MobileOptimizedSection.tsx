import { ReactNode } from "react";

interface MobileOptimizedSectionProps {
  children: ReactNode;
  className?: string;
  paddingSize?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
}

/**
 * MobileOptimizedSection Component
 * 
 * Provides consistent mobile-friendly padding and container constraints
 * across all sections while maintaining desktop layout.
 * 
 * Padding sizes:
 * - sm: py-8 sm:py-12 md:py-16
 * - md: py-12 sm:py-16 md:py-20
 * - lg: py-16 sm:py-20 md:py-24
 * - xl: py-20 sm:py-24 md:py-32
 */
export function MobileOptimizedSection({
  children,
  className = "",
  paddingSize = "md",
  fullWidth = false
}: MobileOptimizedSectionProps) {
  const paddingClasses = {
    sm: "py-8 sm:py-12 md:py-16",
    md: "py-12 sm:py-16 md:py-20",
    lg: "py-16 sm:py-20 md:py-24",
    xl: "py-20 sm:py-24 md:py-32"
  };

  return (
    <section className={`${paddingClasses[paddingSize]} ${className}`}>
      {fullWidth ? (
        children
      ) : (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      )}
    </section>
  );
}

/**
 * Mobile-optimized grid component
 * Automatically stacks on mobile, 2 columns on tablet, customizable on desktop
 */
interface ResponsiveGridProps {
  children: ReactNode;
  columns?: 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  className?: string;
}

export function ResponsiveGrid({
  children,
  columns = 3,
  gap = "md",
  className = ""
}: ResponsiveGridProps) {
  const columnClasses = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4"
  };

  const gapClasses = {
    sm: "gap-4 sm:gap-5",
    md: "gap-4 sm:gap-5 md:gap-6",
    lg: "gap-4 sm:gap-6 md:gap-8"
  };

  return (
    <div className={`grid ${columnClasses[columns]} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
}
