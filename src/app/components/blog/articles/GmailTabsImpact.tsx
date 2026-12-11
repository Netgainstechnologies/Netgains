import { BlogLayout } from '../BlogLayout';
import {
  Mail,
  TrendingUp,
  TrendingDown,
  Users,
  Target,
  AlertTriangle,
  Info,
  Clock,
  CheckCircle
} from 'lucide-react';

interface GmailTabsImpactProps {
  onBack: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
}

export function GmailTabsImpact({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: GmailTabsImpactProps) {
  return (
    <BlogLayout
      title="How Gmail Tabs Impact Your Email Open Rates"
      description="Understanding Gmail's tabbed inbox system and its effects on email marketing metrics, with strategies to improve visibility and engagement."
      author="NetGains Team"
      date="February 15, 2024"
      readTime="10 min"
      category="Email Deliverability"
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
        #gmail-tabs-impact-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 1rem !important;
        }

        /* Lists */
        #gmail-tabs-impact-content ul {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
          list-style-type: disc !important;
        }

        #gmail-tabs-impact-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
        }

        #gmail-tabs-impact-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        /* Clear heading hierarchy */
        #gmail-tabs-impact-content h1 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 2.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.2 !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
        }

        #gmail-tabs-impact-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
        }

        #gmail-tabs-impact-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.75rem !important;
          margin-bottom: 0.75rem !important;
        }

        #gmail-tabs-impact-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.125rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.5rem !important;
          margin-bottom: 0.75rem !important;
        }

        /* Strong emphasis */
        #gmail-tabs-impact-content strong {
          font-weight: 700 !important;
        }

        /* Keep inline text consistent */
        #gmail-tabs-impact-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-3xl):not(.text-4xl):not(.text-5xl) {
          font-family: 'Manrope', sans-serif !important;
        }

        /* Drop cap */
        #gmail-tabs-impact-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        /* Research metrics */
        #gmail-tabs-impact-content .research-metric {
          font-family: 'Manrope', sans-serif !important;
          font-size: 2rem !important;
          font-weight: 700 !important;
          line-height: 1.1 !important;
          color: #111827 !important;
          margin-bottom: 0.4rem !important;
        }

        #gmail-tabs-impact-content .research-label {
          font-family: 'Manrope', sans-serif !important;
          font-size: 0.875rem !important;
          font-weight: 600 !important;
          line-height: 1.4 !important;
          color: #374151 !important;
        }

        /* Responsive heading sizes */
        @media (max-width: 640px) {
          #gmail-tabs-impact-content h1 {
            font-size: 1.875rem !important;
          }

          #gmail-tabs-impact-content h2 {
            font-size: 1.375rem !important;
          }

          #gmail-tabs-impact-content h3 {
            font-size: 1.125rem !important;
          }

          #gmail-tabs-impact-content h4 {
            font-size: 1rem !important;
          }

          #gmail-tabs-impact-content .research-metric {
            font-size: 1.75rem !important;
          }
        }
      `}</style>

      <div id="gmail-tabs-impact-content">

        {/* Introduction */}
        <section className="mb-12">

          <p className="text-lg text-gray-900 leading-relaxed mb-6 first-paragraph">
            Gmail's introduction of the tabbed inbox has been a significant change in how users manage their emails. This feature allows users to categorize their emails into different tabs, such as Primary, Social, Promotions, Updates, and Forums.
          </p>

        </section>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">

          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Table of Contents
          </h2>

          <ol className="space-y-2 text-gray-700">

            <li className="flex gap-2">
              <span className="font-medium">1.</span>
              <a
                href="#research-findings"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('research-findings')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                NetGains Research Findings
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a
                href="#silver-lining"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('silver-lining')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                The Silver Lining
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a
                href="#too-early"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('too-early')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Too Early to Conclude
              </a>
            </li>

          </ol>
        </div>

        {/* Two Perspectives */}
        <section className="mb-12">

          <div className="grid md:grid-cols-2 gap-6">

            {/* User Perspective */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                User's Perspective
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                From a user's perspective, this is surely a great improvement. Instead of getting the bulk of your email in one single inbox and missing out on some awesome promotions (because these might disappear in the junk folder), the user is able to classify or segregate his/her emails.
              </p>

            </div>

            {/* Marketer Perspective */}
            <div className="pl-4 border-l-2 border-gray-300 p-6">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Marketer's Perspective
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                On the contrary from email marketer's perspective, it sounded a panic bell because the first thought that pops in mind is the dip in open rates.
              </p>

            </div>

          </div>
        </section>

        {/* Google's Strategy */}
        <section className="mb-12">

          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Understanding Google's Intent
            </h3>

            <p className="text-gray-900 leading-relaxed mb-0">
              What one needs to understand is with this tabs feature, Google is not trying to stop promotional email; rather they want a cut of the action. The fact that Google has put its new email like Ads in the promotional tab means they want, intend and indeed need users to go to the promotional tab.
            </p>

          </div>
        </section>

        {/* Research Findings */}
        <section className="mb-12" id="research-findings">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            NetGains Research Findings
          </h2>

          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">

            <p className="text-gray-900 leading-relaxed mb-6">
              The initial research by NetGains Technologies, considering only a few weeks' worth of opens, projected that open rates took a hit. Later, after considering months' worth of various kind of engagement data, the conclusion became clearer.
            </p>

            {/* Research Scope */}
            <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Research Scope
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <p className="research-metric">
                    2.9M
                  </p>

                  <p className="research-label">
                    Emails Analyzed
                  </p>
                </div>

                <div>
                  <p className="research-metric">
                    0.49M
                  </p>

                  <p className="research-label">
                    Opens
                  </p>
                </div>

                <div>
                  <p className="research-metric">
                    0.42M
                  </p>

                  <p className="research-label">
                    Clicks
                  </p>
                </div>

                <div>
                  <p className="research-metric">
                    43.5K
                  </p>

                  <p className="research-label">
                    Unsubscribes
                  </p>
                </div>

              </div>

            </div>

            {/* Conclusion */}
            <div className="pl-4 border-l-2 border-gray-300 p-4">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Conclusion
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Gmail's tabbed inbox is working as intended and Open rates have definitely taken a plunge of <strong>1% from 13% to 12%</strong>.
              </p>

            </div>

          </div>

          {/* Open Rate Change */}
          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">

            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Open Rate Change after Gmail Tabs' Launch
            </h3>

            <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">

              <div className="flex items-center justify-between gap-6">

                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">
                    Before Tabs
                  </p>

                  <p className="text-3xl text-gray-900 font-bold mb-0">
                    13%
                  </p>
                </div>

                <TrendingDown className="w-8 h-8 text-gray-900 flex-shrink-0" />

                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">
                    After Tabs
                  </p>

                  <p className="text-3xl text-gray-900 font-bold mb-0">
                    12%
                  </p>
                </div>

              </div>

            </div>

            <p className="text-sm text-gray-900 italic mb-0">
              *This data represents a 25-week period from May to October
            </p>

          </div>

          {/* Comparison */}
          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Open Rate Change vs Other Email Service Providers
            </h3>

            <p className="text-gray-900 leading-relaxed mb-0">
              Opens from Gmail subscribers have fallen off <strong>nearly twice as much</strong> as any other Email service providers like Yahoo, Hotmail etc.
            </p>

          </div>

        </section>

        {/* Silver Lining */}
        <section className="mb-12" id="silver-lining">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            The Silver Lining
          </h2>

          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <p className="text-gray-900 leading-relaxed mb-6">
              Reversely, during holidays, the user's inbox gets inundated with emails especially the promotional emails. Most of the users unsubscribe during these periods. This practice has been reduced by Gmail users ever since the tabs have been introduced.
            </p>

            <div className="pl-4 border-l-2 border-gray-300 p-4">

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Key Finding
              </h3>

              <p className="text-lg text-gray-900 leading-relaxed mb-0">
                Gmail's opens are down, the click rate is neutral, but <strong>unsubscribes haven't gone up</strong>.
              </p>

            </div>

          </div>
        </section>

        {/* Too Early */}
        <section className="mb-12" id="too-early">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Too Early to Conclude
          </h2>

          <p className="text-gray-900 leading-relaxed mb-6">
            At first glance, it looks like the introduction of the tabbed inbox caused a considerable decrease in the number of Gmail opens but there are non-supporters, which include Gmail apps on mobile, popular clients such as Apple Mail and desktop/webmail clients that import Gmail messages, such as Outlook and Yahoo.
          </p>

          {/* Open Questions */}
          <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Open Questions
            </h3>

            <ul className="space-y-3 text-gray-900 leading-relaxed pl-5 list-disc">

              <li>
                What percentage of users around the world now have access to Gmail Tabs on either the Web interface or a Gmail mobile app?
              </li>

              <li>
                How many Gmail users may have turned off or disabled or removed Tabs and gone back to other inbox formats, such as Priority or an unfiltered inbox?
              </li>

            </ul>

          </div>

          {/* Beyond Open Rates */}
          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Beyond Open Rates
            </h3>

            <p className="text-gray-900 leading-relaxed mb-4">
              Open rates do provide a view of email marketing campaign impact. However, open rates are not strong and sole indicator of commercial success and they are not directly proportional to conversion at all.
            </p>

            <p className="text-gray-900 leading-relaxed mb-0">
              To really understand if your activity has been impacted check your <strong>conversion and revenue metrics</strong>, look at whether the revenue per Gmail subscriber per month changes. If you can't check your revenue then check your <strong>click rate</strong>.
            </p>

          </div>

        </section>

        {/* Final Verdict */}
        <section className="mb-12">

          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              The Bottom Line
            </h2>

            <ul className="space-y-4 text-gray-900 leading-relaxed pl-5 list-disc">

              <li>
                Ultimately, the effect Gmail's new inbox has on your email marketing depends on the relationship you have with your subscribers.
              </li>

              <li>
                We're beginning to see changes in Gmail subscriber engagement, but it's not clear yet how much of this is being driven by Tabs.
              </li>

              <li>
                For Short term, promotional emails may be opened less, but for long term, it would prove to be <strong>win-win for both Gmail users and marketers</strong>.
              </li>

            </ul>

          </div>

        </section>

        {/* Related Links */}
        <section className="mb-12">

          <div className="pl-4 border-l-2 border-gray-300 p-6">

            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Related Topics
            </h3>

            <div className="grid md:grid-cols-3 gap-3">

              <div className="text-gray-900 font-semibold">
                Promotional Mailing
              </div>

              <div className="text-gray-900 font-semibold">
                Transactional Mailing
              </div>

              <div className="text-gray-900 font-semibold">
                Bulk Mailing
              </div>

            </div>

          </div>

        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { Mail, TrendingUp, TrendingDown, Users, Target, AlertTriangle, Info, Clock, CheckCircle } from 'lucide-react';

// interface GmailTabsImpactProps {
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

// export function GmailTabsImpact({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: GmailTabsImpactProps) {
//   return (
//     <BlogLayout
//       title="How Gmail Tabs Impact Your Email Open Rates"
//       description="Understanding Gmail's tabbed inbox system and its effects on email marketing metrics, with strategies to improve visibility and engagement."
//       author="NetGains Team"
//       date="February 15, 2024"
//       readTime="10 min"
//       category="Email Deliverability"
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
//         #gmail-tabs-impact-content p,
//         #gmail-tabs-impact-content li,
//         #gmail-tabs-impact-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #gmail-tabs-impact-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #gmail-tabs-impact-content h1,
//         #gmail-tabs-impact-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #gmail-tabs-impact-content h3,
//         #gmail-tabs-impact-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #gmail-tabs-impact-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="gmail-tabs-impact-content">
//         {/* Introduction */}
//         <section className="mb-12">
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6 first-paragraph">
//             Gmail's introduction of the tabbed inbox has been a significant change in how users manage their emails. This feature allows users to categorize their emails into different tabs, such as Primary, Social, Promotions, Updates, and Forums.
//           </p>
//         </section>

//         {/* Table of Contents */}
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//           <ol className="space-y-2 text-gray-700">
//             <li className="flex gap-2">
//               <span className="font-medium">1.</span>
//               <a 
//                 href="#research-findings" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('research-findings')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 NetGains Research Findings
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">2.</span>
//               <a 
//                 href="#silver-lining" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('silver-lining')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 The Silver Lining
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">3.</span>
//               <a 
//                 href="#too-early" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('too-early')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Too Early to Conclude
//               </a>
//             </li>
//           </ol>
//         </div>

//         {/* Two Perspectives */}
//         <section className="mb-12">
//           <div className="grid md:grid-cols-2 gap-6">
//             {/* User Perspective */}
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">User's Perspective</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 From a user's perspective, this is surely a great improvement. Instead of getting the bulk of your email in one single inbox and missing out on some awesome promotions (because these might disappear in the junk folder), the user is able to classify or segregate his/her emails.
//               </p>
//             </div>

//             {/* Marketer Perspective */}
//             <div className="pl-4 border-l-2 border-gray-300 p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Marketer's Perspective</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 On the contrary from email marketer's perspective, it sounded a panic bell because the first thought that pops in mind is the dip in open rates.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Google's Strategy */}
//         <section className="mb-12">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">Understanding Google's Intent</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               What one needs to understand is with this tabs feature, Google is not trying to stop promotional email; rather they want a cut of the action. The fact that Google has put its new email like Ads in the promotional tab means they want, intend and indeed need users to go to the promotional tab.
//             </p>
//           </div>
//         </section>

//         {/* Research Findings */}
//         <section className="mb-12" id="research-findings">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//             NetGains Research Findings
//           </h2>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
//             <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//               The initial research by NetGains Technologies, considering only a few weeks' worth of opens, projected that open rates took a hit. Later, after considering months' worth of various kind of engagement data, the conclusion became clearer.
//             </p>

//             <div className="pl-4 border-l-2 border-gray-300 p-4 mb-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-4">Research Scope</h3>
//               <div className="grid md:grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-2xl text-gray-900 font-semibold mb-2">2.9M</p>
//                   <p className="text-sm text-gray-900 font-semibold">Emails Analyzed</p>
//                 </div>
//                 <div>
//                   <p className="text-2xl text-gray-900 font-semibold mb-2">0.49M</p>
//                   <p className="text-sm text-gray-900 font-semibold">Opens</p>
//                 </div>
//                 <div>
//                   <p className="text-2xl text-gray-900 font-semibold mb-2">0.42M</p>
//                   <p className="text-sm text-gray-900 font-semibold">Clicks</p>
//                 </div>
//                 <div>
//                   <p className="text-2xl text-gray-900 font-semibold mb-2">43.5K</p>
//                   <p className="text-sm text-gray-900 font-semibold">Unsubscribes</p>
//                 </div>
//               </div>
//             </div>

//             <div className="pl-4 border-l-2 border-gray-300 p-4">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Conclusion</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Gmail's tabbed inbox is working as intended and Open rates have definitely taken a plunge of <strong>1% from 13% to 12%</strong>.
//               </p>
//             </div>
//           </div>

//           {/* Open Rate Change */}
//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8">
//             <h3 className="text-xl font-semibold text-gray-900 mb-6">Open Rate Change after Gmail Tabs' Launch</h3>
//             <div className="pl-4 border-l-2 border-gray-300 p-4 mb-4">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm text-gray-900 font-semibold mb-1">Before Tabs</p>
//                   <p className="text-3xl text-gray-900 font-semibold">13%</p>
//                 </div>
//                 <TrendingDown className="w-8 h-8 text-gray-900" />
//                 <div>
//                   <p className="text-sm text-gray-900 font-semibold mb-1">After Tabs</p>
//                   <p className="text-3xl text-gray-900 font-semibold">12%</p>
//                 </div>
//               </div>
//             </div>
//             <p className="text-sm text-gray-900 font-semibold italic">
//               *This data represents a 25-week period from May to October
//             </p>
//           </div>

//           {/* Comparison */}
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">Open Rate Change vs Other Email Service Providers</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               Opens from Gmail subscribers have fallen off <strong>nearly twice as much</strong> as any other Email service providers like Yahoo, Hotmail etc.
//             </p>
//           </div>
//         </section>

//         {/* Silver Lining */}
//         <section className="mb-12" id="silver-lining">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Silver Lining</h2>
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//               Reversely, during holidays, the user's inbox gets inundated with emails especially the promotional emails. Most of the users unsubscribe during these periods. This practice has been reduced by Gmail users ever since the tabs have been introduced.
//             </p>
//             <div className="pl-4 border-l-2 border-gray-300 p-4">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Key Finding</h3>
//               <p className="text-lg text-gray-900 font-semibold leading-relaxed">
//                 Gmail's opens are down, the click rate is neutral, but <strong>unsubscribes haven't gone up</strong>.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Too Early */}
//         <section className="mb-12" id="too-early">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//             Too Early to Conclude
//           </h2>
          
//           <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//             At first glance, it looks like the introduction of the tabbed inbox caused a considerable decrease in the number of Gmail opens but there are non-supporters, which include Gmail apps on mobile, popular clients such as Apple Mail and desktop/webmail clients that import Gmail messages, such as Outlook and Yahoo.
//           </p>

//           <div className="pl-4 border-l-2 border-gray-300 p-6 mb-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">Open Questions</h3>
//             <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li>What percentage of users around the world now have access to Gmail Tabs on either the Web interface or a Gmail mobile app?</li>
//               <li>How many Gmail users may have turned off or disabled or removed Tabs and gone back to other inbox formats, such as Priority or an unfiltered inbox?</li>
//             </ul>
//           </div>

//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-3">Beyond Open Rates</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//               Open rates do provide a view of email marketing campaign impact. However, open rates are not strong and sole indicator of commercial success and they are not directly proportional to conversion at all.
//             </p>
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               To really understand if your activity has been impacted check your <strong>conversion and revenue metrics</strong>, look at whether the revenue per Gmail subscriber per month changes. If you can't check your revenue then check your <strong>click rate</strong>.
//             </p>
//           </div>
//         </section>

//         {/* Final Verdict */}
//         <section className="mb-12">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Bottom Line</h2>
//             <ul className="space-y-4 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li>
//                 Ultimately, the effect Gmail's new inbox has on your email marketing depends on the relationship you have with your subscribers
//               </li>
//               <li>
//                 We're beginning to see changes in Gmail subscriber engagement, but it's not clear yet how much of this is being driven by Tabs
//               </li>
//               <li>
//                 For Short term, promotional emails may be opened less, but for long term, it would prove to be <strong>win-win for both Gmail users and marketers</strong>
//               </li>
//             </ul>
//           </div>
//         </section>

//         {/* Related Links */}
//         <section className="mb-12">
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <h3 className="text-xl font-semibold text-gray-900 mb-4">Related Topics</h3>
//             <div className="grid md:grid-cols-3 gap-3">
//               <div className="text-gray-900 font-semibold">Promotional Mailing</div>
//               <div className="text-gray-900 font-semibold">Transactional Mailing</div>
//               <div className="text-gray-900 font-semibold">Bulk Mailing</div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </BlogLayout>
//   );
// }