import { ReactNode } from 'react';

export { InlineImagePlaceholder } from './InlineImagePlaceholder';

interface BlogSectionProps {
  children: ReactNode;
  variant?: 'white' | 'gray' | 'blue' | 'highlight';
  className?: string;
  id?: string;
}

/**
 * BlogSection - Clean content sections without backgrounds
 * Simple spacing for traditional blog readability
 */
export function BlogSection({ children, variant = 'white', className = '', id }: BlogSectionProps) {
  return (
    <section id={id} className={`py-6 ${className}`}>
      {children}
    </section>
  );
}

interface IntroductionProps {
  children: ReactNode;
}

/**
 * Introduction - Clean intro text with simple left border
 * Traditional blog styling with drop cap on first letter
 */
export function Introduction({ children }: IntroductionProps) {
  return (
    <div className="border-l-4 border-gray-200 pl-6 mb-10">
      <div className="prose prose-lg max-w-none text-gray-900 font-semibold leading-relaxed blog-introduction">
        {children}
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  children: ReactNode;
  className?: string;
}

/**
 * SectionHeader - Clear H2 section headings with consistent styling
 */
export function SectionHeader({ children, className = '' }: SectionHeaderProps) {
  return (
    <h2 className={`text-3xl md:text-4xl mb-6 text-gray-900 ${className}`}>
      {children}
    </h2>
  );
}

interface SectionDividerProps {
  className?: string;
}

/**
 * SectionDivider - Simple horizontal divider between sections
 */
export function SectionDivider({ className = '' }: SectionDividerProps) {
  return (
    <div className={`my-10 ${className}`}>
      <hr className="border-t border-gray-200" />
    </div>
  );
}

interface QuoteCalloutProps {
  children: ReactNode;
  author?: string;
  role?: string;
}

/**
 * QuoteCallout - Clean blockquote styling for important quotes
 */
export function QuoteCallout({ children, author, role }: QuoteCalloutProps) {
  return (
    <blockquote className="border-l-4 border-gray-300 pl-6 my-8 italic">
      <div className="text-lg md:text-xl text-gray-700 leading-relaxed mb-3">
        {children}
      </div>
      {(author || role) && (
        <footer className="text-sm text-gray-600 not-italic">
          {author && <div className="font-semibold">— {author}</div>}
          {role && <div className="ml-4">{role}</div>}
        </footer>
      )}
    </blockquote>
  );
}

interface HighlightBoxProps {
  children: ReactNode;
  icon?: ReactNode;
  title?: string;
  variant?: 'blue' | 'green' | 'yellow' | 'red';
}

/**
 * HighlightBox - Subtle callout box for important notes
 */
export function HighlightBox({ children, icon, title }: HighlightBoxProps) {
  return (
    <aside className="border border-gray-200 rounded p-6 my-6 bg-gray-50">
      {title && (
        <h3 className="text-lg mb-3 text-gray-900 flex items-center gap-2">
          {icon && <span className="text-gray-600">{icon}</span>}
          {title}
        </h3>
      )}
      <div className="text-gray-700 leading-relaxed">
        {children}
      </div>
    </aside>
  );
}

interface TwoColumnLayoutProps {
  left: ReactNode;
  right: ReactNode;
  className?: string;
}

/**
 * TwoColumnLayout - Side-by-side content (text + visual/icon)
 * Stacks on mobile, side-by-side on desktop
 */
export function TwoColumnLayout({ left, right, className = '' }: TwoColumnLayoutProps) {
  return (
    <div className={`grid md:grid-cols-2 gap-8 items-center my-8 ${className}`}>
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

interface PricingDisplayProps {
  amount: number;
  period?: string;
  description?: string;
  className?: string;
}

/**
 * PricingDisplay - Dynamic currency display (₹ INR for India, $ USD for others)
 * Gets currency from parent BlogLayout context
 */
export function PricingDisplay({ amount, period, description, className = '' }: PricingDisplayProps) {
  // Get currency data from parent BlogLayout
  const currencyData = document.querySelector('[data-currency]');
  const symbol = currencyData?.getAttribute('data-symbol') || '$';
  const currency = currencyData?.getAttribute('data-currency') || 'USD';
  
  // Convert amount if needed (1 USD = 84 INR as of 2025)
  const displayAmount = currency === 'INR' ? Math.round(amount * 84) : amount;
  
  return (
    <div className={`inline-flex flex-col ${className}`}>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl md:text-5xl font-bold text-gray-900">
          {symbol}{displayAmount.toLocaleString()}
        </span>
        {period && (
          <span className="text-xl text-gray-600">
            /{period}
          </span>
        )}
      </div>
      {description && (
        <span className="text-sm text-gray-600 mt-1">
          {description}
        </span>
      )}
    </div>
  );
}

interface PricingCardProps {
  title: string;
  amount: number;
  period?: string;
  features: string[];
  highlighted?: boolean;
}

/**
 * PricingCard - Full pricing card with features list
 */
export function PricingCard({ title, amount, period = 'month', features, highlighted = false }: PricingCardProps) {
  return (
    <div className={`
      rounded-xl p-8 border-2
      ${highlighted 
        ? 'bg-[#0060b4] border-[#0060b4] text-white shadow-xl' 
        : 'bg-white border-gray-200 shadow-sm'
      }
    `}>
      <h3 className={`text-2xl mb-4 ${highlighted ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h3>
      
      <div className="mb-6">
        <PricingDisplay amount={amount} period={period} className={highlighted ? 'text-white' : ''} />
      </div>

      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className={`flex items-start gap-2 ${highlighted ? 'text-white/90' : 'text-gray-700'}`}>
            <span className="text-lg">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface KeyPointsListProps {
  points: string[];
  variant?: 'check' | 'bullet' | 'number';
}

/**
 * KeyPointsList - Simple bulleted or numbered lists
 */
export function KeyPointsList({ points, variant = 'bullet' }: KeyPointsListProps) {
  return (
    <ul className={`space-y-3 my-6 ${variant === 'number' ? 'list-decimal' : 'list-disc'} list-inside`}>
      {points.map((point, index) => (
        <li key={index} className="text-gray-700 leading-relaxed">
          {point}
        </li>
      ))}
    </ul>
  );
}

interface StatCardProps {
  value: string;
  label: string;
  icon?: ReactNode;
}

/**
 * StatCard - Simple text display for statistics
 */
export function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <div className="text-center py-4">
      {icon && (
        <div className="inline-flex items-center justify-center mb-3 text-gray-600">
          {icon}
        </div>
      )}
      <div className="text-3xl md:text-4xl text-gray-900 mb-1">
        {value}
      </div>
      <div className="text-sm text-gray-600">
        {label}
      </div>
    </div>
  );
}