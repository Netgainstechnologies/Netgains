/**
 * Gmail Oldest Emails Infographic - Responsive Version
 * 
 * A standalone component showing a 4-step process for finding oldest emails in Gmail.
 * Fully responsive design that adapts from mobile to desktop.
 * 
 * DEPENDENCIES:
 * - lucide-react: npm install lucide-react
 * - Tailwind CSS (must be configured in your project)
 * 
 * USAGE:
 * import { GmailOldestEmailsInfographic } from './GmailOldestEmailsInfographic';
 * 
 * function YourComponent() {
 *   return (
 *     <div>
 *       <GmailOldestEmailsInfographic />
 *     </div>
 *   );
 * }
 */

import { 
  Database, 
  Clock, 
  Search, 
  Calendar, 
  Filter, 
  Mail, 
  Archive, 
  Trash2, 
  FolderSync, 
  Settings, 
  Shield, 
  Lightbulb, 
  Monitor 
} from 'lucide-react';

export function GmailOldestEmailsInfographic() {
  return (
    <div className="w-full max-w-[720px] mx-auto px-4 sm:px-0">
      

      {/* Cards Container */}
      <div className="relative pb-12 sm:pb-20 md:pb-24">
        {/* Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 relative">
          {/* Card 1 - Why Finding Old Emails Matters */}
          <div className="bg-rose-100 rounded-2xl p-4 sm:p-5 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
            <h2 className="text-base sm:text-lg mb-3 sm:mb-4 text-gray-900">
              <span className="text-rose-500">1.</span> Why Finding<br />Old Emails<br />Matters
            </h2>
            
            <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
              <div className="flex items-start gap-2">
                <Database className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Storage management</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Historical reference</span>
              </div>
            </div>

            <div className="flex items-center justify-center mt-4 sm:mt-6 mb-2">
              <div className="flex gap-2 sm:gap-3">
                <Lightbulb className="w-10 h-10 sm:w-12 sm:h-12 text-rose-400" strokeWidth={1.5} />
                <Monitor className="w-10 h-10 sm:w-12 sm:h-12 text-rose-400" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Card 2 - Methods to Find Old Emails */}
          <div className="bg-indigo-100 rounded-2xl p-4 sm:p-5 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
            <h2 className="text-base sm:text-lg mb-3 sm:mb-4 text-gray-900">
              <span className="text-indigo-500">2.</span> Methods to<br />Find Old Emails
            </h2>
            
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-2">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Gmail search operators</span>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Sort by date</span>
              </div>
              <div className="flex items-start gap-2">
                <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Advanced filters</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Sender or label</span>
              </div>
            </div>
          </div>

          {/* Card 3 - Actions on Old Emails */}
          <div className="bg-cyan-100 rounded-2xl p-4 sm:p-5 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
            <h2 className="text-base sm:text-lg mb-3 sm:mb-4 text-gray-900">
              <span className="text-cyan-600">3.</span> Actions<br />on Old Emails
            </h2>
            
            <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
              <div className="flex items-start gap-2">
                <Archive className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Archive</span>
              </div>
              <div className="flex items-start gap-2">
                <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Delete</span>
              </div>
              <div className="flex items-start gap-2">
                <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Set up cleanup filters</span>
              </div>
            </div>

            <div className="flex items-center justify-center mt-3 sm:mt-4 mb-2">
              <FolderSync className="w-14 h-14 sm:w-16 sm:h-16 text-cyan-400" strokeWidth={1.2} />
            </div>
          </div>

          {/* Card 4 - Automate & Best Practices */}
          <div className="bg-emerald-100 rounded-2xl p-4 sm:p-5 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
            <h2 className="text-base sm:text-lg mb-3 sm:mb-4 text-gray-900">
              <span className="text-emerald-600">4.</span> Automate &<br />Best Practices
            </h2>
            
            <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
              <div className="flex items-start gap-2">
                <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Use retention rules</span>
              </div>
              <div className="flex items-start gap-2">
                <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Set up email filters</span>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-xs sm:text-sm text-gray-700">Review for compliance</span>
              </div>
            </div>

            <div className="flex items-center justify-center mt-3 sm:mt-4 mb-2">
              <div className="flex gap-2">
                <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-400" strokeWidth={1.5} />
                <Settings className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-400" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Horizontal Arrows Between Cards - Desktop Only */}
          {/* Arrow 1 -> 2 */}
          <div className="hidden md:block absolute top-1/2 left-[calc(25%-18px)] -translate-y-1/2 z-10">
            <svg width="36" height="16" viewBox="0 0 36 16" fill="none">
              <path d="M0 8 L28 8 L22 3 M28 8 L22 13" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          
          {/* Arrow 2 -> 3 */}
          <div className="hidden md:block absolute top-1/2 left-[calc(50%-18px)] -translate-y-1/2 z-10">
            <svg width="36" height="16" viewBox="0 0 36 16" fill="none">
              <path d="M0 8 L28 8 L22 3 M28 8 L22 13" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          
          {/* Arrow 3 -> 4 */}
          <div className="hidden md:block absolute top-1/2 left-[calc(75%-18px)] -translate-y-1/2 z-10">
            <svg width="36" height="16" viewBox="0 0 36 16" fill="none">
              <path d="M0 8 L28 8 L22 3 M28 8 L22 13" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Vertical Dashed Lines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-4 sm:mt-6">
          <div className="flex justify-center">
            <div className="w-0.5 h-8 sm:h-10 border-l-2 border-dashed border-gray-300"></div>
          </div>
          <div className="flex justify-center">
            <div className="w-0.5 h-8 sm:h-10 border-l-2 border-dashed border-gray-300"></div>
          </div>
          <div className="flex justify-center">
            <div className="w-0.5 h-8 sm:h-10 border-l-2 border-dashed border-gray-300"></div>
          </div>
          <div className="flex justify-center">
            <div className="w-0.5 h-8 sm:h-10 border-l-2 border-dashed border-gray-300"></div>
          </div>
        </div>

        {/* Number Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-2">
          <div className="flex justify-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-rose-400 flex items-center justify-center text-white shadow-lg font-semibold">
              1
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-400 flex items-center justify-center text-white shadow-lg font-semibold">
              2
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-cyan-500 flex items-center justify-center text-white shadow-lg font-semibold">
              3
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg font-semibold">
              4
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GmailOldestEmailsInfographic;
