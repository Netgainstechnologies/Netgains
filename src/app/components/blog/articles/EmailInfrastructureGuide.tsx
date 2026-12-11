import { BlogLayout } from '../BlogLayout';
import { 
  Introduction, 
  BlogSection, 
  SectionHeader, 
  SectionDivider,
  QuoteCallout,
  HighlightBox,
  KeyPointsList,
  StatCard,
  TwoColumnLayout,
  PricingCard
} from '../BlogSection';
import { 
  Shield, 
  AlertTriangle, 
  Server, 
  Database, 
  Mail,
  Lock,
  Settings,
  TrendingUp,
  CheckCircle,
  Target,
  Lightbulb,
  Zap,
  AlertCircle,
  Users
} from 'lucide-react';

interface EmailInfrastructureGuideProps {
  onBack: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
  nextTitle?: string;
  previousTitle?: string;
  nextExcerpt?: string;
  previousExcerpt?: string;
  slug?: string;
}

export function EmailInfrastructureGuide({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt, slug }: EmailInfrastructureGuideProps) {
  return (
    <BlogLayout
      title="Building Enterprise Email Infrastructure: A Complete Guide"
      subtitle="How modern businesses are scaling reliable, secure email delivery systems"
      author="NetGains Team"
      date="December 28, 2024"
      readTime="15 min"
      category="Email Infrastructure"
      slug={slug}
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
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
        /* Apply ONLY to this blog's all text content */
        #email-infrastructure-guide-content p,
        #email-infrastructure-guide-content li,
        #email-infrastructure-guide-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
        #email-infrastructure-guide-content div {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 160% !important;
        }
        
        /* Main section headings */
        #email-infrastructure-guide-content h1,
        #email-infrastructure-guide-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.5rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
        }
        
        /* Make subheadings bold */
        #email-infrastructure-guide-content h3,
        #email-infrastructure-guide-content h4 {
          font-weight: 700 !important;
        }
        
        /* Drop cap for first paragraph's first letter */
        #email-infrastructure-guide-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>
      
      <div id="email-infrastructure-guide-content">

        {/* Introduction Section - Clearly Separated */}
        <Introduction>
          <p className="mb-4 first-paragraph">
            <strong>Email infrastructure is the backbone of modern business communication.</strong> Whether you're sending 
            transactional emails, marketing campaigns, or critical system notifications, your email delivery 
            system must be reliable, secure, and scalable.
          </p>

          <p>
            In this comprehensive guide, we'll walk through the <strong>essential components of enterprise email 
            infrastructure, common pitfalls to avoid, and best practices</strong> for building a system that grows 
            with your business.
          </p>
        </Introduction>

        {/* Table of Contents */}
        <BlogSection variant="white">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Table of Contents
            </h2>

            <ol className="space-y-2">
              <li className="flex gap-2">
                <span className="font-medium text-gray-700">1.</span>
                <a 
                  href="#infrastructure-components" 
                  style={{ color: '#0060b4' }}
                  className="hover:underline cursor-pointer"
                >
                  Understanding Email Infrastructure Components
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium text-gray-700">2.</span>
                <a 
                  href="#hidden-cost" 
                  style={{ color: '#0060b4' }}
                  className="hover:underline cursor-pointer"
                >
                  The Hidden Cost of Poor Email Infrastructure
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium text-gray-700">3.</span>
                <a 
                  href="#authentication" 
                  style={{ color: '#0060b4' }}
                  className="hover:underline cursor-pointer"
                >
                  Authentication: The Foundation of Deliverability
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium text-gray-700">4.</span>
                <a 
                  href="#cost-comparison" 
                  style={{ color: '#0060b4' }}
                  className="hover:underline cursor-pointer"
                >
                  Cost Comparison: Build vs. Buy
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium text-gray-700">5.</span>
                <a 
                  href="#best-practices" 
                  style={{ color: '#0060b4' }}
                  className="hover:underline cursor-pointer"
                >
                  5 Best Practices for Enterprise Email Systems
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium text-gray-700">6.</span>
                <a 
                  href="#making-choice" 
                  style={{ color: '#0060b4' }}
                  className="hover:underline cursor-pointer"
                >
                  Making the Right Choice for Your Business
                </a>
              </li>
            </ol>
          </div>
        </BlogSection>

        {/* Key Statistics - Visual Impact */}
        <div className="grid md:grid-cols-3 gap-6 my-12">
          <StatCard 
            value="99.9%" 
            label="Uptime Required" 
            icon={<TrendingUp className="w-6 h-6" />}
          />

          <StatCard 
            value="2.5B" 
            label="Daily Emails Sent" 
            icon={<Mail className="w-6 h-6" />}
          />

          <StatCard 
            value="<100ms" 
            label="Avg Response Time" 
            icon={<Zap className="w-6 h-6" />}
          />
        </div>

        <SectionDivider />

        {/* Section 1: White Background */}
        <BlogSection variant="white" id="infrastructure-components">
          <SectionHeader>
            Understanding Email Infrastructure Components
          </SectionHeader>
          
          <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
            A robust email infrastructure consists of multiple interconnected systems working together 
            to ensure reliable delivery. Let's break down the <strong>core components.</strong>
          </p>

          <KeyPointsList
            variant="number"
            points={[
              "SMTP Servers - Handle the actual sending and routing of emails",
              "Authentication Systems - SPF, DKIM, and DMARC for sender verification",
              "Queue Management - Ensures emails are delivered even during traffic spikes",
              "Monitoring & Analytics - Real-time tracking of delivery, bounces, and engagement",
              "IP Reputation Management - Maintaining sender reputation across ISPs"
            ]}
          />

          <HighlightBox 
            variant="blue" 
            icon={<Shield className="w-6 h-6" />}
            title="Why This Matters"
          >
            <p className="font-semibold">
              Each component plays a critical role in deliverability. A weakness in any layer can result 
              in emails landing in spam, delayed delivery, or complete rejection by receiving servers.
            </p>
          </HighlightBox>
        </BlogSection>

        <SectionDivider />

        {/* Section 2: Gray Background - Alternating */}
        <BlogSection variant="gray" id="hidden-cost">
          <SectionHeader>
            The Hidden Cost of Poor Email Infrastructure
          </SectionHeader>

          <TwoColumnLayout
            left={
              <div>
                <p className="text-gray-900 font-semibold mb-4 leading-relaxed">
                  Many businesses underestimate the operational burden of managing email infrastructure 
                  in-house. The costs extend far beyond server expenses.
                </p>

                <p className="text-gray-900 font-semibold leading-relaxed">
                  From DNS configuration to IP warming strategies, deliverability requires constant 
                  attention and expertise that most engineering teams don't have bandwidth for.
                </p>
              </div>
            }

            right={
              <div className="space-y-4">
                <div className="bg-white border border-gray-200 rounded-lg p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <AlertCircle className="w-5 h-5 text-[#CE2232]" />
                    <h4 className="font-semibold text-gray-900">Development Time</h4>
                  </div>
                  <p className="text-sm text-gray-900 font-semibold">
                    3-6 months to build, ongoing maintenance
                  </p>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="w-5 h-5 text-[#CE2232]" />
                    <h4 className="font-semibold text-gray-900">Team Resources</h4>
                  </div>
                  <p className="text-sm text-gray-900 font-semibold">
                    2-3 engineers dedicated to email ops
                  </p>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-lg p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <Server className="w-5 h-5 text-[#CE2232]" />
                    <h4 className="font-semibold text-gray-900">Infrastructure Costs</h4>
                  </div>
                  <p className="text-sm text-gray-900 font-semibold">
                    Servers, IPs, monitoring, and backup systems
                  </p>
                </div>
              </div>
            }
          />

          <QuoteCallout author="Sarah Chen" role="VP of Engineering, TechCorp">
            We spent 6 months building our own email system. Within a year, we realized the 
            operational overhead wasn't worth it. Switching to a managed solution freed up our 
            team to focus on our core product.
          </QuoteCallout>
        </BlogSection>

        <SectionDivider />

        {/* Section 3: Blue Background */}
        <BlogSection variant="blue" id="authentication">
          <SectionHeader>
            Authentication: The Foundation of Deliverability
          </SectionHeader>

          <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
            <strong>Email authentication isn't optional anymore.</strong> Gmail and Yahoo now require SPF, DKIM, and 
            DMARC for all bulk senders. Without proper authentication, your emails simply won't deliver.
          </p>

          <div className="grid md:grid-cols-3 gap-6 my-8">
            <HighlightBox variant="blue" icon={<Lock className="w-5 h-5" />} title="SPF">
              <p className="text-sm font-semibold">
                Specifies which servers can send email from your domain. Essential first step.
              </p>
            </HighlightBox>

            <HighlightBox variant="green" icon={<CheckCircle className="w-5 h-5" />} title="DKIM">
              <p className="text-sm font-semibold">
                Cryptographically signs emails to verify authenticity and prevent tampering.
              </p>
            </HighlightBox>

            <HighlightBox variant="yellow" icon={<Shield className="w-5 h-5" />} title="DMARC">
              <p className="text-sm font-semibold">
                Tells receivers what to do when SPF/DKIM checks fail. Critical for security.
              </p>
            </HighlightBox>
          </div>

          <HighlightBox 
            variant="red" 
            icon={<AlertCircle className="w-6 h-6" />} 
            title="Critical Deadline"
          >
            <p className="font-semibold">
              <strong>As of February 2024</strong>, Gmail and Yahoo require DMARC authentication for 
              senders of 5,000+ emails per day. Non-compliant emails are automatically rejected.
            </p>
          </HighlightBox>
        </BlogSection>

        <SectionDivider />

        {/* Section 4: Pricing Comparison */}
        <BlogSection variant="white" id="cost-comparison">
          <SectionHeader>
            Cost Comparison: Build vs. Buy
          </SectionHeader>

          <p className="text-gray-900 font-semibold mb-8 leading-relaxed">
            Understanding the true cost of email infrastructure helps make informed decisions. 
            Here's a realistic comparison for a growing B2B SaaS company sending 500K emails/month.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-8">

            {/* Self-Hosted Solution - Hardcoded INR pricing */}
            <div className="rounded-xl p-8 border-2 bg-white border-gray-200 shadow-sm">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Self-Hosted Solution
              </h3>
              
              {/* <div className="mb-6">
                <div className="inline-flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-gray-900">
                      ₹2,95,000
                    </span>
                    <span className="text-xl text-gray-600">
                      /month
                    </span>
                  </div>
                </div>
              </div> */}

              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-lg">✓</span>
                  <span>Server infrastructure & IPs</span>
                </li>

                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-lg">✓</span>
                  <span>2-3 dedicated engineers</span>
                </li>

                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-lg">✓</span>
                  <span>Monitoring & alerting systems</span>
                </li>

                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-lg">✓</span>
                  <span>Ongoing maintenance & updates</span>
                </li>

                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-lg">✓</span>
                  <span>IP warming & reputation mgmt</span>
                </li>

                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-lg">✓</span>
                  <span>24/7 on-call rotation</span>
                </li>
              </ul>
            </div>

            {/* NetGains Managed Platform - Custom hardcoded INR pricing */}
            <div className="rounded-xl p-8 border-2 bg-[#0060b4] border-[#0060b4] text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-white">
                NetGains Managed Platform
              </h3>
              
              {/* <div className="mb-6">
                <div className="inline-flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-bold" style={{ color: '#1A1A1A' }}>
                      ₹24,800
                    </span>
                    <span className="text-xl font-semibold" style={{ color: '#1A1A1A' }}>
                      /month
                    </span>
                  </div>
                </div>
              </div> */}

              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-white/90">
                  <span className="text-lg">✓</span>
                  <span>Fully managed infrastructure</span>
                </li>

                <li className="flex items-start gap-2 text-white/90">
                  <span className="text-lg">✓</span>
                  <span>Built-in authentication (SPF/DKIM/DMARC)</span>
                </li>

                <li className="flex items-start gap-2 text-white/90">
                  <span className="text-lg">✓</span>
                  <span>Automatic IP reputation management</span>
                </li>

                <li className="flex items-start gap-2 text-white/90">
                  <span className="text-lg">✓</span>
                  <span>Real-time analytics & monitoring</span>
                </li>

                <li className="flex items-start gap-2 text-white/90">
                  <span className="text-lg">✓</span>
                  <span>99.9% uptime SLA</span>
                </li>

                <li className="flex items-start gap-2 text-white/90">
                  <span className="text-lg">✓</span>
                  <span>Expert support included</span>
                </li>
              </ul>
            </div>
          </div>

          <HighlightBox 
            variant="green" 
            icon={<TrendingUp className="w-6 h-6" />} 
            title="ROI Calculation"
          >
            <p className="mb-2 font-semibold">
              By switching to a managed email platform, most teams save <strong>90% on infrastructure 
              costs</strong> while improving deliverability by 15-25%.
            </p>

            <p className="text-sm text-gray-900 font-semibold">
              More importantly, engineering teams can redirect 200+ hours per month toward core 
              product development instead of email operations.
            </p>
          </HighlightBox>
        </BlogSection>

        <SectionDivider />

        {/* Section 5: Best Practices */}
        <BlogSection variant="highlight" id="best-practices">
          <SectionHeader>
            5 Best Practices for Enterprise Email Systems
          </SectionHeader>

          <div className="space-y-6 my-8">

            <div className="bg-white rounded-lg p-6 border-l-4 border-[#0060b4]">
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                1. Separate Transactional & Marketing Email
              </h3>

              <p className="text-gray-700 font-semibold leading-relaxed">
                Use different IP pools and subdomains for transactional emails (password resets, receipts) 
                versus marketing campaigns. This protects critical email delivery if marketing reputation suffers.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-[#219E4A]">
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                2. Implement Proper Queue Management
              </h3>

              <p className="text-gray-700 font-semibold leading-relaxed">
                Email queues should handle traffic spikes gracefully, retry failed sends with exponential 
                backoff, and prioritize time-sensitive messages. Poor queue management leads to delayed delivery.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-[#F9B21D]">
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                3. Monitor Reputation Metrics Daily
              </h3>

              <p className="text-gray-700 font-semibold leading-relaxed">
                Track bounce rates, complaint rates, and spam trap hits across all major ISPs. A sudden 
                spike in any metric can tank your sender reputation within hours.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-[#0060b4]">
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                4. Warm IPs Gradually
              </h3>

              <p className="text-gray-700 font-semibold leading-relaxed">
                New IP addresses have zero reputation. Ramp up sending volume slowly over 4-6 weeks, 
                starting with your most engaged subscribers. Rushing this process triggers spam filters.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-[#CE2232]">
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                5. Maintain Clean Email Lists
              </h3>

              <p className="text-gray-700 font-semibold leading-relaxed">
                Remove hard bounces immediately and suppress inactive subscribers quarterly. Sending to 
                invalid addresses damages sender reputation and wastes infrastructure resources.
              </p>
            </div>

          </div>
        </BlogSection>

        <SectionDivider />

        {/* Conclusion Section */}
        <BlogSection variant="white" id="making-choice">
          <SectionHeader>
            Making the Right Choice for Your Business
          </SectionHeader>

          <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
            Building email infrastructure in-house made sense 10 years ago. Today, the operational 
            complexity, compliance requirements, and deliverability challenges make it a significant 
            distraction from core business goals.
          </p>

          <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
            Modern businesses are choosing managed email platforms that handle the technical complexity 
            while providing <strong>enterprise-grade reliability, security, and deliverability.</strong>
          </p>

          <HighlightBox 
            variant="blue" 
            icon={<Zap className="w-6 h-6" />}
            title="The Bottom Line"
          >
            <p className="mb-3 font-semibold">
              Email delivery isn't a feature you build once and forget. It's an ongoing operational 
              responsibility that requires constant monitoring, optimization, and expertise.
            </p>

            <p className="text-gray-900 font-semibold">
              The question isn't whether you <em>can</em> build it yourself—it's whether you 
              <em>should</em> dedicate your team's time and resources to it.
            </p>
          </HighlightBox>
        </BlogSection>

      </div>
    </BlogLayout>
  );
}
// import { BlogLayout } from '../BlogLayout';
// import { 
//   Introduction, 
//   BlogSection, 
//   SectionHeader, 
//   SectionDivider,
//   QuoteCallout,
//   HighlightBox,
//   KeyPointsList,
//   StatCard,
//   TwoColumnLayout,
//   PricingCard
// } from '../BlogSection';
// import { 
//   Shield, 
//   AlertTriangle, 
//   Server, 
//   Database, 
//   Mail,
//   Lock,
//   Settings,
//   TrendingUp,
//   CheckCircle,
//   Target,
//   Lightbulb,
//   Zap,
//   AlertCircle,
//   Users
// } from 'lucide-react';

// interface EmailInfrastructureGuideProps {
//   onBack: () => void;
//   onNext?: () => void;
//   onPrevious?: () => void;
//   hasNext?: boolean;
//   hasPrevious?: boolean;
//   nextTitle?: string;
//   previousTitle?: string;
//   nextExcerpt?: string;
//   previousExcerpt?: string;
//   slug?: string;
// }

// export function EmailInfrastructureGuide({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt, slug }: EmailInfrastructureGuideProps) {
//   return (
//     <BlogLayout
//       title="Building Enterprise Email Infrastructure: A Complete Guide for 2025"
//       subtitle="How modern businesses are scaling reliable, secure email delivery systems"
//       author="NetGains Team"
//       date="December 28, 2024"
//       readTime="15 min"
//       category="Email Infrastructure"
//       slug={slug}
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
//         #email-infrastructure-guide-content p,
//         #email-infrastructure-guide-content li,
//         #email-infrastructure-guide-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #email-infrastructure-guide-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #email-infrastructure-guide-content h1,
//         #email-infrastructure-guide-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #email-infrastructure-guide-content h3,
//         #email-infrastructure-guide-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #email-infrastructure-guide-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="email-infrastructure-guide-content">
//         {/* Introduction Section - Clearly Separated */}
//         <Introduction>
//           <p className="mb-4 first-paragraph">
//             Email infrastructure is the backbone of modern business communication. Whether you're sending 
//             transactional emails, marketing campaigns, or critical system notifications, your email delivery 
//             system must be reliable, secure, and scalable.
//           </p>
//           <p>
//             In this comprehensive guide, we'll walk through the essential components of enterprise email 
//             infrastructure, common pitfalls to avoid, and best practices for building a system that grows 
//             with your business.
//           </p>
//         </Introduction>

//         {/* Table of Contents */}
//         <BlogSection variant="white">
//           <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//             <ol className="space-y-2">
//               <li className="flex gap-2">
//                 <span className="font-medium text-gray-700">1.</span>
//                 <a 
//                   href="#infrastructure-components" 
//                   style={{ color: '#0060b4' }}
//                   className="hover:underline cursor-pointer"
//                 >
//                   Understanding Email Infrastructure Components
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium text-gray-700">2.</span>
//                 <a 
//                   href="#hidden-cost" 
//                   style={{ color: '#0060b4' }}
//                   className="hover:underline cursor-pointer"
//                 >
//                   The Hidden Cost of Poor Email Infrastructure
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium text-gray-700">3.</span>
//                 <a 
//                   href="#authentication" 
//                   style={{ color: '#0060b4' }}
//                   className="hover:underline cursor-pointer"
//                 >
//                   Authentication: The Foundation of Deliverability
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium text-gray-700">4.</span>
//                 <a 
//                   href="#cost-comparison" 
//                   style={{ color: '#0060b4' }}
//                   className="hover:underline cursor-pointer"
//                 >
//                   Cost Comparison: Build vs. Buy
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium text-gray-700">5.</span>
//                 <a 
//                   href="#best-practices" 
//                   style={{ color: '#0060b4' }}
//                   className="hover:underline cursor-pointer"
//                 >
//                   5 Best Practices for Enterprise Email Systems
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium text-gray-700">6.</span>
//                 <a 
//                   href="#making-choice" 
//                   style={{ color: '#0060b4' }}
//                   className="hover:underline cursor-pointer"
//                 >
//                   Making the Right Choice for Your Business
//                 </a>
//               </li>
//             </ol>
//           </div>
//         </BlogSection>

//         {/* Key Statistics - Visual Impact */}
//         <div className="grid md:grid-cols-3 gap-6 my-12">
//           <StatCard 
//             value="99.9%" 
//             label="Uptime Required" 
//             icon={<TrendingUp className="w-6 h-6" />}
//           />
//           <StatCard 
//             value="2.5B" 
//             label="Daily Emails Sent" 
//             icon={<Mail className="w-6 h-6" />}
//           />
//           <StatCard 
//             value="<100ms" 
//             label="Avg Response Time" 
//             icon={<Zap className="w-6 h-6" />}
//           />
//         </div>

//         <SectionDivider />

//         {/* Section 1: White Background */}
//         <BlogSection variant="white" id="infrastructure-components">
//           <SectionHeader>Understanding Email Infrastructure Components</SectionHeader>
          
//           <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
//             A robust email infrastructure consists of multiple interconnected systems working together 
//             to ensure reliable delivery. Let's break down the core components.
//           </p>

//           <KeyPointsList
//             variant="number"
//             points={[
//               "SMTP Servers - Handle the actual sending and routing of emails",
//               "Authentication Systems - SPF, DKIM, and DMARC for sender verification",
//               "Queue Management - Ensures emails are delivered even during traffic spikes",
//               "Monitoring & Analytics - Real-time tracking of delivery, bounces, and engagement",
//               "IP Reputation Management - Maintaining sender reputation across ISPs"
//             ]}
//           />

//           <HighlightBox 
//             variant="blue" 
//             icon={<Shield className="w-6 h-6" />}
//             title="Why This Matters"
//           >
//             <p className="font-semibold">
//               Each component plays a critical role in deliverability. A weakness in any layer can result 
//               in emails landing in spam, delayed delivery, or complete rejection by receiving servers.
//             </p>
//           </HighlightBox>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 2: Gray Background - Alternating */}
//         <BlogSection variant="gray" id="hidden-cost">
//           <SectionHeader>The Hidden Cost of Poor Email Infrastructure</SectionHeader>

//           <TwoColumnLayout
//             left={
//               <div>
//                 <p className="text-gray-900 font-semibold mb-4 leading-relaxed">
//                   Many businesses underestimate the operational burden of managing email infrastructure 
//                   in-house. The costs extend far beyond server expenses.
//                 </p>
//                 <p className="text-gray-900 font-semibold leading-relaxed">
//                   From DNS configuration to IP warming strategies, deliverability requires constant 
//                   attention and expertise that most engineering teams don't have bandwidth for.
//                 </p>
//               </div>
//             }
//             right={
//               <div className="space-y-4">
//                 <div className="bg-white border border-gray-200 rounded-lg p-5">
//                   <div className="flex items-center gap-3 mb-2">
//                     <AlertCircle className="w-5 h-5 text-[#CE2232]" />
//                     <h4 className="font-semibold text-gray-900">Development Time</h4>
//                   </div>
//                   <p className="text-sm text-gray-900 font-semibold">3-6 months to build, ongoing maintenance</p>
//                 </div>
                
//                 <div className="bg-white border border-gray-200 rounded-lg p-5">
//                   <div className="flex items-center gap-3 mb-2">
//                     <Users className="w-5 h-5 text-[#CE2232]" />
//                     <h4 className="font-semibold text-gray-900">Team Resources</h4>
//                   </div>
//                   <p className="text-sm text-gray-900 font-semibold">2-3 engineers dedicated to email ops</p>
//                 </div>
                
//                 <div className="bg-white border border-gray-200 rounded-lg p-5">
//                   <div className="flex items-center gap-3 mb-2">
//                     <Server className="w-5 h-5 text-[#CE2232]" />
//                     <h4 className="font-semibold text-gray-900">Infrastructure Costs</h4>
//                   </div>
//                   <p className="text-sm text-gray-900 font-semibold">Servers, IPs, monitoring, and backup systems</p>
//                 </div>
//               </div>
//             }
//           />

//           <QuoteCallout author="Sarah Chen" role="VP of Engineering, TechCorp">
//             We spent 6 months building our own email system. Within a year, we realized the 
//             operational overhead wasn't worth it. Switching to a managed solution freed up our 
//             team to focus on our core product.
//           </QuoteCallout>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 3: Blue Background */}
//         <BlogSection variant="blue" id="authentication">
//           <SectionHeader>Authentication: The Foundation of Deliverability</SectionHeader>

//           <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
//             Email authentication isn't optional anymore. Gmail and Yahoo now require SPF, DKIM, and 
//             DMARC for all bulk senders. Without proper authentication, your emails simply won't deliver.
//           </p>

//           <div className="grid md:grid-cols-3 gap-6 my-8">
//             <HighlightBox variant="blue" icon={<Lock className="w-5 h-5" />} title="SPF">
//               <p className="text-sm font-semibold">
//                 Specifies which servers can send email from your domain. Essential first step.
//               </p>
//             </HighlightBox>

//             <HighlightBox variant="green" icon={<CheckCircle className="w-5 h-5" />} title="DKIM">
//               <p className="text-sm font-semibold">
//                 Cryptographically signs emails to verify authenticity and prevent tampering.
//               </p>
//             </HighlightBox>

//             <HighlightBox variant="yellow" icon={<Shield className="w-5 h-5" />} title="DMARC">
//               <p className="text-sm font-semibold">
//                 Tells receivers what to do when SPF/DKIM checks fail. Critical for security.
//               </p>
//             </HighlightBox>
//           </div>

//           <HighlightBox variant="red" icon={<AlertCircle className="w-6 h-6" />} title="Critical Deadline">
//             <p className="font-semibold">
//               <strong>As of February 2024</strong>, Gmail and Yahoo require DMARC authentication for 
//               senders of 5,000+ emails per day. Non-compliant emails are automatically rejected.
//             </p>
//           </HighlightBox>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 4: Pricing Comparison */}
//         <BlogSection variant="white" id="cost-comparison">
//           <SectionHeader>Cost Comparison: Build vs. Buy</SectionHeader>

//           <p className="text-gray-900 font-semibold mb-8 leading-relaxed">
//             Understanding the true cost of email infrastructure helps make informed decisions. 
//             Here's a realistic comparison for a growing B2B SaaS company sending 500K emails/month.
//           </p>

//           <div className="grid md:grid-cols-2 gap-8 my-8">
//             {/* Self-Hosted Solution - Hardcoded INR pricing */}
//             <div className="rounded-xl p-8 border-2 bg-white border-gray-200 shadow-sm">
//               <h3 className="text-2xl mb-4 text-gray-900">
//                 Self-Hosted Solution
//               </h3>
              
//               {/* <div className="mb-6">
//                 <div className="inline-flex flex-col">
//                   <div className="flex items-baseline gap-1">
//                     <span className="text-4xl md:text-5xl font-bold text-gray-900">
//                       ₹2,95,000
//                     </span>
//                     <span className="text-xl text-gray-600">
//                       /month
//                     </span>
//                   </div>
//                 </div>
//               </div> */}

//               <ul className="space-y-3">
//                 <li className="flex items-start gap-2 text-gray-700">
//                   <span className="text-lg">✓</span>
//                   <span>Server infrastructure & IPs</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-gray-700">
//                   <span className="text-lg">✓</span>
//                   <span>2-3 dedicated engineers</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-gray-700">
//                   <span className="text-lg">✓</span>
//                   <span>Monitoring & alerting systems</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-gray-700">
//                   <span className="text-lg">✓</span>
//                   <span>Ongoing maintenance & updates</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-gray-700">
//                   <span className="text-lg">✓</span>
//                   <span>IP warming & reputation mgmt</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-gray-700">
//                   <span className="text-lg">✓</span>
//                   <span>24/7 on-call rotation</span>
//                 </li>
//               </ul>
//             </div>

//             {/* NetGains Managed Platform - Custom hardcoded INR pricing */}
//             <div className="rounded-xl p-8 border-2 bg-[#0060b4] border-[#0060b4] text-white shadow-xl">
//               <h3 className="text-2xl font-semibold mb-4 text-white">
//                 NetGains Managed Platform
//               </h3>
              
//               {/* <div className="mb-6">
//                 <div className="inline-flex flex-col">
//                   <div className="flex items-baseline gap-1">
//                     <span className="text-4xl md:text-5xl font-bold" style={{ color: '#1A1A1A' }}>
//                       ₹24,800
//                     </span>
//                     <span className="text-xl font-semibold" style={{ color: '#1A1A1A' }}>
//                       /month
//                     </span>
//                   </div>
//                 </div>
//               </div> */}

//               <ul className="space-y-3">
//                 <li className="flex items-start gap-2 text-white/90">
//                   <span className="text-lg">✓</span>
//                   <span>Fully managed infrastructure</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-white/90">
//                   <span className="text-lg">✓</span>
//                   <span>Built-in authentication (SPF/DKIM/DMARC)</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-white/90">
//                   <span className="text-lg">✓</span>
//                   <span>Automatic IP reputation management</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-white/90">
//                   <span className="text-lg">✓</span>
//                   <span>Real-time analytics & monitoring</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-white/90">
//                   <span className="text-lg">✓</span>
//                   <span>99.9% uptime SLA</span>
//                 </li>
//                 <li className="flex items-start gap-2 text-white/90">
//                   <span className="text-lg">✓</span>
//                   <span>Expert support included</span>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <HighlightBox variant="green" icon={<TrendingUp className="w-6 h-6" />} title="ROI Calculation">
//             <p className="mb-2 font-semibold">
//               By switching to a managed email platform, most teams save <strong>90% on infrastructure 
//               costs</strong> while improving deliverability by 15-25%.
//             </p>
//             <p className="text-sm text-gray-900 font-semibold">
//               More importantly, engineering teams can redirect 200+ hours per month toward core 
//               product development instead of email operations.
//             </p>
//           </HighlightBox>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 5: Best Practices */}
//         <BlogSection variant="highlight" id="best-practices">
//           <SectionHeader>5 Best Practices for Enterprise Email Systems</SectionHeader>

//           <div className="space-y-6 my-8">
//             <div className="bg-white rounded-lg p-6 border-l-4 border-[#0060b4]">
//               <h3 className="text-xl font-semibold mb-3 text-gray-900">1. Separate Transactional & Marketing Email</h3>
//               <p className="text-gray-700 font-semibold leading-relaxed">
//                 Use different IP pools and subdomains for transactional emails (password resets, receipts) 
//                 versus marketing campaigns. This protects critical email delivery if marketing reputation suffers.
//               </p>
//             </div>

//             <div className="bg-white rounded-lg p-6 border-l-4 border-[#219E4A]">
//               <h3 className="text-xl font-semibold mb-3 text-gray-900">2. Implement Proper Queue Management</h3>
//               <p className="text-gray-700 font-semibold leading-relaxed">
//                 Email queues should handle traffic spikes gracefully, retry failed sends with exponential 
//                 backoff, and prioritize time-sensitive messages. Poor queue management leads to delayed delivery.
//               </p>
//             </div>

//             <div className="bg-white rounded-lg p-6 border-l-4 border-[#F9B21D]">
//               <h3 className="text-xl font-semibold mb-3 text-gray-900">3. Monitor Reputation Metrics Daily</h3>
//               <p className="text-gray-700 font-semibold leading-relaxed">
//                 Track bounce rates, complaint rates, and spam trap hits across all major ISPs. A sudden 
//                 spike in any metric can tank your sender reputation within hours.
//               </p>
//             </div>

//             <div className="bg-white rounded-lg p-6 border-l-4 border-[#0060b4]">
//               <h3 className="text-xl font-semibold mb-3 text-gray-900">4. Warm IPs Gradually</h3>
//               <p className="text-gray-700 font-semibold leading-relaxed">
//                 New IP addresses have zero reputation. Ramp up sending volume slowly over 4-6 weeks, 
//                 starting with your most engaged subscribers. Rushing this process triggers spam filters.
//               </p>
//             </div>

//             <div className="bg-white rounded-lg p-6 border-l-4 border-[#CE2232]">
//               <h3 className="text-xl font-semibold mb-3 text-gray-900">5. Maintain Clean Email Lists</h3>
//               <p className="text-gray-700 font-semibold leading-relaxed">
//                 Remove hard bounces immediately and suppress inactive subscribers quarterly. Sending to 
//                 invalid addresses damages sender reputation and wastes infrastructure resources.
//               </p>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Conclusion Section */}
//         <BlogSection variant="white" id="making-choice">
//           <SectionHeader>Making the Right Choice for Your Business</SectionHeader>

//           <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
//             Building email infrastructure in-house made sense 10 years ago. Today, the operational 
//             complexity, compliance requirements, and deliverability challenges make it a significant 
//             distraction from core business goals.
//           </p>

//           <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
//             Modern businesses are choosing managed email platforms that handle the technical complexity 
//             while providing enterprise-grade reliability, security, and deliverability.
//           </p>

//           <HighlightBox 
//             variant="blue" 
//             icon={<Zap className="w-6 h-6" />}
//             title="The Bottom Line"
//           >
//             <p className="mb-3 font-semibold">
//               Email delivery isn't a feature you build once and forget. It's an ongoing operational 
//               responsibility that requires constant monitoring, optimization, and expertise.
//             </p>
//             <p className="text-gray-900 font-semibold">
//               The question isn't whether you <em>can</em> build it yourself—it's whether you 
//               <em>should</em> dedicate your team's time and resources to it.
//             </p>
//           </HighlightBox>
//         </BlogSection>
//       </div>
//     </BlogLayout>
//   );
// }
