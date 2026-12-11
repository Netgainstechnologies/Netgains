import { blogSlugs } from './blogRoutes';
import { m3cQuantumFaqs } from './m3cQuantumData';

export const SITE_ORIGIN = 'https://www.netgainstechnologies.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;

export interface RouteMetadata {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  ogType?: 'website' | 'article';
  shareImage: string;
  publishedAt?: string;
  author?: string;
  tags?: string[];
  headline?: string;
}

const route = (
  path: string,
  title: string,
  description: string,
  ogType: RouteMetadata['ogType'] = 'website',
  publishedAt?: string,
): RouteMetadata => ({
  path,
  title,
  description,
  indexable: true,
  ogType,
  shareImage: DEFAULT_OG_IMAGE,
  publishedAt,
});

export const staticRouteMetadata: Record<string, RouteMetadata> = {
  '/': route(
    '/',
    'NetGains - Enterprise SaaS Offerings for Modern Business',
    'Empowering businesses with cutting-edge cloud solutions. From email services to security, infrastructure, and compliance - all hosted in India with 24/7 support.',
  ),
  '/about/': route(
    '/about/',
    'About NetGains - Enterprise Messaging & Compliance Solutions',
    'NetGains Technologies delivers mission-critical messaging, compliance hosting, and scalable infrastructure solutions for financial institutions worldwide.',
  ),
  '/careers/': route(
    '/careers/',
    'Careers at NetGains Technologies - Join Our Team',
    'Join NetGains Technologies and build your career in email infrastructure, deliverability, and enterprise SaaS solutions.',
  ),
  '/contact/': route(
    '/contact/',
    'Contact NetGains Technologies',
    'Contact NetGains for enterprise email, cloud, security, infrastructure, and compliance solutions.',
  ),
  '/solutions/': route(
    '/solutions/',
    'Solutions - NetGains Cloud Solutions for Every Business',
    'Discover tailored cloud solutions for your industry. NetGains delivers enterprise-grade solutions that drive business success.',
  ),
  '/privacypolicy/': route(
    '/privacypolicy/',
    'Privacy Policy | NetGains Technologies',
    'Learn how NetGains Technologies protects privacy, secures information, and handles personal data.',
  ),
  '/termsofservice/': route(
    '/termsofservice/',
    'Terms of Service | NetGains Technologies',
    'Review the terms governing use of NetGains Technologies websites, products, and services.',
  ),
  '/cookiepolicy/': route(
    '/cookiepolicy/',
    'Cookie Policy | NetGains Technologies',
    'Learn how NetGains Technologies uses cookies and similar technologies.',
  ),
  '/resellerpartner/': route(
    '/resellerpartner/',
    'Reseller & Partner Program - NetGains Enterprise SaaS Solutions',
    "Join NetGains' Reseller & Partner Program and deliver enterprise-grade messaging, compliance hosting, and secure infrastructure solutions.",
  ),
  '/pricingdemo/': route(
    '/pricingdemo/',
    'Pricing and Product Demo | NetGains Technologies',
    'Request NetGains product pricing and a personalized demonstration for your organization.',
  ),
  '/getstarted/': {
    ...route(
      '/getstarted/',
      'Get Started with NetGains Technologies',
      'Tell NetGains about your requirements and get started with the right enterprise technology solution.',
    ),
    indexable: false,
  },
  '/admin/': {
    ...route(
      '/admin/',
      'Admin Login | NetGains Technologies',
      'Restricted administration area for authorized NetGains personnel.',
    ),
    indexable: false,
  },
  '/service/microsoft365/': route(
    '/service/microsoft365/',
    'Microsoft 365 Services for Business | NetGains',
    'Enterprise Microsoft 365 services with business email, Teams collaboration, advanced security, and seamless migration support from NetGains.',
  ),
  '/service/google-workspace/': route(
    '/service/google-workspace/',
    'Google Workspace India | Plans, Pricing & Local Support | NetGains',
    'Authorized Google Cloud Partner in India with Indian data residency, local support, INR billing, and zero-downtime migration.',
  ),
  '/service/officeconnect/': route(
    '/service/officeconnect/',
    'OfficeConnect - Enterprise Email & Collaboration Platform | NetGains',
    'OfficeConnect delivers enterprise-grade email, team chat, video conferencing, and collaboration tools in one unified platform.',
  ),
  '/service/smarthybrid/': route(
    '/service/smarthybrid/',
    'SmartHybrid - Cost-Effective Hybrid Email | NetGains',
    'SmartHybrid integrates with Microsoft 365 and Google Workspace to reduce email licensing costs through smarter mailbox allocation.',
  ),
  '/service/spamfence/': route(
    '/service/spamfence/',
    'SpamFence AI Email Security | Phishing & BEC Protection | NetGains',
    'Protect your organization from advanced phishing, BEC, and ransomware with SpamFence AI-driven behavioral email security.',
  ),
  '/service/wafence/': route(
    '/service/wafence/',
    'WAFence WAF | AI-Powered Web Application & API Security',
    'Secure web applications and APIs from OWASP Top 10 threats, DDoS, and bots with WAFence.',
  ),
  '/service/data-loss-prevention/': route(
    '/service/data-loss-prevention/',
    'AI-Powered Data Loss Prevention - Protect Sensitive Data | NetGains',
    'Prevent sensitive data leaks through email, cloud storage, and endpoints with AI-powered content inspection and compliance controls.',
  ),
  '/service/esigner-net/': route(
    '/service/esigner-net/',
    'eSigner.NET | High-Volume Digital Signature & Secure Mailing Platform',
    'Automate high-volume digital contracts with certificate-based signing, secure encryption, and independent SMTP delivery.',
  ),
  '/service/m3c-quantum/': route(
    '/service/m3c-quantum/',
    'M3C.quantum | Reliable Transactional Email API & Multi-Channel Messaging',
    'Enterprise transactional email delivery and multi-channel messaging with India-based infrastructure and a unified REST API.',
  ),
  '/service/m3c-promo/': route(
    '/service/m3c-promo/',
    'M3C Promo - Promotional Email API for Developers | NetGains',
    'A developer-friendly promotional email platform with REST APIs, webhooks, automation, testing, and real-time analytics.',
  ),
  '/service/trove/': route(
    '/service/trove/',
    'Trove Email Archiving - Secure Compliance & Legal Discovery | NetGains',
    'Enterprise email archiving with automatic capture, instant search, encrypted tamper-proof storage, and legal discovery.',
  ),
  '/service/trove-m365/': route(
    '/service/trove-m365/',
    'Trove.M365 - Enterprise Microsoft 365 Archiving with AI Intelligence',
    'Transform Microsoft 365 email management with AI-powered archiving, automated compliance, and intelligent search.',
  ),
  '/service/flexcloud-platform/': route(
    '/service/flexcloud-platform/',
    'FlexCloud Platform - Fully Managed Private Cloud Infrastructure',
    'Enterprise-grade private cloud infrastructure with high availability, advanced security, disaster recovery, and managed services.',
  ),
  '/service/dnssync/': route(
    '/service/dnssync/',
    'DNSSync - Enterprise DNS Orchestration & Multi-Provider Management',
    'Eliminate DNS downtime with multi-provider synchronization across AWS Route53, Cloudflare, Google DNS, and Azure.',
  ),
  '/resource/documentation/': route(
    '/resource/documentation/',
    'Product Documentation | NetGains Technologies',
    'Find product documentation, implementation guidance, and technical resources for NetGains solutions.',
  ),
  '/resource/support-center/': route(
    '/resource/support-center/',
    'Support Center | NetGains Technologies',
    'Find support resources and assistance for NetGains products and services.',
  ),
  '/resource/email-architecture/': route(
    '/resource/email-architecture/',
    'Email Delivery Infrastructure & Traffic-Segmented Architecture | NetGains',
    'Explore NetGains enterprise email infrastructure for business, transactional, and promotional email delivery.',
    'article',
  ),
  '/resource/email-architecture-docs/': route(
    '/resource/email-architecture-docs/',
    'Email Infrastructure Documentation - Technical Architecture Guide | NetGains',
    'Technical documentation for NetGains enterprise email delivery architecture, security, reliability, and integration.',
    'article',
  ),
  '/resource/quick-finder/': route(
    '/resource/quick-finder/',
    'Quick Finder - Find Your Perfect Solution | NetGains',
    'Use the NetGains Quick Finder to identify the product that best matches your business requirements.',
  ),
  '/blog/': route(
    '/blog/',
    'Email Marketing & Infrastructure Blog - Expert Insights | NetGains',
    'Expert insights on email deliverability, email marketing, email infrastructure, spam prevention, and enterprise email solutions.',
  ),
};

export const blogTitles: Record<string, string> = {
  'microsoft-365-outage-email-continuity': 'Keep email working during a Microsoft 365 outage | Trove.M365',
  'access-archived-email-microsoft-365-outage': 'How to Access Archived Email During a Microsoft 365 Outage',
  'how-to-open-eml-file': 'How to Open an EML File With or Without Outlook',
  'm3c-quantum-transactional-email': 'Transactional Email: Reliable Delivery for Modern Businesses',
  'trove-m365-email-archiving': 'Microsoft 365 Email Archiving: Why Modern Businesses Need More Than Storage',
  'upgrade-to-officeconnect': 'Outgrown Your Mail Server? Why OfficeConnect Is the Upgrade Your Team Needs',
  'ssl-certificate-errors-dotnet': 'How to Fix SSL Certificate Problem Errors in .NET Applications',
  'email-infrastructure-guide': 'Building Enterprise Email Infrastructure: A Complete Guide',
  'why-email-infrastructure-is-not-just-another-server': 'Why Email Infrastructure Is Not Just Another Server',
  'choosing-email-delivery-stack': 'Choosing the Right Email Delivery Stack',
  'double-opt-in': 'Improving Sender Reputation with Single and Double Opt-in',
  'free-esp': 'Why Free Email Providers Should Not Send Your Campaigns',
  'avoid-gmail-spam': 'How to Avoid Gmail Spam Classification from Suspicious URLs',
  'email-accounts-expire': 'Why and When Do Email Accounts Expire?',
  'gmail-spam-reasons': 'Why Email Lands in Gmail Spam',
  'warming-email-list': 'Before You Email Your List - Read This First',
  'big-data-strategies': 'Big Data Strategies for Email Marketing',
  'shun-purchasing-list': 'Why You Should Avoid Purchasing Email Lists',
  'gmail-tabs-impact': 'Impact of Gmail Tabs on Email Marketing',
  'bulk-mail-best-practices': 'Best Practices for Bulk Mail Senders and Postmasters',
  'unsubscribe-mistakes': 'Email Marketing Mistakes That Lead to Unsubscribes',
  'why-spam-folder': 'Why Is My Email Going to the Spam Folder?',
  'deliverability-best-practices': 'Effective Email Deliverability Best Practices',
  'extend-outlook-storage-microsoft-365': 'How to Extend Outlook Storage in Microsoft 365',
  'find-oldest-gmail-emails': 'How to Find Oldest Emails in Gmail',
  'email-deliverability-best-practices': 'Email Deliverability Best Practices: The Complete Guide',
  'avoid-spam-filters': 'How to Avoid Spam Filters: Essential Tactics',
  'build-email-list': 'How to Build a High-Quality Email List',
  'microsoft-365-vs-google-workspace': 'Microsoft 365 vs Google Workspace: Complete Comparison',
};

const blogHeadlines: Record<string, string> = {
  'microsoft-365-outage-email-continuity': 'When Microsoft 365 stops, businesses come to a standstill. Trove.M365 keeps business running.',
  'access-archived-email-microsoft-365-outage': 'How to Access Archived Email During a Microsoft 365 Outage',
  'how-to-open-eml-file': 'How to Open an EML File With or Without Outlook',
  'm3c-quantum-transactional-email': 'Transactional Email: Reliable Delivery for Modern Businesses',
  'trove-m365-email-archiving': 'Microsoft 365 Email Archiving: Why Modern Businesses Need More Than Storage',
  'upgrade-to-officeconnect': 'Outgrown Your Mail Server? Why OfficeConnect Is the Upgrade Your Team Needs',
  'ssl-certificate-errors-dotnet': 'How to Fix SSL Certificate Problem Errors in .NET Applications',
  'email-infrastructure-guide': 'Building Enterprise Email Infrastructure: A Complete Guide',
  'why-email-infrastructure-is-not-just-another-server': 'Why Email Infrastructure Is Not "Just Another Server"',
  'choosing-email-delivery-stack': 'Choosing the Right Email Delivery Stack: NetGains vs In-House vs Global ESPs',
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
  'deliverability-best-practices': 'Effective Email Deliverability Best Practices',
  'extend-outlook-storage-microsoft-365': 'How to Extend Outlook Storage in Microsoft 365',
  'find-oldest-gmail-emails': 'How to Find Oldest Emails in Gmail',
  'email-deliverability-best-practices': 'Email Deliverability Best Practices: The Complete Guide',
  'avoid-spam-filters': 'How to Avoid Spam Filters: Essential Tactics for Email Marketers',
  'build-email-list': 'How to Build a High-Quality Email List: 15 Proven Strategies',
  'microsoft-365-vs-google-workspace': 'Microsoft 365 vs Google Workspace: Complete Comparison',
};

const blogDates: Record<string, string> = {
  'microsoft-365-outage-email-continuity': '2026-12-07',
  'access-archived-email-microsoft-365-outage': '2026-11-28',
  'how-to-open-eml-file': '2026-11-28',
  'm3c-quantum-transactional-email': '2026-09-02',
  'trove-m365-email-archiving': '2026-09-02',
  'upgrade-to-officeconnect': '2026-09-02',
  'ssl-certificate-errors-dotnet': '2025-12-23',
  'email-infrastructure-guide': '2024-12-28',
  'why-email-infrastructure-is-not-just-another-server': '2024-12-27',
  'choosing-email-delivery-stack': '2026-01-16',
  'double-opt-in': '2024-12-20',
  'free-esp': '2024-12-18',
  'avoid-gmail-spam': '2024-12-16',
  'email-accounts-expire': '2024-12-15',
  'gmail-spam-reasons': '2024-12-14',
  'warming-email-list': '2024-12-13',
  'big-data-strategies': '2024-12-12',
  'shun-purchasing-list': '2024-12-11',
  'gmail-tabs-impact': '2024-12-10',
  'bulk-mail-best-practices': '2024-12-09',
  'unsubscribe-mistakes': '2024-12-08',
  'why-spam-folder': '2024-12-07',
  'deliverability-best-practices': '2024-12-06',
  'extend-outlook-storage-microsoft-365': '2024-12-14',
  'find-oldest-gmail-emails': '2025-12-07',
  'email-deliverability-best-practices': '2024-12-11',
  'avoid-spam-filters': '2024-12-10',
  'build-email-list': '2024-12-09',
  'microsoft-365-vs-google-workspace': '2026-01-08',
};

const blogDescriptions: Record<string, string> = {
  'microsoft-365-outage-email-continuity': 'Microsoft 365 was down worldwide for about a day on 12–13 November 2026. How Trove.M365 Live Archive keeps mail, Teams chat and OneDrive reachable.',
  'access-archived-email-microsoft-365-outage': 'See how Trove.M365 lets teams open archived email during a Microsoft 365 outage, how it differs from cold storage, and how to test archive access.',
  'how-to-open-eml-file': 'Open an EML file in Outlook, Outlook on the web or free Thunderbird. Learn how to read exported email offline and troubleshoot missing content.',
  'm3c-quantum-transactional-email': 'Learn how transactional email supports OTPs, password resets, payment confirmations and application alerts, and what reliable delivery infrastructure requires.',
  'trove-m365-email-archiving': 'Learn why Microsoft 365 email archiving involves more than storage, including live archive access, search, retention, compliance, security and Microsoft 365 intelligence.',
  'upgrade-to-officeconnect': 'See where traditional business email hosting can fall short and how OfficeConnect combines email, file sharing, documents, tasks, meetings and identity management.',
  'email-infrastructure-guide': 'Learn how to design secure, scalable enterprise email infrastructure, including authentication, deliverability, capacity planning, compliance, and operating costs.',
  'why-email-infrastructure-is-not-just-another-server': 'Learn why email delivery depends on reputation, filtering, routing, compliance, monitoring and incident response—not simply running another server.',
  'choosing-email-delivery-stack': 'Compare in-house email infrastructure, global providers, and NetGains across control, compliance, deliverability, operational risk, and long-term cost.',
  'ssl-certificate-errors-dotnet': 'Diagnose and correctly resolve SSL and TLS certificate validation errors in .NET without disabling security checks.',
  'double-opt-in': 'Learn how single and double opt-in affect sender reputation, list quality, engagement, and email deliverability.',
  'free-esp': 'Learn why free Gmail, Yahoo and Hotmail addresses can fail SPF, DKIM and DMARC checks in campaigns, and why an authenticated business domain is recommended.',
  'avoid-gmail-spam': 'Learn why suspicious URLs can trigger Gmail spam warnings and how broken links, blacklisted domains, redirects, URL shorteners and sender practices affect delivery.',
  'email-accounts-expire': 'Learn why email accounts become inactive or expire, how expired addresses create hard bounces, and why they should be removed from mailing lists.',
  'gmail-spam-reasons': 'Understand why Gmail may classify email as spam, including sender reputation, authentication, content and security problems, with steps to investigate each warning.',
  'warming-email-list': 'Learn how to reintroduce a cold email list, provide value before selling, warm subscribers over time and resume regular communication with a more engaged audience.',
  'big-data-strategies': 'Explore data-driven email marketing strategies for segmentation, personalization, testing, optimization, analytics and campaign reporting.',
  'shun-purchasing-list': 'Learn the risks of purchasing or renting email lists, including poor address quality, spam traps, blacklisting and sender-score damage, and why permission-based lists matter.',
  'gmail-tabs-impact': 'Explore how Gmail tabs organize promotional email, how they affect visibility and engagement, and why clicks, conversions and subscriber relationships matter beyond opens.',
  'bulk-mail-best-practices': 'Review bulk email practices for Yahoo and Gmail, including authentication, IP and domain setup, sending frequency, unsubscribes, bounce handling and list hygiene.',
  'unsubscribe-mistakes': 'Review email marketing practices that can drive unsubscribes, including excessive frequency, ignored preferences and irrelevant content, plus ways to address each issue.',
  'why-spam-folder': 'Learn how sender addresses, spam testing, HTML structure, content, links, domain reputation, list quality and sending consistency affect spam-folder placement.',
  'deliverability-best-practices': 'Review email deliverability practices covering content, CAN-SPAM footers, list hygiene, double opt-in, IP warming, client testing, subject lines and analytics.',
  'extend-outlook-storage-microsoft-365': 'Explore ways to manage or extend Outlook storage in Microsoft 365 using Online Archive, retention policies, mailbox cleanup and plan upgrades.',
  'find-oldest-gmail-emails': 'Learn how to find old Gmail messages with search operators, date filters, senders and labels, then archive, delete or organize the results.',
  'email-deliverability-best-practices': 'Improve email deliverability with guidance on content, active lists, authentication, IP warming, email-client testing, subject lines and analytics.',
  'avoid-spam-filters': 'Use email authentication, list hygiene, content practices, and sender reputation controls to keep legitimate marketing email out of spam.',
  'build-email-list': 'Learn 15 strategies for building a permission-based email list using lead magnets, optimized opt-in forms, double opt-in and subscriber engagement.',
  'microsoft-365-vs-google-workspace': 'Compare Microsoft 365 and Google Workspace across applications, collaboration, security, compliance, integrations, usability and budget considerations.',
};

const blogShareImages: Record<string, string> = {
  'access-archived-email-microsoft-365-outage': `${SITE_ORIGIN}/blog/diagrams/microsoft-365-outage-email-access.webp`,
  'how-to-open-eml-file': `${SITE_ORIGIN}/blog/diagrams/eml-file-open-options.webp`,
};

const blogTags: Record<string, string[]> = {
  'microsoft-365-outage-email-continuity': [
    'Microsoft 365',
    'email continuity',
    'Live Archive',
    'Trove.M365',
  ],
  'access-archived-email-microsoft-365-outage': [
    'Microsoft 365',
    'Exchange Online',
    'email archiving',
    'email continuity',
    'Trove.M365',
  ],
  'how-to-open-eml-file': [
    'EML files',
    'Outlook',
    'Thunderbird',
    'email archiving',
    'Trove.M365',
  ],
};

const routeAliases: Record<string, string> = {
  home: '/',
  landing: '/',
  about: '/about/',
  'Aboutus.html': '/about/',
  careers: '/careers/',
  'Careers.html': '/careers/',
  contact: '/contact/',
  solutions: '/solutions/',
  'Products.html': '/solutions/',
  privacypolicy: '/privacypolicy/',
  termsofservice: '/termsofservice/',
  cookiepolicy: '/cookiepolicy/',
  resellerpartner: '/resellerpartner/',
  pricingdemo: '/pricingdemo/',
  getstarted: '/getstarted/',
  blog: '/blog/',
  'resource/blog': '/blog/',
  documentation: '/resource/documentation/',
  'resource/documentation': '/resource/documentation/',
  supportcenter: '/resource/support-center/',
  'resource/support-center': '/resource/support-center/',
  emailarchitecture: '/resource/email-architecture/',
  'resource/email-architecture': '/resource/email-architecture/',
  emailarchitecturedocs: '/resource/email-architecture-docs/',
  'resource/email-architecture-docs': '/resource/email-architecture-docs/',
  quickfinder: '/resource/quick-finder/',
  'resource/quick-finder': '/resource/quick-finder/',
  microsoft365: '/service/microsoft365/',
  'service/microsoft365': '/service/microsoft365/',
  googleworkspace: '/service/google-workspace/',
  'service/google-workspace': '/service/google-workspace/',
  officeconnect: '/service/officeconnect/',
  'service/officeconnect': '/service/officeconnect/',
  'email-on-mobile-devices.html': '/service/officeconnect/',
  'email-administration.html': '/service/officeconnect/',
  smarthybrid: '/service/smarthybrid/',
  'service/smarthybrid': '/service/smarthybrid/',
  spamfence: '/service/spamfence/',
  'service/spamfence': '/service/spamfence/',
  wafence: '/service/wafence/',
  'service/wafence': '/service/wafence/',
  dlp: '/service/data-loss-prevention/',
  'service/data-loss-prevention': '/service/data-loss-prevention/',
  esigner: '/service/esigner-net/',
  'service/esigner-net': '/service/esigner-net/',
  m3c: '/service/m3c-quantum/',
  'service/m3c-quantum': '/service/m3c-quantum/',
  promo: '/service/m3c-promo/',
  'service/m3c-promo': '/service/m3c-promo/',
  trove: '/service/trove/',
  'service/trove': '/service/trove/',
  trovem365: '/service/trove-m365/',
  'service/trove-m365': '/service/trove-m365/',
  flexcloud: '/service/flexcloud-platform/',
  'service/flexcloud-platform': '/service/flexcloud-platform/',
  dnssync: '/service/dnssync/',
  'service/dnssync': '/service/dnssync/',
};

export const approvedCanonicalPaths = [
  ...Object.keys(staticRouteMetadata),
  ...blogSlugs.map((slug) => `/blog/${slug}/`),
];

export function getRouteMetadata(routeValue: string): RouteMetadata {
  const parsedPath = routeValue.startsWith('http')
    ? new URL(routeValue).pathname
    : routeValue.split('?')[0];
  const clean = parsedPath.replace(/^\/+|\/+$/g, '');

  const articleMatch = clean.match(/^blog\/([^/]+)$/);
  if (articleMatch && blogSlugs.includes(articleMatch[1] as (typeof blogSlugs)[number])) {
    const slug = articleMatch[1];
    const title = blogTitles[slug] || 'NetGains Blog';
    const usesApprovedSeoTitle =
      slug === 'microsoft-365-outage-email-continuity' ||
      slug === 'access-archived-email-microsoft-365-outage' ||
      slug === 'how-to-open-eml-file';
    const articleMetadata = route(
      `/blog/${slug}/`,
      usesApprovedSeoTitle ? title : `${title} | NetGains Blog`,
      blogDescriptions[slug] || `${title}. Expert guidance from NetGains on enterprise email, infrastructure, security, and deliverability.`,
      'article',
      blogDates[slug],
    );
    return {
      ...articleMetadata,
      author: slug === 'microsoft-365-outage-email-continuity'
        ? 'NetGains Technologies'
        : 'NetGains Team',
      shareImage: blogShareImages[slug] || articleMetadata.shareImage,
      tags: blogTags[slug],
      headline: blogHeadlines[slug],
    };
  }

  const canonicalPath = routeAliases[clean] || (clean ? `/${clean}/` : '/');
  const metadata = staticRouteMetadata[canonicalPath];
  if (metadata) return metadata;

  return {
    path: '',
    title: 'Page Not Found | NetGains Technologies',
    description: 'The requested page could not be found.',
    indexable: false,
    ogType: 'website',
    shareImage: DEFAULT_OG_IMAGE,
  };
}

export function getStructuredData(metadata: RouteMetadata): object[] {
  const canonical = metadata.path ? absoluteUrl(metadata.path) : SITE_ORIGIN;
  const isMicrosoft365OutageArticle =
    metadata.path === '/blog/access-archived-email-microsoft-365-outage/';
  const isMicrosoft365ContinuityArticle =
    metadata.path === '/blog/microsoft-365-outage-email-continuity/';
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'NetGains Technologies',
    url: `${SITE_ORIGIN}/`,
    logo: { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE },
  };

  const website = metadata.path === '/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: 'NetGains Technologies',
        url: `${SITE_ORIGIN}/`,
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      }
    : null;

  const segments = metadata.path.split('/').filter(Boolean);
  const currentBreadcrumbItem = {
    '@type': 'ListItem',
    position: 2,
    name: metadata.title.replace(/ \| .*$/, ''),
    item: canonical,
  };
  const breadcrumbItems = metadata.path.startsWith('/service/')
    ? [
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Solutions',
          item: absoluteUrl('/solutions/'),
        },
        { ...currentBreadcrumbItem, position: 3 },
      ]
    : metadata.path === '/resource/email-architecture-docs/'
      ? [
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Email Architecture',
            item: absoluteUrl('/resource/email-architecture/'),
          },
          { ...currentBreadcrumbItem, position: 3 },
        ]
      : metadata.path.startsWith('/resource/')
        ? [currentBreadcrumbItem]
        : segments.map((segment, index) => ({
            '@type': 'ListItem',
            position: index + 2,
            name: index === segments.length - 1
              ? metadata.title.replace(/ \| .*$/, '')
              : segment.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
            item: absoluteUrl(`/${segments.slice(0, index + 1).join('/')}/`),
          }));
  const breadcrumb = segments.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          ...breadcrumbItems,
        ],
      }
    : null;

  const article = metadata.ogType === 'article' && metadata.publishedAt
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${canonical}#blogposting`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        headline: metadata.headline || metadata.title.replace(/ \| NetGains Blog$/, ''),
        description: metadata.description,
        url: canonical,
        image: metadata.shareImage,
        datePublished: metadata.publishedAt,
        author: { '@type': 'Organization', name: metadata.author || 'NetGains Team' },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      }
    : null;

  const microsoft365OutageFaq = isMicrosoft365OutageArticle
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Can I open the Microsoft 365 Online Archive when Exchange Online is down?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Microsoft's In-Place Archive, also called Online Archive, depends on Exchange Online. When an Exchange Online outage prevents you from connecting to that service, both your primary mailbox and your In-Place Archive can be unavailable. A separately hosted Trove.M365 Live Archive gives you another way to reach previously captured mail.",
            },
          },
          {
            '@type': 'Question',
            name: 'Can I send a reply from Trove.M365 during an outage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, when outgoing mail is enabled on the archive mailbox. The reply goes out from its archive address and the sent copy stays in that mailbox. Test the route before an outage so staff know which address recipients will see.',
            },
          },
          {
            '@type': 'Question',
            name: 'When will delayed Microsoft 365 mail show up in the archive?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Microsoft has to deliver the message first. Trove can pick it up on a subsequent successful archive run if the mailbox and item are in scope. After service recovers, check for the messages your team expected to receive.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I restore email from Microsoft 365 Backup during an outage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Restoring requires an applicable restore point and the services needed to complete the restore. If your goal is to read a specific message immediately, check for an already readable copy in a local cache, an approved archive or an export.',
            },
          },
        ],
      }
    : null;

  const microsoft365ContinuityFaq = isMicrosoft365ContinuityArticle
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How can a company in India keep access to email during a Microsoft 365 outage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Keep Microsoft 365, and add a precaution: a Live Archive of every mailbox, held outside Microsoft. NetGains Trove.M365 keeps that copy in India, and each user opens it as a mailbox in Webmail or Outlook the moment Exchange Online stops.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is an email archive the same as email continuity?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Usually not. Most archives are compliance storage and are not built for daily use. Trove.M365 is a live archive on a full mail server, so the same copy serves compliance and keeps users working during an outage.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can users send and receive email while Exchange Online is down?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. Users send from their normal address on the mail server built into Trove.M365. New inbound mail reaches it either through SPAMFence, with no DNS change, or by switching the domain's MX records. The company chooses the route from its RPO and RTO targets.",
            },
          },
          {
            '@type': 'Question',
            name: 'Can users reach OneDrive files and Teams chat during an outage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Trove.M365 archives OneDrive files and Teams chat in real time alongside mail, and users can open them from the archive during an outage.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do users need new software?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. They use a browser for webmail, or add the mailbox as an IMAP account in the mail client they already have.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where is the data stored?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'In India, on NetGains FlexCloud, outside Microsoft. The archive does not sit in the Microsoft 365 tenant, which is why it stays reachable when Microsoft 365 does not.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do we know it will work on the day?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NetGains runs an outage drill on your tenant: a group of users works from Trove.M365 for an agreed period, and you measure the result against your RTO.',
            },
          },
        ],
      }
    : null;

  const officeConnect = metadata.path === '/service/officeconnect/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': `${canonical}#softwareapplication`,
        name: 'OfficeConnect',
        url: canonical,
        applicationCategory: 'BusinessApplication',
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        description: "OfficeConnect brings your team's mail, files, documents, tasks, and meetings into one secure workspace — so conversations stay connected, work keeps moving, and nothing gets lost along the way.",
        featureList: [
          'Business Mail',
          'OfficeDrive',
          'Docs, Sheets & Slides',
          'WorkHub',
          'Meetings',
          'NetGains ID',
        ],
        operatingSystem: 'Web browser',
      }
    : null;

  const spamFence = metadata.path === '/service/spamfence/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: 'SpamFence Email Security',
        url: canonical,
        serviceType: 'AI-driven email security',
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        description: 'SpamFence™ uses AI-driven behavioral analysis to catch sophisticated phishing and spam attacks from compromised trusted services — even when traditional security headers pass all checks.',
      }
    : null;

  const flexCloud = metadata.path === '/service/flexcloud-platform/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: 'FlexCloud Platform',
        url: canonical,
        serviceType: 'Fully managed private cloud infrastructure',
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        description: 'Enterprise-grade platform with high availability, security, and compliance',
      }
    : null;

  const dnsSync = metadata.path === '/service/dnssync/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': `${canonical}#softwareapplication`,
        name: 'DNSSync',
        url: canonical,
        applicationCategory: 'DeveloperApplication',
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        description: 'Eliminate single points of failure with intelligent multi-provider DNS synchronization. Unify DNS management across AWS Route53, Cloudflare, Google Cloud DNS, and Azure DNS from a single control plane.',
      }
    : null;

  const m3cQuantum = metadata.path === '/service/m3c-quantum/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': `${canonical}#softwareapplication`,
        name: 'M3C.quantum',
        url: canonical,
        applicationCategory: 'MessagingApplication',
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        description: 'M3C.quantum delivers your transactional emails with consistent 99.99% uptime SLA backed, real-time webhook updates, and powerful APIs. Built for developers who need speed, reliability, and control.',
        featureList: [
          'Multi-channel messaging (Email, SMS, WhatsApp)',
          'REST API with 99.99% uptime SLA',
          'DPDPA and Indian data residency compliance',
          'Real-time delivery analytics and tracking',
          'Intelligent channel failover',
          'Advanced deliverability optimization',
        ],
      }
    : null;

  const m3cFaq = metadata.path === '/service/m3c-quantum/'
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: m3cQuantumFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }
    : null;

  return [
    organization,
    website,
    breadcrumb,
    article,
    microsoft365OutageFaq,
    microsoft365ContinuityFaq,
    officeConnect,
    spamFence,
    flexCloud,
    dnsSync,
    m3cQuantum,
    m3cFaq,
  ].filter(Boolean) as object[];
}

export function absoluteUrl(path: string): string {
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

export function renderSitemap(): string {
  const urls = approvedCanonicalPaths
    .filter((path) => getRouteMetadata(path).indexable)
    .map((path) => `  <url>\n    <loc>${absoluteUrl(path)}</loc>\n  </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
