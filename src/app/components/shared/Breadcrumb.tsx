import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (page: string) => void;
}

export function Breadcrumb({
  items,
  onNavigate,
}: BreadcrumbProps) {
  // Safety check: if items is undefined or not an array, return null or empty array
  const safeItems = Array.isArray(items) ? items : [];
  
  return (
    <nav aria-label="Breadcrumb" className="py-2 border-b border-gray-100 bg-gray-50/50">
      <div className="w-full px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 2xl:px-10">
        <ol className="flex flex-wrap items-center gap-1 text-xs sm:text-sm">
          {/* Home Link */}
          <li className="flex items-center">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("");
                }
              }}
              className="flex items-center gap-1.5 text-gray-600 hover:text-[#0060b4] transition-colors py-2 px-1.5 rounded hover:bg-white/80"
              aria-label="Home"
            >
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Home</span>
            </a>
          </li>

          {/* Breadcrumb Items */}
          {safeItems
            .filter(item => item.label.toLowerCase() !== 'home')
            .map((item, index) => {
            const isLast = index === safeItems.filter(i => i.label.toLowerCase() !== 'home').length - 1;
            const hasAction = item.href || item.onClick;
            return (
              <li key={index} className="flex items-center gap-1">
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" aria-hidden="true" />
                {isLast || !hasAction ? (
                  <span className={`py-2 px-1.5 ${isLast ? 'text-gray-900 font-medium' : 'text-gray-600'}`} aria-current={isLast ? "page" : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <a
                    href={item.href || "/"}
                    onClick={(e) => {
                      if (item.onClick) {
                        e.preventDefault();
                        item.onClick();
                      } else if (item.href && onNavigate) {
                        e.preventDefault();
                        onNavigate(item.href);
                      }
                    }}
                    className="text-gray-600 hover:text-[#0060b4] transition-colors py-2 px-1.5 rounded hover:bg-white/80"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
