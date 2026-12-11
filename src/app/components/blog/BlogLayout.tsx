import { ReactNode, useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, User, ChevronRight, Mail, MessageSquare, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface BlogLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
  excerpt?: string;
  author: string;
  authorBio?: string;
  date: string;
  readTime: string;
  category: string;
  heroImage?: string;
  slug?: string; // SEO-friendly URL slug
  relatedPosts?: Array<{
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    onClick: () => void;
  }>;
  onBack: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
  onNavigate?: (page: string) => void;
}

// Detect user's country and return currency symbol
const useCurrencyDetection = () => {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');
  const [symbol, setSymbol] = useState<string>('$');

  useEffect(() => {
    // Try to detect country from timezone
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const isIndia = timezone.includes('Asia/Kolkata') || timezone.includes('Asia/Calcutta');
    
    if (isIndia) {
      setCurrency('INR');
      setSymbol('₹');
    } else {
      setCurrency('USD');
      setSymbol('$');
    }
  }, []);

  return { currency, symbol };
};

// Zoho-inspired editorial blog layout with complete article structure
export function BlogLayout({
  children,
  title,
  subtitle,
  description,
  excerpt,
  author,
  authorBio,
  date,
  readTime,
  category,
  heroImage,
  slug,
  relatedPosts,
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt,
  onNavigate
}: BlogLayoutProps) {
  const { currency, symbol } = useCurrencyDetection();
  const [readingProgress, setReadingProgress] = useState(0);
  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentText, setCommentText] = useState('');

  // Calculate reading progress
  useEffect(() => {
    const calculateProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const trackLength = documentHeight - windowHeight;
      const progress = Math.min((scrollTop / trackLength) * 100, 100);
      setReadingProgress(progress);
    };

    calculateProgress();
    window.addEventListener('scroll', calculateProgress);
    window.addEventListener('resize', calculateProgress);
    
    return () => {
      window.removeEventListener('scroll', calculateProgress);
      window.removeEventListener('resize', calculateProgress);
    };
  }, []);

  // Default hero image if none provided
  const defaultHeroImage = "https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnByaXNlJTIwc29mdHdhcmUlMjBhYnN0cmFjdCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY3MTcwMjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

  // Default author bio
  const defaultAuthorBio = authorBio || "Part of the NetGains team delivering enterprise-grade email infrastructure solutions. Focused on helping businesses achieve reliable, compliant email delivery at scale.";

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle comment submission (mock functionality)
    console.log('Comment submitted:', { commentName, commentEmail, commentText });
    // Reset form
    setCommentName('');
    setCommentEmail('');
    setCommentText('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Reading Progress Bar - Fixed at top */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-100 z-50">
        <div 
          className="h-full bg-gray-900 transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Article Container */}
      <article className="bg-white pt-8">
        {/* Article Content - Centered Editorial Column */}
        <div className="max-w-[740px] mx-auto px-4 sm:px-6 pb-12">
          <div 
            data-currency={currency} 
            data-symbol={symbol}
            className="prose prose-lg max-w-none
              prose-headings:text-gray-900 prose-headings:tracking-tight prose-headings:font-semibold
              prose-h2:text-2xl prose-h2:sm:text-3xl prose-h2:mt-12 prose-h2:mb-5
              prose-h3:text-xl prose-h3:sm:text-2xl prose-h3:mt-10 prose-h3:mb-4
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-5
              prose-p:text-base prose-p:sm:text-lg
              prose-a:text-gray-900 prose-a:underline hover:prose-a:no-underline prose-a:font-medium
              prose-strong:text-gray-900 prose-strong:font-semibold
              prose-ul:my-5 prose-ul:space-y-2 prose-li:text-gray-700 prose-li:text-base prose-li:sm:text-lg
              prose-ol:my-5 prose-ol:space-y-2
              prose-blockquote:border-l-4 prose-blockquote:border-gray-900 
              prose-blockquote:bg-gray-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:my-8
              prose-blockquote:not-italic prose-blockquote:text-gray-700
              prose-code:text-gray-900 prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
              prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:my-6
              prose-img:rounded-lg prose-img:shadow-md prose-img:my-8"
          >
            {children}
          </div>
        </div>
      </article>
    </div>
  );
}
