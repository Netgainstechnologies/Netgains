/**
 * Outlook Storage Extension Infographic
 * 
 * A standalone, self-contained component for displaying a tree hierarchy infographic
 * showing how to extend Outlook storage in Microsoft 365.
 * 
 * INSTALLATION:
 * 1. Install lucide-react: npm install lucide-react
 * 2. Copy this file to your project
 * 3. Import and use: import { OutlookStorageInfographic } from './OutlookStorageInfographic'
 * 
 * USAGE:
 * <OutlookStorageInfographic />
 * 
 * DEPENDENCIES:
 * - React
 * - lucide-react (for icons)
 * - Tailwind CSS (for styling)
 */

import { FolderUp, Calendar, Sparkles, TrendingUp } from 'lucide-react';

export function OutlookStorageInfographic() {
  return (
    <div className="w-full max-w-[720px] mx-auto px-4 sm:px-0">
      

      {/* Tree Hierarchy Container */}
      <div className="flex flex-col items-center">
        {/* Root Box */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-4 sm:py-6 shadow-sm border border-blue-100 mb-6 sm:mb-8 w-full max-w-md">
          <div className="text-center text-sm sm:text-base font-medium text-gray-800 leading-relaxed">
            How to Extend Outlook Storage<br />in Microsoft 365
          </div>
        </div>

        {/* Connector Line - Hidden on mobile, visible on tablet+ */}
        <div className="hidden md:block relative w-full h-16 mb-4">
          {/* SVG for proper architecture-style connectors */}
          <svg className="w-full h-full" viewBox="0 0 720 64" preserveAspectRatio="none">
            {/* Vertical line from root */}
            <line x1="360" y1="0" x2="360" y2="32" stroke="#9CA3AF" strokeWidth="2" />
            
            {/* Horizontal line connecting all children */}
            <line x1="90" y1="32" x2="630" y2="32" stroke="#9CA3AF" strokeWidth="2" />
            
            {/* Vertical lines to each child with arrows */}
            <line x1="90" y1="32" x2="90" y2="64" stroke="#9CA3AF" strokeWidth="2" />
            <line x1="270" y1="32" x2="270" y2="64" stroke="#9CA3AF" strokeWidth="2" />
            <line x1="450" y1="32" x2="450" y2="64" stroke="#9CA3AF" strokeWidth="2" />
            <line x1="630" y1="32" x2="630" y2="64" stroke="#9CA3AF" strokeWidth="2" />
            
            {/* Arrowheads */}
            <polygon points="90,64 85,56 95,56" fill="#9CA3AF" />
            <polygon points="270,64 265,56 275,56" fill="#9CA3AF" />
            <polygon points="450,64 445,56 455,56" fill="#9CA3AF" />
            <polygon points="630,64 625,56 635,56" fill="#9CA3AF" />
          </svg>
        </div>

        {/* Child Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {/* Child Box 1 - Enable Online Archive */}
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-yellow-100 flex flex-col items-center text-center">
            <div className="mb-3">
              <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-2 leading-tight">
                Enable<br />Online Archive
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Add additional mailbox storage
              </p>
            </div>
            <div className="mt-auto">
              <FolderUp className="w-10 h-10 sm:w-12 sm:h-12 text-amber-500 stroke-[1.5]" />
            </div>
          </div>

          {/* Child Box 2 - Implement Retention Policies */}
          <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-pink-100 flex flex-col items-center text-center">
            <div className="mb-3">
              <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-2 leading-tight">
                Implement<br />Retention Policies
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Automatically move older emails
              </p>
            </div>
            <div className="mt-auto">
              <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-pink-500 stroke-[1.5]" />
            </div>
          </div>

          {/* Child Box 3 - Clean Up Your Mailbox */}
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-purple-100 flex flex-col items-center text-center">
            <div className="mb-3">
              <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-2 leading-tight">
                Clean Up<br />Your Mailbox
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Remove unnecessary mails & attachments
              </p>
            </div>
            <div className="mt-auto">
              <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-purple-500 stroke-[1.5]" />
            </div>
          </div>

          {/* Child Box 4 - Upgrade Microsoft 365 Plan */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-teal-100 flex flex-col items-center text-center">
            <div className="mb-3">
              <h3 className="text-sm sm:text-base font-medium text-gray-800 mb-2 leading-tight">
                Upgrade<br />Microsoft 365 Plan
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Increase mailbox storage capacity
              </p>
            </div>
            <div className="mt-auto">
              <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 text-teal-500 stroke-[1.5]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OutlookStorageInfographic;
