import { useState, useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { Microsoft365V2Page } from './pages/Microsoft365V2Page';
import { SolutionsPage } from './pages/SolutionsPage';
import { GoogleWorkspacePage } from './pages/GoogleWorkspacePage';
import { OfficeConnectPage } from './pages/OfficeConnectPage';
import { SmartHybridPage } from './pages/SmartHybridPage';
import { SpamFencePage } from './pages/SpamFencePage';
import { WaFencePage } from './pages/WaFencePage';
import { DLPPage } from './pages/DLPPage';
import { ESignerPage } from './pages/ESignerPage';
import { M3CPage } from './pages/M3CPage';
import { PromoPage } from './pages/PromoPage';
import { TrovePage } from './pages/TrovePage';
import { TroveM365Page } from './pages/TroveM365Page';
import { FlexCloudPage } from './pages/FlexCloudPage';
import { DNSSyncPage } from './pages/DNSSyncPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogArticle2Page } from './pages/BlogArticle2Page';
import { BlogArticleV2Page } from './pages/BlogArticleV2Page';
import { blogSlugs } from './utils/blogRoutes';
import { DocumentationPage } from './pages/DocumentationPage';
import { SupportCenterPage } from './pages/SupportCenterPage';
import { EmailArchitecturePage } from './pages/EmailArchitecturePage';
import { EmailArchitectureDocsPage } from './pages/EmailArchitectureDocsPage';
import { QuickFinderPage } from './pages/QuickFinderPage';
import { CareerPage } from './pages/CareerPage';
import { ContactPage } from './components/contact/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/TermsOfServicePage';
import { CookiePolicyPage } from './pages/CookiePolicyPage';
import { PricingDemoPage } from './pages/PricingDemoPage';
import { GetStartedPage } from './pages/GetStartedPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminAuthWrapper } from './components/admin/AdminAuthWrapper';
import { NotFoundPage } from './pages/NotFoundPage';
import { DebugPartnerPage } from './pages/DebugPartnerPage';
import { ResellerPartnerPage } from './pages/ResellerPartnerPage';
import { JobPostingsArchitecturePage } from './pages/JobPostingsArchitecturePage';
import { ChatWidget } from './components/chatbot/ChatWidget';
import { RouteHead } from './components/shared/RouteHead';

interface AppProps {
  initialUrl?: string;
}

// NetGains Application - Main Router Component
export default function App({ initialUrl }: AppProps = {}) {
  // Initialize from URL path
  const getInitialPage = () => {
    const url = initialUrl
      ? new URL(initialUrl, 'https://www.netgainstechnologies.com')
      : new URL(window.location.href);

    const pathname = url.pathname.substring(1).replace(/\/+$/, '');
    const search = url.search;
    
    // Combine pathname and search query for proper routing
    // This ensures query parameters like ?slug=... are preserved
    if (pathname && search) {
      return pathname + search;
    }
    return pathname || 'home';
  };

  const [currentPage, setCurrentPage] = useState<string>(getInitialPage());
  const [previousPage, setPreviousPage] = useState<string>('home');
  const [blogScrollPosition, setBlogScrollPosition] = useState<number>(0);

  // Redirect removed duplicate blog article to its canonical article
  useEffect(() => {
    if (currentPage === 'blog/avoid-spam-filters-email-marketing') {
      window.history.replaceState({}, '', '/blog/avoid-spam-filters/');
      setCurrentPage('blog/avoid-spam-filters');
      return;
    }

    if (currentPage === 'blog/deliverability-best-practices-2013') {
      window.history.replaceState({}, '', '/blog/deliverability-best-practices/');
      setCurrentPage('blog/deliverability-best-practices');
    }
  }, [currentPage]);

  // Disable browser's automatic scroll restoration
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto';
      }
    };
  }, []);

  // Scroll to top on EVERY page change - NO EXCEPTIONS
  useEffect(() => {
    // Detect if mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
      || window.innerWidth < 768 
      || ('ontouchstart' in window);
    
    // CRITICAL: Reset scroll on ALL possible containers (mobile browsers use different scroll containers)
    const resetScroll = () => {
      // Target 1: Window object (desktop)
      window.scrollTo(0, 0);
      
      // Target 2: Document element (html) - PRIMARY mobile scroll container
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
        document.documentElement.scrollLeft = 0;
      }
      
      // Target 3: Body element - SECONDARY mobile scroll container
      if (document.body) {
        document.body.scrollTop = 0;
        document.body.scrollLeft = 0;
      }
      
      // Target 4: Root element
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.scrollTop = 0;
        rootElement.scrollLeft = 0;
      }
      
      // Target 5: Main element
      const mainElement = document.querySelector('main');
      if (mainElement) {
        mainElement.scrollTop = 0;
        mainElement.scrollLeft = 0;
      }
      
      // Target 6: MOBILE SCROLL CONTAINER - The dedicated overflow-y-auto div
      const mobileScrollContainer = document.querySelector('.overflow-y-auto');
      if (mobileScrollContainer && mobileScrollContainer instanceof HTMLElement) {
        mobileScrollContainer.scrollTop = 0;
        mobileScrollContainer.scrollLeft = 0;
      }
      
      // Target 7: Any element with overflow-y: auto or scroll
      const scrollableElements = document.querySelectorAll('[style*="overflow"]');
      scrollableElements.forEach((el) => {
        if (el instanceof HTMLElement) {
          el.scrollTop = 0;
          el.scrollLeft = 0;
        }
      });
      
      // MOBILE ONLY: Additional aggressive resets for iOS Safari and Chrome Mobile
      if (isMobile) {
        // Force scroll using scrollTo with behavior instant
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        
        // iOS Safari specific - force layout reflow
        document.documentElement.style.scrollBehavior = 'auto';
        document.body.style.scrollBehavior = 'auto';
        
        // Trigger reflow by reading offsetHeight
        void document.documentElement.offsetHeight;
        void document.body.offsetHeight;
        
        // NUCLEAR OPTION: Use scrollIntoView to force scroll to top
        const header = document.querySelector('header');
        if (header) {
          header.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        }
        
        // Fallback: Scroll body into view
        if (document.body.firstElementChild) {
          document.body.firstElementChild.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        }
      }
    };
    
    // IMMEDIATE: Reset before any rendering
    resetScroll();
    
    // RAF 1: Reset after layout
    requestAnimationFrame(() => {
      resetScroll();
      
      // RAF 2: Reset after paint
      requestAnimationFrame(() => {
        resetScroll();
        
        // RAF 3: Reset after composite
        requestAnimationFrame(() => {
          resetScroll();
          
          // MOBILE ONLY: Extended delayed resets for stubborn mobile browsers
          if (isMobile) {
            const delays = [0, 10, 20, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000];
            
            delays.forEach((delay) => {
              setTimeout(() => {
                resetScroll();
              }, delay);
            });
          } else {
            // Desktop: Minimal delays
            const delays = [0, 50, 100];
            
            delays.forEach((delay) => {
              setTimeout(() => {
                resetScroll();
              }, delay);
            });
          }
        });
      });
    });
  }, [currentPage]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname.substring(1).replace(/\/+$/, '');
      const search = window.location.search;
      const fullPath = pathname && search ? pathname + search : (pathname || 'home');
      setCurrentPage(fullPath);
      
      // MOBILE ONLY: Force scroll reset on browser back/forward
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
        || window.innerWidth < 768 
        || ('ontouchstart' in window);
      
      if (isMobile) {
        // Immediate reset
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        
        // Delayed resets for mobile browsers
        requestAnimationFrame(() => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
          
          setTimeout(() => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
          }, 50);
        });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: string) => {
    // Detect if mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
      || window.innerWidth < 768 
      || ('ontouchstart' in window);
    
    // MOBILE ONLY: Lock scroll position at 0 BEFORE any state changes
    if (isMobile) {
      // Nuclear option: Temporarily lock scroll at top
      const preventScroll = (e: Event) => {
        e.preventDefault();
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      };
      
      // Lock scroll for 500ms during navigation
      window.addEventListener('scroll', preventScroll, { passive: false });
      setTimeout(() => {
        window.removeEventListener('scroll', preventScroll);
      }, 500);
    }
    
    // CRITICAL: Immediately reset scroll BEFORE state changes
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // MOBILE ONLY: Additional aggressive scroll reset
    if (isMobile) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
      
      // Force layout reflow
      void document.documentElement.offsetHeight;
      void document.body.offsetHeight;
    }
    
    // Handle empty string as home page
    if (page === '') {
      setPreviousPage(currentPage);
      setCurrentPage('home');
      // Immediately scroll to top when navigating
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // Use requestAnimationFrame to ensure it happens after menu closes
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        
        // MOBILE ONLY: Extra RAF for stubborn browsers
        if (isMobile) {
          requestAnimationFrame(() => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
          });
        }
      });
      
      try {
        window.history.pushState({}, '', '/');
      } catch (error) {
        console.error('Failed to push history state:', error);
      }
      return;
    }

    // Guard against null, undefined, or malformed values
    if (!page || typeof page !== 'string') {
      console.warn('Invalid page value passed to handleNavigate:', page);
      return;
    }

    // Guard against full URLs (external links should use window.location or <a> tags)
    if (page.startsWith('http://') || page.startsWith('https://') || page.startsWith('//')) {
      console.warn('External URL passed to handleNavigate, ignoring:', page);
      return;
    }

    // ALWAYS scroll to top immediately on navigation - NO EXCEPTIONS
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Use requestAnimationFrame to ensure it happens after menu closes
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // MOBILE ONLY: Additional RAF and delayed resets for stubborn mobile browsers
      if (isMobile) {
        requestAnimationFrame(() => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
          
          // Extra delayed reset for iOS Safari
          setTimeout(() => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
          }, 10);
        });
      } else {
        // Desktop: Single additional RAF
        requestAnimationFrame(() => {
          window.scrollTo(0, 0);
        });
      }
    });

    setPreviousPage(currentPage);
    setCurrentPage(page.replace(/^\/+/, '').replace(/\/+$/, ''));
    
    // Handle root path correctly - if page already starts with /, use it as-is
    const path = page.startsWith('/') ? page : `/${page}`;
    
    try {
      window.history.pushState({}, '', path);
    } catch (error) {
      console.error('Failed to push history state:', error, 'Path:', path);
    }
  };

  // Helper function to check if current page matches any legacy URL patterns
  const isLegacyCareerPage = () => {
    return currentPage === 'Careers.html' || currentPage === 'careers.html' || currentPage === 'UploadResume.html' || currentPage === 'uploadresume.html' || currentPage === 'careers';
  };

  const isLegacyAboutPage = () => {
    return currentPage === 'Aboutus.html' || currentPage === 'aboutus.html' || currentPage === 'about';
  };

  const isLegacyContactPage = () => {
    return currentPage === 'Contactus.html' || currentPage.startsWith('contact');
  };

  const isLegacySolutionsPage = () => {
    return currentPage === 'Services.html' || 
           currentPage === 'Products.html' || 
           currentPage === 'Products/bounce-mail-logger.html' ||
           currentPage === 'Products/enquiry-manager.html' ||
           currentPage === 'solutions';
  };

  const isLegacyPrivacyPage = () => {
    return currentPage === 'PrivayPolicy.html' || currentPage === 'privacypolicy';
  };

  const isLegacyOfficeConnectPage = () => {
    return currentPage === 'Business-Email-Service-Provider-in-Mumbai-India.html' ||
           currentPage === 'WebMail-service-provider-mumbai.html' ||
           currentPage === 'email-collaboration-tools-services.html' ||
           currentPage === 'email-on-mobile-devices.html' ||
           currentPage === 'email-administration.html' ||
           currentPage === 'Services/BusinessIntelligence.html' ||
           currentPage === 'service/officeconnect' ||
           currentPage === 'officeconnect';
  };

  const isLegacySpamFencePage = () => {
    return currentPage === 'antispam-spam-filtering.html' ||
           currentPage === 'SecureMail-service-provider-mumbai-india.html' ||
           currentPage === 'service/spamfence' ||
           currentPage === 'spamfence';
  };

  const isLegacyTrovePage = () => {
    return currentPage === 'email-archiving-solution-provider-mumbai-india.html' ||
           currentPage === 'service/trove' ||
           currentPage === 'trove';
  };

  const isLegacyFlexCloudPage = () => {
    return currentPage === 'cloud-email.html' ||
           currentPage === 'Services/data-center.html' ||
           currentPage === 'Services/datacenter/clouds-computing.html' ||
           currentPage === 'Services/Managed-Hosting-Services.html' ||
           currentPage === 'service/flexcloud-platform' ||
           currentPage === 'flexcloud';
  };

  const isLegacyGoogleWorkspacePage = () => {
    return currentPage === 'Services/GoogleAppsBackup.html' ||
           currentPage === 'service/google-workspace' ||
           currentPage === 'googleworkspace';
  };

  const isLegacyESignerPage = () => {
    return currentPage === 'Products/esigner-net.html' ||
           currentPage === 'service/esigner-net' ||
           currentPage === 'esigner';
  };

  const isLegacyM3CPage = () => {
    return currentPage === 'Products/multi-channel-communication-center.html' ||
           currentPage === 'service/m3c-quantum' ||
           currentPage === 'm3c';
  };

  const isLegacyPromoPage = () => {
    return currentPage === 'Services/Email-Marketing-Services.html' ||
           currentPage === 'service/m3c-promo' ||
           currentPage === 'promo';
  };

  const isLegacyMobileMarketingPage = () => {
    return currentPage === 'Services/OnlineMarketing/mobile-marketing.html' ||
           currentPage === 'service/mobile-marketing';
  };

  const isLegacyCertificatesPage = () => {
    return currentPage === 'Services/certificates.html' ||
           currentPage === 'service/certificates';
  };

  const isLegacyTestimonialsPage = () => {
    return currentPage === 'testimonial/Testimonial.html' ||
           currentPage === 'testimonials';
  };

  const isLegacyDNSSyncPage = () => {
    return currentPage === 'Services/domains.html' ||
           currentPage === 'Services/domains/domain-registration.html' ||
           currentPage === 'service/dnssync' ||
           currentPage === 'dnssync';
  };

  // Check for blog articles
  const isBlogArticle = currentPage.startsWith('resource/blog?') || currentPage.startsWith('blog?');
  const blogArticleSlug = isBlogArticle ? new URLSearchParams(currentPage.split('?')[1]).get('slug') : null;
  
  // Check for V2 blog articles (blogarticlev2?slug=article-name)
  const isBlogArticleV2 = currentPage.startsWith('blogarticlev2?') || currentPage.startsWith('article/');
  const blogV2Slug = currentPage.startsWith('blogarticlev2?') 
    ? new URLSearchParams(currentPage.split('?')[1]).get('slug') || ''
    : (currentPage.startsWith('article/') ? currentPage.replace('article/', '') : '');

  // Check for clean blog article URLs (/blog/article-slug/)
  const cleanBlogMatch = currentPage.match(/^blog\/([^/?#]+)\/?$/);
  const cleanBlogSlug = cleanBlogMatch ? cleanBlogMatch[1] : '';

  const isCleanBlogArticle =
    !!cleanBlogSlug && blogSlugs.includes(cleanBlogSlug as typeof blogSlugs[number]);

  // Check for contact page with preselected service
  const isContactPage = isLegacyContactPage();
  const preselectedService = currentPage.startsWith('contact?') 
    ? new URLSearchParams(currentPage.split('?')[1]).get('service') 
    : null;

  // Helper function to check if current page is a valid route
  const isValidRoute = () => {
    // Check all defined routes
    const validRoutes = [
      'home',
      'admin',
      'debugpartner',
      'service/microsoft365', 'microsoft365',
      'service/smarthybrid', 'smarthybrid',
      'service/wafence', 'wafence',
      'service/data-loss-prevention', 'dlp',
      'service/trove-m365', 'trovem365',
      'resource/blog', 'blog',
      'resource/documentation', 'documentation',
      'resource/support-center', 'supportcenter',
      'resource/email-architecture', 'emailarchitecture',
      'resource/email-architecture-docs', 'emailarchitecturedocs',
      'resource/quick-finder', 'quickfinder',
      'blogarticle',
      'blogarticle2',
      'termsofservice',
      'cookiepolicy',
      'pricingdemo',
      'getstarted',
      'resellerpartner',
      'job-postings-architecture',
      '404'
    ];

    // Check if it's an exact match with valid routes
    if (validRoutes.includes(currentPage)) {
      return true;
    }

    // Check if it matches any legacy page patterns
    if (isLegacyCareerPage() || isLegacyAboutPage() || isLegacyContactPage() || 
        isLegacySolutionsPage() || isLegacyPrivacyPage() || isLegacyOfficeConnectPage() ||
        isLegacySpamFencePage() || isLegacyTrovePage() || isLegacyFlexCloudPage() ||
        isLegacyGoogleWorkspacePage() || isLegacyESignerPage() || isLegacyM3CPage() ||
        isLegacyPromoPage() || isLegacyMobileMarketingPage() || isLegacyCertificatesPage() || isLegacyTestimonialsPage() || isLegacyDNSSyncPage()) {
      return true;
    }

    // Check for blog articles with query params
    if (isBlogArticle || isBlogArticleV2 || isCleanBlogArticle) {
      return true;
    }

    // Check for contact page with query params
    if (isContactPage) {
      return true;
    }

    return false;
  };

  const shouldShow404 = !isValidRoute();

  return (
    <>
      {currentPage === 'home' && <LandingPage key="home" onNavigate={handleNavigate} />}
      {isLegacySolutionsPage() && <SolutionsPage key="solutions" onNavigate={handleNavigate} />}
      
      {/* Service Routes - New /service/* structure with legacy route support */}
      {(currentPage === 'service/microsoft365' || currentPage === 'microsoft365') && <Microsoft365V2Page key="microsoft365" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyGoogleWorkspacePage() && <GoogleWorkspacePage key="googleworkspace" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyOfficeConnectPage() && <OfficeConnectPage key="officeconnect" onNavigate={handleNavigate} />}
      {(currentPage === 'service/smarthybrid' || currentPage === 'smarthybrid') && <SmartHybridPage key="smarthybrid" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacySpamFencePage() && <SpamFencePage key="spamfence" onNavigate={handleNavigate} previousPage={previousPage} />}
      {(currentPage === 'service/wafence' || currentPage === 'wafence') && <WaFencePage key="wafence" onNavigate={handleNavigate} />}
      {(currentPage === 'service/data-loss-prevention' || currentPage === 'dlp') && <DLPPage key="dlp" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyESignerPage() && <ESignerPage key="esigner" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyM3CPage() && <M3CPage key="m3c" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyPromoPage() && <PromoPage key="promo" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyMobileMarketingPage() && <PromoPage key="mobile-marketing" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyTrovePage() && <TrovePage key="trove" onNavigate={handleNavigate} previousPage={previousPage} />}
      {(currentPage === 'service/trove-m365' || currentPage === 'trovem365') && <TroveM365Page key="trovem365" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyFlexCloudPage() && <FlexCloudPage key="flexcloud" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyDNSSyncPage() && <DNSSyncPage key="dnssync" onNavigate={handleNavigate} previousPage={previousPage} />}
      {isLegacyCertificatesPage() && <DNSSyncPage key="certificates" onNavigate={handleNavigate} previousPage={previousPage} />}
      
      {/* Resource Routes - New /resource/* structure with legacy route support */}
      {(currentPage === 'resource/blog' || currentPage === 'blog' || isBlogArticle) && <BlogPage key={currentPage} onNavigate={handleNavigate} initialArticle={blogArticleSlug || undefined} onSaveScrollPosition={setBlogScrollPosition} />}
      {(currentPage === 'resource/documentation' || currentPage === 'documentation') && <DocumentationPage key="documentation" onNavigate={handleNavigate} />}
      {(currentPage === 'resource/support-center' || currentPage === 'supportcenter') && <SupportCenterPage key="supportcenter" onNavigate={handleNavigate} />}
      {(currentPage === 'resource/email-architecture' || currentPage === 'emailarchitecture') && <EmailArchitecturePage key="emailarchitecture" onNavigate={handleNavigate} />}
      {(currentPage === 'resource/email-architecture-docs' || currentPage === 'emailarchitecturedocs') && <EmailArchitectureDocsPage key="emailarchitecturedocs" onNavigate={handleNavigate} />}
      {(currentPage === 'resource/quick-finder' || currentPage === 'quickfinder') && <QuickFinderPage key="quickfinder" onNavigate={handleNavigate} />}
      
      {/* Other Pages */}
      {currentPage === 'blogarticle' && <BlogArticlePage key="blogarticle" onNavigate={handleNavigate} />}
      {currentPage === 'blogarticle2' && <BlogArticle2Page key="blogarticle2" onNavigate={handleNavigate} />}
      {isBlogArticleV2 && <BlogArticleV2Page key={currentPage} onNavigate={handleNavigate} slug={blogV2Slug} />}
      {isCleanBlogArticle && (
        <BlogArticleV2Page
          key={currentPage}
          onNavigate={handleNavigate}
          slug={cleanBlogSlug}
        />
     )}
      {isLegacyCareerPage() && <CareerPage key="careers" onNavigate={handleNavigate} />}
      {isContactPage && <ContactPage key={currentPage} onNavigate={handleNavigate} preselectedService={preselectedService} previousPage={previousPage} />}
      {isLegacyPrivacyPage() && <PrivacyPolicyPage key="privacypolicy" onNavigate={handleNavigate} />}
      {currentPage === 'termsofservice' && <TermsOfServicePage key="termsofservice" onNavigate={handleNavigate} />}
      {currentPage === 'cookiepolicy' && <CookiePolicyPage key="cookiepolicy" onNavigate={handleNavigate} />}
      {currentPage === 'pricingdemo' && <PricingDemoPage key="pricingdemo" onNavigate={handleNavigate} />}
      {currentPage === 'getstarted' && <GetStartedPage key="getstarted" onNavigate={handleNavigate} />}
      {currentPage === 'resellerpartner' && <ResellerPartnerPage key="resellerpartner" onNavigate={handleNavigate} />}
      {currentPage === 'job-postings-architecture' && <JobPostingsArchitecturePage key="job-postings-architecture" />}
      {currentPage === 'admin' && (
        <AdminAuthWrapper key="admin" onNavigate={handleNavigate}>
          <AdminDashboard onNavigate={handleNavigate} />
        </AdminAuthWrapper>
      )}
      {isLegacyAboutPage() && <AboutPage key="about" onNavigate={handleNavigate} />}
      {isLegacyTestimonialsPage() && <AboutPage key="testimonials" onNavigate={handleNavigate} />}
      {currentPage === 'debugpartner' && <DebugPartnerPage key="debugpartner" onNavigate={handleNavigate} />}
      {currentPage !== 'admin' && <ChatWidget onNavigate={handleNavigate} />}
      {shouldShow404 && <NotFoundPage key="404" onNavigate={handleNavigate} />}
      <RouteHead route={currentPage} />
    </>
  );
}
