import { BlogLayout } from '../BlogLayout';
import {
  AlertTriangle,
  Mail,
  Shield,
  Lock,
  XCircle,
  CheckCircle
} from 'lucide-react';

interface WhySpamFolderProps {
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

export function WhySpamFolder({
  onBack,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  nextTitle,
  previousTitle,
  nextExcerpt,
  previousExcerpt
}: WhySpamFolderProps) {
  return (
    <BlogLayout
      title="Why do my emails go to spam folder?"
      description="Understanding the common causes of spam filtering and practical solutions to improve your email deliverability and inbox placement rates."
      author="NetGains Team"
      date="October 30, 2023"
      readTime="11 min"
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
        #why-spam-folder-content p {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 1rem !important;
        }

        /* Lists */
        #why-spam-folder-content ul {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
          list-style-type: disc !important;
        }

        #why-spam-folder-content ol {
          margin-top: 0.75rem !important;
          margin-bottom: 1.75rem !important;
          padding-left: 1.5rem !important;
        }

        #why-spam-folder-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 1.7 !important;
          margin-bottom: 0.6rem !important;
        }

        /* Clear heading hierarchy */
        #why-spam-folder-content h1 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 2.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.2 !important;
          margin-top: 0 !important;
          margin-bottom: 1.5rem !important;
        }

        #why-spam-folder-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
        }

        #why-spam-folder-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.75rem !important;
          margin-bottom: 0.6rem !important;
        }

        #why-spam-folder-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.125rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
          margin-top: 1.5rem !important;
          margin-bottom: 0.75rem !important;
        }

        /* Strong emphasis */
        #why-spam-folder-content strong {
          font-weight: 700 !important;
        }

        /* Remove visual heaviness from article containers */
        #why-spam-folder-content .tip-card {
          padding: 1.5rem 0 !important;
          border: none !important;
          border-bottom: 1px solid #e5e7eb !important;
        }

        #why-spam-folder-content .tip-card:last-child {
          border-bottom: none !important;
        }

        /* Remove nested paragraph borders */
        #why-spam-folder-content .supporting-text {
          padding: 0 !important;
          border: none !important;
          margin-top: 0.75rem !important;
        }

        /* Drop cap */
        #why-spam-folder-content .first-paragraph::first-letter {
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
          #why-spam-folder-content h1 {
            font-size: 1.875rem !important;
          }

          #why-spam-folder-content h2 {
            font-size: 1.375rem !important;
          }

          #why-spam-folder-content h3 {
            font-size: 1.125rem !important;
          }

          #why-spam-folder-content h4 {
            font-size: 1rem !important;
          }
        }
      `}</style>

      <div id="why-spam-folder-content">

        {/* Introduction */}
        <section className="mb-12">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            How to improve your email delivery
          </h2>

          <p className="text-lg text-gray-900 leading-relaxed mb-6 first-paragraph">
            With any email service & any set of subscribers you will always have some mail end up in the spam folder. Every receiving ISP is using different spam filtering techniques and some ISP's utilize some pretty crazy ideas to combat spam. So you will undoubtedly have some mail filtered at some point during sending email campaigns.
          </p>

          <p className="text-gray-900 leading-relaxed">
            <strong>The good news</strong> is that it is not something you should dread or worry about. By following some pretty simple concepts you can dramatically reduce the chance of email being filtered.
          </p>

        </section>

        {/* Table of Contents */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-10">

          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Table of Contents
          </h2>

          <ol className="space-y-2 text-gray-700">

            <li className="flex gap-2">
              <span className="font-medium">1.</span>

              <a
                href="#sender-reputation"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('sender-reputation')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Sender Reputation Issues
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">2.</span>

              <a
                href="#authentication-problems"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('authentication-problems')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Authentication Problems
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">3.</span>

              <a
                href="#content-flags"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('content-flags')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Content and Formatting Issues
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">4.</span>

              <a
                href="#engagement-metrics"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('engagement-metrics')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Poor Engagement Metrics
              </a>
            </li>

            <li className="flex gap-2">
              <span className="font-medium">5.</span>

              <a
                href="#fixing-deliverability"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('fixing-deliverability')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Fixing Deliverability Issues
              </a>
            </li>

          </ol>
        </div>

        {/* Sender Reputation Issues */}
        <section className="mb-12" id="sender-reputation">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Sender Reputation Issues:
          </h2>

          <div className="space-y-0">

            {/* Tip 1 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Don't use your email address for the "from" email address
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                If you send a email that is "from" your email (let's say test@abccorp.com) and you send it to a subscriber with the email (test@abccorp.com) it will most certainly be marked as spam as the "from" and the "to" is the same.
              </p>

            </div>

            {/* Tip 2 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Pay attention to the spam filter testing before sending
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                This is an option on the summary step of create campaign. It will let you know if it spots any major issues with your email that could affect delivery.
              </p>

            </div>

            {/* Tip 3 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Don't send a single graphic/image
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Sending an email that only contains a graphic is a sure-fire way to have delivery issues.
              </p>

              <p className="text-gray-900 leading-relaxed supporting-text">
                <strong>You should take the time to design an email with text and graphics. Not just a single image.</strong>
              </p>

            </div>

            {/* Tip 4 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Don't use a free email address as your "from" email
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Instead of using your free/personal email address such as @hotmail.com or @gmail.com you should use an email address for the company or organization for which you are sending email.
              </p>

            </div>

            {/* Tip 5 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Test different subjects & email contents
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Content does play a major role in filtering email. Avoid using all caps, spammy sounding content, etc. By testing different subjects and email contents you can test responses & delivery.
              </p>

            </div>

            {/* Tip 6 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Pay attention to your links in your email
              </h3>

              <p className="text-gray-900 leading-relaxed">
                Spam filters check the URLS that you are linking to. If you link to a domain that has a poor reputation you will be penalized.
              </p>

              <p className="text-gray-900 leading-relaxed supporting-text">
                Additionally you should avoid linking to URL's that contain folders with 1-2 characters (such as domain.com/e/something/ or domain.com/es/) as some filters will count that as a negative thing.
              </p>

            </div>

            {/* Tip 7 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Don't include links that use link shortening services
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Your links should be full links to the real URL. You could experience delivery issues using shortened links from link shortening services.
              </p>

            </div>

            {/* Tip 8 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Take the time to code your HTML correctly
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Improper HTML tags, broken tags, etc. could reduce your email delivery.
              </p>

            </div>

            {/* Tip 9 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Remove inactive subscribers
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Delete your old & inactive subscribers. Subscriber engagement plays a big role in email delivery. By focusing on your active subscribers you can increase your overall delivery.
              </p>

            </div>

            {/* Tip 10 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Send using a consistent "from" email address
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                <strong>We do not suggest changing your "from" details often.</strong> Keeping it consistent can help build your reputation.
              </p>

            </div>

          </div>
        </section>

        {/* Authentication Problems */}
        <section className="mb-12" id="authentication-problems">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Authentication Problems:
          </h2>

          <div className="space-y-0">

            {/* Tip 1 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Ensure Proper Authentication
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Make sure your email server is properly configured with <strong>SPF, DKIM, and DMARC records.</strong> These records help ISPs verify that your emails are legitimate and come from your domain.
              </p>

            </div>

            {/* Tip 2 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Use a Dedicated IP Address
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Using a dedicated IP address can help improve your sender reputation. ISPs often view emails sent from dedicated IPs more favorably.
              </p>

            </div>

            {/* Tip 3 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Avoid Sending from Shared IPs
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Sending emails from shared IPs can lead to reputation issues. If other users on the same IP send spam, your emails may be flagged as well.
              </p>

            </div>

          </div>
        </section>

        {/* Content and Formatting Issues */}
        <section className="mb-12" id="content-flags">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Content and Formatting Issues:
          </h2>

          <div className="space-y-0">

            {/* Tip 1 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Avoid Spammy Keywords
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Avoid using keywords that are commonly associated with spam, such as <strong>"free," "guarantee," "winner," "prize," and "limited time offer."</strong>
              </p>

            </div>

            {/* Tip 2 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Use Clear and Concise Subject Lines
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Subject lines that are too vague or contain spammy keywords can trigger spam filters. Make sure your subject lines are clear and relevant to the content of the email.
              </p>

            </div>

            {/* Tip 3 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Avoid Excessive Use of HTML and Images
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                While HTML and images can enhance the appearance of your email, excessive use can trigger spam filters. Ensure your email is not primarily composed of images.
              </p>

            </div>

            {/* Tip 4 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Use a Legitimate "From" Name and Address
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Use a legitimate "from" name and address that matches your brand. Avoid using generic or misleading names that could be flagged as spam.
              </p>

            </div>

            {/* Tip 5 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Provide a Clear Unsubscribe Option
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Ensure your email includes a <strong>clear and easy-to-use unsubscribe option.</strong> This helps maintain a good relationship with your subscribers and complies with anti-spam laws.
              </p>

            </div>

          </div>
        </section>

        {/* Poor Engagement Metrics */}
        <section className="mb-12" id="engagement-metrics">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Poor Engagement Metrics:
          </h2>

          <div className="space-y-0">

            {/* Tip 1 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Monitor Open and Click Rates
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Low open and click rates can indicate that your emails are not engaging subscribers. Analyze your engagement metrics to identify areas for improvement.
              </p>

            </div>

            {/* Tip 2 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Segment Your Audience
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Segment your email list to send targeted content to specific groups of subscribers. This can increase engagement and reduce the likelihood of emails being marked as spam.
              </p>

            </div>

            {/* Tip 3 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Personalize Your Emails
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Personalize your emails with the recipient's name and other relevant information. <strong>Personalized content is more likely to engage subscribers and reduce spam flags.</strong>
              </p>

            </div>

            {/* Tip 4 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Provide Value in Your Emails
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Ensure your emails provide value to subscribers. Content that is informative, useful, or entertaining is more likely to be engaged with and less likely to be marked as spam.
              </p>

            </div>

          </div>
        </section>

        {/* Fixing Deliverability Issues */}
        <section className="mb-12" id="fixing-deliverability">

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Fixing Deliverability Issues:
          </h2>

          <div className="space-y-0">

            {/* Tip 1 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Regularly Clean Your Email List
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Remove inactive and unengaged subscribers from your email list. This helps maintain a healthy list and improves deliverability.
              </p>

            </div>

            {/* Tip 2 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Use Double Opt-In for New Subscribers
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Implement a <strong>double opt-in process</strong> to ensure that new subscribers have explicitly consented to receive your emails. This helps maintain a high-quality list and improves deliverability.
              </p>

            </div>

            {/* Tip 3 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Monitor and Respond to Bounces
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Monitor your email bounces and remove hard bounces from your list. Respond to soft bounces by verifying email addresses and correcting any issues.
              </p>

            </div>

            {/* Tip 4 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Use a Reputable Email Service Provider
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Choose a reputable email service provider that offers tools and support for improving email deliverability. They can help you maintain a good sender reputation and avoid spam filters.
              </p>

            </div>

            {/* Tip 5 */}
            <div className="tip-card">

              <h3 className="text-xl font-semibold text-gray-900">
                Stay Informed About Spam Filter Updates
              </h3>

              <p className="text-gray-900 leading-relaxed mb-0">
                Keep up-to-date with changes in spam filter algorithms and best practices. This helps you adapt your email strategies to avoid being flagged as spam.
              </p>

            </div>

          </div>
        </section>

        {/* Tags */}
        <section className="mb-12">

          <div className="flex flex-wrap gap-2">

            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
              bulk email
            </span>

            <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm">
              email deliverablity
            </span>

            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm">
              email marketing
            </span>

            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm">
              promotional mailing
            </span>

          </div>

        </section>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { AlertTriangle, Mail, Shield, Lock, XCircle, CheckCircle } from 'lucide-react';

// interface WhySpamFolderProps {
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

// export function WhySpamFolder({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt }: WhySpamFolderProps) {
//   return (
//     <BlogLayout
//       title="Why do my emails go to spam folder?"
//       description="Understanding the common causes of spam filtering and practical solutions to improve your email deliverability and inbox placement rates."
//       author="NetGains Team"
//       date="October 30, 2023"
//       readTime="11 min"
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
//         #why-spam-folder-content p,
//         #why-spam-folder-content li,
//         #why-spam-folder-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #why-spam-folder-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #why-spam-folder-content h1,
//         #why-spam-folder-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #why-spam-folder-content h3,
//         #why-spam-folder-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #why-spam-folder-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="why-spam-folder-content">
//         {/* Introduction */}
//         <section className="mb-12">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">How to improve your email delivery</h2>
//           <p className="text-lg text-gray-900 font-semibold leading-relaxed mb-6">
//             With any email service & any set of subscribers you will always have some mail end up in the spam folder. Every receiving ISP is using different spam filtering techniques and some ISP's utilize some pretty crazy ideas to combat spam. So you will undoubtedly have some mail filtered at some point during sending email campaigns.
//           </p>
          
//           <div className="pl-4 border-l-2 border-gray-300 p-6">
//             <p className="text-gray-900 font-semibold leading-relaxed">
//               <strong>The good news</strong> is that it is not something you should dread or worry about. By following some pretty simple concepts you can dramatically reduce the chance of email being filtered.
//             </p>
//           </div>
//         </section>

//         {/* Table of Contents */}
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//           <ol className="space-y-2 text-gray-700">
//             <li className="flex gap-2">
//               <span className="font-medium">1.</span>
//               <a 
//                 href="#sender-reputation" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('sender-reputation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Sender Reputation Issues
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">2.</span>
//               <a 
//                 href="#authentication-problems" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('authentication-problems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Authentication Problems
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">3.</span>
//               <a 
//                 href="#content-flags" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('content-flags')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Content and Formatting Issues
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">4.</span>
//               <a 
//                 href="#engagement-metrics" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('engagement-metrics')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Poor Engagement Metrics
//               </a>
//             </li>
//             <li className="flex gap-2">
//               <span className="font-medium">5.</span>
//               <a 
//                 href="#fixing-deliverability" 
//                 onClick={(e) => {
//                   e.preventDefault();
//                   document.getElementById('fixing-deliverability')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                 }}
//                 className="text-blue-600 hover:underline cursor-pointer"
//               >
//                 Fixing Deliverability Issues
//               </a>
//             </li>
//           </ol>
//         </div>

//         {/* Sender Reputation Issues */}
//         <section className="mb-12" id="sender-reputation">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Sender Reputation Issues:</h2>
          
//           <div className="space-y-6">
//             {/* Tip 1 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Don't use your email address for the "from" email address</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 If you send a email that is "from" your email (let's say test@abccorp.com) and you send it to a subscriber with the email (test@abccorp.com) it will most certainly be marked as spam as the "from" and the "to" is the same.
//               </p>
//             </div>

//             {/* Tip 2 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Pay attention to the spam filter testing before sending</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 This is an option on the summary step of create campaign. It will let you know if it spots any major issues with your email that could affect delivery.
//               </p>
//             </div>

//             {/* Tip 3 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Don't send a single graphic/image</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 Sending an email that only contains a graphic is a sure-fire way to have delivery issues.
//               </p>
//               <div className="pl-4 border-l-2 border-gray-300 p-4">
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   You should take the time to design an email with text and graphics. Not just a single image.
//                 </p>
//               </div>
//             </div>

//             {/* Tip 4 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Don't use a free email address as your "from" email</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Instead of using your free/personal email address such as @hotmail.com or @gmail.com you should use an email address for the company or organization for which you are sending email.
//               </p>
//             </div>

//             {/* Tip 5 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Test different subjects & email contents</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Content does play a major role in filtering email. Avoid using all caps, spammy sounding content, etc. By testing different subjects and email contents you can test responses & delivery.
//               </p>
//             </div>

//             {/* Tip 6 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Pay attention to your links in your email</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed mb-4">
//                 Spam filters check the URLS that you are linking to. If you link to a domain that has a poor reputation you will be penalized.
//               </p>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Additionally you should avoid linking to URL's that contain folders with 1-2 characters (such as domain.com/e/something/ or domain.com/es/) as some filters will count that as a negative thing.
//               </p>
//             </div>

//             {/* Tip 7 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Don't include links that use link shortening services</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Your links should be full links to the real URL. You could experience delivery issues using shortened links from link shortening services.
//               </p>
//             </div>

//             {/* Tip 8 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Take the time to code your HTML correctly</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Improper HTML tags, broken tags, etc. could reduce your email delivery.
//               </p>
//             </div>

//             {/* Tip 9 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Remove inactive subscribers</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Delete your old & inactive subscribers. Subscriber engagement plays a big role in email delivery. By focusing on your active subscribers you can increase your overall delivery.
//               </p>
//             </div>

//             {/* Tip 10 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Send using a consistent "from" email address</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 We do not suggest changing your "from" details often. Keeping it consistent can help build your reputation.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Authentication Problems */}
//         <section className="mb-12" id="authentication-problems">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Authentication Problems:</h2>
          
//           <div className="space-y-6">
//             {/* Tip 1 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Ensure Proper Authentication</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Make sure your email server is properly configured with SPF, DKIM, and DMARC records. These records help ISPs verify that your emails are legitimate and come from your domain.
//               </p>
//             </div>

//             {/* Tip 2 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Use a Dedicated IP Address</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Using a dedicated IP address can help improve your sender reputation. ISPs often view emails sent from dedicated IPs more favorably.
//               </p>
//             </div>

//             {/* Tip 3 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Avoid Sending from Shared IPs</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Sending emails from shared IPs can lead to reputation issues. If other users on the same IP send spam, your emails may be flagged as well.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Content and Formatting Issues */}
//         <section className="mb-12" id="content-flags">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Content and Formatting Issues:</h2>
          
//           <div className="space-y-6">
//             {/* Tip 1 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Avoid Spammy Keywords</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Avoid using keywords that are commonly associated with spam, such as "free," "guarantee," "winner," "prize," and "limited time offer."
//               </p>
//             </div>

//             {/* Tip 2 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Clear and Concise Subject Lines</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Subject lines that are too vague or contain spammy keywords can trigger spam filters. Make sure your subject lines are clear and relevant to the content of the email.
//               </p>
//             </div>

//             {/* Tip 3 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Avoid Excessive Use of HTML and Images</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 While HTML and images can enhance the appearance of your email, excessive use can trigger spam filters. Ensure your email is not primarily composed of images.
//               </p>
//             </div>

//             {/* Tip 4 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Use a Legitimate "From" Name and Address</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Use a legitimate "from" name and address that matches your brand. Avoid using generic or misleading names that could be flagged as spam.
//               </p>
//             </div>

//             {/* Tip 5 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Provide a Clear Unsubscribe Option</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Ensure your email includes a clear and easy-to-use unsubscribe option. This helps maintain a good relationship with your subscribers and complies with anti-spam laws.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Poor Engagement Metrics */}
//         <section className="mb-12" id="engagement-metrics">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Poor Engagement Metrics:</h2>
          
//           <div className="space-y-6">
//             {/* Tip 1 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Monitor Open and Click Rates</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Low open and click rates can indicate that your emails are not engaging subscribers. Analyze your engagement metrics to identify areas for improvement.
//               </p>
//             </div>

//             {/* Tip 2 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Segment Your Audience</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Segment your email list to send targeted content to specific groups of subscribers. This can increase engagement and reduce the likelihood of emails being marked as spam.
//               </p>
//             </div>

//             {/* Tip 3 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalize Your Emails</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Personalize your emails with the recipient's name and other relevant information. Personalized content is more likely to engage subscribers and reduce spam flags.
//               </p>
//             </div>

//             {/* Tip 4 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Provide Value in Your Emails</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Ensure your emails provide value to subscribers. Content that is informative, useful, or entertaining is more likely to be engaged with and less likely to be marked as spam.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Fixing Deliverability Issues */}
//         <section className="mb-12" id="fixing-deliverability">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Fixing Deliverability Issues:</h2>
          
//           <div className="space-y-6">
//             {/* Tip 1 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Regularly Clean Your Email List</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Remove inactive and unengaged subscribers from your email list. This helps maintain a healthy list and improves deliverability.
//               </p>
//             </div>

//             {/* Tip 2 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Double Opt-In for New Subscribers</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Implement a double opt-in process to ensure that new subscribers have explicitly consented to receive your emails. This helps maintain a high-quality list and improves deliverability.
//               </p>
//             </div>

//             {/* Tip 3 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Monitor and Respond to Bounces</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Monitor your email bounces and remove hard bounces from your list. Respond to soft bounces by verifying email addresses and correcting any issues.
//               </p>
//             </div>

//             {/* Tip 4 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Use a Reputable Email Service Provider</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Choose a reputable email service provider that offers tools and support for improving email deliverability. They can help you maintain a good sender reputation and avoid spam filters.
//               </p>
//             </div>

//             {/* Tip 5 */}
//             <div className="border-2 border-black rounded-lg p-6">
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">Stay Informed About Spam Filter Updates</h3>
//               <p className="text-gray-900 font-semibold leading-relaxed">
//                 Keep up-to-date with changes in spam filter algorithms and best practices. This helps you adapt your email strategies to avoid being flagged as spam.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Tags */}
//         <section className="mb-12">
//           <div className="flex flex-wrap gap-2">
//             <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">bulk email</span>
//             <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm">email deliverablity</span>
//             <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm">email marketing</span>
//             <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm">promotional mailing</span>
//           </div>
//         </section>
//       </div>
//     </BlogLayout>
//   );
// }