import { Search } from 'lucide-react';
import { Button } from '../ui/button';
import { useState, useRef, useEffect } from 'react';

interface PopularPost {
  title: string;
  onClick: () => void;
}

interface BlogArticle {
  id: string;
  title: string;
}

interface BlogSidebarProps {
  popularPosts: PopularPost[];
  blogArticles?: BlogArticle[];
  onNavigate?: (page: string) => void;
}

export function BlogSidebar({ popularPosts, blogArticles = [], onNavigate }: BlogSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Filter articles based on search query
  const filteredArticles = searchQuery.trim()
    ? blogArticles.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5) // Limit to 5 suggestions
    : [];

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowDropdown(value.trim().length > 0);
    setSelectedIndex(-1);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || filteredArticles.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < filteredArticles.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && filteredArticles[selectedIndex]) {
          handleArticleSelect(filteredArticles[selectedIndex].id);
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        setSelectedIndex(-1);
        break;
    }
  };

  // Handle article selection
  const handleArticleSelect = (articleId: string) => {
    onNavigate?.(`/blog/${articleId}/`);//onNavigate?.(`blogarticlev2?slug=${articleId}`);
    setSearchQuery('');
    setShowDropdown(false);
    setSelectedIndex(-1);
  };

  // Handle search button click
  const handleSearch = () => {
    if (filteredArticles.length > 0) {
      handleArticleSelect(filteredArticles[0].id);
    }
  };

  return (
    <aside className="space-y-6">
      {/* Search Widget */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Search in NetGains
        </h3>
        <div className="space-y-3 relative" ref={searchContainerRef}>
          <div className="relative">
            <input
              type="search"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setShowDropdown(searchQuery.trim().length > 0)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent text-sm"
            />
            
            {/* Dropdown Suggestions */}
            {showDropdown && filteredArticles.length > 0 && (
              <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                {filteredArticles.map((article, index) => (
                  <button
                    key={article.id}
                    onClick={() => handleArticleSelect(article.id)}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 ${
                      index === selectedIndex ? 'bg-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <Search className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-900 line-clamp-2">{article.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* No results message */}
            {showDropdown && searchQuery.trim() && filteredArticles.length === 0 && (
              <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4">
                <p className="text-sm text-gray-500 text-center">No articles found</p>
              </div>
            )}
          </div>
          
          <Button
            onClick={handleSearch}
            className="w-full bg-[#0060b4] text-white hover:bg-[#004d91] h-auto py-2"
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* Popular Posts Widget */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Popular Posts
        </h3>
        <ul className="space-y-3">
          {popularPosts.map((post, index) => (
            <li key={index}>
              <button
                onClick={post.onClick}
                className="text-sm text-gray-700 hover:text-[#0060b4] transition-colors text-left line-clamp-2 leading-relaxed"
              >
                {post.title}
              </button>
              {index < popularPosts.length - 1 && (
                <div className="h-px bg-gray-200 mt-3" />
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Newsletter subscription removed */}
    </aside>
  );
}