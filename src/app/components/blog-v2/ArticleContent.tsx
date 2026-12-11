import { Calendar, User, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { CommentForm } from './CommentForm';
import { CommentList } from './CommentList';
import { TableOfContents } from './TableOfContents';
import { EmailListWarmingInfographic } from '../infographics/EmailListWarmingInfographic';
import { SpamFilteringInfographic } from '../infographics/SpamFilteringInfographic';
import { EmailInfrastructureInfographic } from '../infographics/EmailInfrastructureInfographic';
import { EmailInfrastructureNotJustServerInfographic } from '../infographics/EmailInfrastructureNotJustServerInfographic';
import { EmailDeliverabilityInfographic } from '../infographics/EmailDeliverabilityInfographic';
import FreeESPInfographic from '../infographics/FreeESPInfographic';
import { GmailSpamAvoidanceInfographic } from '../infographics/GmailSpamAvoidanceInfographic';
import { DoubleOptInInfographic } from '../infographics/DoubleOptInInfographic';
import { EmailAccountExpirationInfographic } from '../infographics/EmailAccountExpirationInfographic';
import { GmailSpamWarningsInfographic } from '../infographics/GmailSpamWarningsInfographic';
import { BigDataStrategiesInfographic } from '../infographics/BigDataStrategiesInfographic';
import { EmailSpamDiagram } from '../infographics/EmailSpamDiagram';
import { OutlookStorageInfographic } from '../infographics/OutlookStorageInfographic';
import { GmailOldestEmailsInfographic } from '../infographics/GmailOldestEmailsInfographic';
import { EmailListBuildingInfographic } from '../infographics/EmailListBuildingInfographic';
import { EmailDeliveryStackInfographic } from '../infographics/EmailDeliveryStackInfographic';
import ShunPurchasingInfographic from '../infographics/ShunPurchasingInfographic';
import { BeforeEmailListInfographic } from '../infographics/BeforeEmailListInfographic';
import { BulkMailBestPracticesInfographic } from '../infographics/BulkMailBestPracticesInfographic';
import { GmailTabsFlowchartInfographic } from '../infographics/GmailTabsFlowchartInfographic';
import { Microsoft365VsGoogleWorkspaceInfographic } from '../infographics/Microsoft365VsGoogleWorkspaceInfographic';
import { SSLCertificateInfographic } from '../infographics/SSLCertificateInfographic';

interface ArticleContentProps {
  title: string;
  date: string;
  author: string;
  authorLink?: string;
  readingTime: string;
  featuredImage: string;
  category: string;
  categories?: string[];
  tags: string[];
  content: React.ReactNode;
  authorBio?: string;
  authorAvatar?: string;
  slug?: string;
  tableOfContents?: string[];
  prevPost?: {
    title: string;
    onClick: () => void;
  };
  nextPost?: {
    title: string;
    onClick: () => void;
  };
}

export function ArticleContent({
  title,
  date,
  author,
  authorLink,
  readingTime,
  featuredImage,
  category,
  categories,
  tags,
  content,
  authorBio,
  authorAvatar,
  slug,
  tableOfContents,
  prevPost,
  nextPost,
}: ArticleContentProps) {
  const allCategories = categories || [category];

  const defaultAuthorBio =
    authorBio ||
    "Contributing writer at NetGains, specializing in email infrastructure, cloud solutions, and enterprise technology.";

  /*
   * Determine whether this article has one of the existing
   * special infographic featured images.
   *
   * This is kept separate so articles with no featuredImage
   * (such as the new OfficeConnect article) do not receive
   * the generic fallback image.
   */
  const hasSpecialFeaturedImage =
    slug === 'unsubscribe-mistakes' ||
    title.includes('Email marketing mistakes that lead to unsubscribes') ||
    slug === 'avoid-spam-filters' ||
    title.includes('Avoid Spam Filters') ||
    slug === 'email-infrastructure-guide' ||
    title.includes('Building Enterprise Email Infrastructure') ||
    slug === 'why-email-infrastructure-is-not-just-another-server' ||
    title.includes('Why Email Infrastructure Is Not \\"Just Another Server\\"') ||
    slug === 'email-deliverability-best-practices' ||
    title.includes('Email Deliverability Best Practices') ||
    title.includes('Effective Email Deliverability') ||
    slug === 'free-esp-sender' ||
    title.includes("Why can't I use a FREE ESP") ||
    title.includes("gmail, yahoo, hotmail") ||
    slug === 'avoid-gmail-spam' ||
    title.includes('How to avoid Gmail marking your emails spam due to suspicious URLs') ||
    slug === 'double-opt-in' ||
    title.includes('Double Opt-In: The Ultimate Guide') ||
    slug === 'email-accounts-expire' ||
    title.includes('Why and When Do Email Accounts Expire') ||
    slug === 'gmail-spam-reasons' ||
    title.includes('Why email landing in gmail SPAM') ||
    slug === 'big-data-strategies' ||
    title.includes('Big Data Strategies') ||
    slug === 'why-spam-folder' ||
    title.includes('Why is my email going to the spam folder') ||
    slug === 'extend-outlook-storage-microsoft-365' ||
    title.includes('How to Extend Outlook Storage in Microsoft 365') ||
    slug === 'find-oldest-gmail-emails' ||
    title.includes('How to Find Oldest Emails in Gmail') ||
    slug === 'build-email-list' ||
    title.includes('How to Build a High-Quality Email List') ||
    slug === 'email-delivery-stack' ||
    title.includes('Email Delivery Stack') ||
    slug === 'shun-purchasing-list' ||
    title.includes('Shun Purchasing email list') ||
    slug === 'warming-email-list' ||
    title.includes('Before You Email Your List') ||
    title.includes('Warming Up Email List') ||
    slug === 'bulk-mail-best-practices' ||
    title.includes('Bulk Mail Best Practices') ||
    slug === 'gmail-tabs-flowchart' ||
    title.includes('Gmail Tabs Flowchart') ||
    title.includes('Impact of Gmail Tabs') ||
    slug === 'microsoft-365-vs-google-workspace' ||
    title.includes('Microsoft 365 vs Google Workspace') ||
    slug === 'ssl-certificate' ||
    title.includes('SSL Certificate');

  const shouldShowFeaturedImage =
    Boolean(featuredImage) || hasSpecialFeaturedImage;

  return (
    <article className="bg-white">
      {/* Article Header */}
      <header className="mb-8">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {title}
        </h1>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>

          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />

            {authorLink ? (
              <a
                href={authorLink}
                className="text-[#0060b4] hover:underline font-medium"
              >
                {author}
              </a>
            ) : (
              <span className="font-medium">{author}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{readingTime}</span>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {shouldShowFeaturedImage && (
        <div className="mb-10 rounded-lg overflow-hidden">
          {slug === 'unsubscribe-mistakes' ||
          title.includes('Email marketing mistakes that lead to unsubscribes') ? (
            <div
              role="img"
              aria-label="Infographic about email list warming and subscriber engagement, showing how inactive subscribers can be identified and re-engaged to maintain a healthy email list and reduce unsubscribes"
              title="Email list warming and subscriber engagement"
            >
              <EmailListWarmingInfographic />
            </div>
          ) : slug === 'avoid-spam-filters' ||
            title.includes('Avoid Spam Filters') ? (
            <div
              role="img"
              aria-label="Spam filtering process infographic showing email reception, reputation and content analysis, machine-learning risk scoring, policy decisions, inbox delivery, quarantine, rejection, and feedback learning"
              title="Spam filtering process"
            >
              <SpamFilteringInfographic />
            </div>
          ) : slug === 'email-infrastructure-guide' ||
            title.includes('Building Enterprise Email Infrastructure') ? (
            <div
              role="img"
              aria-label="Enterprise email infrastructure infographic showing the major components and processes required to build reliable and scalable business email infrastructure"
              title="Enterprise email infrastructure"
            >
              <EmailInfrastructureInfographic />
            </div>
          ) : slug === 'why-email-infrastructure-is-not-just-another-server' ||
            title.includes(
              'Why Email Infrastructure Is Not \\"Just Another Server\\"'
            ) ? (
            <div
              role="img"
              aria-label="Email infrastructure infographic showing the systems beyond a mail server, including mailbox providers, filtering and reputation systems, regulatory requirements, user feedback, reputation management, volume shaping, abuse detection, routing, compliance, monitoring, and the business risks of email failure"
              title="Why email infrastructure is not just another server"
            >
              <EmailInfrastructureNotJustServerInfographic />
            </div>
          ) : slug === 'email-deliverability-best-practices' ||
            title.includes('Email Deliverability Best Practices') ||
            title.includes('Effective Email Deliverability') ? (
            <div
              role="img"
              aria-label="Email deliverability infographic covering spam-word avoidance, CAN-SPAM compliance, clean active lists, whitelisting, personalized sending, text and HTML email, email client testing, and improved subject lines"
              title="Email deliverability best practices"
            >
              <EmailDeliverabilityInfographic />
            </div>
          ) : slug === 'free-esp-sender' ||
            title.includes("Why can't I use a FREE ESP") ||
            title.includes("gmail, yahoo, hotmail") ? (
            <div
              className="infographic-isolation-wrapper free-esp-infographic-wrapper"
              role="img"
              aria-label="Infographic explaining why free email service providers such as Gmail, Yahoo, and Hotmail are not designed for high-volume business email sending"
              title="Why free ESPs are not suitable for high-volume business email"
            >
              <FreeESPInfographic />
            </div>
          ) : slug === 'avoid-gmail-spam' ||
            title.includes(
              'How to avoid Gmail marking your emails spam due to suspicious URLs'
            ) ? (
            <div
              role="img"
              aria-label="Gmail spam avoidance infographic explaining how suspicious URLs and related email signals can affect Gmail spam filtering and what senders can do to improve email trust and delivery"
              title="Avoid Gmail spam caused by suspicious URLs"
            >
              <GmailSpamAvoidanceInfographic />
            </div>
          ) : slug === 'double-opt-in' ||
            title.includes('Double Opt-In: The Ultimate Guide') ? (
            <div
              role="img"
              aria-label="Double opt-in infographic showing the email subscription confirmation flow and how confirming an email address helps create a higher-quality permission-based mailing list"
              title="Double opt-in email subscription process"
            >
              <DoubleOptInInfographic />
            </div>
          ) : slug === 'email-accounts-expire' ||
            title.includes('Why and When Do Email Accounts Expire') ? (
            <div
              role="img"
              aria-label="Email account expiration infographic showing how an email account can become inactive or expire, including closure by the user, abuse-related deactivation, and prolonged inactivity, followed by bounced email and list-management consequences"
              title="Why and when email accounts expire"
            >
              <EmailAccountExpirationInfographic />
            </div>
          ) : slug === 'gmail-spam-reasons' ||
            title.includes('Why email landing in gmail SPAM') ? (
            <div
              className="infographic-isolation-wrapper gmail-spam-warnings-infographic-wrapper"
              role="img"
              aria-label="Gmail spam warnings infographic showing the common reasons why emails may be marked as spam in Gmail, including suspicious links, poor sender reputation, and user engagement signals"
              title="Gmail spam warnings and reasons for email being marked as spam"
            >
              <GmailSpamWarningsInfographic />
            </div>
          ) : slug === 'big-data-strategies' ||
            title.includes('Big Data Strategies') ? (
            <div
              role="img"
              aria-label="Big data strategy infographic covering data-driven marketing, moving beyond batch-and-blast campaigns, personalization, testing and optimization, and comprehensive reporting"
              title="Big data strategies for marketing"
            >
              <BigDataStrategiesInfographic />
            </div>
          ) : slug === 'why-spam-folder' ||
            title.includes('Why is my email going to the spam folder') ? (
            <div
              role="img"
              aria-label="Email spam folder diagram explaining the factors and process that can cause an email to be delivered to a spam folder instead of the inbox"
              title="Why email goes to the spam folder"
            >
              <EmailSpamDiagram />
            </div>
          ) : slug === 'extend-outlook-storage-microsoft-365' ||
            title.includes(
              'How to Extend Outlook Storage in Microsoft 365'
            ) ? (
            <div
              role="img"
              aria-label="Outlook storage infographic showing options and methods for managing or extending mailbox storage in Microsoft 365"
              title="Extending Outlook storage in Microsoft 365"
            >
              <OutlookStorageInfographic />
            </div>
          ) : slug === 'find-oldest-gmail-emails' ||
            title.includes('How to Find Oldest Emails in Gmail') ? (
            <div
              role="img"
              aria-label="Gmail oldest emails infographic showing search methods and Gmail search operators that can be used to locate older messages in a mailbox"
              title="How to find the oldest emails in Gmail"
            >
              <GmailOldestEmailsInfographic />
            </div>
          ) : slug === 'build-email-list' ||
            title.includes('How to Build a High-Quality Email List') ? (
            <div
              role="img"
              aria-label="Email list building infographic showing strategies for growing a high-quality email list, including permission-based acquisition, lead generation, opt-in methods, and subscriber engagement"
              title="How to build a high-quality email list"
            >
              <EmailListBuildingInfographic />
            </div>
          ) : slug === 'email-delivery-stack' ||
            title.includes('Email Delivery Stack') ? (
            <div
              role="img"
              aria-label="Comparison of in-house email infrastructure, global email service providers, and NetGains for transactional email delivery"
              title="Email delivery stack comparison: NetGains vs In-House vs Global ESPs"
            >
              <EmailDeliveryStackInfographic />
            </div>
          ) : slug === 'shun-purchasing-list' ||
            title.includes('Shun Purchasing email list') ? (
            <div
              className="shun-purchasing-infographic-wrapper"
              style={{ marginTop: '2rem' }}
              role="img"
              aria-label="Infographic explaining the risks of purchasing or renting email lists, including lower sender scores, blacklisting risk, spam traps, poor-quality addresses, low response rates, and violations of reputable email service provider policies, compared with building permission-based lists"
              title="Why you should not purchase email lists"
            >
              <ShunPurchasingInfographic />
            </div>
          ) : slug === 'warming-email-list' ||
            title.includes('Before You Email Your List') ||
            title.includes('Warming Up Email List') ? (
            <div
              role="img"
              aria-label="Email list warming infographic showing the process of preparing and gradually warming an email list before sending campaigns to a larger audience"
              title="Warming up an email list before sending"
            >
              <BeforeEmailListInfographic />
            </div>
          ) : slug === 'bulk-mail-best-practices' ||
            title.includes('Bulk Mail Best Practices') ? (
            <div
              role="img"
              aria-label="Bulk email best practices infographic covering segregated IPs and domains, sending frequency, honoring unsubscribes, SMTP response codes, reputation scoring, removing inactive subscribers, and monitoring complaints"
              title="Bulk mail best practices"
            >
              <BulkMailBestPracticesInfographic />
            </div>
          ) : slug === 'gmail-tabs-flowchart' ||
            title.includes('Gmail Tabs Flowchart') ||
            title.includes('Impact of Gmail Tabs') ? (
            <div
              role="img"
              aria-label="Gmail tabs flowchart showing how Gmail categorizes email messages into tabs and how those categories can affect email visibility and engagement"
              title="Gmail tabs flowchart"
            >
              <GmailTabsFlowchartInfographic />
            </div>
          ) : slug === 'microsoft-365-vs-google-workspace' ||
            title.includes('Microsoft 365 vs Google Workspace') ? (
            <div
              role="img"
              aria-label="Microsoft 365 and Google Workspace comparison infographic covering productivity goals, security and compliance, collaboration style, existing ecosystem, budget, desktop and cloud applications, real-time collaboration, and platform integration"
              title="Microsoft 365 vs Google Workspace comparison"
            >
              <Microsoft365VsGoogleWorkspaceInfographic />
            </div>
          ) : slug === 'ssl-certificate' ||
            title.includes('SSL Certificate') ? (
            <div
              role="img"
              aria-label="SSL certificate troubleshooting infographic showing common certificate problems such as self-signed certificates, missing intermediates, expired certificates, hostname mismatches, and untrusted root certificates, along with diagnostic and remediation steps"
              title="SSL certificate errors and solutions"
            >
              <SSLCertificateInfographic />
            </div>
          ) : (
            <ImageWithFallback
              src={featuredImage}
              alt={`Featured image for ${title}`}
              className="w-full h-auto object-contain"
            />
          )}
        </div>
      )}

      {/* Table of Contents */}
      {tableOfContents && tableOfContents.length > 0 && (
        <TableOfContents items={tableOfContents} />
      )}

      {/* Article Content */}
      <div
        className="prose prose-lg max-w-none mb-12
          prose-headings:text-gray-900 prose-headings:font-bold prose-headings:tracking-tight
          prose-h2:text-2xl prose-h2:sm:text-3xl prose-h2:mt-10 prose-h2:mb-5
          prose-h3:text-xl prose-h3:sm:text-2xl prose-h3:mt-8 prose-h3:mb-4
          prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-5
          prose-a:text-[#0060b4] prose-a:no-underline hover:prose-a:underline prose-a:font-medium
          prose-strong:text-gray-900 prose-strong:font-semibold
          prose-ul:my-6 prose-ul:space-y-2 prose-li:text-gray-700
          prose-ol:my-6 prose-ol:space-y-2
          prose-blockquote:border-l-4 prose-blockquote:border-[#0060b4]
          prose-blockquote:bg-gray-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:my-8
          prose-blockquote:not-italic prose-blockquote:text-gray-700
          prose-code:text-[#0060b4] prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
          prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:my-6
          prose-img:rounded-lg prose-img:my-8"
        style={{ lineHeight: '1.7' }}
      >
        {content}
      </div>

      {/* Article Footer */}
      <div className="border-t border-gray-200 pt-8 mb-12">
        {/* Categories */}
        <div className="mb-4">
          <span className="text-sm font-semibold text-gray-900">
            Categories:{' '}
          </span>

          {allCategories.map((cat, index) => (
            <span key={cat}>
              <a
                href="#"
                className="text-sm text-[#0060b4] hover:underline"
              >
                {cat}
              </a>

              {index < allCategories.length - 1 && (
                <span className="text-gray-500">, </span>
              )}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <a
              key={tag}
              href="#"
              className="text-sm text-[#0060b4] hover:underline"
            >
              #{tag}
            </a>
          ))}
        </div>
      </div>

      {/* Author Bio Card */}
      <div className="bg-gray-50 rounded-lg p-6 mb-12 border border-gray-200">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {authorAvatar ? (
              <ImageWithFallback
                src={authorAvatar}
                alt={author}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <div className="w-16 h-16 bg-[#0060b4] rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            )}
          </div>

          {/* Author Info */}
          <div className="flex-1 min-w-0">
            {authorLink ? (
              <a
                href={authorLink}
                className="text-lg font-semibold text-gray-900 hover:text-[#0060b4] transition-colors"
              >
                {author}
              </a>
            ) : (
              <h4 className="text-lg font-semibold text-gray-900">
                {author}
              </h4>
            )}

            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {defaultAuthorBio}
            </p>
          </div>
        </div>
      </div>

      {/* Comment Form */}
      <div className="mb-12">
        <CommentForm articleSlug={slug} articleTitle={title} />
      </div>

      {/* Comment List */}
      <div className="mb-12">
        <CommentList articleSlug={slug} />
      </div>

      {/* Post Navigation */}
      {(prevPost || nextPost) && (
        <div className="border-t border-gray-200 pt-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Previous Post */}
            {prevPost && (
              <button
                onClick={prevPost.onClick}
                className="group text-left bg-gray-50 hover:bg-gray-100 rounded-lg p-6 border border-gray-200 transition-all"
              >
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <ChevronLeft className="w-4 h-4" />
                  <span className="font-medium">Previous Post</span>
                </div>

                <h4 className="text-base font-semibold text-gray-900 group-hover:text-[#0060b4] transition-colors line-clamp-2">
                  {prevPost.title}
                </h4>
              </button>
            )}

            {/* Next Post */}
            {nextPost && (
              <button
                onClick={nextPost.onClick}
                className={`group text-right bg-gray-50 hover:bg-gray-100 rounded-lg p-6 border border-gray-200 transition-all ${
                  !prevPost ? 'sm:col-start-2' : ''
                }`}
              >
                <div className="flex items-center justify-end gap-2 text-sm text-gray-600 mb-2">
                  <span className="font-medium">Next Post</span>
                  <ChevronRight className="w-4 h-4" />
                </div>

                <h4 className="text-base font-semibold text-gray-900 group-hover:text-[#0060b4] transition-colors line-clamp-2">
                  {nextPost.title}
                </h4>
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
// import { Calendar, User, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
// import { ImageWithFallback } from '../figma/ImageWithFallback';
// import { CommentForm } from './CommentForm';
// import { CommentList } from './CommentList';
// import { TableOfContents } from './TableOfContents';
// import { EmailListWarmingInfographic } from '../infographics/EmailListWarmingInfographic';
// import { SpamFilteringInfographic } from '../infographics/SpamFilteringInfographic';
// import { EmailInfrastructureInfographic } from '../infographics/EmailInfrastructureInfographic';
// import { EmailInfrastructureNotJustServerInfographic } from '../infographics/EmailInfrastructureNotJustServerInfographic';
// import { EmailDeliverabilityInfographic } from '../infographics/EmailDeliverabilityInfographic';
// import FreeESPInfographic from '../infographics/FreeESPInfographic';
// import { GmailSpamAvoidanceInfographic } from '../infographics/GmailSpamAvoidanceInfographic';
// import { DoubleOptInInfographic } from '../infographics/DoubleOptInInfographic';
// import { EmailAccountExpirationInfographic } from '../infographics/EmailAccountExpirationInfographic';
// import { GmailSpamWarningsInfographic } from '../infographics/GmailSpamWarningsInfographic';
// import { BigDataStrategiesInfographic } from '../infographics/BigDataStrategiesInfographic';
// import { EmailSpamDiagram } from '../infographics/EmailSpamDiagram';
// import { OutlookStorageInfographic } from '../infographics/OutlookStorageInfographic';
// import { GmailOldestEmailsInfographic } from '../infographics/GmailOldestEmailsInfographic';
// import { EmailListBuildingInfographic } from '../infographics/EmailListBuildingInfographic';
// import { EmailDeliveryStackInfographic } from '../infographics/EmailDeliveryStackInfographic';
// import ShunPurchasingInfographic from '../infographics/ShunPurchasingInfographic';
// import { BeforeEmailListInfographic } from '../infographics/BeforeEmailListInfographic';
// import { BulkMailBestPracticesInfographic } from '../infographics/BulkMailBestPracticesInfographic';
// import { GmailTabsFlowchartInfographic } from '../infographics/GmailTabsFlowchartInfographic';
// import { Microsoft365VsGoogleWorkspaceInfographic } from '../infographics/Microsoft365VsGoogleWorkspaceInfographic';
// import { SSLCertificateInfographic } from '../infographics/SSLCertificateInfographic';

// interface ArticleContentProps {
//   title: string;
//   date: string;
//   author: string;
//   authorLink?: string;
//   readingTime: string;
//   featuredImage: string;
//   category: string;
//   categories?: string[];
//   tags: string[];
//   content: React.ReactNode;
//   authorBio?: string;
//   authorAvatar?: string;
//   slug?: string;
//   tableOfContents?: string[];
//   prevPost?: {
//     title: string;
//     onClick: () => void;
//   };
//   nextPost?: {
//     title: string;
//     onClick: () => void;
//   };
// }

// export function ArticleContent({
//   title,
//   date,
//   author,
//   authorLink,
//   readingTime,
//   featuredImage,
//   category,
//   categories,
//   tags,
//   content,
//   authorBio,
//   authorAvatar,
//   slug,
//   tableOfContents,
//   prevPost,
//   nextPost,
// }: ArticleContentProps) {
//   const allCategories = categories || [category];
//   const defaultAuthorBio = authorBio || "Contributing writer at NetGains, specializing in email infrastructure, cloud solutions, and enterprise technology.";

//   return (
//     <article className="bg-white">
//       {/* Article Header */}
//       <header className="mb-8">
//         {/* Title */}
//         <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
//           {title}
//         </h1>

//         {/* Metadata Row */}
//         <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-600">
//           <div className="flex items-center gap-2">
//             <Calendar className="w-4 h-4" />
//             <span>{date}</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <User className="w-4 h-4" />
//             {authorLink ? (
//               <a href={authorLink} className="text-[#0060b4] hover:underline font-medium">
//                 {author}
//               </a>
//             ) : (
//               <span className="font-medium">{author}</span>
//             )}
//           </div>
//           <div className="flex items-center gap-2">
//             <Clock className="w-4 h-4" />
//             <span>{readingTime}</span>
//           </div>
//         </div>
//       </header>

//       {/* Featured Image */}
//       <div className="mb-10 rounded-lg overflow-hidden">
//         {slug === 'unsubscribe-mistakes' || title.includes('Email marketing mistakes that lead to unsubscribes') ? (
//           <div
//             role="img"
//             aria-label="Infographic about email list warming and subscriber engagement, showing how inactive subscribers can be identified and re-engaged to maintain a healthy email list and reduce unsubscribes"
//             title="Email list warming and subscriber engagement"
//           >
//             <EmailListWarmingInfographic />
//           </div>
//         ) : slug === 'avoid-spam-filters' || title.includes('Avoid Spam Filters') ? (
//           <div
//             role="img"
//             aria-label="Spam filtering process infographic showing email reception, reputation and content analysis, machine-learning risk scoring, policy decisions, inbox delivery, quarantine, rejection, and feedback learning"
//             title="Spam filtering process"
//           >
//             <SpamFilteringInfographic />
//           </div>
//         ) : slug === 'email-infrastructure-guide' || title.includes('Building Enterprise Email Infrastructure') ? (
//           <div
//             role="img"
//             aria-label="Enterprise email infrastructure infographic showing the major components and processes required to build reliable and scalable business email infrastructure"
//             title="Enterprise email infrastructure"
//           >
//             <EmailInfrastructureInfographic />
//           </div>
//         ) : slug === 'why-email-infrastructure-is-not-just-another-server' || title.includes('Why Email Infrastructure Is Not \\"Just Another Server\\"') ? (
//           <div
//             role="img"
//             aria-label="Email infrastructure infographic showing the systems beyond a mail server, including mailbox providers, filtering and reputation systems, regulatory requirements, user feedback, reputation management, volume shaping, abuse detection, routing, compliance, monitoring, and the business risks of email failure"
//             title="Why email infrastructure is not just another server"
//           >
//             <EmailInfrastructureNotJustServerInfographic />
//           </div>
//         ) : slug === 'email-deliverability-best-practices' || title.includes('Email Deliverability Best Practices') || title.includes('Effective Email Deliverability') ? (
//           <div
//             role="img"
//             aria-label="Email deliverability infographic covering spam-word avoidance, CAN-SPAM compliance, clean active lists, whitelisting, personalized sending, text and HTML email, email client testing, and improved subject lines"
//             title="Email deliverability best practices"
//           >
//             <EmailDeliverabilityInfographic />
//           </div>
//         ) : slug === 'free-esp-sender' || title.includes("Why can't I use a FREE ESP") || title.includes("gmail, yahoo, hotmail") ? (
//           <div className="infographic-isolation-wrapper free-esp-infographic-wrapper"
//             role="img"
//             aria-label="Infographic explaining why free email service providers such as Gmail, Yahoo, and Hotmail are not designed for high-volume business email sending"
//             title="Why free ESPs are not suitable for high-volume business email"
//           >
//             <FreeESPInfographic />
//           </div>
//         ) : slug === 'avoid-gmail-spam' || title.includes('How to avoid Gmail marking your emails spam due to suspicious URLs') ? (
//           <div
//             role="img"
//             aria-label="Gmail spam avoidance infographic explaining how suspicious URLs and related email signals can affect Gmail spam filtering and what senders can do to improve email trust and delivery"
//             title="Avoid Gmail spam caused by suspicious URLs"
//           >
//             <GmailSpamAvoidanceInfographic />
//           </div>
//         ) : slug === 'double-opt-in' || title.includes('Double Opt-In: The Ultimate Guide') ? (
//           <div
//             role="img"
//             aria-label="Double opt-in infographic showing the email subscription confirmation flow and how confirming an email address helps create a higher-quality permission-based mailing list"
//             title="Double opt-in email subscription process"
//           >
//             <DoubleOptInInfographic />
//           </div>
//         ) : slug === 'email-accounts-expire' || title.includes('Why and When Do Email Accounts Expire') ? (
//           <div
//             role="img"
//             aria-label="Email account expiration infographic showing how an email account can become inactive or expire, including closure by the user, abuse-related deactivation, and prolonged inactivity, followed by bounced email and list-management consequences"
//             title="Why and when email accounts expire"
//           >
//             <EmailAccountExpirationInfographic />
//           </div>
//         ) : slug === 'gmail-spam-reasons' || title.includes('Why email landing in gmail SPAM') ? (
//           <div className="infographic-isolation-wrapper gmail-spam-warnings-infographic-wrapper"
//             role="img"
//             aria-label="Gmail spam warnings infographic showing the common reasons why emails may be marked as spam in Gmail, including suspicious links, poor sender reputation, and user engagement signals"
//             title="Gmail spam warnings and reasons for email being marked as spam"
//           >
//             <GmailSpamWarningsInfographic />
//           </div>
//         ) : slug === 'big-data-strategies' || title.includes('Big Data Strategies') ? (
//           <div
//             role="img"
//             aria-label="Big data strategy infographic covering data-driven marketing, moving beyond batch-and-blast campaigns, personalization, testing and optimization, and comprehensive reporting"
//             title="Big data strategies for marketing"
//           >
//             <BigDataStrategiesInfographic />
//           </div>
//         ) : slug === 'why-spam-folder' || title.includes('Why is my email going to the spam folder') ? (
//           <div
//             role="img"
//             aria-label="Email spam folder diagram explaining the factors and process that can cause an email to be delivered to a spam folder instead of the inbox"
//             title="Why email goes to the spam folder"
//           >
//             <EmailSpamDiagram />
//           </div>
//         ) : slug === 'extend-outlook-storage-microsoft-365' || title.includes('How to Extend Outlook Storage in Microsoft 365') ? (
//           <div
//             role="img"
//             aria-label="Outlook storage infographic showing options and methods for managing or extending mailbox storage in Microsoft 365"
//             title="Extending Outlook storage in Microsoft 365"
//           >
//             <OutlookStorageInfographic />
//           </div>
//         ) : slug === 'find-oldest-gmail-emails' || title.includes('How to Find Oldest Emails in Gmail') ? (
//           <div
//             role="img"
//             aria-label="Gmail oldest emails infographic showing search methods and Gmail search operators that can be used to locate older messages in a mailbox"
//             title="How to find the oldest emails in Gmail"
//           >
//             <GmailOldestEmailsInfographic />
//           </div>
//         ) : slug === 'build-email-list' || title.includes('How to Build a High-Quality Email List') ? (
//           <div
//             role="img"
//             aria-label="Email list building infographic showing strategies for growing a high-quality email list, including permission-based acquisition, lead generation, opt-in methods, and subscriber engagement"
//             title="How to build a high-quality email list"
//           >
//             <EmailListBuildingInfographic />
//           </div>
//         ) : slug === 'email-delivery-stack' || title.includes('Email Delivery Stack') ? (
//           <div
//             role="img"
//             aria-label="Comparison of in-house email infrastructure, global email service providers, and NetGains for transactional email delivery"
//             title="Email delivery stack comparison: NetGains vs In-House vs Global ESPs"
//           >
//             <EmailDeliveryStackInfographic />
//           </div>
//         ) : slug === 'shun-purchasing-list' || title.includes('Shun Purchasing email list') ? (
//           <div className="shun-purchasing-infographic-wrapper" style={{ marginTop: '2rem' }}
//             role="img"
//             aria-label="Infographic explaining the risks of purchasing or renting email lists, including lower sender scores, blacklisting risk, spam traps, poor-quality addresses, low response rates, and violations of reputable email service provider policies, compared with building permission-based lists"
//             title="Why you should not purchase email lists"
//           >
//             <ShunPurchasingInfographic />
//           </div>
//         ) : slug === 'warming-email-list' || title.includes('Before You Email Your List') || title.includes('Warming Up Email List') ? (
//           <div
//             role="img"
//             aria-label="Email list warming infographic showing the process of preparing and gradually warming an email list before sending campaigns to a larger audience"
//             title="Warming up an email list before sending"
//           >
//             <BeforeEmailListInfographic />
//           </div>
//         ) : slug === 'bulk-mail-best-practices' || title.includes('Bulk Mail Best Practices') ? (
//           <div
//             role="img"
//             aria-label="Bulk email best practices infographic covering segregated IPs and domains, sending frequency, honoring unsubscribes, SMTP response codes, reputation scoring, removing inactive subscribers, and monitoring complaints"
//             title="Bulk mail best practices"
//           >
//             <BulkMailBestPracticesInfographic />
//           </div>
//         ) : slug === 'gmail-tabs-flowchart' || title.includes('Gmail Tabs Flowchart') || title.includes('Impact of Gmail Tabs') ? (
//           <div
//             role="img"
//             aria-label="Gmail tabs flowchart showing how Gmail categorizes email messages into tabs and how those categories can affect email visibility and engagement"
//             title="Gmail tabs flowchart"
//           >
//             <GmailTabsFlowchartInfographic />
//           </div>
//         ) : slug === 'microsoft-365-vs-google-workspace' || title.includes('Microsoft 365 vs Google Workspace') ? (
//           <div
//             role="img"
//             aria-label="Microsoft 365 and Google Workspace comparison infographic covering productivity goals, security and compliance, collaboration style, existing ecosystem, budget, desktop and cloud applications, real-time collaboration, and platform integration"
//             title="Microsoft 365 vs Google Workspace comparison"
//           >
//             <Microsoft365VsGoogleWorkspaceInfographic />
//           </div>
//         ) : slug === 'ssl-certificate' || title.includes('SSL Certificate') ? (
//           <div
//             role="img"
//             aria-label="SSL certificate troubleshooting infographic showing common certificate problems such as self-signed certificates, missing intermediates, expired certificates, hostname mismatches, and untrusted root certificates, along with diagnostic and remediation steps"
//             title="SSL certificate errors and solutions"
//           >
//             <SSLCertificateInfographic />
//           </div>
//         ) : (
//           <ImageWithFallback
//             src={featuredImage}
//             alt={`Featured image for ${title}`}
//             className="w-full h-auto object-contain"
//           />
//         )
//         }
//       </div>

//       {/* Table of Contents */}
//       {tableOfContents && tableOfContents.length > 0 && (
//         <TableOfContents items={tableOfContents} />
//       )}

//       {/* Article Content */}
//       <div 
//         className="prose prose-lg max-w-none mb-12
//           prose-headings:text-gray-900 prose-headings:font-bold prose-headings:tracking-tight
//           prose-h2:text-2xl prose-h2:sm:text-3xl prose-h2:mt-10 prose-h2:mb-5
//           prose-h3:text-xl prose-h3:sm:text-2xl prose-h3:mt-8 prose-h3:mb-4
//           prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-5
//           prose-a:text-[#0060b4] prose-a:no-underline hover:prose-a:underline prose-a:font-medium
//           prose-strong:text-gray-900 prose-strong:font-semibold
//           prose-ul:my-6 prose-ul:space-y-2 prose-li:text-gray-700
//           prose-ol:my-6 prose-ol:space-y-2
//           prose-blockquote:border-l-4 prose-blockquote:border-[#0060b4]
//           prose-blockquote:bg-gray-50 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:my-8
//           prose-blockquote:not-italic prose-blockquote:text-gray-700
//           prose-code:text-[#0060b4] prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
//           prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:my-6
//           prose-img:rounded-lg prose-img:my-8"
//         style={{ lineHeight: '1.7' }}
//       >
//         {content}
//       </div>

//       {/* Article Footer */}
//       <div className="border-t border-gray-200 pt-8 mb-12">
//         {/* Categories */}
//         <div className="mb-4">
//           <span className="text-sm font-semibold text-gray-900">Categories: </span>
//           {allCategories.map((cat, index) => (
//             <span key={cat}>
//               <a href="#" className="text-sm text-[#0060b4] hover:underline">
//                 {cat}
//               </a>
//               {index < allCategories.length - 1 && <span className="text-gray-500">, </span>}
//             </span>
//           ))}
//         </div>

//         {/* Tags */}
//         <div className="flex flex-wrap gap-2">
//           {tags.map((tag) => (
//             <a
//               key={tag}
//               href="#"
//               className="text-sm text-[#0060b4] hover:underline"
//             >
//               #{tag}
//             </a>
//           ))}
//         </div>
//       </div>

//       {/* Author Bio Card */}
//       <div className="bg-gray-50 rounded-lg p-6 mb-12 border border-gray-200">
//         <div className="flex items-start gap-4">
//           {/* Avatar */}
//           <div className="flex-shrink-0">
//             {authorAvatar ? (
//               <ImageWithFallback
//                 src={authorAvatar}
//                 alt={author}
//                 className="w-16 h-16 rounded-full object-cover"
//               />
//             ) : (
//               <div className="w-16 h-16 bg-[#0060b4] rounded-full flex items-center justify-center">
//                 <User className="w-8 h-8 text-white" />
//               </div>
//             )}
//           </div>

//           {/* Author Info */}
//           <div className="flex-1 min-w-0">
//             {authorLink ? (
//               <a href={authorLink} className="text-lg font-semibold text-gray-900 hover:text-[#0060b4] transition-colors">
//                 {author}
//               </a>
//             ) : (
//               <h4 className="text-lg font-semibold text-gray-900">
//                 {author}
//               </h4>
//             )}
//             <p className="text-sm text-gray-600 mt-2 leading-relaxed">
//               {defaultAuthorBio}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Comment Form */}
//       <div className="mb-12">
//         <CommentForm articleSlug={slug} articleTitle={title} />
//       </div>

//       {/* Comment List */}
//       <div className="mb-12">
//         <CommentList articleSlug={slug} />
//       </div>

//       {/* Post Navigation */}
//       {(prevPost || nextPost) && (
//         <div className="border-t border-gray-200 pt-8">
//           <div className="grid sm:grid-cols-2 gap-6">
//             {/* Previous Post */}
//             {prevPost && (
//               <button
//                 onClick={prevPost.onClick}
//                 className="group text-left bg-gray-50 hover:bg-gray-100 rounded-lg p-6 border border-gray-200 transition-all"
//               >
//                 <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
//                   <ChevronLeft className="w-4 h-4" />
//                   <span className="font-medium">Previous Post</span>
//                 </div>
//                 <h4 className="text-base font-semibold text-gray-900 group-hover:text-[#0060b4] transition-colors line-clamp-2">
//                   {prevPost.title}
//                 </h4>
//               </button>
//             )}

//             {/* Next Post */}
//             {nextPost && (
//               <button
//                 onClick={nextPost.onClick}
//                 className={`group text-right bg-gray-50 hover:bg-gray-100 rounded-lg p-6 border border-gray-200 transition-all ${!prevPost ? 'sm:col-start-2' : ''}`}
//               >
//                 <div className="flex items-center justify-end gap-2 text-sm text-gray-600 mb-2">
//                   <span className="font-medium">Next Post</span>
//                   <ChevronRight className="w-4 h-4" />
//                 </div>
//                 <h4 className="text-base font-semibold text-gray-900 group-hover:text-[#0060b4] transition-colors line-clamp-2">
//                   {nextPost.title}
//                 </h4>
//               </button>
//             )}
//           </div>
//         </div>
//       )}
//     </article>
//   );
// }