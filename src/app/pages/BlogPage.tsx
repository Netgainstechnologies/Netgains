import { useState } from 'react';
import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { BlogListPage } from '../components/blog/BlogListPage';
import { AvoidSpamFilters } from '../components/blog/articles/AvoidSpamFilters';
import { BuildEmailList } from '../components/blog/articles/BuildEmailList';
import { EmailDeliverabilityBestPractices } from '../components/blog/articles/EmailDeliverabilityBestPractices';
import { ExtendOutlookStorage } from '../components/blog/articles/ExtendOutlookStorage';
import { FindOldestGmailEmails } from '../components/blog/articles/FindOldestGmailEmails';
import { DoubleOptIn } from '../components/blog/articles/DoubleOptIn';
import { FreeESPArticle } from '../components/blog/articles/FreeESP';
import { AvoidGmailSpam } from '../components/blog/articles/AvoidGmailSpam';
import { EmailAccountsExpire } from '../components/blog/articles/EmailAccountsExpire';
import { GmailSpamReasons } from '../components/blog/articles/GmailSpamReasons';
import { WarmingEmailList } from '../components/blog/articles/WarmingEmailList';
import { BigDataStrategies } from '../components/blog/articles/BigDataStrategies';
import { ShunPurchasingList } from '../components/blog/articles/ShunPurchasingList';
import { GmailTabsImpact } from '../components/blog/articles/GmailTabsImpact';
import { BulkMailBestPractices } from '../components/blog/articles/BulkMailBestPractices';
import { UnsubscribeMistakes } from '../components/blog/articles/UnsubscribeMistakes';
import { WhySpamFolder } from '../components/blog/articles/WhySpamFolder';
import { DeliverabilityBestPractices2013 } from '../components/blog/articles/DeliverabilityBestPractices2013';
import { EmailInfrastructureGuide } from '../components/blog/articles/EmailInfrastructureGuide';
import { EmailInfrastructureNotJustServer } from '../components/blog/articles/EmailInfrastructureNotJustServer';
import { EmailDeliveryStackComparison } from '../components/blog/articles/EmailDeliveryStackComparison';
//import { AvoidSpamFiltersEmailMarketing } from '../components/blog/articles/AvoidSpamFiltersEmailMarketing';
import { Microsoft365VsGoogleWorkspace } from '../components/blog/articles/Microsoft365VsGoogleWorkspace';
import { OfficeConnectUpgrade } from '../components/blog/articles/OfficeConnectUpgrade';
import { TroveM365EmailArchiving } from '../components/blog/articles/TroveM365EmailArchiving';
import { M3CQuantumTransactionalEmail } from '../components/blog/articles/M3CQuantumTransactionalEmail';

interface BlogPageProps {
  onNavigate?: (page: string) => void;
  initialArticle?: string;
  onSaveScrollPosition?: (position: number) => void;
}

// Article order for navigation
const articleOrder = [
  'm3c-quantum-transactional-email',
  'trove-m365-email-archiving',
  'upgrade-to-officeconnect',
  'choosing-email-delivery-stack',
  'email-infrastructure-guide',
  'why-email-infrastructure-is-not-just-another-server',
  'double-opt-in',
  'free-esp',
  'avoid-gmail-spam',
  'email-accounts-expire',
  'gmail-spam-reasons',
  'warming-email-list',
  'big-data-strategies',
  'shun-purchasing-list',
  'gmail-tabs-impact',
  'bulk-mail-best-practices',
  'unsubscribe-mistakes',
  'why-spam-folder',
  'deliverability-best-practices',
  'extend-outlook-storage-microsoft-365',
  'find-oldest-gmail-emails',
  'email-deliverability-best-practices',
  'avoid-spam-filters',
  'build-email-list',
  //'avoid-spam-filters-email-marketing',
  'microsoft-365-vs-google-workspace',
];

// Blog titles mapping for navigation tooltips
const blogTitles: Record<string, string> = {
  'choosing-email-delivery-stack': 'Email Delivery Stack: NetGains vs In-House vs Global ESPs',
  'email-infrastructure-guide': 'Building Enterprise Email Infrastructure: A Complete Guide',
  'why-email-infrastructure-is-not-just-another-server': 'Why Email Infrastructure Is Not \"Just Another Server\"',
  'double-opt-in': 'Improving Your Sender Reputation to Boost Email Deliverability with Single/Double Opt-in',
  'free-esp': 'Why can\'t I use a FREE ESP (gmail, yahoo, hotmail etc.) as Sender in my Campaigns?',
  'avoid-gmail-spam': 'How to avoid Gmail marking your emails spam due to suspicious URLs',
  'email-accounts-expire': 'Why and When Do Email Accounts Expire?',
  'gmail-spam-reasons': 'Why email landing in gmail SPAM?',
  'warming-email-list': 'Before You Email Your List — Read First',
  'big-data-strategies': 'Big Data Strategies for Email Marketing',
  'shun-purchasing-list': 'Shun Purchasing email list',
  'gmail-tabs-impact': 'Impact of Gmail Tabs on your Email Marketing',
  'bulk-mail-best-practices': 'Best practices for bulk mail senders and postmasters when sending to Yahoo/Gmail',
  'unsubscribe-mistakes': 'Email marketing mistakes that lead to unsubscribes',
  'why-spam-folder': 'Why is my email going to the spam folder?',
  'deliverability-best-practices-2013': 'Effective Email Deliverability Best Practices',
  'extend-outlook-storage-microsoft-365': 'How to Extend Outlook Storage in Microsoft 365',
  'find-oldest-gmail-emails': 'How to Find Oldest Emails in Gmail',
  'email-deliverability-best-practices': 'Email Deliverability Best Practices: The Complete Guide',
  'avoid-spam-filters': 'How to Avoid Spam Filters: Essential Tactics for Email Marketers',
  'build-email-list': 'How to Build a High-Quality Email List: 15 Proven Strategies',
  //'avoid-spam-filters-email-marketing': 'Avoid Spam Filters in Email Marketing: Key Strategies',
  'microsoft-365-vs-google-workspace': 'Microsoft 365 vs Google Workspace: A Comprehensive Comparison',
  'upgrade-to-officeconnect': 'Outgrown Your Mail Server? Why OfficeConnect Is the Upgrade Your Team Needs',
  'trove-m365-email-archiving': 'Microsoft 365 Email Archiving: Why Modern Businesses Need More Than Storage',
  'm3c-quantum-transactional-email': 'Transactional Email: Reliable Delivery for Modern Businesses'
};

// Blog excerpts mapping for navigation previews
const blogExcerpts: Record<string, string> = {
  'choosing-email-delivery-stack': 'A comprehensive comparison of email delivery infrastructure options for business-critical messaging. Understand the trade-offs between control, compliance, and operational risk.',
  'email-infrastructure-guide': 'How modern businesses are scaling reliable, secure email delivery systems. Comprehensive guide covering authentication, costs, and best practices.',
  'why-email-infrastructure-is-not-just-another-server': 'Reliable email delivery at scale requires 24×7 operations, reputation management, and regulatory compliance.',
  'double-opt-in': 'Learn how double opt-in can improve engagement, deliverability, and sender reputation for your email campaigns.',
  'free-esp': 'Understanding the limitations of free email services and why business email addresses are essential for successful campaigns.',
  'avoid-gmail-spam': 'Learn how to prevent Gmail from classifying your emails as spam by understanding URL best practices.',
  'email-accounts-expire': 'Understanding why email addresses become inactive and when popular webmail providers deactivate dormant accounts.',
  'gmail-spam-reasons': 'Understanding Gmail\'s 8 spam warnings and what they mean for your email marketing program, with actionable solutions.',
  'warming-email-list': 'Learn the essential 5-step process for warming up your email list to avoid unsubscribes and build lasting relationships.',
  'big-data-strategies': 'Learn how to leverage big data to create targeted, meaningful interactions and drive ROI in your email marketing.',
  'shun-purchasing-list': 'Understand why purchasing email lists is detrimental to your email marketing success and learn the right way to build subscribers.',
  'gmail-tabs-impact': 'Analyzing how Gmail\'s tabbed inbox has affected email marketing open rates and subscriber engagement based on data.',
  'bulk-mail-best-practices': 'General guidelines for postmasters who plan to send email to Yahoo/Gmail customers to ensure optimal deliverability.',
  'unsubscribe-mistakes': 'Learn the four most common email marketing mistakes that drive subscribers away and how to avoid them.',
  'why-spam-folder': 'Comprehensive guide on how to improve your email delivery and avoid the spam folder with actionable best practices.',
  'deliverability-best-practices-2013': 'Comprehensive guide to cutting-edge best practices for email deliverability, including authentication and content optimization.',
  'extend-outlook-storage-microsoft-365': 'Learn effective strategies to manage and expand your Outlook mailbox storage in Microsoft 365.',
  'find-oldest-gmail-emails': 'Discover multiple methods to quickly locate and manage your oldest emails in Gmail using search operators and filters.',
  'email-deliverability-best-practices': 'Master email deliverability with proven strategies for inbox placement, sender reputation management, and authentication protocols.',
  'avoid-spam-filters': 'Essential tactics and best practices to avoid spam filters and ensure your marketing emails reach the inbox.',
  'build-email-list': 'Discover 15 proven strategies to build a high-quality, engaged email list that drives conversions and business growth.',
  //'avoid-spam-filters-email-marketing': 'Key strategies to avoid spam filters in email marketing, ensuring your messages reach the inbox.',
  'microsoft-365-vs-google-workspace': 'A detailed comparison of Microsoft 365 and Google Workspace, highlighting their features, benefits, and use cases.',
  'upgrade-to-officeconnect': 'Discover where traditional business email hosting falls short and how OfficeConnect brings secure email, file sharing, documents, tasks, meetings, and identity management into one unified workspace.',
  'trove-m365-email-archiving': 'Discover why Microsoft 365 email archiving is about more than storage, and how Trove.M365 combines live archiving, AI-powered search, compliance, security and Microsoft 365 intelligence.',
  'm3c-quantum-transactional-email': 'Discover how reliable transactional email delivery supports OTPs, password resets, payment confirmations, application alerts and other critical customer communications.',
};

export function BlogPage({ onNavigate, initialArticle, onSaveScrollPosition }: BlogPageProps) {
  const [currentArticle, setCurrentArticle] = useState<string | null>(initialArticle || null);

  const handleArticleNavigation = (slug: string) => {
    // Save current scroll position before navigating to article
    const scrollPos = window.scrollY || window.pageYOffset;
    if (onSaveScrollPosition) {
      onSaveScrollPosition(scrollPos);
    }
    // Also save to sessionStorage as backup
    sessionStorage.setItem('blogListingScrollPosition', scrollPos.toString());
    
    setCurrentArticle(slug);
    // Update URL for SEO-friendly article links
    if (onNavigate) {
      onNavigate(`blog/${slug}`);
    }
    window.scrollTo(0, 0);
  };

  const handleBackToBlog = () => {
    setCurrentArticle(null);
    if (onNavigate) {
      onNavigate('blog');
    }
    // Don't scroll to top here - let App.tsx handle scroll restoration
  };

  const handleBackToMain = () => {
    if (onNavigate) {
      onNavigate('home');
    }
    window.scrollTo(0, 0);
  };

  // Handle navigation from Header - intercept blog navigation to go back to list
  const handleHeaderNavigation = (page: string) => {
    // If user clicks "Blog" in header while viewing an article, go back to blog list
    if (page === 'blog' && currentArticle) {
      handleBackToBlog();
    } else {
      onNavigate?.(page);
    }
  };

  // Navigation helpers
  const getCurrentIndex = () => {
    return currentArticle ? articleOrder.indexOf(currentArticle) : -1;
  };

  const getNextArticle = () => {
    const currentIndex = getCurrentIndex();
    if (currentIndex !== -1 && currentIndex < articleOrder.length - 1) {
      return articleOrder[currentIndex + 1];
    }
    return null;
  };

  const getPreviousArticle = () => {
    const currentIndex = getCurrentIndex();
    if (currentIndex > 0) {
      return articleOrder[currentIndex - 1];
    }
    return null;
  };

  const handleNext = () => {
    const nextArticle = getNextArticle();
    if (nextArticle) {
      handleArticleNavigation(nextArticle);
    }
  };

  const handlePrevious = () => {
    const previousArticle = getPreviousArticle();
    if (previousArticle) {
      handleArticleNavigation(previousArticle);
    }
  };

  const hasNext = getNextArticle() !== null;
  const hasPrevious = getPreviousArticle() !== null;

  const renderArticle = () => {
    const nextArticle = getNextArticle();
    const previousArticle = getPreviousArticle();
    
    const navigationProps = {
      onBack: handleBackToBlog,
      onNext: handleNext,
      onPrevious: handlePrevious,
      hasNext,
      hasPrevious,
      nextTitle: nextArticle ? blogTitles[nextArticle] : undefined,
      previousTitle: previousArticle ? blogTitles[previousArticle] : undefined,
      nextExcerpt: nextArticle ? blogExcerpts[nextArticle] : undefined,
      previousExcerpt: previousArticle ? blogExcerpts[previousArticle] : undefined,
      onArticleSelect: handleArticleNavigation,
      slug: currentArticle || undefined, // Pass current slug for SEO
      onNavigate
    };

    switch (currentArticle) {
      case 'choosing-email-delivery-stack':
        return <EmailDeliveryStackComparison {...navigationProps} />;
      case 'email-infrastructure-guide':
        return <EmailInfrastructureGuide {...navigationProps} />;
      case 'why-email-infrastructure-is-not-just-another-server':
        return <EmailInfrastructureNotJustServer {...navigationProps} />;
      case 'double-opt-in':
        return <DoubleOptIn {...navigationProps} />;
      case 'free-esp':
        return <FreeESPArticle {...navigationProps} />;
      case 'avoid-gmail-spam':
        return <AvoidGmailSpam {...navigationProps} />;
      case 'email-accounts-expire':
        return <EmailAccountsExpire {...navigationProps} />;
      case 'gmail-spam-reasons':
        return <GmailSpamReasons {...navigationProps} />;
      case 'warming-email-list':
        return <WarmingEmailList {...navigationProps} />;
      case 'big-data-strategies':
        return <BigDataStrategies {...navigationProps} />;
      case 'shun-purchasing-list':
        return <ShunPurchasingList {...navigationProps} />;
      case 'gmail-tabs-impact':
        return <GmailTabsImpact {...navigationProps} />;
      case 'bulk-mail-best-practices':
        return <BulkMailBestPractices {...navigationProps} />;
      case 'unsubscribe-mistakes':
        return <UnsubscribeMistakes {...navigationProps} />;
      case 'why-spam-folder':
        return <WhySpamFolder {...navigationProps} />;
      case 'deliverability-best-practices-2013':
        return <DeliverabilityBestPractices2013 {...navigationProps} />;
      case 'extend-outlook-storage-microsoft-365':
        return <ExtendOutlookStorage {...navigationProps} />;
      case 'find-oldest-gmail-emails':
        return <FindOldestGmailEmails {...navigationProps} />;
      case 'email-deliverability-best-practices':
        return <EmailDeliverabilityBestPractices {...navigationProps} />;
      case 'avoid-spam-filters':
        return <AvoidSpamFilters {...navigationProps} />;
      case 'build-email-list':
        return <BuildEmailList {...navigationProps} />;
      // case 'avoid-spam-filters-email-marketing':
      //   return <AvoidSpamFiltersEmailMarketing {...navigationProps} />;
      case 'microsoft-365-vs-google-workspace':
        return <Microsoft365VsGoogleWorkspace {...navigationProps} />;
      case 'm3c-quantum-transactional-email':
        return <M3CQuantumTransactionalEmail {...navigationProps} />;
      case 'trove-m365-email-archiving':
        return <TroveM365EmailArchiving {...navigationProps} />;
      case 'upgrade-to-officeconnect':
        return <OfficeConnectUpgrade {...navigationProps} />;
      default:
        return <BlogListPage onArticleSelect={handleArticleNavigation} onBack={handleBackToMain} onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Head for blog listing page only */}
      {!currentArticle && (
        <SEOHead 
          title="Email Marketing & Infrastructure Blog - Expert Insights | NetGains"
          description="Expert insights on email deliverability, email marketing best practices, email infrastructure, spam prevention, and enterprise email solutions. Learn how to build, maintain, and optimize email systems for maximum inbox placement and engagement."
          keywords="email marketing blog, email deliverability best practices, email infrastructure, spam prevention, email authentication, sender reputation, inbox placement, email marketing tips, SMTP relay, email security, email compliance, email list building, email campaign optimization"
          canonicalUrl="https://www.netgainstechnologies.com/blog/"
          ogType="website"
          ogImage="https://www.netgainstechnologies.com/og-blog.png"
          robots="index, follow"
        />
      )}
      
      {/* Global Header */}
      <Header 
        activeService={null}
        onNavigate={handleHeaderNavigation}
      />

      {/* Breadcrumb Navigation */}
      {currentArticle && (
        <Breadcrumb 
          items={[
            { label: "Resources", href: "/resource/documentation/" },
            { label: "Blog", href: "/blog/", onClick: () => handleBackToBlog() },
            { label: blogTitles[currentArticle] || "Article" }
          ]}
          onNavigate={onNavigate}
        />
      )}
      {!currentArticle && (
        <Breadcrumb 
          items={[
            { label: "Resources" },
            { label: "Blog" }
          ]}
          onNavigate={onNavigate}
        />
      )}

      {/* Blog Content */}
      {renderArticle()}

      {/* Global Footer */}
      <Footer onNavigate={handleHeaderNavigation} />
    </div>
  );
}
