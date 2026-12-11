import { BlogLayout } from '../BlogLayout';
import {
  Info,
  Search,
  Calendar,
  Archive,
  Trash2,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  Mail
} from 'lucide-react';

interface FindOldestGmailEmailsProps {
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

export function FindOldestGmailEmails({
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
}: FindOldestGmailEmailsProps) {
  return (
    <BlogLayout
      title="How to Find Oldest Emails in Gmail"
      description="Learn multiple methods to quickly locate and manage your oldest emails in Gmail, including search operators, filters, and automated cleanup strategies."
      author="NetGains Team"
      date="October 5, 2024"
      readTime="8 min"
      category="Email Management"
      onBack={onBack}
      onNext={onNext}
      onPrevious={onPrevious}
      hasNext={hasNext}
      hasPrevious={hasPrevious}
      nextTitle={nextTitle}
      previousTitle={previousTitle}
      nextExcerpt={nextExcerpt}
      previousExcerpt={previousExcerpt}
    >
      <style>{`
        /* Manrope font import */
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap');

        /* Article body typography */
        #find-oldest-gmail-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 1rem !important;
        }

        /* Lists */
        #find-oldest-gmail-content ul {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
          list-style-type: disc !important;
        }

        #find-oldest-gmail-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
        }

        #find-oldest-gmail-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        /* Clear heading hierarchy */
        #find-oldest-gmail-content h1 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 2.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.2 !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
        }

        #find-oldest-gmail-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
        }

        #find-oldest-gmail-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.75rem !important;
          margin-bottom: 0.75rem !important;
        }

        #find-oldest-gmail-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.125rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.5rem !important;
          margin-bottom: 0.75rem !important;
        }

        /* Strong emphasis */
        #find-oldest-gmail-content strong {
          font-weight: 700 !important;
        }

        /* Simple method items */
        #find-oldest-gmail-content .method-item {
          padding: 1.5rem 0 !important;
          border: none !important;
          border-bottom: 1px solid #e5e7eb !important;
        }

        #find-oldest-gmail-content .method-item:last-child {
          border-bottom: none !important;
        }

        /* Supporting sections without heavy boxes */
        #find-oldest-gmail-content .supporting-section {
          padding: 0 !important;
          border: none !important;
        }

        /* Search/code examples */
        #find-oldest-gmail-content .search-example {
          background: #f3f4f6;
          padding: 1rem;
          border-radius: 0.5rem;
          margin: 1rem 0;
        }

        #find-oldest-gmail-content code {
          font-family: monospace !important;
          font-weight: 600 !important;
        }

        /* Drop cap */
        #find-oldest-gmail-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        /* Responsive typography */
        @media (max-width: 640px) {
          #find-oldest-gmail-content h1 {
            font-size: 1.875rem !important;
          }

          #find-oldest-gmail-content h2 {
            font-size: 1.375rem !important;
          }

          #find-oldest-gmail-content h3 {
            font-size: 1.125rem !important;
          }

          #find-oldest-gmail-content h4 {
            font-size: 1rem !important;
          }
        }
      `}</style>

      <div id="find-oldest-gmail-content">

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-10">

          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Table of Contents
          </h2>

          <ol className="space-y-2 text-gray-700">

            <li className="flex gap-2">
              <span className="font-medium">1.</span>

              <a
                href="#why-it-matters"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('why-it-matters')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Why Finding Old Emails Matters
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>

              <a
                href="#search-operators"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('search-operators')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Method 1: Using Gmail Search Operators
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>

              <a
                href="#sort-by-date"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('sort-by-date')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Method 2: Sort by Date in Gmail
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>

              <a
                href="#advanced-search"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('advanced-search')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Method 3: Using Advanced Search Filters
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>

              <a
                href="#by-sender-label"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('by-sender-label')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Method 4: Finding Old Emails by Sender or Label
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">6.</span>

              <a
                href="#what-to-do"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('what-to-do')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                What to Do with Old Emails
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">7.</span>

              <a
                href="#automating"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('automating')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Automating Old Email Management
              </a>
            </li>

          </ol>
        </div>

        {/* Introduction */}
        <section className="mb-12">

          <p className="text-lg text-gray-900 leading-relaxed mb-6 first-paragraph">
            Finding your oldest emails in Gmail can be crucial for various reasons—cleaning up storage space, locating historical correspondence, or managing email retention for compliance. However, Gmail's default sorting doesn't make it immediately obvious how to access your earliest messages.
          </p>

          <p className="text-lg text-gray-900 leading-relaxed">
            In this guide, we'll show you several proven methods to quickly find and manage your oldest Gmail emails, whether you're looking for a specific old message or planning a mailbox cleanup.
          </p>

        </section>

        {/* Why It Matters */}
        <section className="mb-12" id="why-it-matters">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Why Finding Old Emails Matters
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-6">

            <div className="supporting-section">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Storage Management
              </h3>

              <p className="text-gray-900 leading-relaxed">
                Old emails with large attachments can consume significant storage space. Finding and removing them helps stay within Google Workspace limits.
              </p>

            </div>

            <div className="supporting-section">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Historical Research
              </h3>

              <p className="text-gray-900 leading-relaxed">
                Sometimes you need to locate old correspondence for legal, business, or personal reference purposes.
              </p>

            </div>

          </div>

        </section>

        {/* Method 1: Search Operators */}
        <section className="mb-12" id="search-operators">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Method 1: Using Gmail Search Operators
          </h2>

          <div className="supporting-section mb-8">

            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              The Fastest Method: Before Search
            </h3>

            <p className="text-gray-900 leading-relaxed mb-5">
              Gmail's{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-green-600">
                before:
              </code>{' '}
              search operator is the most efficient way to find old emails.
            </p>

            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Basic Search Examples
            </h4>

            <div className="space-y-5">

              <div className="search-example">

                <code className="text-sm text-gray-900 font-semibold">
                  before:2020/01/01
                </code>

                <p className="text-sm text-gray-700 leading-relaxed mt-2 mb-0">
                  Shows all emails from before January 1, 2020
                </p>

              </div>

              <div className="search-example">

                <code className="text-sm text-gray-900 font-semibold">
                  before:2015/01/01
                </code>

                <p className="text-sm text-gray-700 leading-relaxed mt-2 mb-0">
                  Shows all emails from before 2015
                </p>

              </div>

              <div className="search-example">

                <code className="text-sm text-gray-900 font-semibold">
                  older_than:5y
                </code>

                <p className="text-sm text-gray-700 leading-relaxed mt-2 mb-0">
                  Shows emails older than 5 years
                </p>

              </div>

            </div>

          </div>

          <div className="supporting-section">

            <p className="text-gray-900 leading-relaxed">
              <strong>Pro Tip:</strong> Use{' '}
              <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">
                older_than:1y
              </code>
              ,{' '}
              <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">
                older_than:2y
              </code>
              , etc. for relative time searches.
            </p>

          </div>

        </section>

        {/* Method 2: Sort by Date */}
        <section className="mb-12" id="sort-by-date">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Method 2: Sort by Date in Gmail
          </h2>

          <div className="supporting-section mb-8">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Step-by-Step Instructions
            </h3>

            <ol className="space-y-4 text-gray-900 leading-relaxed">

              <li>
                <strong>1. Open Gmail and click the search bar</strong> — Click on the search box at the top of Gmail
              </li>

              <li>
                <strong>2. Enter an asterisk (*)</strong> — Type{' '}
                <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">
                  *
                </code>{' '}
                in the search box to show all emails
              </li>

              <li>
                <strong>3. Look for sorting options</strong> — At the top right of results, you may see sorting options by date or relevance
              </li>

              <li>
                <strong>4. Scroll to the bottom</strong> — Click "Oldest" at the bottom of the results to jump to your earliest emails
              </li>

            </ol>

          </div>

          <div className="supporting-section">

            <p className="text-gray-900 leading-relaxed">
              <strong>Note:</strong> Gmail's native sorting isn't always available. The search operator method is more reliable.
            </p>

          </div>

        </section>

        {/* Method 3: Advanced Search */}
        <section className="mb-12" id="advanced-search">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Method 3: Using Advanced Search Filters
          </h2>

          <div className="supporting-section">

            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Combine Multiple Criteria
            </h3>

            <p className="text-gray-900 leading-relaxed mb-6">
              Advanced searches let you narrow down old emails by size, sender, or attachment status.
            </p>

            <div className="space-y-5">

              <div className="search-example">

                <code className="text-sm text-gray-900 font-semibold">
                  before:2020/01/01 has:attachment larger:10M
                </code>

                <p className="text-sm text-gray-700 leading-relaxed mt-2 mb-0">
                  Finds old emails with attachments larger than 10MB
                </p>

              </div>

              <div className="search-example">

                <code className="text-sm text-gray-900 font-semibold">
                  before:2018/01/01 from:example@company.com
                </code>

                <p className="text-sm text-gray-700 leading-relaxed mt-2 mb-0">
                  Finds old emails from a specific sender
                </p>

              </div>

              <div className="search-example">

                <code className="text-sm text-gray-900 font-semibold">
                  older_than:3y -label:important
                </code>

                <p className="text-sm text-gray-700 leading-relaxed mt-2 mb-0">
                  Finds emails older than 3 years that aren't marked important
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* Method 4: By Sender or Label */}
        <section className="mb-12" id="by-sender-label">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Method 4: Finding Old Emails by Sender or Label
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="supporting-section">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                By Sender
              </h3>

              <p className="text-gray-900 leading-relaxed mb-3">
                Find the oldest emails from a specific person or domain:
              </p>

              <code className="block bg-gray-100 p-3 rounded text-sm text-gray-900 font-semibold mb-3">
                from:john@example.com before:2019/01/01
              </code>

              <p className="text-sm text-gray-700 leading-relaxed">
                Shows old emails from a specific sender
              </p>

            </div>

            <div className="supporting-section">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                By Label
              </h3>

              <p className="text-gray-900 leading-relaxed mb-3">
                Find old emails within a specific label or category:
              </p>

              <code className="block bg-gray-100 p-3 rounded text-sm text-gray-900 font-semibold mb-3">
                label:work older_than:2y
              </code>

              <p className="text-sm text-gray-700 leading-relaxed">
                Shows old emails with the "work" label
              </p>

            </div>

          </div>

        </section>

        {/* What to Do */}
        <section className="mb-12" id="what-to-do">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            What to Do with Old Emails
          </h2>

          <div className="supporting-section">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Recommended Actions
            </h3>

            <div className="space-y-8">

              <div>

                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Archive Them
                </h4>

                <p className="text-gray-900 leading-relaxed">
                  Archiving removes emails from your inbox while keeping them searchable. They still count toward storage but help organize your mailbox.
                </p>

              </div>

              <div>

                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Delete Permanently
                </h4>

                <p className="text-gray-900 leading-relaxed mb-3">
                  To free up storage, permanently delete old emails. Remember to empty trash afterwards.
                </p>

                <p className="text-gray-900 leading-relaxed">
                  <strong>Warning:</strong> Deleted emails cannot be recovered after 30 days in trash.
                </p>

              </div>

              <div>

                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Create Filters
                </h4>

                <p className="text-gray-900 leading-relaxed">
                  Set up Gmail filters to automatically archive or delete emails from specific senders or with certain characteristics as they arrive.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* Automation */}
        <section className="mb-12" id="automating">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Automating Old Email Management
          </h2>

          <div className="supporting-section">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Set Up Automatic Cleanup
            </h3>

            <p className="text-gray-900 leading-relaxed mb-6">
              Google Workspace admins can configure retention policies to automatically delete emails after a certain period. This is useful for compliance and storage management.
            </p>

            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Gmail Filter Setup
            </h4>

            <ol className="space-y-3 text-gray-900 leading-relaxed mb-8">

              <li>
                <strong>1.</strong> Search for old emails using operators like{' '}
                <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">
                  older_than:1y
                </code>
              </li>

              <li>
                <strong>2.</strong> Click the three dots menu and select "Filter messages like these"
              </li>

              <li>
                <strong>3.</strong> Click "Create filter"
              </li>

              <li>
                <strong>4.</strong> Choose action: "Delete it" or "Archive it"
              </li>

              <li>
                <strong>5.</strong> Check "Also apply filter to matching conversations" for existing emails
              </li>

            </ol>

            <p className="text-gray-900 leading-relaxed">
              <strong>Pro Tip:</strong> For enterprise Google Workspace accounts, use Vault retention rules for organization-wide email lifecycle management.
            </p>

          </div>

        </section>

        {/* Best Practices */}
        <section className="mb-12">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Best Practices for Email Management
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="supporting-section">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Do's
              </h3>

              <ul className="space-y-2 text-gray-900 leading-relaxed">

                <li>Regularly review and clean old emails</li>

                <li>Set up filters for automatic organization</li>

                <li>Archive emails you might need later</li>

                <li>Export important old emails before deletion</li>

                <li>Use labels to categorize emails by importance</li>

              </ul>

            </div>

            <div className="supporting-section">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Don'ts
              </h3>

              <ul className="space-y-2 text-gray-900 leading-relaxed">

                <li>Don't delete emails without reviewing first</li>

                <li>Don't ignore storage warnings</li>

                <li>Don't delete emails required for compliance</li>

                <li>Don't forget to empty trash after deletion</li>

                <li>Don't rely solely on search—use labels</li>

              </ul>

            </div>

          </div>

        </section>

        {/* Conclusion */}
        <section className="mb-12">

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Need Help Managing Your Google Workspace?
          </h2>

          <p className="text-lg text-gray-900 leading-relaxed mb-6">
            NetGains offers expert Google Workspace management services, including email cleanup, storage optimization, and automated retention policies. As a Google Cloud Partner, we help businesses maintain efficient, compliant email systems.
          </p>

          <div className="flex flex-wrap gap-4">

            <button className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors" onClick={() => onNavigate?.('contact')}>
              Contact Our Team
            </button>

            <button className="bg-green-700/50 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors border border-white/20" onClick={() => onNavigate?.('service/google-workspace')}>
              Learn More About Google Workspace
            </button>

          </div>

        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { Info, Search, Calendar, Archive, Trash2, Filter, CheckCircle, AlertCircle, Clock, Mail } from 'lucide-react';

// interface FindOldestGmailEmailsProps {
//   onBack: () => void;
//   onNext?: () => void;
//   onPrevious?: () => void;
//   hasNext?: boolean;
//   hasPrevious?: boolean;
//   nextTitle?: string;
//   previousTitle?: string;
//   nextExcerpt?: string;
//   previousExcerpt?: string;
// }

// export function FindOldestGmailEmails({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: FindOldestGmailEmailsProps) {
//   return (
//     <BlogLayout
//       title="How to Find Oldest Emails in Gmail"
//       description="Learn multiple methods to quickly locate and manage your oldest emails in Gmail, including search operators, filters, and automated cleanup strategies."
//       author="NetGains Team"
//       date="October 5, 2024"
//       readTime="8 min"
//       category="Email Management"
//       onBack={onBack}
//       onNext={onNext}
//       onPrevious={onPrevious}
//       hasNext={hasNext}
//       hasPrevious={hasPrevious}
//       nextTitle={nextTitle}
//       previousTitle={previousTitle}
//       nextExcerpt={nextExcerpt}
//       previousExcerpt={previousExcerpt}
//     >
//       <style>{`
//         /* Manrope font import */
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
//         /* Apply ONLY to this blog's all text content */
//         #find-oldest-gmail-content p,
//         #find-oldest-gmail-content li,
//         #find-oldest-gmail-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #find-oldest-gmail-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #find-oldest-gmail-content h1,
//         #find-oldest-gmail-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #find-oldest-gmail-content h3,
//         #find-oldest-gmail-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #find-oldest-gmail-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="find-oldest-gmail-content">
//       {/* Table of Contents */}
//       <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//         <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//         <ol className="space-y-2 text-gray-700">
//           <li className="flex gap-2">
//             <span className="font-medium">1.</span>
//             <a 
//               href="#why-it-matters" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('why-it-matters')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Why Finding Old Emails Matters
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">2.</span>
//             <a 
//               href="#search-operators" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('search-operators')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Method 1: Using Gmail Search Operators
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">3.</span>
//             <a 
//               href="#sort-by-date" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('sort-by-date')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Method 2: Sort by Date in Gmail
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">4.</span>
//             <a 
//               href="#advanced-search" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('advanced-search')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Method 3: Using Advanced Search Filters
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">5.</span>
//             <a 
//               href="#by-sender-label" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('by-sender-label')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Method 4: Finding Old Emails by Sender or Label
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">6.</span>
//             <a 
//               href="#what-to-do" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('what-to-do')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               What to Do with Old Emails
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">7.</span>
//             <a 
//               href="#automating" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('automating')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Automating Old Email Management
//             </a>
//           </li>
//         </ol>
//       </div>

//       {/* Introduction */}
//       <section className="mb-12">
//         <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6 first-paragraph">
//           Finding your oldest emails in Gmail can be crucial for various reasons—cleaning up storage space, locating historical correspondence, or managing email retention for compliance. However, Gmail's default sorting doesn't make it immediately obvious how to access your earliest messages.
//         </p>
//         <p className="text-lg text-gray-900 font-semibold leading-relaxed">
//           In this guide, we'll show you several proven methods to quickly find and manage your oldest Gmail emails, whether you're looking for a specific old message or planning a mailbox cleanup.
//         </p>
//       </section>

//       {/* Why It Matters */}
//       <section className="mb-12" id="why-it-matters">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Finding Old Emails Matters</h2>
        
//         <div className="grid md:grid-cols-2 gap-6 mb-6">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Storage Management</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               Old emails with large attachments can consume significant storage space. Finding and removing them helps stay within Google Workspace limits.
//             </p>
//           </div>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Historical Research</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               Sometimes you need to locate old correspondence for legal, business, or personal reference purposes.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Method 1: Search Operators */}
//       <section className="mb-12" id="search-operators">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Method 1: Using Gmail Search Operators</h2>
        
//         <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-3">The Fastest Method: Before Search</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Gmail's <code className="bg-white px-2 py-1 rounded text-green-600">before:</code> search operator is the most efficient way to find old emails.
//           </p>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//             <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Search Examples</h4>
//             <div className="space-y-4">
//               <div>
//                 <code className="text-sm bg-gray-100 px-3 py-1 rounded text-gray-900 font-semibold">before:2020/01/01</code>
//                 <p className="text-sm text-gray-900 font-semibold leading-relaxed mt-2">Shows all emails from before January 1, 2020</p>
//               </div>
              
//               <div>
//                 <code className="text-sm bg-gray-100 px-3 py-1 rounded text-gray-900 font-semibold">before:2015/01/01</code>
//                 <p className="text-sm text-gray-900 font-semibold leading-relaxed mt-2">Shows all emails from before 2015</p>
//               </div>
              
//               <div>
//                 <code className="text-sm bg-gray-100 px-3 py-1 rounded text-gray-900 font-semibold">older_than:5y</code>
//                 <p className="text-sm text-gray-900 font-semibold leading-relaxed mt-2">Shows emails older than 5 years</p>
//               </div>
//             </div>
//           </div>

//           <div className="pl-4 border-l-2 border-gray-300 p-4">
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               <strong>Pro Tip:</strong> Use <code className="bg-white px-2 py-0.5 rounded text-sm">older_than:1y</code>, <code className="bg-white px-2 py-0.5 rounded text-sm">older_than:2y</code>, etc. for relative time searches.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Method 2: Sort by Date */}
//       <section className="mb-12" id="sort-by-date">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Method 2: Sort by Date in Gmail</h2>
        
//         <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">Step-by-Step Instructions</h3>
//           <ol className="space-y-4 text-gray-900 font-semibold leading-relaxed">
//             <li><strong>1. Open Gmail and click the search bar</strong> - Click on the search box at the top of Gmail</li>
//             <li><strong>2. Enter an asterisk (*)</strong> - Type <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">*</code> in the search box to show all emails</li>
//             <li><strong>3. Look for sorting options</strong> - At the top right of results, you may see sorting options by date or relevance</li>
//             <li><strong>4. Scroll to the bottom</strong> - Click "Oldest" at the bottom of the results to jump to your earliest emails</li>
//           </ol>
//         </div>

//         <div className="pl-4 border-l-2 border-gray-300 p-4">
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             <strong>Note:</strong> Gmail's native sorting isn't always available. The search operator method is more reliable.
//           </p>
//         </div>
//       </section>

//       {/* Method 3: Advanced Search */}
//       <section className="mb-12" id="advanced-search">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Method 3: Using Advanced Search Filters</h2>
        
//         <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-3">Combine Multiple Criteria</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Advanced searches let you narrow down old emails by size, sender, or attachment status.
//           </p>
          
//           <div className="space-y-4">
//             <div className="pl-4 border-l-2 border-gray-300 p-4">
//               <code className="text-sm text-gray-900 font-semibold">before:2020/01/01 has:attachment larger:10M</code>
//               <p className="text-sm text-gray-900 font-semibold leading-relaxed mt-2">Finds old emails with attachments larger than 10MB</p>
//             </div>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-4">
//               <code className="text-sm text-gray-900 font-semibold">before:2018/01/01 from:example@company.com</code>
//               <p className="text-sm text-gray-900 font-semibold leading-relaxed mt-2">Finds old emails from a specific sender</p>
//             </div>
            
//             <div className="pl-4 border-l-2 border-gray-300 p-4">
//               <code className="text-sm text-gray-900 font-semibold">older_than:3y -label:important</code>
//               <p className="text-sm text-gray-900 font-semibold leading-relaxed mt-2">Finds emails older than 3 years that aren't marked important</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Method 4: By Sender or Label */}
//       <section className="mb-12" id="by-sender-label">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Method 4: Finding Old Emails by Sender or Label</h2>
        
//         <div className="grid md:grid-cols-2 gap-6">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">By Sender</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed mb-3">
//               Find the oldest emails from a specific person or domain:
//             </p>
//             <code className="block bg-gray-100 p-3 rounded text-sm text-gray-900 font-semibold mb-2">
//               from:john@example.com before:2019/01/01
//             </code>
//             <p className="text-sm text-gray-900 font-semibold leading-relaxed">
//               Shows old emails from a specific sender
//             </p>
//           </div>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">By Label</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed mb-3">
//               Find old emails within a specific label or category:
//             </p>
//             <code className="block bg-gray-100 p-3 rounded text-sm text-gray-900 font-semibold mb-2">
//               label:work older_than:2y
//             </code>
//             <p className="text-sm text-gray-900 font-semibold leading-relaxed">
//               Shows old emails with the "work" label
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* What to Do */}
//       <section className="mb-12" id="what-to-do">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">What to Do with Old Emails</h2>
        
//         <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommended Actions</h3>
//           <div className="space-y-6">
//             <div>
//               <h4 className="text-lg font-semibold text-gray-900 mb-2">Archive Them</h4>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Archiving removes emails from your inbox while keeping them searchable. They still count toward storage but help organize your mailbox.
//               </p>
//             </div>
            
//             <div>
//               <h4 className="text-lg font-semibold text-gray-900 mb-2">Delete Permanently</h4>
//               <p className="text-gray-900 font-semibold leading-relaxed mb-2">
//                 To free up storage, permanently delete old emails. Remember to empty trash afterwards.
//               </p>
//               <div className="pl-4 border-l-2 border-gray-300 p-3 mt-2">
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   <strong>Warning:</strong> Deleted emails cannot be recovered after 30 days in trash.
//                 </p>
//               </div>
//             </div>
            
//             <div>
//               <h4 className="text-lg font-semibold text-gray-900 mb-2">Create Filters</h4>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Set up Gmail filters to automatically archive or delete emails from specific senders or with certain characteristics as they arrive.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Automation */}
//       <section className="mb-12" id="automating">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Automating Old Email Management</h2>
        
//         <div className="pl-4 border-l-2 border-gray-300 p-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">Set Up Automatic Cleanup</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//             Google Workspace admins can configure retention policies to automatically delete emails after a certain period. This is useful for compliance and storage management.
//           </p>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//             <h4 className="text-lg font-semibold text-gray-900 mb-3">Gmail Filter Setup</h4>
//             <ol className="space-y-3 text-gray-900 font-semibold leading-relaxed">
//               <li>1. Search for old emails using operators like <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">older_than:1y</code></li>
//               <li>2. Click the three dots menu and select "Filter messages like these"</li>
//               <li>3. Click "Create filter"</li>
//               <li>4. Choose action: "Delete it" or "Archive it"</li>
//               <li>5. Check "Also apply filter to matching conversations" for existing emails</li>
//             </ol>
//           </div>

//           <div className="pl-4 border-l-2 border-gray-300 p-4">
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               <strong>Pro Tip:</strong> For enterprise Google Workspace accounts, use Vault retention rules for organization-wide email lifecycle management.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Best Practices */}
//       <section className="mb-12">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Best Practices for Email Management</h2>
        
//         <div className="grid md:grid-cols-2 gap-6">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">Do's</h3>
//             <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li>Regularly review and clean old emails</li>
//               <li>Set up filters for automatic organization</li>
//               <li>Archive emails you might need later</li>
//               <li>Export important old emails before deletion</li>
//               <li>Use labels to categorize emails by importance</li>
//             </ul>
//           </div>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">Don'ts</h3>
//             <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li>Don't delete emails without reviewing first</li>
//               <li>Don't ignore storage warnings</li>
//               <li>Don't delete emails required for compliance</li>
//               <li>Don't forget to empty trash after deletion</li>
//               <li>Don't rely solely on search—use labels</li>
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* Conclusion */}
//       <section className="mb-12">
//         <div className="pl-4 border-l-2 border-gray-300 p-6">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-4">Need Help Managing Your Google Workspace?</h2>
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6">
//             NetGains offers expert Google Workspace management services, including email cleanup, storage optimization, and automated retention policies. As a Google Cloud Partner, we help businesses maintain efficient, compliant email systems.
//           </p>
//           <div className="flex flex-wrap gap-4">
//             <button className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors">
//               Contact Our Team
//             </button>
//             <button className="bg-green-700/50 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors border border-white/20">
//               Learn More About Google Workspace
//             </button>
//           </div>
//         </div>
//       </section>
//       </div>
//     </BlogLayout>
//   );
// }