import { ArrowLeft, Mail } from 'lucide-react';

interface SignInHeaderProps {
  onBack: () => void;
  backText: string;
  pageTitle: string;
}

export function SignInHeader({ onBack, backText, pageTitle }: SignInHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 shadow-sm z-50 h-[60px] sm:h-[72px]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 sm:gap-2 text-gray-600 hover:text-gray-900 transition-colors group flex-shrink-0"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="hidden sm:inline font-medium text-sm md:text-base">{backText}</span>
          </button>
          
          <div className="hidden sm:block w-px h-5 sm:h-6 bg-gray-300" />
          
          <h1 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 truncate">
            {pageTitle}
          </h1>
        </div>

        {/* Right section - Support email (desktop only) */}
        <div className="hidden md:flex items-center gap-2 text-gray-600 flex-shrink-0 ml-4">
          <Mail className="w-4 h-4" />
          <a 
            href="&#109;&#97;&#105;&#108;&#116;&#111;&#58;&#115;&#97;&#108;&#101;&#115;&#64;&#110;&#101;&#116;&#103;&#97;&#105;&#110;&#115;&#116;&#101;&#99;&#104;&#110;&#111;&#108;&#111;&#103;&#105;&#101;&#115;&#46;&#99;&#111;&#109;"
            className="hover:text-blue-600 transition-colors text-sm whitespace-nowrap"
          >
            &#115;&#97;&#108;&#101;&#115;&#64;&#110;&#101;&#116;&#103;&#97;&#105;&#110;&#115;&#116;&#101;&#99;&#104;&#110;&#111;&#108;&#111;&#103;&#105;&#101;&#115;&#46;&#99;&#111;&#109;
          </a>
        </div>
      </div>
    </header>
  );
}