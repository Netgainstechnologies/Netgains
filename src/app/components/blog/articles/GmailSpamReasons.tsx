import { BlogLayout } from '../BlogLayout';
import { AlertTriangle, Shield, FileText, UserX, Link2, Bug, Mail, Info } from 'lucide-react';

interface GmailSpamReasonsProps {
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

export function GmailSpamReasons({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: GmailSpamReasonsProps) {
  return (
    <BlogLayout
      title="Why email landing in gmail SPAM?"
      description="Understanding Gmail's 8 spam warnings and what they mean for your email marketing program, with actionable solutions for each issue."
      author="NetGains Team"
      date="March 25, 2024"
      readTime="9 min"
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
        #gmail-spam-reasons-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 1rem !important;
        }

        /* Lists */
        #gmail-spam-reasons-content ul {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
          list-style-type: disc !important;
        }

        #gmail-spam-reasons-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
        }

        #gmail-spam-reasons-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.5rem !important;
        }

        /* Clear heading hierarchy */
        #gmail-spam-reasons-content h1 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 2.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.2 !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
        }

        #gmail-spam-reasons-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
        }

        #gmail-spam-reasons-content h3,
        #gmail-spam-reasons-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.75rem !important;
          margin-bottom: 0.75rem !important;
        }

        /* Emphasis */
        #gmail-spam-reasons-content strong {
          font-weight: 700 !important;
        }

        /* Italic explanatory text */
        #gmail-spam-reasons-content em {
          font-style: italic !important;
          color: #374151 !important;
        }

        /* Gmail warning quotations */
        #gmail-spam-reasons-content .gmail-warning {
          font-family: 'Manrope', sans-serif !important;
          font-size: 15px !important;
          font-weight: 600 !important;
          font-style: italic !important;
          color: #374151 !important;
          line-height: 1.6 !important;
          margin-bottom: 0.75rem !important;
          padding: 0.75rem 1rem !important;
          background: #f9fafb !important;
          border-left: 3px solid #d1d5db !important;
          border-radius: 0.25rem !important;
        }

        /* Keep inline text consistent */
        #gmail-spam-reasons-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl) {
          font-family: 'Manrope', sans-serif !important;
        }

        /* Drop cap */
        #gmail-spam-reasons-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        /* Responsive heading sizes */
        @media (max-width: 640px) {
          #gmail-spam-reasons-content h1 {
            font-size: 1.875rem !important;
          }

          #gmail-spam-reasons-content h2 {
            font-size: 1.375rem !important;
          }

          #gmail-spam-reasons-content h3,
          #gmail-spam-reasons-content h4 {
            font-size: 1.125rem !important;
          }
        }
      `}</style>

      <div id="gmail-spam-reasons-content">

        {/* Introduction */}
        <section className="mb-12">
          <p className="text-gray-900 leading-relaxed mb-4 first-paragraph">
            When your carefully crafted newsletters end up in the spam folder, it's more than just frustrating—it's a signal worth paying attention to.
          </p>

          <p className="text-gray-900 leading-relaxed mb-4">
            Gmail now provides specific warnings that explain why an email was flagged for spam. <strong>These insights can be incredibly valuable for understanding what's going wrong with your email delivery.</strong>
          </p>

          <p className="text-gray-900 leading-relaxed mb-6">
            <em>If you've noticed your messages disappearing into spam folders, checking these warnings is a good first step toward fixing the issue.</em>
          </p>

          <div className="my-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              How to Check
            </h3>

            <ol className="space-y-3 text-gray-900 leading-relaxed pl-5 list-decimal">
              <li>First, make sure your Gmail account is subscribed to your list</li>
              <li>If your message is flagged for spam, go into your spam folder and find it</li>
              <li>Click on the message to see details about why it's in your spam folder</li>
            </ol>
          </div>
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
                href="#spam-warnings"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('spam-warnings')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                What Gmail tells you when emails land in spam
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>
              <a
                href="#too-many-spam-reports"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('too-many-spam-reports')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                When too many people mark your emails as spam
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>
              <a
                href="#cant-verify-identity"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('cant-verify-identity')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                When Gmail can't verify your identity
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>
              <a
                href="#content-triggers"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('content-triggers')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                When your email content triggers spam filters
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>
              <a
                href="#malicious-content"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('malicious-content')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                When Gmail suspects malicious content
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">6.</span>
              <a
                href="#summary"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('summary')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Summary: The 4 Categories of Gmail Spam Warnings
              </a>
            </li>
          </ol>
        </div>

        {/* 8 Spam Warnings */}
        <section className="mb-12" id="spam-warnings">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            What Gmail tells you when emails land in spam
          </h2>

          <p className="text-gray-900 leading-relaxed mb-4">
            <strong>Gmail uses eight different warning messages to explain spam placement.</strong> Each one points to a specific type of issue.
          </p>

          <p className="text-gray-900 leading-relaxed mb-6">
            <em>Here's what you might see:</em>
          </p>

          <div className="space-y-3 mb-8 pl-4 border-l-2 border-gray-300">
            <p className="gmail-warning">
              "Why is this message in Spam? We've found that lots of messages from newsletter@no1.gr are spam."
            </p>

            <p className="gmail-warning">
              "Why is this message in Spam? It's similar to messages that were detected by our spam filters."
            </p>

            <p className="gmail-warning">
              "Why is this message in Spam? It contains content that's typically used in spam messages."
            </p>

            <p className="gmail-warning">
              "This message was likely forged and did not originate from your account."
            </p>

            <p className="gmail-warning">
              "This message may not have been sent by: cspenn@gmail.com"
            </p>

            <p className="gmail-warning">
              "Be careful with this message. Similar messages were used to steal people's personal information. Unless you trust the sender, don't click links or reply with personal information."
            </p>

            <p className="gmail-warning">
              "Be careful with this message. Many people marked similar messages as spam."
            </p>

            <p className="gmail-warning">
              "Be careful with this message. It might contain a virus or a malicious link."
            </p>
          </div>

          <p className="text-gray-900 leading-relaxed">
            <strong>Each of these warnings falls into one of four categories.</strong> Let's look at what they mean and how to address them.
          </p>
        </section>

        {/* Reputation Problems */}
        <section className="mb-12" id="too-many-spam-reports">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            When too many people mark your emails as spam
          </h2>

          <p className="text-gray-900 leading-relaxed mb-4">
            The first category is about reputation. This is what happens when a significant number of recipients flag your emails as unwanted.
          </p>

          <p className="text-gray-900 leading-relaxed mb-6">
            <em>If you see either of these warnings, your sender reputation needs attention:</em>
          </p>

          <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
            <p className="gmail-warning">
              "Be careful with this message. Many people marked similar messages as spam."
            </p>

            <p className="gmail-warning">
              "Why is this message in Spam? We've found that lots of messages from newsletter@no1.gr are spam."
            </p>
          </div>

          <div className="my-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              What to do about it
            </h3>

            <p className="text-gray-900 leading-relaxed mb-4">
              A reputation problem means your relationship with your subscribers needs work. <strong>People are choosing to mark your emails as spam instead of unsubscribing normally.</strong>
            </p>

            <p className="text-gray-900 leading-relaxed mb-4">
              This could happen if your subject lines feel misleading, or if your unsubscribe link is too hard to find. When people can't easily opt out, they'll hit the spam button instead.
            </p>

            <p className="text-gray-900 leading-relaxed mb-3">
              <em>Consider these steps:</em>
            </p>

            <ul className="space-y-2 mb-4 text-gray-900 leading-relaxed pl-6 list-disc">
              <li>Re-engagement campaigns to reconnect with inactive subscribers</li>
              <li>Pruning your list of bad or non-responsive email accounts</li>
              <li>Generally improving your reputation among subscribers</li>
            </ul>

            <p className="text-gray-900 leading-relaxed">
              <strong>The core issue is simple: you need to send more good email and less bad email.</strong> Focus on increasing value, removing unengaged subscribers, and rebuilding trust over time.
            </p>
          </div>
        </section>

        {/* Authentication Problems */}
        <section className="mb-12" id="cant-verify-identity">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            When Gmail can't verify your identity
          </h2>

          <p className="text-gray-900 leading-relaxed mb-4">
            <strong>Authentication warnings mean Gmail isn't convinced that your emails are really coming from you.</strong> This is a technical configuration issue.
          </p>

          <p className="text-gray-900 leading-relaxed mb-6">
            <em>These two warnings indicate authentication problems:</em>
          </p>

          <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
            <p className="gmail-warning">
              "This message was likely forged and did not originate from your account."
            </p>

            <p className="gmail-warning">
              "This message may not have been sent by: cspenn@gmail.com"
            </p>
          </div>

          <div className="my-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              What to do about it
            </h3>

            <p className="text-gray-900 leading-relaxed mb-4">
              Authentication issues usually point to incorrectly configured DNS records. Your domain needs to properly identify which servers are authorized to send email on your behalf.
            </p>

            <p className="text-gray-900 leading-relaxed">
              <strong>Setting up SPF, DKIM, and Sender ID records correctly will prove to Gmail that you are who you say you are.</strong> Once these are in place, the authentication warnings should gradually disappear.
            </p>
          </div>
        </section>

        {/* Content Problems */}
        <section className="mb-12" id="content-triggers">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            When your email content triggers spam filters
          </h2>

          <p className="text-gray-900 leading-relaxed mb-4">
            <strong>Content-based warnings mean the actual words, images, or structure of your email look too much like spam.</strong>
          </p>

          <p className="text-gray-900 leading-relaxed mb-6">
            <em>These warnings relate to your message content:</em>
          </p>

          <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
            <p className="gmail-warning">
              "Why is this message in Spam? It's similar to messages that were detected by our spam filters."
            </p>

            <p className="gmail-warning">
              "Why is this message in Spam? It contains content that's typically used in spam messages."
            </p>
          </div>

          <div className="my-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              What to do about it
            </h3>

            <p className="text-gray-900 leading-relaxed mb-4">
              Gmail's filters have determined that your content isn't valuable enough—or that it resembles common spam patterns too closely.
            </p>

            <p className="text-gray-900 leading-relaxed mb-4">
              All-image emails, excessive use of promotional language, or overly aggressive sales messaging can all trigger these filters.
            </p>

            <p className="text-gray-900 leading-relaxed">
              <strong>The solution is to send email that people actually want to receive.</strong> Include legitimate editorial content alongside any promotional material. Make your unsubscribe link prominent and easy to find, so people who aren't interested can leave gracefully instead of marking you as spam.
            </p>
          </div>
        </section>

        {/* Serious Content Problems */}
        <section className="mb-12" id="malicious-content">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            When Gmail suspects malicious content
          </h2>

          <p className="text-gray-900 leading-relaxed mb-4">
            <strong>These warnings are the most serious.</strong> If you're running a legitimate email marketing program, you shouldn't see these messages at all.
          </p>

          <p className="text-gray-900 leading-relaxed mb-6">
            <em>These indicate potential security threats:</em>
          </p>

          <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
            <p className="gmail-warning">
              "Be careful with this message. It might contain a virus or a malicious link."
            </p>

            <p className="gmail-warning">
              "Be careful with this message. Similar messages were used to steal people's personal information. Unless you trust the sender, don't click links or reply with personal information."
            </p>
          </div>

          <div className="my-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              What to do about it
            </h3>

            <p className="text-gray-900 leading-relaxed mb-4">
              These warnings are typically reserved for phishing scams and malware. If your legitimate marketing emails trigger either of these, something has gone very wrong.
            </p>

            <p className="text-gray-900 leading-relaxed mb-4">
              <strong>The most likely explanation is that your server or email service provider account has been compromised.</strong> Someone may be using your account to send fraudulent emails.
            </p>

            <p className="text-gray-900 leading-relaxed">
              <strong>Contact your IT administrator or email service provider immediately.</strong> This requires urgent attention and professional help to resolve.
            </p>
          </div>
        </section>

        {/* Recommendation */}
        <section className="mb-12">
          <div className="my-8 pl-4 border-l-2 border-blue-600">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Pro Tip
            </h3>

            <p className="text-gray-900 leading-relaxed">
              If you don't already have one, consider setting up a free Gmail account and subscribing to your own newsletters just to get access to these kinds of spam reporting mechanisms. <strong>Gmail is one of the first email services that offers this level of transparency about why a message is spam to the end user, which is immensely helpful to you as an email marketer.</strong>
            </p>
          </div>
        </section>

        {/* NetGains CTA */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-300 to-indigo-200 rounded-xl p-8 text-white">
            <h3 className="mt-0 mb-4">
              Need Help?
            </h3>

            <p className="mb-4 text-blue-100 leading-relaxed">
              For NetGains customers using our Professional, Broadcaster, or Publicaster editions, contact your account manager if you have questions about implementing any of the solutions discussed in this article. We're happy to help.
            </p>

            <p className="mb-0 text-blue-100 leading-relaxed">
              If you're not a NetGains customer but would like to be to get access to a dedicated account manager who can help solve problems like these, get in touch with us today.
            </p>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="mb-12" id="summary">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Summary: The 4 Categories of Gmail Spam Warnings
          </h2>

          <div className="space-y-6">

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Reputation Problems
              </h3>

              <p className="text-gray-900 leading-relaxed">
                <strong>Solution:</strong> Re-engagement campaigns, list pruning, improve subscriber value
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Authentication Problems
              </h3>

              <p className="text-gray-900 leading-relaxed">
                <strong>Solution:</strong> Fix DNS records, implement SPF, DKIM, and Sender ID
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Content Problems
              </h3>

              <p className="text-gray-900 leading-relaxed">
                <strong>Solution:</strong> Balance sales pitches with valuable content, add prominent unsubscribe links
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Serious Security Issues
              </h3>

              <p className="text-gray-900 leading-relaxed">
                <strong>Solution:</strong> Contact IT/account manager immediately, likely account compromise
              </p>
            </div>

          </div>
        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { AlertTriangle, Shield, FileText, UserX, Link2, Bug, Mail, Info } from 'lucide-react';

// interface GmailSpamReasonsProps {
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

// export function GmailSpamReasons({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: GmailSpamReasonsProps) {
//   return (
//     <BlogLayout
//       title="Why email landing in gmail SPAM?"
//       description="Understanding Gmail's 8 spam warnings and what they mean for your email marketing program, with actionable solutions for each issue."
//       author="NetGains Team"
//       date="March 25, 2024"
//       readTime="9 min"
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
//         #gmail-spam-reasons-content p,
//         #gmail-spam-reasons-content li,
//         #gmail-spam-reasons-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #gmail-spam-reasons-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #gmail-spam-reasons-content h1,
//         #gmail-spam-reasons-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #gmail-spam-reasons-content h3,
//         #gmail-spam-reasons-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #gmail-spam-reasons-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="gmail-spam-reasons-content">
//       {/* Introduction */}
//       <section className="mb-12">
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4 first-paragraph">
//           When your carefully crafted newsletters end up in the spam folder, it's more than just frustrating—it's a signal worth paying attention to.
//         </p>
        
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           Gmail now provides specific warnings that explain why an email was flagged for spam. These insights can be incredibly valuable for understanding what's going wrong with your email delivery.
//         </p>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//           <em>If you've noticed your messages disappearing into spam folders, checking these warnings is a good first step toward fixing the issue.</em>
//         </p>
        
//         <div className="my-8">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">How to Check</h3>
//           <ol className="space-y-3 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>First, make sure your Gmail account is subscribed to your list</li>
//             <li>If your message is flagged for spam, go into your spam folder and find it</li>
//             <li>Click on the message to see details about why it's in your spam folder</li>
//           </ol>
//         </div>
//       </section>

//       {/* Table of Contents */}
//       <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//         <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//         <ol className="space-y-2 text-gray-700">
//           <li className="flex gap-2">
//             <span className="font-medium">1.</span>
//             <a 
//               href="#spam-warnings" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('spam-warnings')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               What Gmail tells you when emails land in spam
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">2.</span>
//             <a 
//               href="#too-many-spam-reports" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('too-many-spam-reports')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               When too many people mark your emails as spam
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">3.</span>
//             <a 
//               href="#cant-verify-identity" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('cant-verify-identity')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               When Gmail can't verify your identity
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">4.</span>
//             <a 
//               href="#content-triggers" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('content-triggers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               When your email content triggers spam filters
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">5.</span>
//             <a 
//               href="#malicious-content" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('malicious-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               When Gmail suspects malicious content
//             </a>
//           </li>
//           <li className="flex gap-2">
//             <span className="font-medium">6.</span>
//             <a 
//               href="#summary" 
//               onClick={(e) => {
//                 e.preventDefault();
//                 document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//               }}
//               className="text-blue-600 hover:underline cursor-pointer"
//             >
//               Summary: The 4 Categories of Gmail Spam Warnings
//             </a>
//           </li>
//         </ol>
//       </div>

//       {/* 8 Spam Warnings */}
//       <section className="mb-12" id="spam-warnings">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//           What Gmail tells you when emails land in spam
//         </h2>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           Gmail uses eight different warning messages to explain spam placement. Each one points to a specific type of issue.
//         </p>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//           <em>Here's what you might see:</em>
//         </p>

//         <div className="space-y-3 mb-8 pl-4 border-l-2 border-gray-300">
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "Why is this message in Spam? We've found that lots of messages from newsletter@no1.gr are spam."
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "Why is this message in Spam? It's similar to messages that were detected by our spam filters."
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "Why is this message in Spam? It contains content that's typically used in spam messages."
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "This message was likely forged and did not originate from your account."
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "This message may not have been sent by: cspenn@gmail.com"
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "Be careful with this message. Similar messages were used to steal people's personal information. Unless you trust the sender, don't click links or reply with personal information."
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "Be careful with this message. Many people marked similar messages as spam."
//           </p>
//           <p className="text-gray-700 font-semibold italic text-sm">
//             "Be careful with this message. It might contain a virus or a malicious link."
//           </p>
//         </div>

//         <p className="text-gray-900 font-semibold leading-relaxed">
//           Each of these warnings falls into one of four categories. Let's look at what they mean and how to address them.
//         </p>
//       </section>

//       {/* Reputation Problems */}
//       <section className="mb-12" id="too-many-spam-reports">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//           When too many people mark your emails as spam
//         </h2>
        
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           The first category is about reputation. This is what happens when a significant number of recipients flag your emails as unwanted.
//         </p>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//           <em>If you see either of these warnings, your sender reputation needs attention:</em>
//         </p>

//         <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
//           <p className="text-gray-700 font-semibold italic">
//             "Be careful with this message. Many people marked similar messages as spam."
//           </p>
//           <p className="text-gray-700 font-semibold italic">
//             "Why is this message in Spam? We've found that lots of messages from newsletter@no1.gr are spam."
//           </p>
//         </div>

//         <div className="my-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">What to do about it</h3>
          
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             A reputation problem means your relationship with your subscribers needs work. People are choosing to mark your emails as spam instead of unsubscribing normally.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             This could happen if your subject lines feel misleading, or if your unsubscribe link is too hard to find. When people can't easily opt out, they'll hit the spam button instead.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed mb-3">
//             <em>Consider these steps:</em>
//           </p>

//           <ul className="space-y-2 mb-4 text-gray-900 font-semibold leading-relaxed pl-5">
//             <li>Re-engagement campaigns to reconnect with inactive subscribers</li>
//             <li>Pruning your list of bad or non-responsive email accounts</li>
//             <li>Generally improving your reputation among subscribers</li>
//           </ul>
          
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             The core issue is simple: you need to send more good email and less bad email. Focus on increasing value, removing unengaged subscribers, and rebuilding trust over time.
//           </p>
//         </div>
//       </section>

//       {/* Authentication Problems */}
//       <section className="mb-12" id="cant-verify-identity">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//           When Gmail can't verify your identity
//         </h2>
        
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           Authentication warnings mean Gmail isn't convinced that your emails are really coming from you. This is a technical configuration issue.
//         </p>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//           <em>These two warnings indicate authentication problems:</em>
//         </p>

//         <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
//           <p className="text-gray-700 font-semibold italic">
//             "This message was likely forged and did not originate from your account."
//           </p>
//           <p className="text-gray-700 font-semibold italic">
//             "This message may not have been sent by: cspenn@gmail.com"
//           </p>
//         </div>

//         <div className="my-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">What to do about it</h3>
          
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Authentication issues usually point to incorrectly configured DNS records. Your domain needs to properly identify which servers are authorized to send email on your behalf.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed">
//             Setting up SPF, DKIM, and Sender ID records correctly will prove to Gmail that you are who you say you are. Once these are in place, the authentication warnings should gradually disappear.
//           </p>
//         </div>
//       </section>

//       {/* Content Problems */}
//       <section className="mb-12" id="content-triggers">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//           When your email content triggers spam filters
//         </h2>
        
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           Content-based warnings mean the actual words, images, or structure of your email look too much like spam.
//         </p>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//           <em>These warnings relate to your message content:</em>
//         </p>

//         <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
//           <p className="text-gray-700 font-semibold italic">
//             "Why is this message in Spam? It's similar to messages that were detected by our spam filters."
//           </p>
//           <p className="text-gray-700 font-semibold italic">
//             "Why is this message in Spam? It contains content that's typically used in spam messages."
//           </p>
//         </div>

//         <div className="my-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">What to do about it</h3>
          
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             Gmail's filters have determined that your content isn't valuable enough—or that it resembles common spam patterns too closely.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             All-image emails, excessive use of promotional language, or overly aggressive sales messaging can all trigger these filters.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed">
//             The solution is to send email that people actually want to receive. Include legitimate editorial content alongside any promotional material. Make your unsubscribe link prominent and easy to find, so people who aren't interested can leave gracefully instead of marking you as spam.
//           </p>
//         </div>
//       </section>

//       {/* Serious Content Problems */}
//       <section className="mb-12" id="malicious-content">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">
//           When Gmail suspects malicious content
//         </h2>
        
//         <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//           These warnings are the most serious. If you're running a legitimate email marketing program, you shouldn't see these messages at all.
//         </p>

//         <p className="text-gray-900 font-semibold leading-relaxed mb-6">
//           <em>These indicate potential security threats:</em>
//         </p>

//         <div className="space-y-3 mb-6 pl-4 border-l-2 border-gray-300">
//           <p className="text-gray-700 font-semibold italic">
//             "Be careful with this message. It might contain a virus or a malicious link."
//           </p>
//           <p className="text-gray-700 font-semibold italic">
//             "Be careful with this message. Similar messages were used to steal people's personal information. Unless you trust the sender, don't click links or reply with personal information."
//           </p>
//         </div>

//         <div className="my-6">
//           <h3 className="text-xl font-semibold text-gray-900 mb-4">What to do about it</h3>
          
//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             These warnings are typically reserved for phishing scams and malware. If your legitimate marketing emails trigger either of these, something has gone very wrong.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//             The most likely explanation is that your server or email service provider account has been compromised. Someone may be using your account to send fraudulent emails.
//           </p>

//           <p className="text-gray-900 font-semibold leading-relaxed">
//             Contact your IT administrator or email service provider immediately. This requires urgent attention and professional help to resolve.
//           </p>
//         </div>
//       </section>

//       {/* Recommendation */}
//       <section className="mb-12">
//         <div className="my-8 pl-4 border-l-2 border-blue-600">
//           <h3 className="text-xl font-semibold text-gray-900 mb-3">Pro Tip</h3>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             If you don't already have one, consider setting up a free Gmail account and subscribing to your own newsletters just to get access to these kinds of spam reporting mechanisms. Gmail is one of the first email services that offers this level of transparency about why a message is spam to the end user, which is immensely helpful to you as an email marketer.
//           </p>
//         </div>
//       </section>

//       {/* NetGains CTA */}
//       <section className="mb-12">
//         <div className="bg-gradient-to-r from-blue-300 to-indigo-200 rounded-xl p-8 text-white">
//           <h3 className="mt-0 mb-4">Need Help?</h3>
//           <p className="mb-4 text-blue-100 leading-relaxed">
//             For NetGains customers using our Professional, Broadcaster, or Publicaster editions, contact your account manager if you have questions about implementing any of the solutions discussed in this article. We're happy to help.
//           </p>
//           <p className="mb-0 text-blue-100 leading-relaxed">
//             If you're not a NetGains customer but would like to be to get access to a dedicated account manager who can help solve problems like these, get in touch with us today.
//           </p>
//         </div>
//       </section>

//       {/* Key Takeaways */}
//       <section className="mb-12" id="summary">
//         <h2 className="text-2xl font-semibold text-gray-900 mb-6">Summary: The 4 Categories of Gmail Spam Warnings</h2>
        
//         <div className="space-y-6">
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Reputation Problems</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">Solution: Re-engagement campaigns, list pruning, improve subscriber value</p>
//           </div>
          
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Authentication Problems</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">Solution: Fix DNS records, implement SPF, DKIM, and Sender ID</p>
//           </div>
          
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Content Problems</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">Solution: Balance sales pitches with valuable content, add prominent unsubscribe links</p>
//           </div>
          
//           <div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">Serious Security Issues</h3>
//             <p className="text-gray-900 font-semibold leading-relaxed">Solution: Contact IT/account manager immediately, likely account compromise</p>
//           </div>
//         </div>
//       </section>
//       </div>
//     </BlogLayout>
//   );
// }