import { BlogLayout } from '../BlogLayout';
import { BlogSection } from '../BlogSection';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

interface AvoidSpamFiltersProps {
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

export function AvoidSpamFilters({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: AvoidSpamFiltersProps) {
  return (
    <BlogLayout
      title="How to Avoid Spam Filters in Email Marketing"
      excerpt="Learn the best practices to ensure your emails reach the inbox and avoid being flagged as spam by email providers."
      author="NetGains Team"
      date="March 15, 2024"
      readTime="10 min"
      category="Email Marketing"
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
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&display=swap');

        #avoid-spam-filters-content {
          font-family: 'Manrope', sans-serif;
        }

        /* Body text */
        #avoid-spam-filters-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.75 !important;
          margin-bottom: 1rem !important;
        }

        /* Lists */
        #avoid-spam-filters-content ul,
        #avoid-spam-filters-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
        }

        #avoid-spam-filters-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        /* Main headings */
        #avoid-spam-filters-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.65rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.75rem !important;
          margin-bottom: 1.25rem !important;
        }

        /* Subheadings */
        #avoid-spam-filters-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 2rem !important;
          margin-bottom: 0.75rem !important;
        }

        #avoid-spam-filters-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.1rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.45 !important;
          margin-top: 1.25rem !important;
          margin-bottom: 0.65rem !important;
        }

        /* Strong emphasis */
        #avoid-spam-filters-content strong {
          font-weight: 700 !important;
        }

        /* Clean supporting sections */
        #avoid-spam-filters-content .supporting-block {
          padding: 0.5rem 0 0.75rem !important;
          border: none !important;
        }

        /* Drop cap */
        #avoid-spam-filters-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        @media (max-width: 640px) {
          #avoid-spam-filters-content h2 {
            font-size: 1.4rem !important;
          }

          #avoid-spam-filters-content h3 {
            font-size: 1.15rem !important;
          }

          #avoid-spam-filters-content h4 {
            font-size: 1rem !important;
          }

          #avoid-spam-filters-content p,
          #avoid-spam-filters-content li {
            font-size: 15px !important;
          }
        }
      `}</style>

      <div id="avoid-spam-filters-content" className="space-y-10">

        {/* Introduction */}
        <section>
          <p className="text-gray-900 leading-relaxed first-paragraph">
            Email marketing remains one of the most effective digital marketing channels, but it's only effective if your emails actually reach your subscribers' inboxes. Spam filters have become increasingly sophisticated, and even legitimate emails can get caught in the crossfire.
          </p>
        </section>

        {/* Table of Contents */}
        <BlogSection variant="white">
          <div className="border border-gray-200 bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Table of Contents
            </h2>

            <ol className="space-y-3 text-gray-900 leading-relaxed">
              <li className="flex gap-3">
                <span className="font-semibold">1.</span>
                <a
                  href="#why-emails-flagged"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('why-emails-flagged')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Why Do Emails Get Flagged as Spam?
                </a>
              </li>

              <li className="flex gap-3">
                <span className="font-semibold">2.</span>
                <a
                  href="#best-practices"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('best-practices')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Best Practices to Avoid Spam Filters
                </a>
              </li>

              <li className="flex gap-3 ml-6">
                <span className="font-semibold">2.1</span>
                <a
                  href="#implement-authentication"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('implement-authentication')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Implement Proper Email Authentication
                </a>
              </li>

              <li className="flex gap-3 ml-6">
                <span className="font-semibold">2.2</span>
                <a
                  href="#clean-email-list"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('clean-email-list')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Maintain a Clean Email List
                </a>
              </li>

              <li className="flex gap-3 ml-6">
                <span className="font-semibold">2.3</span>
                <a
                  href="#craft-content"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('craft-content')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Craft Better Email Content
                </a>
              </li>

              <li className="flex gap-3 ml-6">
                <span className="font-semibold">2.4</span>
                <a
                  href="#monitor-reputation"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('monitor-reputation')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Monitor Your Sender Reputation
                </a>
              </li>

              <li className="flex gap-3 ml-6">
                <span className="font-semibold">2.5</span>
                <a
                  href="#optimize-send-patterns"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('optimize-send-patterns')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Optimize Send Patterns
                </a>
              </li>

              <li className="flex gap-3">
                <span className="font-semibold">3.</span>
                <a
                  href="#conclusion"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('conclusion')
                      ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Conclusion
                </a>
              </li>
            </ol>
          </div>
        </BlogSection>

        {/* Why Emails Get Flagged */}
        <section id="why-emails-flagged">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Why Do Emails Get Flagged as Spam?
          </h2>

          <p className="text-gray-900 leading-relaxed mb-5">
            Before diving into solutions, it's important to understand why emails get flagged as spam. Email service providers (ESPs) use complex algorithms that analyze hundreds of factors including:
          </p>

          <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
            <li>
              <strong>Sender Reputation:</strong> Your domain and IP address reputation with email providers
            </li>
            <li>
              <strong>Content Quality:</strong> Spammy words, excessive links, and poor formatting
            </li>
            <li>
              <strong>Engagement Metrics:</strong> Open rates, click rates, and spam complaints
            </li>
            <li>
              <strong>Authentication:</strong> SPF, DKIM, and DMARC records configuration
            </li>
          </ul>
        </section>

        {/* Best Practices */}
        <section id="best-practices">

          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            Best Practices to Avoid Spam Filters
          </h2>

          {/* Authentication */}
          <h3
            className="text-xl font-semibold text-gray-900 mb-4 mt-8"
            id="implement-authentication"
          >
            1. Implement Proper Email Authentication
          </h3>

          <p className="text-gray-900 leading-relaxed mb-5">
            Email authentication protocols are your first line of defense against spam filters. These technical configurations prove that you're a legitimate sender:
          </p>

          <div className="supporting-block">
            <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
              <li>
                <strong>SPF (Sender Policy Framework):</strong> Authorizes which servers can send email from your domain
              </li>
              <li>
                <strong>DKIM (DomainKeys Identified Mail):</strong> Adds a digital signature to verify email authenticity
              </li>
              <li>
                <strong>DMARC (Domain-based Message Authentication):</strong> Tells receiving servers what to do with emails that fail SPF/DKIM checks
              </li>
            </ul>
          </div>

          {/* Clean List */}
          <h3
            className="text-xl font-semibold text-gray-900 mb-4 mt-10"
            id="clean-email-list"
          >
            2. Maintain a Clean Email List
          </h3>

          <p className="text-gray-900 leading-relaxed mb-5">
            Your email list quality directly impacts your sender reputation. Regularly clean your list by:
          </p>

          <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
            <li>Removing inactive subscribers who haven't engaged in 6+ months</li>
            <li>Implementing double opt-in to verify genuine subscribers</li>
            <li>Using email validation tools to remove invalid addresses</li>
            <li>Making unsubscribe options clear and easy to find</li>
          </ul>

          {/* Content */}
          <h3
            className="text-xl font-semibold text-gray-900 mb-4 mt-10"
            id="craft-content"
          >
            3. Craft Better Email Content
          </h3>

          <p className="text-gray-900 leading-relaxed mb-6">
            The content of your emails plays a crucial role in spam filtering. Follow these guidelines:
          </p>

          <div className="grid md:grid-cols-2 gap-10 my-8">

            <div className="supporting-block">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                DO This
              </h4>

              <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
                <li>Use a clear, descriptive subject line</li>
                <li>Maintain a good text-to-image ratio (60:40)</li>
                <li>Personalize content with merge tags</li>
                <li>Include a physical mailing address</li>
                <li>Test emails before sending</li>
              </ul>
            </div>

            <div className="supporting-block">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                DON'T Do This
              </h4>

              <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
                <li>Use ALL CAPS or excessive punctuation!!!</li>
                <li>Include spam trigger words (FREE, GUARANTEED)</li>
                <li>Send emails with only images</li>
                <li>Use deceptive subject lines</li>
                <li>Add too many links or attachments</li>
              </ul>
            </div>

          </div>

          {/* Sender Reputation */}
          <h3
            className="text-xl font-semibold text-gray-900 mb-4 mt-10"
            id="monitor-reputation"
          >
            4. Monitor Your Sender Reputation
          </h3>

          <p className="text-gray-900 leading-relaxed mb-5">
            Your sender reputation is like a credit score for email. Monitor it regularly using tools like:
          </p>

          <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
            <li>Google Postmaster Tools</li>
            <li>Microsoft SNDS (Smart Network Data Services)</li>
            <li>Sender Score by Validity</li>
            <li>MXToolbox</li>
          </ul>

          {/* Send Patterns */}
          <h3
            className="text-xl font-semibold text-gray-900 mb-4 mt-10"
            id="optimize-send-patterns"
          >
            5. Optimize Send Patterns
          </h3>

          <p className="text-gray-900 leading-relaxed mb-5">
            How and when you send emails matters. Avoid spam filters by:
          </p>

          <ul className="space-y-3 text-gray-900 leading-relaxed pl-6 list-disc">
            <li>Warming up new IP addresses gradually</li>
            <li>Avoiding sudden spikes in sending volume</li>
            <li>Sending at consistent times and frequencies</li>
            <li>Segmenting campaigns to target engaged users first</li>
          </ul>

        </section>

        {/* Support */}
        <section className="py-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Need Help with Email Deliverability?
          </h2>

          <p className="text-gray-900 leading-relaxed mb-5">
            At NetGains, we specialize in email infrastructure and deliverability optimization. Our SpamFence solution provides enterprise-grade email security while maintaining excellent deliverability rates.
          </p>

          <p className="text-gray-900 leading-relaxed">
            Whether you're using Microsoft 365, Google Workspace, or OfficeConnect, we can help ensure your emails reach their destination.
          </p>
        </section>

        {/* Conclusion */}
        <section id="conclusion">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Conclusion
          </h2>

          <p className="text-gray-900 leading-relaxed mb-5">
            Avoiding spam filters requires a multi-faceted approach combining technical setup, content best practices, and ongoing monitoring. By implementing these strategies, you'll significantly improve your email deliverability and ensure your messages reach your subscribers' inboxes.
          </p>

          <p className="text-gray-900 leading-relaxed">
            Remember, email deliverability is an ongoing process, not a one-time fix. Stay informed about changing spam filter algorithms and continuously optimize your email marketing practices.
          </p>

        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { BlogSection } from '../BlogSection';
// import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

// interface AvoidSpamFiltersProps {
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

// export function AvoidSpamFilters({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: AvoidSpamFiltersProps) {
//   return (
//     <BlogLayout
//       title="How to Avoid Spam Filters in Email Marketing"
//       excerpt="Learn the best practices to ensure your emails reach the inbox and avoid being flagged as spam by email providers."
//       author="NetGains Team"
//       date="March 15, 2024"
//       readTime="10 min"
//       category="Email Marketing"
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
//         #avoid-spam-filters-content p,
//         #avoid-spam-filters-content li,
//         #avoid-spam-filters-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #avoid-spam-filters-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #avoid-spam-filters-content h1,
//         #avoid-spam-filters-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #avoid-spam-filters-content h3,
//         #avoid-spam-filters-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #avoid-spam-filters-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="avoid-spam-filters-content" className="space-y-8">
//         <section>
//           <p className="text-gray-900 font-semibold leading-relaxed first-paragraph">
//             Email marketing remains one of the most effective digital marketing channels, but it's only effective if your emails actually reach your subscribers' inboxes. Spam filters have become increasingly sophisticated, and even legitimate emails can get caught in the crossfire.
//           </p>
//         </section>

//         {/* Table of Contents */}
//         <BlogSection variant="white">
//           <div className="border-2 border-black rounded-lg p-6 mb-8">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//             <ol className="space-y-2 text-gray-900 font-semibold leading-relaxed">
//               <li className="flex gap-2">
//                 <span className="font-semibold">1.</span>
//                 <a 
//                   href="#why-emails-flagged" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('why-emails-flagged')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Why Do Emails Get Flagged as Spam?
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-semibold">2.</span>
//                 <a 
//                   href="#best-practices" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('best-practices')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Best Practices to Avoid Spam Filters
//                 </a>
//               </li>
//               <li className="flex gap-2 ml-6">
//                 <span className="font-semibold">2.1</span>
//                 <a 
//                   href="#implement-authentication" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('implement-authentication')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Implement Proper Email Authentication
//                 </a>
//               </li>
//               <li className="flex gap-2 ml-6">
//                 <span className="font-semibold">2.2</span>
//                 <a 
//                   href="#clean-email-list" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('clean-email-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Maintain a Clean Email List
//                 </a>
//               </li>
//               <li className="flex gap-2 ml-6">
//                 <span className="font-semibold">2.3</span>
//                 <a 
//                   href="#craft-content" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('craft-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Craft Better Email Content
//                 </a>
//               </li>
//               <li className="flex gap-2 ml-6">
//                 <span className="font-semibold">2.4</span>
//                 <a 
//                   href="#monitor-reputation" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('monitor-reputation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Monitor Your Sender Reputation
//                 </a>
//               </li>
//               <li className="flex gap-2 ml-6">
//                 <span className="font-semibold">2.5</span>
//                 <a 
//                   href="#optimize-send-patterns" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('optimize-send-patterns')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Optimize Send Patterns
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-semibold">3.</span>
//                 <a 
//                   href="#conclusion" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('conclusion')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer font-semibold"
//                 >
//                   Conclusion
//                 </a>
//               </li>
//             </ol>
//           </div>
//         </BlogSection>

//         <section id="why-emails-flagged">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Do Emails Get Flagged as Spam?</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Before diving into solutions, it's important to understand why emails get flagged as spam. Email service providers (ESPs) use complex algorithms that analyze hundreds of factors including:
//           </p>
//           <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li><strong>Sender Reputation:</strong> Your domain and IP address reputation with email providers</li>
//             <li><strong>Content Quality:</strong> Spammy words, excessive links, and poor formatting</li>
//             <li><strong>Engagement Metrics:</strong> Open rates, click rates, and spam complaints</li>
//             <li><strong>Authentication:</strong> SPF, DKIM, and DMARC records configuration</li>
//           </ul>
//         </section>

//         <section id="best-practices">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Best Practices to Avoid Spam Filters</h2>
          
//           <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6" id="implement-authentication">1. Implement Proper Email Authentication</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Email authentication protocols are your first line of defense against spam filters. These technical configurations prove that you're a legitimate sender:
//           </p>
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//               <li><strong>SPF (Sender Policy Framework):</strong> Authorizes which servers can send email from your domain</li>
//               <li><strong>DKIM (DomainKeys Identified Mail):</strong> Adds a digital signature to verify email authenticity</li>
//               <li><strong>DMARC (Domain-based Message Authentication):</strong> Tells receiving servers what to do with emails that fail SPF/DKIM checks</li>
//             </ul>
//           </div>

//           <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6" id="clean-email-list">2. Maintain a Clean Email List</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Your email list quality directly impacts your sender reputation. Regularly clean your list by:
//           </p>
//           <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>Removing inactive subscribers who haven't engaged in 6+ months</li>
//             <li>Implementing double opt-in to verify genuine subscribers</li>
//             <li>Using email validation tools to remove invalid addresses</li>
//             <li>Making unsubscribe options clear and easy to find</li>
//           </ul>

//           <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6" id="craft-content">3. Craft Better Email Content</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             The content of your emails plays a crucial role in spam filtering. Follow these guidelines:
//           </p>
          
//           <div className="grid md:grid-cols-2 gap-6 my-6">
//             <div className="border-2 border-black rounded-lg p-6">
//               <h4 className="text-lg font-semibold text-gray-900 mb-3">
//                 DO This
//               </h4>
//               <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//                 <li>Use a clear, descriptive subject line</li>
//                 <li>Maintain a good text-to-image ratio (60:40)</li>
//                 <li>Personalize content with merge tags</li>
//                 <li>Include a physical mailing address</li>
//                 <li>Test emails before sending</li>
//               </ul>
//             </div>
            
//             <div className="border-2 border-black rounded-lg p-6">
//               <h4 className="text-lg font-semibold text-gray-900 mb-3">
//                 DON'T Do This
//               </h4>
//               <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//                 <li>Use ALL CAPS or excessive punctuation!!!</li>
//                 <li>Include spam trigger words (FREE, GUARANTEED)</li>
//                 <li>Send emails with only images</li>
//                 <li>Use deceptive subject lines</li>
//                 <li>Add too many links or attachments</li>
//               </ul>
//             </div>
//           </div>

//           <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6" id="monitor-reputation">4. Monitor Your Sender Reputation</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Your sender reputation is like a credit score for email. Monitor it regularly using tools like:
//           </p>
//           <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>Google Postmaster Tools</li>
//             <li>Microsoft SNDS (Smart Network Data Services)</li>
//             <li>Sender Score by Validity</li>
//             <li>MXToolbox</li>
//           </ul>

//           <h3 className="text-xl font-semibold text-gray-900 mb-4 mt-6" id="optimize-send-patterns">5. Optimize Send Patterns</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             How and when you send emails matters. Avoid spam filters by:
//           </p>
//           <ul className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>Warming up new IP addresses gradually</li>
//             <li>Avoiding sudden spikes in sending volume</li>
//             <li>Sending at consistent times and frequencies</li>
//             <li>Segmenting campaigns to target engaged users first</li>
//           </ul>
//         </section>

//         <section className="pl-4 border-l-2 border-gray-300 p-6">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Need Help with Email Deliverability?</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             At NetGains, we specialize in email infrastructure and deliverability optimization. Our SpamFence solution provides enterprise-grade email security while maintaining excellent deliverability rates.
//           </p>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             Whether you're using Microsoft 365, Google Workspace, or OfficeConnect, we can help ensure your emails reach their destination.
//           </p>
//         </section>

//         <section id="conclusion">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Conclusion</h2>
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Avoiding spam filters requires a multi-faceted approach combining technical setup, content best practices, and ongoing monitoring. By implementing these strategies, you'll significantly improve your email deliverability and ensure your messages reach your subscribers' inboxes.
//           </p>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             Remember, email deliverability is an ongoing process, not a one-time fix. Stay informed about changing spam filter algorithms and continuously optimize your email marketing practices.
//           </p>
//         </section>
//       </div>
//     </BlogLayout>
//   );
// }