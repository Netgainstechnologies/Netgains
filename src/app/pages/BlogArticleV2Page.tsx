import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { useEffect } from 'react';
import { ArticleContent } from '../components/blog-v2/ArticleContent';
import { BlogSidebar } from '../components/blog-v2/BlogSidebar';
import { getBlogRoute } from '../utils/blogRoutes';
import bulkMailBestPracticesImage from '@/assets/199d99186ffd7006eb6273be35336bd2aa919c58.png';
import emailDeliveryStackImage from '@/assets/6ea5f1dac32371a58d621d82317f469d82e608d7.png';
import NetGainsFaveicon from '@/assets/9d987fc27ed463c64428b6248cf51d1d8093bba6.png';

// Import all existing blog articles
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

// Import NEW blog articles for LandingInsights
//import { AvoidSpamFiltersEmailMarketing } from '../components/blog/articles/AvoidSpamFiltersEmailMarketing';
import { Microsoft365VsGoogleWorkspace } from '../components/blog/articles/Microsoft365VsGoogleWorkspace';
import { SSLCertificateErrors } from '../components/blog/articles/SSLCertificateErrors';
import { EmailInfrastructureBestPractices } from '../components/blog/articles/EmailInfrastructureBestPractices';
import { OfficeConnectUpgrade } from '../components/blog/articles/OfficeConnectUpgrade';
import { TroveM365EmailArchiving } from '../components/blog/articles/TroveM365EmailArchiving';
import { M3CQuantumTransactionalEmail } from '../components/blog/articles/M3CQuantumTransactionalEmail';
import { AccessArchivedEmailOutage } from '../components/blog/articles/AccessArchivedEmailOutage';
import { HowToOpenEmlFile } from '../components/blog/articles/HowToOpenEmlFile';
import { Microsoft365OutageEmailContinuity } from '../components/blog/articles/Microsoft365OutageEmailContinuity';
import emailinfratopimage from '@/assets/EmailInfraBestPractices_article_top_image.png';

interface BlogArticleV2PageProps {
  onNavigate?: (page: string) => void;
  slug?: string | null;
}

// Blog metadata for all articles
const blogMetadata: Record<string, {
  title: string;
  date: string;
  author: string;
  readingTime: string;
  featuredImage: string;
  category: string;
  categories: string[];
  tags: string[];
  authorBio: string;
  authorAvatar: string;
  tableOfContents?: string[];
  component: any;
}> = {
  'microsoft-365-outage-email-continuity': {
    title: 'When Microsoft 365 stops, businesses come to a standstill. Trove.M365 keeps business running.',
    date: 'December 7, 2026',
    author: 'NetGains Technologies',
    readingTime: 'Guide',
    featuredImage: '',
    category: 'Microsoft 365',
    categories: ['Microsoft 365', 'Email Continuity', 'Trove.M365'],
    tags: ['Microsoft 365', 'email continuity', 'Live Archive', 'Trove.M365'],
    authorBio: 'NetGains Technologies Pvt. Ltd.',
    authorAvatar: NetGainsFaveicon,
    component: Microsoft365OutageEmailContinuity
  },
  'access-archived-email-microsoft-365-outage': {
    title: 'How to Access Archived Email During a Microsoft 365 Outage',
    date: 'November 28, 2026',
    author: 'NetGains Team',
    readingTime: '8 mins read',
    featuredImage: '',
    category: 'Microsoft 365',
    categories: ['Microsoft 365', 'Email Archiving', 'Email Continuity', 'Trove.M365'],
    tags: ['Microsoft 365', 'Exchange Online', 'email archiving', 'email continuity', 'Trove.M365'],
    authorBio: 'The NetGains Team helps organizations keep business email accessible, governed and useful.',
    authorAvatar: NetGainsFaveicon,
    component: AccessArchivedEmailOutage
  },
  'how-to-open-eml-file': {
    title: 'How to Open an EML File With or Without Outlook',
    date: 'November 28, 2026',
    author: 'NetGains Team',
    readingTime: '4 mins read',
    featuredImage: '',
    category: 'Microsoft 365',
    categories: ['Microsoft 365', 'Email Archiving', 'Trove.M365'],
    tags: ['EML files', 'Outlook', 'Thunderbird', 'email archiving', 'Trove.M365'],
    authorBio: 'The NetGains Team helps organizations keep business email accessible, governed and useful.',
    authorAvatar: NetGainsFaveicon,
    component: HowToOpenEmlFile
  },
  'email-infrastructure-guide': {
    title: 'Building Enterprise Email Infrastructure: A Complete Guide',
    date: 'December 28, 2024',
    author: 'NetGains Team',
    readingTime: '15 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1578531463682-cc6e1917acbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMHNlcnZlciUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc2NzE3OTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Email Infrastructure',
    categories: ['Email Infrastructure', 'Enterprise', 'Best Practices'],
    tags: ['email-infrastructure', 'enterprise', 'smtp', 'deliverability', 'authentication'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: EmailInfrastructureGuide
  },
  'why-email-infrastructure-is-not-just-another-server': {
    title: 'Why Email Infrastructure Is Not "Just Another Server"',
    date: 'December 27, 2024',
    author: 'NetGains Team',
    readingTime: '10 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzY3MTQwMzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Email Infrastructure',
    categories: ['Email Infrastructure', 'Operations'],
    tags: ['email-infrastructure', 'operations', 'reliability', 'reputation'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: EmailInfrastructureNotJustServer
  },
  'choosing-email-delivery-stack': {
    title: 'Choosing the Right Email Delivery Stack: NetGains vs In-House vs Global ESPs',
    date: 'January 16, 2026',
    author: 'NetGains Team',
    readingTime: '12 mins read',
    featuredImage: emailDeliveryStackImage,
    category: 'Email Infrastructure',
    categories: ['Email Infrastructure', 'Comparison', 'Enterprise'],
    tags: ['email-delivery', 'netgains', 'in-house', 'global-esp', 'comparison', 'infrastructure'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: EmailDeliveryStackComparison
  },
  'double-opt-in': {
    title: 'Improving Your Sender Reputation to Boost Email Deliverability with Single/Double Opt-in',
    date: 'December 20, 2024',
    author: 'NetGains Team',
    readingTime: '8 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMGxpc3R8ZW58MXx8fHwxNzY3MTcwMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Best Practices',
    categories: ['Best Practices', 'Deliverability', 'List Management'],
    tags: ['double-opt-in', 'sender-reputation', 'deliverability', 'list-quality'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: DoubleOptIn
  },
  'free-esp': {
    title: 'Why can\'t I use a FREE ESP (gmail, yahoo, hotmail etc.) as Sender in my Campaigns?',
    date: 'December 18, 2024',
    author: 'NetGains Team',
    readingTime: '6 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMG1hcmtldGluZ3xlbnwxfHx8fDE3NjcxNzAyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Email Marketing',
    categories: ['Email Marketing', 'Best Practices', 'ESP'],
    tags: ['free-esp', 'gmail', 'yahoo', 'campaigns', 'deliverability'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: FreeESPArticle
  },
  'avoid-gmail-spam': {
    title: 'How to avoid Gmail marking your emails spam due to suspicious URLs',
    date: 'December 16, 2024',
    author: 'NetGains Team',
    readingTime: '7 mins read',
    featuredImage: 'figma:asset/02cc0cf6688b50c4bd26c60b69b1dc84f8f9e08e.png',
    category: 'Deliverability',
    categories: ['Deliverability', 'Gmail', 'Best Practices'],
    tags: ['gmail', 'spam', 'urls', 'deliverability', 'reputation'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: AvoidGmailSpam
  },
  'email-accounts-expire': {
    title: 'Why and When Do Email Accounts Expire?',
    date: 'December 15, 2024',
    author: 'NetGains Team',
    readingTime: '5 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHBpcmVkJTIwZW1haWx8ZW58MXx8fHwxNzY3MTcwMjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Email Management',
    categories: ['Email Management', 'Best Practices'],
    tags: ['email-expiration', 'account-management', 'webmail'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: EmailAccountsExpire
  },
  'gmail-spam-reasons': {
    title: 'Why email landing in gmail SPAM?',
    date: 'December 14, 2024',
    author: 'NetGains Team',
    readingTime: '9 mins read',
    featuredImage: 'figma:asset/27151573ccae571a53b7ee4cc8a0c9d0f0dc8d39.png',
    category: 'Troubleshooting',
    categories: ['Troubleshooting', 'Gmail', 'Spam'],
    tags: ['gmail', 'spam-folder', 'deliverability', 'troubleshooting'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: GmailSpamReasons
  },
  'warming-email-list': {
    title: 'Before You Email Your List — Read First',
    date: 'December 13, 2024',
    author: 'NetGains Team',
    readingTime: '8 mins read',
    featuredImage: 'figma:asset/bd1711b31cee55f8ae3cb6842c513c52e86773d4.png',
    category: 'Best Practices',
    categories: ['Best Practices', 'Email Marketing', 'List Management'],
    tags: ['email-warming', 'list-management', 'best-practices', 'engagement'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: WarmingEmailList
  },
  'big-data-strategies': {
    title: 'Big Data Strategies for Email Marketing',
    date: 'December 12, 2024',
    author: 'NetGains Team',
    readingTime: '10 mins read',
    featuredImage: 'figma:asset/e5461ff2e3df33c52ccdde8edb2125d563b50e09.png',
    category: 'Strategy',
    categories: ['Strategy', 'Email Marketing', 'Data'],
    tags: ['big-data', 'email-marketing', 'analytics', 'strategy'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: BigDataStrategies
  },
  'shun-purchasing-list': {
    title: 'Shun Purchasing email list',
    date: 'December 11, 2024',
    author: 'NetGains Team',
    readingTime: '6 mins read',
    featuredImage: 'figma:asset/12b7bad9850cc713b1f6c13e7e3e9cf62bbe165e.png',
    category: 'Best Practices',
    categories: ['Best Practices', 'List Building', 'Compliance'],
    tags: ['purchased-lists', 'list-building', 'compliance', 'deliverability'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: ShunPurchasingList
  },
  'gmail-tabs-impact': {
    title: 'Impact of Gmail Tabs on your Email Marketing',
    date: 'December 10, 2024',
    author: 'NetGains Team',
    readingTime: '7 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbWFpbCUyMHRhYnN8ZW58MXx8fHwxNzY3MTcwMjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Gmail',
    categories: ['Gmail', 'Email Marketing', 'Deliverability'],
    tags: ['gmail-tabs', 'email-marketing', 'inbox-placement', 'engagement'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: GmailTabsImpact
  },
  'bulk-mail-best-practices': {
    title: 'Best practices for bulk mail senders and postmasters when sending to Yahoo/Gmail',
    date: 'December 9, 2024',
    author: 'NetGains Team',
    readingTime: '11 mins read',
    featuredImage: bulkMailBestPracticesImage,
    category: 'Best Practices',
    categories: ['Best Practices', 'Bulk Email', 'Deliverability'],
    tags: ['bulk-email', 'yahoo', 'gmail', 'postmaster', 'deliverability'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: BulkMailBestPractices
  },
  'unsubscribe-mistakes': {
    title: 'Email marketing mistakes that lead to unsubscribes',
    date: 'December 8, 2024',
    author: 'NetGains Team',
    readingTime: '8 mins read',
    featuredImage: 'figma:asset/17c88688c0922c3782949d9a387ec06b20716c32.png',
    category: 'Email Marketing',
    categories: ['Email Marketing', 'Best Practices', 'Retention'],
    tags: ['unsubscribes', 'email-marketing', 'retention', 'mistakes'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: UnsubscribeMistakes
  },
  'why-spam-folder': {
    title: 'Why is my email going to the spam folder?',
    date: 'December 7, 2024',
    author: 'NetGains Team',
    readingTime: '9 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFtJTIwZm9sZGVyfGVufDF8fHx8MTc2NzE3MDIwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Troubleshooting',
    categories: ['Troubleshooting', 'Deliverability', 'Spam'],
    tags: ['spam-folder', 'deliverability', 'troubleshooting', 'inbox-placement'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: WhySpamFolder
  },
  'deliverability-best-practices': {
    title: 'Effective Email Deliverability Best Practices',
    date: 'December 6, 2024',
    author: 'NetGains Team',
    readingTime: '12 mins read',
    featuredImage: 'figma:asset/cd069627eaf46bf1b567b2a30fedf5369ee89921.png',
    category: 'Email Marketing',
    categories: ['Email Marketing', 'Best Practices', 'Deliverability'],
    tags: ['deliverability', 'authentication', 'content-optimization', 'list-management'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: DeliverabilityBestPractices2013
  },
  'extend-outlook-storage-microsoft-365': {
    title: 'How to Extend Outlook Storage in Microsoft 365',
    date: 'December 14, 2024',
    author: 'NetGains Team',
    readingTime: '7 mins read',
    featuredImage: 'figma:asset/5a7c601ef0ada767c3ad68634a5d53957a625b9a.png',
    category: 'Microsoft 365',
    categories: ['Microsoft 365', 'Storage', 'Productivity'],
    tags: ['outlook', 'microsoft-365', 'storage', 'archiving'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: ExtendOutlookStorage
  },
  'find-oldest-gmail-emails': {
    title: 'How to Find Oldest Emails in Gmail',
    date: 'December 7, 2025',
    author: 'NetGains Team',
    readingTime: '6 mins read',
    featuredImage: 'figma:asset/8b142fd4cfc739abc5c21320dad3d8a4c410808b.png',
    category: 'Google Workspace',
    categories: ['Google Workspace', 'Gmail', 'Productivity'],
    tags: ['gmail', 'email-management', 'search', 'organization'],
    authorBio: 'The NetGains Team specializes in email infrastructure and workplace productivity solutions.',
    authorAvatar: NetGainsFaveicon,
    component: FindOldestGmailEmails
  },
  'email-deliverability-best-practices': {
    title: 'Email Deliverability Best Practices: The Complete Guide',
    date: 'December 11, 2024',
    author: 'NetGains Team',
    readingTime: '13 mins read',
    featuredImage: 'figma:asset/68c9bd248924ab684056b3130c892baf3d76988c.png',
    category: 'Deliverability',
    categories: ['Deliverability', 'Best Practices', 'Technical'],
    tags: ['deliverability', 'best-practices', 'authentication', 'reputation'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: EmailDeliverabilityBestPractices
  },
  'avoid-spam-filters': {
    title: 'How to Avoid Spam Filters: Essential Tactics for Email Marketers',
    date: 'December 10, 2024',
    author: 'NetGains Team',
    readingTime: '10 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZW1haWx8ZW58MXx8fHwxNzY3MTcwMjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Email Marketing',
    categories: ['Email Marketing', 'Deliverability', 'Best Practices'],
    tags: ['spam-filters', 'deliverability', 'content-optimization', 'email-marketing'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: AvoidSpamFilters
  },
  'build-email-list': {
    title: 'How to Build a High-Quality Email List: 15 Proven Strategies',
    date: 'December 9, 2024',
    author: 'NetGains Team',
    readingTime: '14 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMGxpc3QlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjcxNzAyMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'List Building',
    categories: ['List Building', 'Email Marketing', 'Growth'],
    tags: ['list-building', 'lead-generation', 'opt-in', 'growth-strategies'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: BuildEmailList
  },
  // NEW ARTICLES FOR LANDING INSIGHTS
  // 'avoid-spam-filters-email-marketing': {
  //   title: 'How to Avoid Spam Filters in Email Marketing',
  //   date: 'January 9, 2026',
  //   author: 'NetGains Team',
  //   readingTime: '10 mins read',
  //   featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  //   category: 'Email Marketing',
  //   categories: ['Email Marketing', 'Deliverability', 'Best Practices'],
  //   tags: ['spam-filters', 'deliverability', 'authentication', 'email-marketing'],
  //   authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
  //   authorAvatar: NetGainsFaveicon,
  //   component: AvoidSpamFiltersEmailMarketing
  // },
  'microsoft-365-vs-google-workspace': {
    title: 'Microsoft 365 vs Google Workspace: Complete Comparison',
    date: 'January 8, 2026',
    author: 'NetGains Team',
    readingTime: '12 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
    category: 'Productivity',
    categories: ['Productivity', 'Comparison', 'Enterprise'],
    tags: ['microsoft-365', 'google-workspace', 'productivity', 'comparison'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: Microsoft365VsGoogleWorkspace
  },
  'ssl-certificate-errors-dotnet': {
    title: 'How to Fix SSL Certificate Problem Errors in .NET Applications',
    date: 'December 23, 2025',
    author: 'NetGains Team',
    readingTime: '6 mins read',
    featuredImage: 'https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzc2wlMjBjZXJ0aWZpY2F0ZSUyMHNlY3VyaXR5fGVufDF8fHx8MTc3MjAxNjI5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'SSL/TLS',
    categories: ['SSL/TLS', '.NET', 'Security'],
    tags: ['.NET', 'C#', 'SSL', 'TLS', 'Security', 'HttpClient', 'Certificates'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: SSLCertificateErrors
  },
  'email-infrastructure-best-practices': {
    title: 'Email Infrastructure Best Practices for Growing Teams',
    date: 'August 10, 2026',
    author: 'NetGains Team',
    readingTime: '10 mins read',
    featuredImage: emailinfratopimage,
    category: 'Email Infrastructure',
    categories: ['Email Infrastructure', 'Best Practices'],
    tags: ['email-infrastructure', 'best-practices', 'growing-teams', 'smtp', 'deliverability'],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: EmailInfrastructureBestPractices
  },
  'upgrade-to-officeconnect': {
    title: 'Outgrown Your Mail Server? Why OfficeConnect Is the Upgrade Your Team Needs',
    date: 'September 2, 2026',
    author: 'NetGains Team',
    readingTime: '8 mins read',
    featuredImage: '',
    category: 'Email Infrastructure',
    categories: ['Email Infrastructure', 'Business Email', 'OfficeConnect'],
    tags: [
      'officeconnect',
      'business-email',
      'email-hosting',
      'email-infrastructure',
      'business-productivity'
    ],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email and workplace solutions.',
    authorAvatar: NetGainsFaveicon,
    component: OfficeConnectUpgrade
  },
  'trove-m365-email-archiving': {
    title: 'Microsoft 365 Email Archiving: Why Modern Businesses Need More Than Storage',
    date: 'September 2, 2026',
    author: 'NetGains Team',
    readingTime: '10 mins read',
    featuredImage: '',
    category: 'Microsoft 365',
    categories: ['Microsoft 365', 'Email Archiving', 'Compliance', 'AI'],
    tags: [
      'microsoft-365-email-archiving',
      'trove-m365',
      'email-archiving',
      'office-365-email-archiving',
      'email-retention',
      'ediscovery',
      'email-compliance',
      'ai-email-archiving'
    ],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: TroveM365EmailArchiving
  },
  'm3c-quantum-transactional-email': {
    title: 'Transactional Email: Reliable Delivery for Modern Businesses',
    date: 'September 2, 2026',
    author: 'NetGains Team',
    readingTime: '10 min',
    featuredImage: '',
    category: 'Email Infrastructure',
    categories: [
      'Email Infrastructure',
      'Transactional Email',
      'Email Delivery',
      'M3C.quantum'
    ],
    tags: [
      'transactional-email',
      'transactional-email-service',
      'transactional-email-api',
      'smtp-relay',
      'email-deliverability',
      'm3c-quantum',
      'email-delivery-service',
      'transactional-email-provider'
    ],
    authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
    authorAvatar: NetGainsFaveicon,
    component: M3CQuantumTransactionalEmail
  }
};

// Article order for navigation
const articleOrder = [
  'microsoft-365-outage-email-continuity',
  'access-archived-email-microsoft-365-outage',
  'how-to-open-eml-file',
  'm3c-quantum-transactional-email',
  'trove-m365-email-archiving',
  'upgrade-to-officeconnect',
  'email-infrastructure-guide',
  'why-email-infrastructure-is-not-just-another-server',
  'choosing-email-delivery-stack',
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
  'email-infrastructure-best-practices'
];

const contextualLinks: Record<string, Array<{ text: string; href: string }>> = {
  'access-archived-email-microsoft-365-outage': [
    { text: 'Microsoft 365 email archiving guide', href: '/blog/trove-m365-email-archiving/' },
    { text: 'enterprise email architecture', href: '/resource/email-architecture/' },
  ],
  'how-to-open-eml-file': [
    { text: 'access archived email during an outage', href: '/blog/access-archived-email-microsoft-365-outage/' },
    { text: 'Microsoft 365 email archiving', href: '/blog/trove-m365-email-archiving/' },
  ],
  'm3c-quantum-transactional-email': [
    { text: 'M3C Quantum transactional email platform', href: '/service/m3c-quantum/' },
    { text: 'transactional email architecture', href: '/resource/email-architecture/' },
  ],
  'trove-m365-email-archiving': [
    { text: 'Trove.M365 live archive', href: '/service/trove-m365/' },
    { text: 'archive access during a Microsoft 365 outage', href: '/blog/access-archived-email-microsoft-365-outage/' },
  ],
  'upgrade-to-officeconnect': [
    { text: 'OfficeConnect business email', href: '/service/officeconnect/' },
    { text: 'enterprise email architecture guide', href: '/resource/email-architecture/' },
  ],
  'ssl-certificate-errors-dotnet': [
    { text: 'enterprise email infrastructure guide', href: '/blog/email-infrastructure-guide/' },
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
  ],
  'email-infrastructure-guide': [
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
    { text: 'why email infrastructure is more than a server', href: '/blog/why-email-infrastructure-is-not-just-another-server/' },
  ],
  'why-email-infrastructure-is-not-just-another-server': [
    { text: 'complete enterprise email infrastructure guide', href: '/blog/email-infrastructure-guide/' },
    { text: 'traffic-segmented email architecture', href: '/resource/email-architecture/' },
  ],
  'choosing-email-delivery-stack': [
    { text: 'M3C Quantum managed delivery', href: '/service/m3c-quantum/' },
    { text: 'enterprise email architecture', href: '/resource/email-architecture/' },
  ],
  'double-opt-in': [
    { text: 'M3C Promo promotional email platform', href: '/service/m3c-promo/' },
    { text: 'high-quality email list guide', href: '/blog/build-email-list/' },
  ],
  'free-esp': [
    { text: 'M3C Promo for promotional campaigns', href: '/service/m3c-promo/' },
    { text: 'email delivery architecture guide', href: '/resource/email-architecture/' },
  ],
  'avoid-gmail-spam': [
    { text: 'complete email deliverability guide', href: '/blog/email-deliverability-best-practices/' },
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
  ],
  'email-accounts-expire': [
    { text: 'email archiving guide', href: '/blog/trove-m365-email-archiving/' },
    { text: 'enterprise email architecture', href: '/resource/email-architecture/' },
  ],
  'gmail-spam-reasons': [
    { text: 'email deliverability best practices', href: '/blog/email-deliverability-best-practices/' },
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
  ],
  'warming-email-list': [
    { text: 'M3C Promo campaign delivery', href: '/service/m3c-promo/' },
    { text: 'email deliverability best practices', href: '/blog/email-deliverability-best-practices/' },
  ],
  'big-data-strategies': [
    { text: 'M3C Promo promotional email', href: '/service/m3c-promo/' },
    { text: 'high-quality list-building strategies', href: '/blog/build-email-list/' },
  ],
  'shun-purchasing-list': [
    { text: 'M3C Promo promotional email platform', href: '/service/m3c-promo/' },
    { text: 'build a high-quality email list', href: '/blog/build-email-list/' },
  ],
  'gmail-tabs-impact': [
    { text: 'M3C Promo campaign delivery', href: '/service/m3c-promo/' },
    { text: 'email deliverability best practices', href: '/blog/email-deliverability-best-practices/' },
  ],
  'bulk-mail-best-practices': [
    { text: 'M3C Promo for bulk promotional email', href: '/service/m3c-promo/' },
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
  ],
  'unsubscribe-mistakes': [
    { text: 'M3C Promo promotional email platform', href: '/service/m3c-promo/' },
    { text: 'permission-based list building', href: '/blog/build-email-list/' },
  ],
  'why-spam-folder': [
    { text: 'complete email deliverability guide', href: '/blog/email-deliverability-best-practices/' },
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
  ],
  'deliverability-best-practices': [
    { text: 'complete email deliverability guide', href: '/blog/email-deliverability-best-practices/' },
    { text: 'enterprise email architecture', href: '/resource/email-architecture/' },
  ],
  'extend-outlook-storage-microsoft-365': [
    { text: 'Microsoft 365 services', href: '/service/microsoft365/' },
    { text: 'Microsoft 365 email archiving guide', href: '/blog/trove-m365-email-archiving/' },
  ],
  'find-oldest-gmail-emails': [
    { text: 'Google Workspace services', href: '/service/google-workspace/' },
    { text: 'Microsoft 365 and Google Workspace comparison', href: '/blog/microsoft-365-vs-google-workspace/' },
  ],
  'email-deliverability-best-practices': [
    { text: 'enterprise email architecture', href: '/resource/email-architecture/' },
    { text: 'choosing an email delivery stack', href: '/blog/choosing-email-delivery-stack/' },
  ],
  'avoid-spam-filters': [
    { text: 'email deliverability best practices', href: '/blog/email-deliverability-best-practices/' },
    { text: 'email delivery architecture', href: '/resource/email-architecture/' },
  ],
  'build-email-list': [
    { text: 'M3C Promo promotional email platform', href: '/service/m3c-promo/' },
    { text: 'single and double opt-in guide', href: '/blog/double-opt-in/' },
  ],
  'microsoft-365-vs-google-workspace': [
    { text: 'Microsoft 365 services', href: '/service/microsoft365/' },
    { text: 'Google Workspace services', href: '/service/google-workspace/' },
  ],
};

export function BlogArticleV2Page({ onNavigate, slug }: BlogArticleV2PageProps) {
  // Redirect to blog if no slug or invalid slug - use useEffect to avoid setState during render
  useEffect(() => {
    if (!slug || !blogMetadata[slug]) {
      onNavigate?.('blog');
    }
  }, [slug, onNavigate]);

  // Validate slug exists
  if (!slug) {
    // No slug provided, will redirect via useEffect
    return null;
  }
  
  // Get current article metadata
  const currentMetadata = blogMetadata[slug];
  
  if (!currentMetadata) {
    // Slug doesn't match any blog, will redirect via useEffect
    return null;
  }

  // Get navigation
  const currentIndex = articleOrder.indexOf(slug);
  const prevSlug = currentIndex > 0 ? articleOrder[currentIndex - 1] : null;
  const nextSlug = currentIndex < articleOrder.length - 1 ? articleOrder[currentIndex + 1] : null;

  const prevPost = prevSlug ? {
    title: blogMetadata[prevSlug].title,
    onClick: () => onNavigate?.(getBlogRoute(prevSlug))
  } : undefined;

  const nextPost = nextSlug ? {
    title: blogMetadata[nextSlug].title,
    onClick: () => onNavigate?.(getBlogRoute(nextSlug))
  } : undefined;

  // Popular posts for sidebar
  const popularPosts = articleOrder.slice(0, 5).map(slug => ({
    title: blogMetadata[slug].title,
    onClick: () => onNavigate?.(getBlogRoute(slug))
  }));

  // All blog articles for search
  const blogArticles = articleOrder.map(slug => ({
    id: slug,
    title: blogMetadata[slug].title
  }));
  
  // Render the old article component inside a hidden container to extract content
  const ArticleComponent = currentMetadata.component;
  
  // Wrapper for the article content
  const articleContent = (
    <div className="blog-article-wrapper">
      <ArticleComponent
        onBack={() => onNavigate?.('blog')}
        onNext={nextPost ? () => nextPost.onClick() : undefined}
        onPrevious={prevPost ? () => prevPost.onClick() : undefined}
        hasNext={!!nextPost}
        hasPrevious={!!prevPost}
        nextTitle={nextPost?.title}
        previousTitle={prevPost?.title}
        contentOnly={true}
        onNavigate={onNavigate}
      />
      {contextualLinks[slug] && (
        <p className="mt-8 border-t border-gray-200 pt-6 text-base leading-7 text-gray-700">
          Continue exploring:{' '}
          {contextualLinks[slug].map((link, index) => (
            <span key={link.href}>
              {index > 0 && ' · '}
              <a className="font-medium text-[#0060b4] underline underline-offset-2 hover:text-[#004d91]" href={link.href}>
                {link.text}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <Header onNavigate={onNavigate} />

      {/* Breadcrumb Navigation */}
      <Breadcrumb 
        items={[
          { label: "Resources", onClick: () => onNavigate?.('blog') },
          { label: "Blog", onClick: () => onNavigate?.('blog') },
          { label: currentMetadata.title }
        ]}
        onNavigate={onNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Article (66%) */}
            <div className="lg:col-span-2">
              {/* Conditional wrapper for Microsoft 365 vs Google Workspace blog isolation */}
              {slug === 'microsoft-365-vs-google-workspace' ? (
                <div className="ng-blog-body-isolated">
                  <ArticleContent
                    title={currentMetadata.title}
                    date={currentMetadata.date}
                    author={currentMetadata.author}
                    readingTime={currentMetadata.readingTime}
                    featuredImage={currentMetadata.featuredImage}
                    category={currentMetadata.category}
                    categories={currentMetadata.categories}
                    tags={currentMetadata.tags}
                    content={articleContent}
                    authorBio={currentMetadata.authorBio}
                    authorAvatar={currentMetadata.authorAvatar}
                    slug={slug}
                    tableOfContents={currentMetadata.tableOfContents}
                    prevPost={prevPost}
                    nextPost={nextPost}
                  />
                </div>
              ) : slug === 'why-email-infrastructure-is-not-just-another-server' ? (
                <div className="ng-blog-no-grey-bg">
                  <style>{`
                    /* SCOPED OVERRIDE: Remove ALL grey backgrounds from this blog ONLY */
                    .ng-blog-no-grey-bg div.bg-gray-50,
                    .ng-blog-no-grey-bg div.bg-gray-100,
                    .ng-blog-no-grey-bg section.bg-gray-50 {
                      background-color: white !important;
                      background-image: none !important;
                    }
                    
                    /* Override hover states */
                    .ng-blog-no-grey-bg div.bg-gray-50:hover {
                      background-color: #f9fafb !important;
                    }
                    
                    /* Keep borders visible */
                    .ng-blog-no-grey-bg .border-gray-200 {
                      border-color: #e5e7eb !important;
                    }
                    
                    /* Preserve code blocks */
                    .ng-blog-no-grey-bg pre,
                    .ng-blog-no-grey-bg code.bg-gray-900 {
                      background-color: #111827 !important;
                    }
                  `}</style>
                  <ArticleContent
                    title={currentMetadata.title}
                    date={currentMetadata.date}
                    author={currentMetadata.author}
                    readingTime={currentMetadata.readingTime}
                    featuredImage={currentMetadata.featuredImage}
                    category={currentMetadata.category}
                    categories={currentMetadata.categories}
                    tags={currentMetadata.tags}
                    content={articleContent}
                    authorBio={currentMetadata.authorBio}
                    authorAvatar={currentMetadata.authorAvatar}
                    slug={slug}
                    tableOfContents={currentMetadata.tableOfContents}
                    prevPost={prevPost}
                    nextPost={nextPost}
                  />
                </div>
              ) : (
                <ArticleContent
                  title={currentMetadata.title}
                  date={currentMetadata.date}
                  author={currentMetadata.author}
                  readingTime={currentMetadata.readingTime}
                  featuredImage={currentMetadata.featuredImage}
                  category={currentMetadata.category}
                  categories={currentMetadata.categories}
                  tags={currentMetadata.tags}
                  content={articleContent}
                  authorBio={currentMetadata.authorBio}
                  authorAvatar={currentMetadata.authorAvatar}
                  slug={slug}
                  tableOfContents={currentMetadata.tableOfContents}
                  prevPost={prevPost}
                  nextPost={nextPost}
                />
              )}
            </div>

            {/* Right Column - Sidebar (33%) */}
            <div className="lg:col-span-1">
              <BlogSidebar 
                popularPosts={popularPosts} 
                blogArticles={blogArticles}
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
// import { Header } from '../components/shared/Header';
// import { Footer } from '../components/shared/Footer';
// import { Breadcrumb } from '../components/shared/Breadcrumb';
// import { Helmet } from 'react-helmet-async';
// import { useEffect } from 'react';
// import { ArticleContent } from '../components/blog-v2/ArticleContent';
// import { BlogSidebar } from '../components/blog-v2/BlogSidebar';
// import bulkMailBestPracticesImage from '@/assets/199d99186ffd7006eb6273be35336bd2aa919c58.png';
// import emailDeliveryStackImage from '@/assets/6ea5f1dac32371a58d621d82317f469d82e608d7.png';

// // Import all existing blog articles
// import { AvoidSpamFilters } from '../components/blog/articles/AvoidSpamFilters';
// import { BuildEmailList } from '../components/blog/articles/BuildEmailList';
// import { EmailDeliverabilityBestPractices } from '../components/blog/articles/EmailDeliverabilityBestPractices';
// import { ExtendOutlookStorage } from '../components/blog/articles/ExtendOutlookStorage';
// import { FindOldestGmailEmails } from '../components/blog/articles/FindOldestGmailEmails';
// import { DoubleOptIn } from '../components/blog/articles/DoubleOptIn';
// import { FreeESPArticle } from '../components/blog/articles/FreeESP';
// import { AvoidGmailSpam } from '../components/blog/articles/AvoidGmailSpam';
// import { EmailAccountsExpire } from '../components/blog/articles/EmailAccountsExpire';
// import { GmailSpamReasons } from '../components/blog/articles/GmailSpamReasons';
// import { WarmingEmailList } from '../components/blog/articles/WarmingEmailList';
// import { BigDataStrategies } from '../components/blog/articles/BigDataStrategies';
// import { ShunPurchasingList } from '../components/blog/articles/ShunPurchasingList';
// import { GmailTabsImpact } from '../components/blog/articles/GmailTabsImpact';
// import { BulkMailBestPractices } from '../components/blog/articles/BulkMailBestPractices';
// import { UnsubscribeMistakes } from '../components/blog/articles/UnsubscribeMistakes';
// import { WhySpamFolder } from '../components/blog/articles/WhySpamFolder';
// import { DeliverabilityBestPractices2013 } from '../components/blog/articles/DeliverabilityBestPractices2013';
// import { EmailInfrastructureGuide } from '../components/blog/articles/EmailInfrastructureGuide';
// import { EmailInfrastructureNotJustServer } from '../components/blog/articles/EmailInfrastructureNotJustServer';
// import { EmailDeliveryStackComparison } from '../components/blog/articles/EmailDeliveryStackComparison';

// // Import NEW blog articles for LandingInsights
// import { AvoidSpamFiltersEmailMarketing } from '../components/blog/articles/AvoidSpamFiltersEmailMarketing';
// import { Microsoft365VsGoogleWorkspace } from '../components/blog/articles/Microsoft365VsGoogleWorkspace';
// import { SSLCertificateErrors } from '../components/blog/articles/SSLCertificateErrors';

// interface BlogArticleV2PageProps {
//   onNavigate?: (page: string) => void;
//   slug?: string | null;
// }

// // Blog metadata for all articles
// const blogMetadata: Record<string, {
//   title: string;
//   date: string;
//   author: string;
//   readingTime: string;
//   featuredImage: string;
//   category: string;
//   categories: string[];
//   tags: string[];
//   authorBio: string;
//   authorAvatar: string;
//   tableOfContents?: string[];
//   component: any;
// }> = {
//   'email-infrastructure-guide': {
//     title: 'Building Enterprise Email Infrastructure: A Complete Guide for 2025',
//     date: 'December 28, 2024',
//     author: 'NetGains Team',
//     readingTime: '15 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1578531463682-cc6e1917acbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMHNlcnZlciUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc2NzE3OTk0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Email Infrastructure',
//     categories: ['Email Infrastructure', 'Enterprise', 'Best Practices'],
//     tags: ['email-infrastructure', 'enterprise', 'smtp', 'deliverability', 'authentication'],
//     authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
//     authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
//     component: EmailInfrastructureGuide
//   },
//   'why-email-infrastructure-is-not-just-another-server': {
//     title: 'Why Email Infrastructure Is Not "Just Another Server"',
//     date: 'December 27, 2024',
//     author: 'NetGains Team',
//     readingTime: '10 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzY3MTQwMzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'Email Infrastructure',
//     categories: ['Email Infrastructure', 'Operations'],
//     tags: ['email-infrastructure', 'operations', 'reliability', 'reputation'],
//     authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
//     authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
//     component: EmailInfrastructureNotJustServer
//   },
//   'choosing-email-delivery-stack': {
//     title: 'Choosing the Right Email Delivery Stack: NetGains vs In-House vs Global ESPs',
//     date: 'January 16, 2026',
//     author: 'NetGains Team',
//     readingTime: '12 mins read',
//     featuredImage: emailDeliveryStackImage,
//     category: 'Email Infrastructure',
//     categories: ['Email Infrastructure', 'Comparison', 'Enterprise'],
//     tags: ['email-delivery', 'netgains', 'in-house', 'global-esp', 'comparison', 'infrastructure'],
//     authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
//     authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
//     component: EmailDeliveryStackComparison
//   },
//   'double-opt-in': {
//     title: 'Improving Your Sender Reputation to Boost Email Deliverability with Single/Double Opt-in',
//     date: 'December 20, 2024',
//     author: 'Michael Chen',
//     readingTime: '8 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMGxpc3R8ZW58MXx8fHwxNzY3MTcwMjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'Best Practices',
//     categories: ['Best Practices', 'Deliverability', 'List Management'],
//     tags: ['double-opt-in', 'sender-reputation', 'deliverability', 'list-quality'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: DoubleOptIn
//   },
//   'free-esp': {
//     title: 'Why can\'t I use a FREE ESP (gmail, yahoo, hotmail etc.) as Sender in my Campaigns?',
//     date: 'December 18, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '6 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMG1hcmtldGluZ3xlbnwxfHx8fDE3NjcxNzAyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'Email Marketing',
//     categories: ['Email Marketing', 'Best Practices', 'ESP'],
//     tags: ['free-esp', 'gmail', 'yahoo', 'campaigns', 'deliverability'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: FreeESPArticle
//   },
//   'avoid-gmail-spam': {
//     title: 'How to avoid Gmail marking your emails spam due to suspicious URLs',
//     date: 'December 16, 2024',
//     author: 'Michael Chen',
//     readingTime: '7 mins read',
//     featuredImage: '@/assets/02cc0cf6688b50c4bd26c60b69b1dc84f8f9e08e.png',
//     category: 'Deliverability',
//     categories: ['Deliverability', 'Gmail', 'Best Practices'],
//     tags: ['gmail', 'spam', 'urls', 'deliverability', 'reputation'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: AvoidGmailSpam
//   },
//   'email-accounts-expire': {
//     title: 'Why and When Do Email Accounts Expire?',
//     date: 'December 15, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '5 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHBpcmVkJTIwZW1haWx8ZW58MXx8fHwxNzY3MTcwMjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'Email Management',
//     categories: ['Email Management', 'Best Practices'],
//     tags: ['email-expiration', 'account-management', 'webmail'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: EmailAccountsExpire
//   },
//   'gmail-spam-reasons': {
//     title: 'Why email landing in gmail SPAM?',
//     date: 'December 14, 2024',
//     author: 'Michael Chen',
//     readingTime: '9 mins read',
//     featuredImage: '@/assets/27151573ccae571a53b7ee4cc8a0c9d0f0dc8d39.png',
//     category: 'Troubleshooting',
//     categories: ['Troubleshooting', 'Gmail', 'Spam'],
//     tags: ['gmail', 'spam-folder', 'deliverability', 'troubleshooting'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: GmailSpamReasons
//   },
//   'warming-email-list': {
//     title: 'Before You Email Your List — Read First',
//     date: 'December 13, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '8 mins read',
//     featuredImage: '@/assets/bd1711b31cee55f8ae3cb6842c513c52e86773d4.png',
//     category: 'Best Practices',
//     categories: ['Best Practices', 'Email Marketing', 'List Management'],
//     tags: ['email-warming', 'list-management', 'best-practices', 'engagement'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: WarmingEmailList
//   },
//   'big-data-strategies': {
//     title: 'Big Data Strategies for Email Marketing',
//     date: 'December 12, 2024',
//     author: 'Michael Chen',
//     readingTime: '10 mins read',
//     featuredImage: '@/assets/e5461ff2e3df33c52ccdde8edb2125d563b50e09.png',
//     category: 'Strategy',
//     categories: ['Strategy', 'Email Marketing', 'Data'],
//     tags: ['big-data', 'email-marketing', 'analytics', 'strategy'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: BigDataStrategies
//   },
//   'shun-purchasing-list': {
//     title: 'Shun Purchasing email list',
//     date: 'December 11, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '6 mins read',
//     featuredImage: '@/assets/12b7bad9850cc713b1f6c13e7e3e9cf62bbe165e.png',
//     category: 'Best Practices',
//     categories: ['Best Practices', 'List Building', 'Compliance'],
//     tags: ['purchased-lists', 'list-building', 'compliance', 'deliverability'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: ShunPurchasingList
//   },
//   'gmail-tabs-impact': {
//     title: 'Impact of Gmail Tabs on your Email Marketing',
//     date: 'December 10, 2024',
//     author: 'Michael Chen',
//     readingTime: '7 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbWFpbCUyMHRhYnN8ZW58MXx8fHwxNzY3MTcwMjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'Gmail',
//     categories: ['Gmail', 'Email Marketing', 'Deliverability'],
//     tags: ['gmail-tabs', 'email-marketing', 'inbox-placement', 'engagement'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: GmailTabsImpact
//   },
//   'bulk-mail-best-practices': {
//     title: 'Best practices for bulk mail senders and postmasters when sending to Yahoo/Gmail',
//     date: 'December 9, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '11 mins read',
//     featuredImage: bulkMailBestPracticesImage,
//     category: 'Best Practices',
//     categories: ['Best Practices', 'Bulk Email', 'Deliverability'],
//     tags: ['bulk-email', 'yahoo', 'gmail', 'postmaster', 'deliverability'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: BulkMailBestPractices
//   },
//   'unsubscribe-mistakes': {
//     title: 'Email marketing mistakes that lead to unsubscribes',
//     date: 'December 8, 2024',
//     author: 'Michael Chen',
//     readingTime: '8 mins read',
//     featuredImage: '@/assets/17c88688c0922c3782949d9a387ec06b20716c32.png',
//     category: 'Email Marketing',
//     categories: ['Email Marketing', 'Best Practices', 'Retention'],
//     tags: ['unsubscribes', 'email-marketing', 'retention', 'mistakes'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: UnsubscribeMistakes
//   },
//   'why-spam-folder': {
//     title: 'Why is my email going to the spam folder?',
//     date: 'December 7, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '9 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFtJTIwZm9sZGVyfGVufDF8fHx8MTc2NzE3MDIwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'Troubleshooting',
//     categories: ['Troubleshooting', 'Deliverability', 'Spam'],
//     tags: ['spam-folder', 'deliverability', 'troubleshooting', 'inbox-placement'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: WhySpamFolder
//   },
//   'deliverability-best-practices-2013': {
//     title: 'Effective Email Deliverability Best Practices',
//     date: 'December 6, 2024',
//     author: 'Michael Chen',
//     readingTime: '12 mins read',
//     featuredImage: '@/assets/cd069627eaf46bf1b567b2a30fedf5369ee89921.png',
//     category: 'Email Marketing',
//     categories: ['Email Marketing', 'Best Practices', 'Deliverability'],
//     tags: ['deliverability', 'authentication', 'content-optimization', 'list-management'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: DeliverabilityBestPractices2013
//   },
//   'extend-outlook-storage-microsoft-365': {
//     title: 'How to Extend Outlook Storage in Microsoft 365',
//     date: 'December 14, 2024',
//     author: 'Michael Chen',
//     readingTime: '7 mins read',
//     featuredImage: '@/assets/5a7c601ef0ada767c3ad68634a5d53957a625b9a.png',
//     category: 'Microsoft 365',
//     categories: ['Microsoft 365', 'Storage', 'Productivity'],
//     tags: ['outlook', 'microsoft-365', 'storage', 'archiving'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: ExtendOutlookStorage
//   },
//   'find-oldest-gmail-emails': {
//     title: 'How to Find Oldest Emails in Gmail',
//     date: 'December 7, 2025',
//     author: 'NetGains Team',
//     readingTime: '6 mins read',
//     featuredImage: '@/assets/8b142fd4cfc739abc5c21320dad3d8a4c410808b.png',
//     category: 'Google Workspace',
//     categories: ['Google Workspace', 'Gmail', 'Productivity'],
//     tags: ['gmail', 'email-management', 'search', 'organization'],
//     authorBio: 'The NetGains Team specializes in email infrastructure and workplace productivity solutions.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: FindOldestGmailEmails
//   },
//   'email-deliverability-best-practices': {
//     title: 'Email Deliverability Best Practices: The Complete Guide for 2025',
//     date: 'December 11, 2024',
//     author: 'NetGains Team',
//     readingTime: '13 mins read',
//     featuredImage: '@/assets/68c9bd248924ab684056b3130c892baf3d76988c.png',
//     category: 'Deliverability',
//     categories: ['Deliverability', 'Best Practices', 'Technical'],
//     tags: ['deliverability', 'best-practices', 'authentication', 'reputation'],
//     authorBio: 'The NetGains Team consists of email infrastructure experts with decades of combined experience building scalable email systems.',
//     authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
//     component: EmailDeliverabilityBestPractices
//   },
//   'avoid-spam-filters': {
//     title: 'How to Avoid Spam Filters: Essential Tactics for Email Marketers',
//     date: 'December 10, 2024',
//     author: 'Michael Chen',
//     readingTime: '10 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZW1haWx8ZW58MXx8fHwxNzY3MTcwMjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'Email Marketing',
//     categories: ['Email Marketing', 'Deliverability', 'Best Practices'],
//     tags: ['spam-filters', 'deliverability', 'content-optimization', 'email-marketing'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: AvoidSpamFilters
//   },
//   'build-email-list': {
//     title: 'How to Build a High-Quality Email List: 15 Proven Strategies',
//     date: 'December 9, 2024',
//     author: 'Sarah Johnson',
//     readingTime: '14 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMGxpc3QlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjcxNzAyMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
//     category: 'List Building',
//     categories: ['List Building', 'Email Marketing', 'Growth'],
//     tags: ['list-building', 'lead-generation', 'opt-in', 'growth-strategies'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: BuildEmailList
//   },
//   // NEW ARTICLES FOR LANDING INSIGHTS
//   'avoid-spam-filters-email-marketing': {
//     title: 'How to Avoid Spam Filters in Email Marketing',
//     date: 'January 9, 2026',
//     author: 'Michael Chen',
//     readingTime: '10 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
//     category: 'Email Marketing',
//     categories: ['Email Marketing', 'Deliverability', 'Best Practices'],
//     tags: ['spam-filters', 'deliverability', 'authentication', 'email-marketing'],
//     authorBio: 'Michael is a Technical Lead at NetGains with over 10 years of experience in email infrastructure and deliverability optimization.',
//     authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
//     component: AvoidSpamFiltersEmailMarketing
//   },
//   'microsoft-365-vs-google-workspace': {
//     title: 'Microsoft 365 vs Google Workspace: Complete Comparison',
//     date: 'January 8, 2026',
//     author: 'Sarah Johnson',
//     readingTime: '12 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
//     category: 'Productivity',
//     categories: ['Productivity', 'Comparison', 'Enterprise'],
//     tags: ['microsoft-365', 'google-workspace', 'productivity', 'comparison'],
//     authorBio: 'Sarah is a cybersecurity expert and Senior Content Strategist at NetGains, specializing in enterprise email security and compliance.',
//     authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
//     component: Microsoft365VsGoogleWorkspace
//   },
//   'ssl-certificate-errors-dotnet': {
//     title: 'How to Fix SSL Certificate Problem Errors in .NET Applications',
//     date: 'December 23, 2025',
//     author: 'Nawaz Dhandala',
//     readingTime: '6 mins read',
//     featuredImage: 'https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzc2wlMjBjZXJ0aWZpY2F0ZSUyMHNlY3VyaXR5fGVufDF8fHx8MTc3MjAxNjI5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
//     category: 'SSL/TLS',
//     categories: ['SSL/TLS', '.NET', 'Security'],
//     tags: ['.NET', 'C#', 'SSL', 'TLS', 'Security', 'HttpClient', 'Certificates'],
//     authorBio: 'Nawaz is a Senior Software Engineer at NetGains specializing in .NET applications and enterprise security solutions.',
//     authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
//     component: SSLCertificateErrors
//   }
// };

// // Article order for navigation
// const articleOrder = [
//   'ssl-certificate-errors-dotnet',
//   'email-infrastructure-guide',
//   'why-email-infrastructure-is-not-just-another-server',
//   'choosing-email-delivery-stack',
//   'double-opt-in',
//   'free-esp',
//   'avoid-gmail-spam',
//   'email-accounts-expire',
//   'gmail-spam-reasons',
//   'warming-email-list',
//   'big-data-strategies',
//   'shun-purchasing-list',
//   'gmail-tabs-impact',
//   'bulk-mail-best-practices',
//   'unsubscribe-mistakes',
//   'why-spam-folder',
//   'deliverability-best-practices-2013',
//   'extend-outlook-storage-microsoft-365',
//   'find-oldest-gmail-emails',
//   'email-deliverability-best-practices',
//   'avoid-spam-filters',
//   'build-email-list',
//   'avoid-spam-filters-email-marketing',
//   'microsoft-365-vs-google-workspace'
// ];

// export function BlogArticleV2Page({ onNavigate, slug }: BlogArticleV2PageProps) {
//   // Redirect to blog if no slug or invalid slug - use useEffect to avoid setState during render
//   useEffect(() => {
//     if (!slug || !blogMetadata[slug]) {
//       onNavigate?.('blog');
//     }
//   }, [slug, onNavigate]);

//   // Validate slug exists
//   if (!slug) {
//     // No slug provided, will redirect via useEffect
//     return null;
//   }
  
//   // Get current article metadata
//   const currentMetadata = blogMetadata[slug];
  
//   if (!currentMetadata) {
//     // Slug doesn't match any blog, will redirect via useEffect
//     return null;
//   }

//   // Get navigation
//   const currentIndex = articleOrder.indexOf(slug);
//   const prevSlug = currentIndex > 0 ? articleOrder[currentIndex - 1] : null;
//   const nextSlug = currentIndex < articleOrder.length - 1 ? articleOrder[currentIndex + 1] : null;

//   const prevPost = prevSlug ? {
//     title: blogMetadata[prevSlug].title,
//     onClick: () => onNavigate?.(`blogarticlev2?slug=${prevSlug}`)
//   } : undefined;

//   const nextPost = nextSlug ? {
//     title: blogMetadata[nextSlug].title,
//     onClick: () => onNavigate?.(`blogarticlev2?slug=${nextSlug}`)
//   } : undefined;

//   // Popular posts for sidebar
//   const popularPosts = articleOrder.slice(0, 5).map(slug => ({
//     title: blogMetadata[slug].title,
//     onClick: () => onNavigate?.(`blogarticlev2?slug=${slug}`)
//   }));

//   // All blog articles for search
//   const blogArticles = articleOrder.map(slug => ({
//     id: slug,
//     title: blogMetadata[slug].title
//   }));
  
//   // Render the old article component inside a hidden container to extract content
//   const ArticleComponent = currentMetadata.component;
  
//   // Wrapper for the article content
//   const articleContent = (
//     <div className="blog-article-wrapper">
//       <ArticleComponent
//         onBack={() => onNavigate?.('blog')}
//         onNext={nextPost ? () => nextPost.onClick() : undefined}
//         onPrevious={prevPost ? () => prevPost.onClick() : undefined}
//         hasNext={!!nextPost}
//         hasPrevious={!!prevPost}
//         nextTitle={nextPost?.title}
//         previousTitle={prevPost?.title}
//         contentOnly={true}
//       />
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-white flex flex-col">
//       {/* SEO Meta Tags */}
//       <Helmet>
//         <title>{currentMetadata.title} | NetGains Blog</title>
//         <meta name="description" content={`${currentMetadata.title} - ${currentMetadata.category}`} />
        
//         {/* Open Graph / Facebook */}
//         <meta property="og:type" content="article" />
//         <meta property="og:title" content={currentMetadata.title} />
//         <meta property="og:description" content={`${currentMetadata.title} - ${currentMetadata.category}`} />
//         <meta property="og:url" content={`https://netgains.com/blogarticlev2?slug=${slug}`} />
//         <meta property="og:image" content={currentMetadata.featuredImage} />
//         <meta property="og:site_name" content="NetGains" />
//         <meta property="article:author" content={currentMetadata.author} />
//         <meta property="article:published_time" content={currentMetadata.date} />
//         <meta property="article:section" content={currentMetadata.category} />
//         {currentMetadata.tags.map(tag => (
//           <meta key={tag} property="article:tag" content={tag} />
//         ))}
        
//         {/* Twitter */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta name="twitter:title" content={currentMetadata.title} />
//         <meta name="twitter:description" content={`${currentMetadata.title} - ${currentMetadata.category}`} />
//         <meta name="twitter:image" content={currentMetadata.featuredImage} />
        
//         {/* Canonical URL */}
//         <link rel="canonical" href={`https://netgains.com/blogarticlev2?slug=${slug}`} />
//       </Helmet>

//       {/* Header */}
//       <Header onNavigate={onNavigate} />

//       {/* Breadcrumb Navigation */}
//       <Breadcrumb 
//         items={[
//           { label: "Resources", onClick: () => onNavigate?.('blog') },
//           { label: "Blog", onClick: () => onNavigate?.('blog') },
//           { label: currentMetadata.title }
//         ]}
//         onNavigate={onNavigate}
//       />

//       {/* Main Content Area */}
//       <main className="flex-1">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Left Column - Article (66%) */}
//             <div className="lg:col-span-2">
//               {/* Conditional wrapper for Microsoft 365 vs Google Workspace blog isolation */}
//               {slug === 'microsoft-365-vs-google-workspace' ? (
//                 <div className="ng-blog-body-isolated">
//                   <ArticleContent
//                     title={currentMetadata.title}
//                     date={currentMetadata.date}
//                     author={currentMetadata.author}
//                     readingTime={currentMetadata.readingTime}
//                     featuredImage={currentMetadata.featuredImage}
//                     category={currentMetadata.category}
//                     categories={currentMetadata.categories}
//                     tags={currentMetadata.tags}
//                     content={articleContent}
//                     authorBio={currentMetadata.authorBio}
//                     authorAvatar={currentMetadata.authorAvatar}
//                     slug={slug}
//                     tableOfContents={currentMetadata.tableOfContents}
//                     prevPost={prevPost}
//                     nextPost={nextPost}
//                   />
//                 </div>
//               ) : slug === 'why-email-infrastructure-is-not-just-another-server' ? (
//                 <div className="ng-blog-no-grey-bg">
//                   <style>{`
//                     /* SCOPED OVERRIDE: Remove ALL grey backgrounds from this blog ONLY */
//                     .ng-blog-no-grey-bg div.bg-gray-50,
//                     .ng-blog-no-grey-bg div.bg-gray-100,
//                     .ng-blog-no-grey-bg section.bg-gray-50 {
//                       background-color: white !important;
//                       background-image: none !important;
//                     }
                    
//                     /* Override hover states */
//                     .ng-blog-no-grey-bg div.bg-gray-50:hover {
//                       background-color: #f9fafb !important;
//                     }
                    
//                     /* Keep borders visible */
//                     .ng-blog-no-grey-bg .border-gray-200 {
//                       border-color: #e5e7eb !important;
//                     }
                    
//                     /* Preserve code blocks */
//                     .ng-blog-no-grey-bg pre,
//                     .ng-blog-no-grey-bg code.bg-gray-900 {
//                       background-color: #111827 !important;
//                     }
//                   `}</style>
//                   <ArticleContent
//                     title={currentMetadata.title}
//                     date={currentMetadata.date}
//                     author={currentMetadata.author}
//                     readingTime={currentMetadata.readingTime}
//                     featuredImage={currentMetadata.featuredImage}
//                     category={currentMetadata.category}
//                     categories={currentMetadata.categories}
//                     tags={currentMetadata.tags}
//                     content={articleContent}
//                     authorBio={currentMetadata.authorBio}
//                     authorAvatar={currentMetadata.authorAvatar}
//                     slug={slug}
//                     tableOfContents={currentMetadata.tableOfContents}
//                     prevPost={prevPost}
//                     nextPost={nextPost}
//                   />
//                 </div>
//               ) : (
//                 <ArticleContent
//                   title={currentMetadata.title}
//                   date={currentMetadata.date}
//                   author={currentMetadata.author}
//                   readingTime={currentMetadata.readingTime}
//                   featuredImage={currentMetadata.featuredImage}
//                   category={currentMetadata.category}
//                   categories={currentMetadata.categories}
//                   tags={currentMetadata.tags}
//                   content={articleContent}
//                   authorBio={currentMetadata.authorBio}
//                   authorAvatar={currentMetadata.authorAvatar}
//                   slug={slug}
//                   tableOfContents={currentMetadata.tableOfContents}
//                   prevPost={prevPost}
//                   nextPost={nextPost}
//                 />
//               )}
//             </div>

//             {/* Right Column - Sidebar (33%) */}
//             <div className="lg:col-span-1">
//               <BlogSidebar 
//                 popularPosts={popularPosts} 
//                 blogArticles={blogArticles}
//                 onNavigate={onNavigate}
//               />
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* Footer */}
//       <Footer onNavigate={onNavigate} />
//     </div>
//   );
// }
