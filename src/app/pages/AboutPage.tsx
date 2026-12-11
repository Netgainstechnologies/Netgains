import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { MessageSquare, Shield, Zap, ChevronRight } from 'lucide-react';
import { TypingAnimation } from '../components/about/TypingAnimation';

interface AboutPageProps {
  onNavigate?: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeSection, setActiveSection] = useState('messaging');
  const { scrollY } = useScroll();
  
  // Parallax effect for hero background
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // IntersectionObserver for active section tracking
  useEffect(() => {
    const sections = ['messaging', 'compliance', 'clients', 'delivery', 'values'];
    
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Section becomes active when 50% visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    // Cleanup
    return () => {
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Account for sticky header offset (96px = lg:top-24)
      const headerOffset = 96;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToContent = () => {
    const element = document.getElementById('mission-section');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <SEOHead
        title="About NetGains - Enterprise Messaging & Compliance Solutions for Financial Institutions"
        description="NetGains Technologies delivers mission-critical messaging, compliance hosting, and scalable infrastructure solutions for financial institutions worldwide. Learn about our commitment to enterprise-grade technology."
      />
      
      <div className="min-h-screen bg-white about-us-page">
        <Header onNavigate={onNavigate} activeService="" />
        
        <main className="about-page-main" style={{ overflow: 'visible' }}>
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              { label: 'About Us' }
            ]}
            onNavigate={onNavigate}
          />

          {/* Hero Section - Full Width with Parallax */}
          <section className="relative min-h-[calc(100vh-96px)] overflow-hidden bg-gray-900">
            {/* Parallax Background */}
            <motion.div 
              className="absolute inset-0 bg-cover bg-center will-change-transform"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1506399441630-774ef431470f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwbmV0d29yayUyMGRhdGElMjBjZW50ZXJ8ZW58MXx8fHwxNzY4ODI2NDI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                y: heroY,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/95 via-gray-900/90 to-gray-900/95" />
            
            {/* Hero Content with Fade-in Animation */}
            <motion.div 
              className="relative max-w-7xl mx-auto px-6 sm:px-6 flex flex-col justify-center items-start py-20 sm:py-24 lg:py-32"
              style={{ opacity: heroOpacity }}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-5xl leading-tight">
                  Empowering Enterprise Messaging & Compliance Technology
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h2 className="text-xl sm:text-2xl text-gray-200 mb-6 sm:mb-8 max-w-3xl font-normal">
                  Mission-critical solutions for financial institutions worldwide
                </h2>
              </motion.div>

              {/* 3 Bullet Points with Icons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap items-center gap-6 mb-8 text-white"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-[#E53E3E] flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg">Enterprise Messaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-[#38A169] flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg">Compliance Hosting</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-[#F6E05E] flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-gray-900" />
                  </div>
                  <span className="text-lg">Scalable Applications</span>
                </div>
              </motion.div>

              {/* CTA Button with Zoho-styled Hover */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <button
                  onClick={scrollToContent}
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-[#E53E3E] hover:bg-[#E53E3E] transition-all duration-300"
                >
                  Learn Our Story
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </motion.div>
          </section>

          {/* Mission Statement Section - Centered */}
          <section id="mission-section" className="bg-white py-20 sm:py-24 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-4 font-medium">Our Philosophy</p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  <span className="flex flex-wrap items-center justify-center gap-x-3">
                    <span className="inline-block">Technology is our</span>
                    <span 
                      className="inline-flex justify-center" 
                      style={{ 
                        minWidth: '16em',
                        maxWidth: '16em',
                        textAlign: 'center' 
                      }}
                    >
                      <TypingAnimation 
                        words={[
                          'engineering',
                          'reliability',
                          'compliance',
                          'innovation',
                          'integrity',
                          'messaging',
                          'scalability',
                          'mission-critical systems',
                          'enterprise solutions',
                          'secure platforms'
                        ]}
                        className="text-[#0060b4]"
                      />
                    </span>
                  </span>
                </h2>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  At NetGains, we believe that technology should be reliable, secure, and purposeful. 
                  We don't just build software—we engineer solutions that stand the test of time. 
                  Our focus on innovation, coupled with an unwavering commitment to enterprise reliability, 
                  enables us to deliver mission-critical systems that financial institutions and regulated 
                  industries depend on every single day.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Two-Column Section: Sticky Navigation + Content Blocks */}
          <section 
            className="bg-white py-16 px-4 about-sticky-section"
            style={{
              position: 'relative',
              overflow: 'visible',
              isolation: 'isolate'
            }}
          >
            {/* Inner Container - No overflow constraints */}
            <div 
              className="max-w-7xl mx-auto about-us-layout"
              style={{
                position: 'relative',
                overflow: 'visible'
              }}
            >
              {/* Horizontal Layout - Two direct children for sticky behavior */}
              <div className="space-y-16">
          
          {/* Section 1: Enterprise-Grade Messaging Solutions */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E53E3E] to-[#c13030] flex items-center justify-center flex-shrink-0 shadow-lg">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Enterprise-Grade Messaging Solutions
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-[#E53E3E] to-[#c13030] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-5 text-gray-600 leading-relaxed text-lg pl-0 lg:pl-[84px]">
              <p>
                NetGains specializes in building robust, scalable enterprise messaging infrastructure 
                designed for mission-critical operations. Our messaging platforms support high-volume 
                transactional communications, automated workflow notifications, and secure internal 
                collaboration tools used by banks, insurance companies, and financial service providers 
                worldwide.
              </p>
              <p>
                From email delivery systems to real-time messaging APIs, we architect solutions that 
                guarantee uptime, deliverability, and security. Our enterprise messaging solutions 
                integrate seamlessly with existing IT ecosystems, including Microsoft 365, Google 
                Workspace, and custom-built applications, ensuring zero disruption to business operations.
              </p>
              <p>
                With advanced spam filtering, threat detection, and data loss prevention capabilities, 
                our messaging infrastructure protects sensitive financial data while maintaining 
                regulatory compliance across multiple jurisdictions. We understand that for financial 
                institutions, every message matters—and our technology ensures they're delivered 
                securely, on time, every time.
              </p>
            </div>
          </div>

          {/* Section 2: Compliance-Driven Hosting & Infrastructure */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#38A169] to-[#2d8555] flex items-center justify-center flex-shrink-0 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Compliance-Driven Hosting & Infrastructure
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-[#38A169] to-[#2d8555] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-5 text-gray-600 leading-relaxed text-lg pl-0 lg:pl-[84px]">
              <p>
                In regulated industries, compliance isn't optional—it's fundamental. NetGains provides 
                compliance-driven hosting solutions that meet the stringent requirements of financial 
                regulators, data protection authorities, and industry standards bodies. Our infrastructure 
                is designed from the ground up with security, auditability, and regulatory adherence at 
                its core.
              </p>
              <p>
                We maintain geographically distributed data centers with full redundancy, disaster recovery 
                capabilities, and 24/7 monitoring to ensure business continuity. Our hosting platforms 
                support SOC 2, ISO 27001, GDPR, and industry-specific compliance frameworks, providing 
                the documentation, controls, and transparency that auditors and regulators demand.
              </p>
              <p>
                Whether you're managing customer financial data, processing transactions, or storing 
                sensitive business intelligence, our compliance-driven infrastructure provides the 
                foundation for secure, reliable operations. We handle the complexity of regulatory 
                compliance so you can focus on growing your business with confidence.
              </p>
            </div>
          </div>

          {/* Section 3: Global Financial Clients & Institutions */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#162e6b] flex items-center justify-center flex-shrink-0 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Global Financial Clients & Institutions
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-[#1E3A8A] to-[#162e6b] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-5 text-gray-600 leading-relaxed text-lg pl-0 lg:pl-[84px]">
              <p>
                For over 20 years, NetGains has been the trusted technology partner for financial 
                institutions operating in complex, high-stakes environments. Our client portfolio includes 
                investment banks, asset management firms, insurance companies, fintech startups, and 
                Fortune 500 enterprises that demand nothing less than excellence.
              </p>
              <p>
                We've earned this trust by consistently delivering secure, scalable solutions that meet 
                the unique challenges of the financial sector. From high-frequency trading firms requiring 
                millisecond-level performance to global banks managing millions of daily transactions, 
                our technology scales to meet the most demanding requirements without compromise.
              </p>
              <p>
                Our deep understanding of financial services workflows, regulatory landscapes, and 
                industry best practices allows us to anticipate client needs and proactively solve 
                problems before they arise. We don't just provide technology—we become an extension 
                of your team, committed to your success in an increasingly competitive marketplace.
              </p>
            </div>
          </div>

          {/* Section 4: End-to-End Delivery Focus */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F6E05E] to-[#d4c04d] flex items-center justify-center flex-shrink-0 shadow-lg">
                <Zap className="w-8 h-8 text-[#7a6100]" />
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  End-to-End Delivery Focus
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-[#F6E05E] to-[#d4c04d] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-5 text-gray-600 leading-relaxed text-lg pl-0 lg:pl-[84px]">
              <p>
                NetGains takes full ownership of project delivery from initial consultation through 
                deployment, optimization, and ongoing support. Our end-to-end approach ensures seamless 
                integration, predictable timelines, and measurable business outcomes. We don't hand off 
                projects to third parties—our in-house team of engineers, architects, and support 
                specialists manage every phase of implementation.
              </p>
              <p>
                This comprehensive delivery model includes requirements analysis, solution design, 
                infrastructure provisioning, data migration, testing, training, and post-launch support. 
                We use proven project management methodologies and maintain transparent communication 
                throughout the engagement, ensuring stakeholders remain informed and aligned at every step.
              </p>
              <p>
                Our commitment to end-to-end delivery extends beyond the initial launch. We provide 
                continuous monitoring, performance optimization, security updates, and strategic guidance 
                to ensure your technology investment continues to deliver value year after year. When you 
                partner with NetGains, you gain a dedicated team focused exclusively on your success.
              </p>
            </div>
          </div>

          {/* Section 5: Commitment to Integrity, Innovation & Excellence */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E53E3E] to-[#c13030] flex items-center justify-center flex-shrink-0 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Commitment to Integrity, Innovation & Excellence
                </h2>
                <div className="w-24 h-1.5 bg-gradient-to-r from-[#E53E3E] to-[#c13030] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-5 text-gray-600 leading-relaxed text-lg pl-0 lg:pl-[84px]">
              <p>
                Integrity is the foundation of everything we do. In an industry where trust is paramount, 
                we maintain the highest ethical standards in our business practices, technology development, 
                and client relationships. We protect your data as if it were our own, honor our commitments, 
                and operate with complete transparency in all our dealings.
              </p>
              <p>
                Innovation drives us forward. While we respect proven technologies and established best 
                practices, we continuously invest in research, development, and emerging technologies 
                that can provide competitive advantages to our clients. Our engineering team stays at 
                the forefront of cloud architecture, security protocols, and automation frameworks, 
                ensuring our solutions leverage the latest advancements without sacrificing stability.
              </p>
              <p>
                Excellence is our standard, not our aspiration. From code quality to customer service, 
                we refuse to accept mediocrity. Our 99.9% uptime guarantee, rapid response times, and 
                meticulous attention to detail reflect our unwavering commitment to delivering the best 
                possible outcomes for every client, every project, every time. When you choose NetGains, 
                you choose a partner dedicated to your long-term success.
              </p>
            </div>
          </div>

        </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-br from-gray-50 to-white py-20 px-4">
            <motion.div
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Partner with NetGains
              </h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                Discover how our enterprise messaging, compliance hosting, and mission-critical 
                infrastructure solutions can transform your financial technology operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onNavigate?.('contact')}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E53E3E] text-white font-semibold rounded-lg hover:bg-[#c53030] transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Contact Us
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate?.('solutions')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg border-2 border-gray-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-all duration-300"
                >
                  View Solutions
                </button>
              </div>
            </motion.div>
          </section>
        </main>
        
        <Footer onNavigate={onNavigate} />
      </div>
    </>
  );
}