import enterpriseInfraImage from '@/assets/6ea5f1dac32371a58d621d82317f469d82e608d7.png';
import shunPurchasingImage from '@/assets/12b7bad9850cc713b1f6c13e7e3e9cf62bbe165e.png';
import emailInfrastructureImage from '@/assets/bc86c944a748f2ac7f12bc587bab34fe74c9c115.png';
import senderReputationImage from '@/assets/c662bd3a2c2330d3c224fd9e6eb9e13bcd444071.png';
import warmingEmailListImage from '@/assets/bd1711b31cee55f8ae3cb6842c513c52e86773d4.png';
import avoidSpamFiltersImage from '@/assets/2feea815ac4f0b9f27ba37e426a82f7c4a846c93.png';
import gmailSpamReasonsImage from '@/assets/27151573ccae571a53b7ee4cc8a0c9d0f0dc8d39.png';
import deliverabilityBestPracticesImage from '@/assets/cd069627eaf46bf1b567b2a30fedf5369ee89921.png';
import emailExpirationImage from '@/assets/56bf46fee4b310807a865556ccc1d0bf138c8121.png';
import emailDeliveryStackImage from '@/assets/7bd33b0413bef8cc4c71d7c77648d67c916a80da.png';
import bulkMailImage from '@/assets/5118529cc1fd12928a14f81ec2cf484fd3c071a0.png';
import gmailTabsImage from '@/assets/fe6b9e73c73df9720c30e78f9d675e2fd3530ab4.png';
import freeEspImage from '@/assets/8bf76374f7a30c497a9f17b199f4f13494cbd953.png';
import avoidGmailSpamImage from '@/assets/02cc0cf6688b50c4bd26c60b69b1dc84f8f9e08e.png';
import bigDataImage from '@/assets/e5461ff2e3df33c52ccdde8edb2125d563b50e09.png';
import unsubscribeMistakesImage from '@/assets/b92fa6633c28f59b8a3f45f5786bbb0621600ad7.png';
import extendOutlookStorageImage from '@/assets/5a7c601ef0ada767c3ad68634a5d53957a625b9a.png';
import findOldestGmailImage from '@/assets/8b142fd4cfc739abc5c21320dad3d8a4c410808b.png';
import emailDeliverabilityGuide2025Image from '@/assets/68c9bd248924ab684056b3130c892baf3d76988c.png';
import buildEmailListImage from '@/assets/6ab82555366bf10f9ab29fac938db68130bebdd5.png';
import whySpamFolderImage from '@/assets/17c88688c0922c3782949d9a387ec06b20716c32.png';
import microsoft365VsGoogleWorkspaceImage from '@/assets/3daeb7456b390856c638a110b19f88f355f55f66.png';
import sslCertificateErrorsImage from '@/assets/b3ea4a9e459aeda8ae091c179e99be0871f4fa10.png';
import officeConnectUpgradeImage from '@/assets/officeconnect-upgrade.png';
import troveM365EmailArchivingImage from '@/assets/trove-m365-email-archiving.png';
import m3cquantumtransactionalemailImage from '@/assets/m3c-quantum-transactional-email.png';
import { Button } from '@/app/components/ui/button';
import { ArrowRight, Calendar, Clock, Search, BookOpen, ArrowLeft, Tag, TrendingUp, Sparkles, User, FolderOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/app/components/ui/input';
import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  productCategory?: string;
  date: string;
  readTime: string;
  author: string;
  image?: string;
  imageAlt?: string;
}

interface BlogListPageProps {
  onArticleSelect: (articleId: string) => void;
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

const blogPosts: BlogPost[] = [
  {
    id: 'microsoft-365-outage-email-continuity',
    title: 'When Microsoft 365 stops, businesses come to a standstill. Trove.M365 keeps business running.',
    excerpt: 'How a separately hosted Trove.M365 Live Archive is designed to keep mail, Teams chat and OneDrive records reachable during a Microsoft 365 outage.',
    category: 'Microsoft 365',
    productCategory: 'Trove.M365',
    date: 'December 7, 2026',
    readTime: 'Guide',
    author: 'NetGains Technologies',
    image: '/blog/diagrams/microsoft-365-outage-mail-routing.svg',
    imageAlt: 'Microsoft 365 outage and Trove.M365 Live Archive email continuity'
  },
  {
    id: 'access-archived-email-microsoft-365-outage',
    title: 'How to Access Archived Email During a Microsoft 365 Outage',
    excerpt: 'During the November Microsoft 365 outage, the Trove.M365 Live Archive was already a mailbox. See how direct access works and what to test before the next disruption.',
    category: 'Microsoft 365',
    productCategory: 'Trove.M365',
    date: 'November 28, 2026',
    readTime: '8 min',
    author: 'NetGains Team',
    image: '/blog/diagrams/microsoft-365-outage-email-access.webp'
  },
  {
    id: 'how-to-open-eml-file',
    title: 'How to Open an EML File With or Without Outlook',
    excerpt: 'Read a saved email and its attachments in Outlook or Thunderbird, even when your original mailbox is unavailable.',
    category: 'Microsoft 365',
    productCategory: 'Trove.M365',
    date: 'November 28, 2026',
    readTime: '4 min',
    author: 'NetGains Team',
    image: '/blog/diagrams/eml-file-open-options.webp'
  },
    {
    id: 'm3c-quantum-transactional-email',
    title: 'Transactional Email: Reliable Delivery for Modern Businesses',
    excerpt: 'Discover how reliable transactional email delivery supports OTPs, password resets, payment confirmations, application alerts and other critical customer communications.',
    category: 'Email Infrastructure',
    productCategory: 'M3C.Quantum',
    date: 'September 2, 2026',
    readTime: '10 min',
    author: 'NetGains Team',
    image: m3cquantumtransactionalemailImage
  },
  {
    id: 'trove-m365-email-archiving',
    title: 'Microsoft 365 Email Archiving: Why Modern Businesses Need More Than Storage',
    excerpt: 'Discover why Microsoft 365 email archiving is about more than storage, and how Trove.M365 combines live archiving, AI-powered search, compliance, security and Microsoft 365 intelligence.',
    category: 'Microsoft 365',
    productCategory: 'Trove.M365',
    date: 'September 2, 2026',
    readTime: '10 min',
    author: 'NetGains Team',
    image: troveM365EmailArchivingImage
  },
  {
    id: 'upgrade-to-officeconnect',
    title: 'Outgrown Your Mail Server? Why OfficeConnect Is the Upgrade Your Team Needs',
    excerpt: 'Discover where traditional business email hosting falls short and how OfficeConnect brings secure email, file sharing, documents, tasks, meetings, and identity management into one unified workspace.',
    category: 'Email Infrastructure',
    productCategory: 'OfficeConnect',
    date: 'September 2, 2026',
    readTime: '8 min',
    author: 'NetGains Team',
    image: officeConnectUpgradeImage
  },
  {
    id: 'ssl-certificate-errors-dotnet',
    title: 'How to Fix SSL Certificate Problem Errors in .NET Applications',
    excerpt: 'Learn how to diagnose, debug, and properly resolve SSL/TLS certificate validation errors in .NET applications without bypassing security.',
    category: 'SSL/TLS',
    date: 'Dec 23, 2025',
    readTime: '6 min',
    author: 'NetGains Team',
    image: sslCertificateErrorsImage
  },
  {
    id: 'email-infrastructure-guide',
    title: 'Building Enterprise Email Infrastructure: A Complete Guide',
    excerpt: 'How modern businesses are scaling reliable, secure email delivery systems. Comprehensive guide covering authentication, costs, and best practices.',
    category: 'Email Infrastructure',
    date: 'December 30, 2025',
    readTime: '15 min',
    author: 'NetGains Team',
    image: enterpriseInfraImage
  },
  {
    id: 'why-email-infrastructure-is-not-just-another-server',
    title: 'Why Email Infrastructure Is Not \"Just Another Server\"',
    excerpt: 'Reliable email delivery at scale requires 24×7 operations, reputation management, and regulatory compliance. Learn why enterprises rely on specialized ESPs like NetGains.',
    category: 'Email Infrastructure',
    date: 'December 29, 2025',
    readTime: '15 min',
    author: 'NetGains Team',
    image: emailInfrastructureImage
  },
  {
    id: 'choosing-email-delivery-stack',
    title: 'Choosing the Right Email Delivery Stack: NetGains vs In-House vs Global ESPs',
    excerpt: 'A comprehensive comparison of email delivery infrastructure options for business-critical messaging. Understand the trade-offs between control, compliance, and operational risk.',
    category: 'Email Infrastructure',
    date: 'January 16, 2026',
    readTime: '12 min',
    author: 'NetGains Team',
    image: emailDeliveryStackImage
  },
  {
    id: 'double-opt-in',
    title: 'Improving Your Sender Reputation to Boost Email Deliverability with Single/Double Opt-in',
    excerpt: 'Effective promotional email, bulk email, and transactional email delivery best practices. Learn how double opt-in can improve engagement, deliverability, and sender reputation.',
    category: 'Email Marketing',
    date: 'July 19, 2024',
    readTime: '10 min',
    author: 'NetGains Team',
    image: senderReputationImage
  },
  {
    id: 'free-esp',
    title: 'Why can\'t I use a FREE ESP (gmail, yahoo, hotmail etc.) as Sender in my Campaigns?',
    excerpt: 'Understanding the limitations of free email services and why business email addresses are essential for successful email campaigns.',
    category: 'Email Marketing',
    date: 'May 28, 2021',
    readTime: '8 min',
    author: 'NetGains Team',
    image: freeEspImage
  },
  {
    id: 'avoid-gmail-spam',
    title: 'How to avoid Gmail marking your emails spam due to suspicious URLs',
    excerpt: 'Learn how to prevent Gmail from classifying your emails as spam by understanding URL best practices and implementing proper link management strategies.',
    category: 'Email Marketing',
    date: 'May 28, 2021',
    readTime: '7 min',
    author: 'NetGains Team',
    image: avoidGmailSpamImage
  },
  {
    id: 'email-accounts-expire',
    title: 'Why and When Do Email Accounts Expire?',
    excerpt: 'Understanding why email addresses become inactive and when popular webmail providers deactivate dormant accounts.',
    category: 'Email Marketing',
    date: 'September 5, 2017',
    readTime: '6 min',
    author: 'NetGains Team',
    image: emailExpirationImage
  },
  {
    id: 'gmail-spam-reasons',
    title: 'Why email landing in gmail SPAM?',
    excerpt: 'Understanding Gmail\'s 8 spam warnings and what they mean for your email marketing program, with actionable solutions for each issue.',
    category: 'Email Marketing',
    date: 'March 15, 2017',
    readTime: '9 min',
    author: 'NetGains Team',
    image: gmailSpamReasonsImage
  },
  {
    id: 'warming-email-list',
    title: 'Before You Email Your List — Read First',
    excerpt: 'Learn the essential 5-step process for warming up your email list to avoid unsubscribes and build lasting relationships with your subscribers.',
    category: 'Email Marketing',
    date: 'March 14, 2017',
    readTime: '12 min',
    author: 'NetGains Team',
    image: warmingEmailListImage
  },
  {
    id: 'big-data-strategies',
    title: 'Big Data Strategies for Email Marketing',
    excerpt: 'Learn how to leverage big data to create targeted, meaningful interactions and drive ROI in your email marketing campaigns.',
    category: 'Email Marketing',
    date: 'June 21, 2015',
    readTime: '6 min',
    author: 'NetGains Team',
    image: bigDataImage
  },
  {
    id: 'shun-purchasing-list',
    title: 'Shun Purchasing email list',
    excerpt: 'Understand why purchasing email lists is detrimental to your email marketing success and learn the right way to build your subscriber base.',
    category: 'Email Marketing',
    date: 'June 13, 2014',
    readTime: '10 min',
    author: 'NetGains Team',
    image: shunPurchasingImage
  },
  {
    id: 'gmail-tabs-impact',
    title: 'Impact of Gmail Tabs on your Email Marketing',
    excerpt: 'Analyzing how Gmail\'s tabbed inbox has affected email marketing open rates and subscriber engagement based on data from 2.9 million emails.',
    category: 'Email Marketing',
    date: 'December 31, 2013',
    readTime: '8 min',
    author: 'NetGains Team',
    image: gmailTabsImage
  },
  {
    id: 'bulk-mail-best-practices',
    title: 'Best practices for bulk mail senders and postmasters when sending to Yahoo/Gmail',
    excerpt: 'General guidelines for postmasters who plan to send email to Yahoo/Gmail customers to ensure optimal deliverability and avoid being marked as spam.',
    category: 'Email Marketing',
    date: 'October 25, 2013',
    readTime: '11 min',
    author: 'NetGains Team',
    image: bulkMailImage
  },
  {
    id: 'unsubscribe-mistakes',
    title: 'Email marketing mistakes that lead to unsubscribes',
    excerpt: 'Learn the four most common email marketing mistakes that drive subscribers away and how to avoid them to maintain a healthy mailing list.',
    category: 'Email Marketing',
    date: 'October 20, 2013',
    readTime: '7 min',
    author: 'NetGains Team',
    image: unsubscribeMistakesImage
  },
  {
    id: 'why-spam-folder',
    title: 'Why is my email going to the spam folder?',
    excerpt: 'Comprehensive guide on how to improve your email delivery and avoid the spam folder with actionable best practices and technical recommendations.',
    category: 'Email Marketing',
    date: 'October 20, 2013',
    readTime: '9 min',
    author: 'NetGains Team',
    image: whySpamFolderImage
  },
  {
    id: 'deliverability-best-practices',
    title: 'Effective Email Deliverability Best Practices',
    excerpt: 'Comprehensive guide to cutting-edge best practices for email deliverability, including authentication, content optimization, and list management strategies.',
    category: 'Email Marketing',
    date: 'July 7, 2013',
    readTime: '15 min',
    author: 'NetGains Team',
    image: deliverabilityBestPracticesImage
  },
  {
    id: 'extend-outlook-storage-microsoft-365',
    title: 'How to Extend Outlook Storage in Microsoft 365',
    excerpt: 'Learn effective strategies to manage and expand your Outlook mailbox storage in Microsoft 365, including archiving, online archives, and storage optimization techniques.',
    category: 'Microsoft 365',
    date: 'December 6, 2025',
    readTime: '8 min',
    author: 'NetGains Team',
    image: extendOutlookStorageImage
  },
  {
    id: 'find-oldest-gmail-emails',
    title: 'How to Find Oldest Emails in Gmail',
    excerpt: 'Discover multiple methods to quickly locate and manage your oldest emails in Gmail using search operators, filters, and automated cleanup strategies for better mailbox organization.',
    category: 'Google Workspace',
    date: 'December 7, 2025',
    readTime: '6 min',
    author: 'NetGains Team',
    image: findOldestGmailImage
  },
  {
    id: 'email-deliverability-best-practices',
    title: 'Email Deliverability Best Practices: The Complete Guide',
    excerpt: 'Master email deliverability with proven strategies for inbox placement, sender reputation management, authentication protocols, and avoiding spam filters.',
    category: 'Email Marketing',
    date: 'December 7, 2025',
    readTime: '12 min',
    author: 'NetGains Team',
    image: emailDeliverabilityGuide2025Image
  },
  {
    id: 'avoid-spam-filters',
    title: 'How to Avoid Spam Filters: Essential Tactics for Email Marketers',
    excerpt: 'Proven strategies to keep your emails out of spam folders. Learn authentication protocols, content optimization, and technical best practices for maximum inbox delivery.',
    category: 'Email Marketing',
    date: 'December 10, 2024',
    readTime: '10 min',
    author: 'NetGains Team',
    image: avoidSpamFiltersImage
  },
  {
    id: 'build-email-list',
    title: 'How to Build a High-Quality Email List: 15 Proven Strategies',
    excerpt: 'Discover effective tactics to grow an engaged email list organically. Learn lead magnets, opt-in optimization, and list building strategies that convert.',
    category: 'Email Marketing',
    date: 'December 7, 2025',
    readTime: '11 min',
    author: 'NetGains Team',
    image: buildEmailListImage
  },
  // {
  //   id: 'avoid-spam-filters-email-marketing',
  //   title: 'How to Avoid Spam Filters in Email Marketing',
  //   excerpt: 'Key strategies to avoid spam filters in email marketing, ensuring your messages reach the inbox.',
  //   category: 'Email Marketing',
  //   date: 'January 9, 2026',
  //   readTime: '10 min',
  //   author: 'NetGains Team',
  //   image: avoidSpamFiltersImage
  // },
  {
    id: 'microsoft-365-vs-google-workspace',
    title: 'Microsoft 365 vs Google Workspace: Complete Comparison',
    excerpt: 'A detailed comparison of Microsoft 365 and Google Workspace, highlighting their features, benefits, and use cases.',
    category: 'Best Practices',
    date: 'January 8, 2026',
    readTime: '12 min',
    author: 'NetGains Team',
    image: microsoft365VsGoogleWorkspaceImage
  },
];

const categories = ['All', 'Microsoft 365', 'Google Workspace', 'Email Security', 'Best Practices', 'Email Marketing', 'Email Infrastructure', 'SSL/TLS'];
const productCategories = [
  'OfficeConnect',
  'Trove.M365',
  'M3C.Quantum',
];

export function BlogListPage({ onArticleSelect, onBack, onNavigate }: BlogListPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory || post.productCategory === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get article count per category
  const getCategoryCount = (category: string) => {
    if (category === 'All') return blogPosts.length;
    return blogPosts.filter(post => post.category === category || post.productCategory === category).length;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header - Enhanced with subtle background and shadow */}
      <div className="border-b border-gray-200 bg-gradient-to-b from-gray-50/50 to-white shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-2 sm:mb-3">
            NetGains Blog
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl">
            Insights, best practices, and expert guidance on email infrastructure, security, and modern workplace solutions
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* LEFT SIDEBAR - FILTERS - Enhanced with card styling */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white rounded-xl border border-gray-200 shadow-sm p-5 transition-shadow hover:shadow-md">
              {/* Filter Section Header */}
              <div className="mb-6">
                <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-1">
                  Filter by Category
                </h3>
                <div className="h-px bg-gray-200 mt-3" />
              </div>

              {/* Generic Category Filters */}
              <div className="space-y-1.5">
                {categories.map((category) => {
                  const count = getCategoryCount(category);
                  const isSelected = selectedCategory === category;
                  
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg transition-all duration-150 ease-out flex items-center justify-between group relative overflow-hidden ${
                        isSelected
                          ? 'bg-[#0060b4]/5 text-gray-900 border border-[#0060b4]/20'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                      }`}
                    >
                      {/* Subtle left indicator bar */}
                      <span 
                        className={`absolute left-0 top-0 bottom-0 w-1 rounded-r transition-all duration-150 ease-out ${
                          isSelected 
                            ? 'bg-[#0060b4]' 
                            : 'bg-transparent group-hover:bg-gray-300'
                        }`}
                      />
                      
                      <span className={`text-sm ${isSelected ? 'font-medium' : ''}`}>
                        {category}
                      </span>
                      <span className={`text-xs ml-2 px-2 py-0.5 rounded-full transition-colors duration-150 ${
                        isSelected 
                          ? 'bg-[#0060b4]/10 text-[#0060b4] font-medium' 
                          : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Product / SaaS Category Filters */}
              <div className="mt-5 pt-5 border-t border-gray-200">
                <h4 className="text-xs tracking-wider text-gray-500 mb-3 px-1">
                  Products / SaaS
                </h4>

                <div className="space-y-1.5">
                  {productCategories.map((category) => {
                    const count = getCategoryCount(category);
                    const isSelected = selectedCategory === category;

                    return (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-4 py-2.5 rounded-lg transition-all duration-150 ease-out flex items-center justify-between group relative overflow-hidden ${
                          isSelected
                            ? 'bg-[#0060b4]/5 text-gray-900 border border-[#0060b4]/20'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                        }`}
                      >
                        <span
                          className={`absolute left-0 top-0 bottom-0 w-1 rounded-r transition-all duration-150 ease-out ${
                            isSelected
                              ? 'bg-[#0060b4]'
                              : 'bg-transparent group-hover:bg-gray-300'
                          }`}
                        />

                        <span className={`text-sm ${isSelected ? 'font-medium' : ''}`}>
                          {category}
                        </span>

                        <span
                          className={`text-xs ml-2 px-2 py-0.5 rounded-full transition-colors duration-150 ${
                            isSelected
                              ? 'bg-[#0060b4]/10 text-[#0060b4] font-medium'
                              : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Results Count */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#089949]" />
                  <span className="text-gray-600">
                    <span className="font-semibold text-gray-900">{filteredPosts.length}</span> article{filteredPosts.length !== 1 ? 's' : ''} found
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* MOBILE FILTER */}
          <div className="lg:hidden w-full mb-6">
            <label htmlFor="category-select" className="block text-sm text-gray-600 mb-2">
              Filter by Category
            </label>
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-gray-400 focus:ring-1 focus:ring-gray-400 focus:outline-none transition-all"
            >
              <optgroup label="Topics">
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category} ({getCategoryCount(category)})
                  </option>
                ))}
              </optgroup>

              <optgroup label="Products / SaaS">
                {productCategories.map((category) => (
                  <option key={category} value={category}>
                    {category} ({getCategoryCount(category)})
                  </option>
                ))}
              </optgroup>
              {/* {categories.map((category) => (
                <option key={category} value={category}>
                  {category} ({getCategoryCount(category)})
                </option>
              ))} */}
            </select>
          </div>

          {/* RIGHT CONTENT AREA - BLOG CARDS */}
          <main className="flex-1 min-w-0">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                  <BookOpen className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl text-gray-900 mb-3">No articles found</h3>
                <p className="text-gray-600 mb-6">Try selecting a different category</p>
                <Button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                {/* Blog Posts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredPosts.map((post) => (
                    <article
                      key={post.id}
                      className="group flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:border-gray-300 transition-all duration-200"
                      onMouseEnter={() => setHoveredCard(post.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      {/* Thumbnail */}
                      <a
                        href={`/blog/${post.id}/`}
                        onClick={(event) => {
                          if (onNavigate) {
                            event.preventDefault();
                            onNavigate(`/blog/${post.id}/`);
                          }
                        }}
                        className="block overflow-hidden bg-gray-100"
                        aria-label={`Read ${post.title}`}
                      >
                        <ImageWithFallback
                          src={post.image || "https://images.unsplash.com/photo-1683117927786-f146451082fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"}
                          alt={post.imageAlt || post.title}
                          loading="lazy"
                          width={1080}
                          height={576}
                          className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </a>

                      {/* Content */}
                      <div className="flex flex-col flex-grow p-6">
                        {/* Category Badge */}
                        <div className="mb-3">
                          <span className="inline-block text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            {post.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-lg mb-3 line-clamp-2">
                          <a
                            href={`/blog/${post.id}/`}
                            onClick={(event) => {
                              if (onNavigate) {
                                event.preventDefault();
                                onNavigate(`/blog/${post.id}/`);
                              }
                            }}
                            className="text-gray-900 group-hover:text-[#0060b4] transition-colors"
                          >
                            {post.title}
                          </a>
                        </h2>
                        
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{post.date}</time>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>{post.readTime}</span>
                          </div>
                        </div>

                        {/* Excerpt */}
                        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 mt-12 sm:mt-16">
        <div className="bg-gray-50 rounded-xl p-6 sm:p-8 lg:p-10 text-center border border-gray-200">
          <h2 className="mb-3 sm:mb-4 text-2xl sm:text-3xl text-gray-900">Stay Updated</h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest tips, guides, and updates on email solutions
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 py-3 focus:border-gray-400 focus:ring-gray-400"
            />
            <Button className="bg-[#0060b4] text-white hover:bg-[#0060b4]/90 whitespace-nowrap py-3 px-6">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
