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
  Users,
  Cloud,
  Gauge
} from 'lucide-react';

interface EmailDeliveryStackComparisonProps {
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
  contentOnly?: boolean;
  onNavigate?: (page: string) => void;
}

export function EmailDeliveryStackComparison({ 
  onBack, 
  onNext, 
  onPrevious, 
  hasNext, 
  hasPrevious, 
  nextTitle, 
  previousTitle, 
  nextExcerpt, 
  previousExcerpt, 
  slug, 
  contentOnly = false, 
  onNavigate 
}: EmailDeliveryStackComparisonProps) {

  // Content sections that will be used in both modes
  const content = (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');

        /* Base article typography */
        #email-delivery-stack-content {
          font-family: 'Manrope', sans-serif;
          color: #111827;
        }

        #email-delivery-stack-content p,
        #email-delivery-stack-content li {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #374151 !important;
          line-height: 1.75 !important;
        }

        /* Main editorial headings */
        #email-delivery-stack-content h1,
        #email-delivery-stack-content h2 {
          font-family: 'Manrope', sans-serif !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.3 !important;
          letter-spacing: -0.015em !important;
        }

        #email-delivery-stack-content h2 {
          font-size: 1.6rem !important;
        }

        /* Article subheadings */
        #email-delivery-stack-content h3 {
          font-family: 'Manrope', sans-serif !important;
          font-size: 1.2rem !important;
          font-weight: 700 !important;
          color: #111827 !important;
          line-height: 1.4 !important;
        }

        #email-delivery-stack-content h4 {
          font-family: 'Manrope', sans-serif !important;
          font-weight: 700 !important;
          color: #111827 !important;
        }

        /* Preserve inline emphasis */
        #email-delivery-stack-content strong {
          font-weight: 700 !important;
          color: #111827;
        }

        /* Blog-style lead paragraphs */
        #email-delivery-stack-content .text-lg {
          font-size: 1.125rem !important;
          line-height: 1.8 !important;
        }

        /* Drop cap */
        #email-delivery-stack-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }

        /* Comparison table */
        #email-delivery-stack-content table {
          font-family: 'Manrope', sans-serif;
        }

        #email-delivery-stack-content table th {
          font-size: 14px !important;
          font-weight: 700 !important;
          line-height: 1.5 !important;
        }

        #email-delivery-stack-content table td {
          font-size: 14px !important;
          line-height: 1.55 !important;
          color: #374151 !important;
        }
      `}</style>

      <div id="email-delivery-stack-content">

        {/* Introduction Section */}
        <Introduction>
          <p className="mb-5 text-lg text-gray-700 leading-relaxed first-paragraph">
            Email delivery is no longer just about sending messages—it's about reliability, compliance, reputation, 
            and operational accountability.
          </p>

          <p className="mb-5 text-gray-700 leading-relaxed">
            As businesses scale transactional emails, OTPs, alerts, and regulated communication, one core question 
            repeatedly comes up: Should you build your own email infrastructure, rely on a global ESP, or work with 
            a specialized regional provider?
          </p>

          <p className="text-gray-700 leading-relaxed">
            Each option offers a very different trade-off between control, risk, compliance, and long-term cost. 
            This article breaks down those differences clearly—especially for businesses operating in or targeting 
            India's regulatory and ISP ecosystem.
          </p>
        </Introduction>

        {/* Table of Contents */}
        <BlogSection variant="white">
          <div className="border-y border-gray-200 py-6 mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Table of Contents
            </h2>

            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-2">
                <span className="font-medium">1.</span>
                <a 
                  href="#comparison-overview" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('comparison-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Email Delivery Options Compared
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">2.</span>
                <a 
                  href="#what-reveals" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('what-reveals')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  What This Comparison Reveals
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">3.</span>
                <a 
                  href="#in-house" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('in-house')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  In-House Email Infrastructure
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">4.</span>
                <a 
                  href="#global-esps" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('global-esps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Global ESPs: Easy to Start, Less Local Control
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">5.</span>
                <a 
                  href="#netgains" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('netgains')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  NetGains: Built for Indian Business Email
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">6.</span>
                <a 
                  href="#who-should-choose" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('who-should-choose')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Who Should Choose What?
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">7.</span>
                <a 
                  href="#transactional-email-qa" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('transactional-email-qa')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Transactional Email: Common Questions
                </a>
              </li>

              <li className="flex gap-2">
                <span className="font-medium">8.</span>
                <a 
                  href="#final-takeaway" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('final-takeaway')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Final Takeaway
                </a>
              </li>
            </ol>
          </div>
        </BlogSection>

        {/* Key Stats */}
        <div className="grid md:grid-cols-3 gap-8 my-12 py-8 border-y border-gray-200">
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center mb-3 text-gray-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
              3
            </div>
            <div className="text-sm text-gray-600">
              Infrastructure Options
            </div>
          </div>

          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center mb-3 text-gray-600">
              <Shield className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
              13
            </div>
            <div className="text-sm text-gray-600">
              Comparison Dimensions
            </div>
          </div>

          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center mb-3 text-gray-600">
              <Target className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
              24/7
            </div>
            <div className="text-sm text-gray-600">
              Support Required
            </div>
          </div>
        </div>

        <SectionDivider />

        {/* Section 1: Email Delivery Options Compared */}
        <BlogSection variant="white">
          <div id="comparison-overview">
            <SectionHeader>
              Email Delivery Options Compared
            </SectionHeader>

            <p className="text-gray-700 mb-8 leading-relaxed">
              A detailed side-by-side comparison of NetGains vs In-house vs Global ESPs across 13 critical dimensions 
              that matter for enterprise email delivery.
            </p>

            <div className="my-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Comparison Table: At a Glance
              </h3>

              <div className="w-12 h-px bg-gray-300 mb-6" />

              {/* Comprehensive Comparison Table */}
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse bg-white border-y border-gray-200">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
                        Capability
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
                        NetGains (India-based ESP)
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
                        In-house Email Infra
                      </th>
                      <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
                        Global ESPs (SendGrid, Mailchimp, SES)
                      </th>
                    </tr>
                  </thead>

                  <tbody className="text-sm">
                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        Control & Customization
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> High control with managed backbone
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Full control, custom everything
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Limited, template-driven
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">
                        Operational Ownership
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Fully managed by email specialists (24×7)
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Falls on internal IT teams
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Managed, but opaque
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        IP Reputation Management
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Actively monitored & managed
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Manual, expertise-heavy
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Shared / partially controlled
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">
                        Deliverability Optimization
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> ISP-aware (India + global)
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Hard to maintain
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Generic, global-first
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        Customer & Traffic Isolation
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Strong isolation by design
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Complex to implement
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Often shared environments
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">
                        Indian Data Residency
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Guaranteed
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Possible, but complex
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Typically offshore
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        DPDP Act Alignment
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Built-in controls
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> DIY compliance
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Limited India focus
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">
                        IT Act & CERT-In Readiness
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Audit-ready logs & SOPs
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Heavy internal burden
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Not India-specific
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        RBI / SEBI Suitability
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Designed for regulated messaging
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Expands audit surface
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Often unsuitable
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">
                        Latency for OTPs & Alerts
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Optimized & predictable
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Depends on tuning
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Variable
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        Scalability & Spikes
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Managed burst handling
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Risky without planning
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> But throttled
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">
                        Vendor Lock-in Risk
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Low (transparent operations)
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> None
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> High
                      </td>
                    </tr>

                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">
                        Cost at Scale
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Predictable & efficient
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Hidden operational costs
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> High recurring costs
                      </td>
                    </tr>

                    <tr>
                      <td className="p-4 font-medium text-gray-900">
                        Failure Impact
                      </td>
                      <td className="p-4">
                        <span className="text-[#219E4A]">✔</span> Isolated & contained
                      </td>
                      <td className="p-4">
                        <span className="text-[#CE2232]">❌</span> Business-wide impact
                      </td>
                      <td className="p-4">
                        <span className="text-[#F9B21D]">⚠</span> Account-level shutdowns
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Section 2: What This Comparison Reveals */}
        <BlogSection variant="white">
          <div id="what-reveals">
            <SectionHeader>
              What This Comparison Reveals
            </SectionHeader>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              The comparison table above tells a clear story: <strong>there is no universal "best" solution</strong>. 
              The right choice depends on your business priorities, technical capabilities, and regulatory requirements.
            </p>

            <div className="space-y-8 my-8">
              <div className="pl-5 border-l-2 border-gray-300">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Key Insight #1
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  <strong>In-house infrastructure</strong> gives you maximum control but comes with maximum responsibility. 
                  You own the uptime, reputation, compliance, and troubleshooting 24/7.
                </p>
              </div>

              <div className="pl-5 border-l-2 border-gray-300">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Key Insight #2
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  <strong>Global ESPs</strong> are convenient and scalable, but they optimize for global reach—not 
                  India-specific deliverability, compliance nuances, or local ISP relationships.
                </p>
              </div>

              <div className="pl-5 border-l-2 border-gray-300">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Key Insight #3
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  <strong>NetGains</strong> sits in the middle: managed infrastructure with India-first optimization, 
                  local compliance, and dedicated support—without the operational burden of self-hosting.
                </p>
              </div>
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Section 3: In-House Email Infrastructure */}
        {/* <BlogSection variant="white">
          <div id="in-house">
            <SectionHeader>
              In-House Email Infrastructure: More Control, More Work
            </SectionHeader>

            <TwoColumnLayout>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  When It Makes Sense
                </h3>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Building your own email infrastructure makes sense if:
                </p>

                <ul className="space-y-2 list-disc list-inside text-gray-700">
                  <li>You send millions of emails daily with unique routing needs</li>
                  <li>You have a dedicated DevOps team for email operations</li>
                  <li>You need absolute control over data and infrastructure</li>
                  <li>You can invest 6-12 months in initial setup and ongoing maintenance</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Hidden Costs
                </h3>

                <div className="space-y-4">
                  <div className="border-b border-gray-200 pb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="w-5 h-5 text-[#CE2232]" />
                      <h4 className="font-semibold text-gray-900">
                        Team Resources
                      </h4>
                    </div>

                    <p className="text-sm text-gray-600">
                      2-3 engineers dedicated to email ops
                    </p>
                  </div>

                  <div className="border-b border-gray-200 pb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Server className="w-5 h-5 text-[#CE2232]" />
                      <h4 className="font-semibold text-gray-900">
                        Infrastructure
                      </h4>
                    </div>

                    <p className="text-sm text-gray-600">
                      Servers, IPs, monitoring systems
                    </p>
                  </div>

                  <div className="border-b border-gray-200 pb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <AlertCircle className="w-5 h-5 text-[#CE2232]" />
                      <h4 className="font-semibold text-gray-900">
                        Reputation Risk
                      </h4>
                    </div>

                    <p className="text-sm text-gray-600">
                      One mistake can tank deliverability
                    </p>
                  </div>
                </div>
              </div>
            </TwoColumnLayout>

            <QuoteCallout
              author="Rajesh Kumar"
              role="CTO, FinTech Startup"
            >
              We built our own email system thinking it would save costs. After 8 months of constant firefighting, 
              we realized the operational overhead wasn't worth it. We lost more in engineering time than we saved 
              in ESP fees.
            </QuoteCallout>
          </div>
        </BlogSection>

        <SectionDivider /> */}

        {/* Section 4: Global ESPs */}
        <BlogSection variant="white">
          <div id="global-esps">
            <SectionHeader>
              Global ESPs: Easy to Start, Less Local Control
            </SectionHeader>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Global email service providers like SendGrid, Mailgun, or Amazon SES offer turnkey solutions with 
              reliable infrastructure. They're excellent for getting started quickly.
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="border-t-2 border-gray-300 pt-5">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-[#219E4A]" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    Advantages
                  </h3>
                </div>

                <ul className="space-y-3 text-gray-700">
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Quick setup, minimal technical overhead</span>
                  </li>

                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Global infrastructure and scale</span>
                  </li>

                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Built-in analytics and reporting</span>
                  </li>

                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Pay-as-you-grow pricing</span>
                  </li>
                </ul>
              </div>

              <div className="border-t-2 border-gray-300 pt-5">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-[#F9B21D]" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    Limitations
                  </h3>
                </div>

                <ul className="space-y-3 text-gray-700">
                  <li className="flex gap-2">
                    <span>⚠</span>
                    <span>Shared IP pools can hurt your reputation</span>
                  </li>

                  <li className="flex gap-2">
                    <span>⚠</span>
                    <span>Data stored in international data centers</span>
                  </li>

                  <li className="flex gap-2">
                    <span>⚠</span>
                    <span>Generic support, not India-optimized</span>
                  </li>

                  <li className="flex gap-2">
                    <span>⚠</span>
                    <span>Limited customization options</span>
                  </li>
                </ul>
              </div>
            </div>

            <HighlightBox 
              icon={<AlertCircle className="w-6 h-6" />}
              title="The India Challenge"
            >
              <p className="mb-3">
                Global ESPs optimize for worldwide deliverability, which means their infrastructure, IP reputation, 
                and ISP relationships are spread thin across many markets.
              </p>

              <p className="text-gray-700">
                For businesses that primarily target India, this can result in <strong>lower deliverability rates</strong> compared to India-optimized providers who maintain direct relationships with local ISPs and understand 
                regional spam filtering patterns.
              </p>
            </HighlightBox>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Section 5: NetGains */}
        <BlogSection variant="white">
          <div id="netgains">
            <SectionHeader>
              NetGains: Built for Indian Business Email
            </SectionHeader>

            <p className="text-gray-700 mb-8 leading-relaxed">
              NetGains was built specifically for businesses that need reliable email delivery in India with local 
              compliance, data sovereignty, and direct ISP relationships—without the burden of managing infrastructure.
            </p>

            <div className="grid md:grid-cols-3 gap-8 my-8">
              <div className="border-t border-gray-300 pt-5">
                <div className="mb-4">
                  <Shield className="w-6 h-6 text-[#0060b4]" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  India-First Infrastructure
                </h3>

                <p className="text-sm text-gray-600">
                  Data hosted in India, optimized routes to Indian ISPs, and local compliance built-in.
                </p>
              </div>

              <div className="border-t border-gray-300 pt-5">
                <div className="mb-4">
                  <Gauge className="w-6 h-6 text-[#219E4A]" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Superior Deliverability
                </h3>

                <p className="text-sm text-gray-600">
                  Direct relationships with Gmail India, Rediffmail, and other local ISPs for better inbox rates.
                </p>
              </div>

              <div className="border-t border-gray-300 pt-5">
                <div className="mb-4">
                  <Users className="w-6 h-6 text-[#F7C947]" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Local Support
                </h3>

                <p className="text-sm text-gray-600">
                  India-based support team that understands local regulations, ISP policies, and business needs.
                </p>
              </div>
            </div>

            <div className="border-y border-gray-200 py-8 my-10">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                What You Get with NetGains
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Technical Features
                  </h4>

                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>✓ Dedicated IP addresses</li>
                    <li>✓ Custom domain authentication (SPF/DKIM/DMARC)</li>
                    <li>✓ Real-time delivery monitoring</li>
                    <li>✓ Bounce and complaint management</li>
                    <li>✓ API access with webhooks</li>
                    <li>✓ IP warming assistance</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Business Benefits
                  </h4>

                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>✓ 99.9% uptime SLA</li>
                    <li>✓ Data sovereignty compliance</li>
                    <li>✓ Local billing in INR</li>
                    <li>✓ Priority support</li>
                    <li>✓ Transparent, predictable pricing</li>
                    <li>✓ No shared IP reputation issues</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Section 6: Who Should Choose What */}
        <BlogSection variant="white">
          <div id="who-should-choose">
            <SectionHeader>
              Who Should Choose What?
            </SectionHeader>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              The right email infrastructure depends on your specific needs, resources, and constraints. 
              Here's a practical decision framework.
            </p>

            <div className="space-y-8">
              <div className="pl-6 border-l-2 border-gray-300 py-2">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Choose In-House If:
                </h3>

                <ul className="space-y-2 text-gray-700">
                  <li>• You send 10M+ emails per month with unique routing requirements</li>
                  <li>• You have a dedicated email operations team (minimum 3 engineers)</li>
                  <li>• You need complete infrastructure control for regulatory reasons</li>
                  <li>• You're willing to invest 6-12 months in setup and ongoing maintenance</li>
                  <li>• You can handle 24/7 on-call rotation for email infrastructure</li>
                </ul>
              </div>

              <div className="pl-6 border-l-2 border-gray-300 py-2">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Choose Global ESP If:
                </h3>

                <ul className="space-y-2 text-gray-700">
                  <li>• You're targeting international markets primarily</li>
                  <li>• You need quick setup with minimal technical overhead</li>
                  <li>• Data sovereignty isn't a compliance requirement</li>
                  <li>• You send less than 1M emails per month</li>
                  <li>• You want pay-as-you-grow pricing</li>
                </ul>
              </div>

              <div className="pl-6 border-l-2 border-gray-300 py-2">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Choose NetGains If:
                </h3>

                <ul className="space-y-2 text-gray-700">
                  <li>• Your primary market is India or you target Indian ISPs heavily</li>
                  <li>• You need data sovereignty and local compliance</li>
                  <li>• You want managed infrastructure without operational burden</li>
                  <li>• You need dedicated IPs and custom authentication</li>
                  <li>• You value local support that understands Indian regulations</li>
                  <li>• You send business-critical emails (OTPs, transactions, alerts)</li>
                </ul>
              </div>
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Section 7: Transactional Email Q&A */}
        <BlogSection variant="white">
          <div id="transactional-email-qa">
            <SectionHeader>
              <strong>Transactional Email: Common Questions</strong>
            </SectionHeader>

            <div className="divide-y divide-gray-200">
              <div className="py-6 first:pt-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What is a transactional email service?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  A transactional email service sends messages triggered by a user or system action, such as an OTP, password reset, order confirmation, or transaction failed email.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What is transactional email?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Transactional email is a message sent because something happened in an application or account. It is different from marketing email, which is usually sent to promote a product or service.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What is a transactional email API?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  A transactional email API lets an application send email through code instead of a person sending each message manually. Teams can use an email API for sending OTPs, alerts, receipts, and other automated messages.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What should developers look for in a transactional email API service?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Developers should check API documentation, authentication, webhooks, delivery reporting, error handling, integration options, and support for the expected sending volume.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What are examples of transactional emails?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Common transactional emails examples include OTPs, password resets, account alerts, invoices, order confirmations, shipping updates, and payment notifications.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What are the best transactional email practices?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Use authenticated domains, keep sending lists clean, monitor bounces and complaints, separate transactional and marketing traffic, and track delivery problems early.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  How does marketing vs transactional email differ?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Marketing email promotes products, content, or offers. Transactional email is triggered by a specific user or system action and is usually expected by the recipient.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  How do I choose a transactional email service provider in India?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Compare delivery performance, API and SMTP support, data location, compliance needs, pricing, reporting, and local support. Businesses serving Indian users may also want an India-focused provider.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  What is the difference between an email API and an email delivery API?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Both can connect applications to email-sending infrastructure. The important point is whether the service provides the API features, delivery controls, reporting, and integrations your application needs.
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Can a business use a cheap transactional email service?
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Yes, but price should not be the only factor. Compare deliverability, support, limits, reporting, reliability, and the cost of failed or delayed business-critical emails.
                </p>
              </div>
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Section 8: Final Takeaway */}
        <BlogSection variant="white">
          <div id="final-takeaway">
            <SectionHeader>
              Final Takeaway
            </SectionHeader>

            <p className="text-gray-700 mb-6 leading-relaxed">
              Email delivery infrastructure is not a "set it and forget it" decision. It's an operational commitment 
              that impacts customer experience, regulatory compliance, and business continuity.
            </p>

            <HighlightBox 
              icon={<Zap className="w-6 h-6" />}
              title="The Bottom Line"
            >
              <p className="mb-3">
                <strong>In-house infrastructure</strong> gives you maximum control but requires maximum investment. 
                <strong> Global ESPs</strong> offer convenience at the cost of regional optimization. 
                <strong> NetGains</strong> provides the middle ground: managed infrastructure with India-first delivery, 
                compliance, and support.
              </p>

              <p className="text-gray-700">
                The question isn't which option is "best"—it's which option best aligns with your business priorities, 
                technical capabilities, and target market.
              </p>
            </HighlightBox>

            <div className="border-t border-gray-200 pt-8 mt-10">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Ready to Make the Right Choice?
              </h3>

              <p className="mb-6 text-gray-700 leading-relaxed">
                NetGains specializes in helping businesses navigate email infrastructure decisions. Whether you're 
                migrating from in-house, evaluating ESPs, or scaling your current setup, we can help.
              </p>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onNavigate?.('contact')}
                  className="inline-flex items-center bg-[#0060b4] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Schedule a Consultation
                </button>

                {/* <button 
                  onClick={() => onNavigate?.('pricing')}
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  View Pricing
                </button> */}
              </div>
            </div>
          </div>
        </BlogSection>

      </div>
    </>
  );

  if (contentOnly) {
    return content;
  } else {
    return (
      <BlogLayout
        title="Choosing the Right Email Delivery Stack: NetGains vs In-House vs Global ESPs"
        subtitle="Compare a transactional email service, in-house infrastructure, and global email providers for business-critical messages"
        author="NetGains Team"
        date="January 16,2026"
        readTime="10 min"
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
        {content}
      </BlogLayout>
    );
  }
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
//   Users,
//   Cloud,
//   Gauge
// } from 'lucide-react';

// interface EmailDeliveryStackComparisonProps {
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
//   contentOnly?: boolean;
//   onNavigate?: (page: string) => void;
// }

// export function EmailDeliveryStackComparison({ onBack, onNext, onPrevious, hasNext, hasPrevious, nextTitle, previousTitle, nextExcerpt, previousExcerpt, slug, contentOnly = false, onNavigate }: EmailDeliveryStackComparisonProps) {
//   // Content sections that will be used in both modes
//   const content = (
//     <>
//       <style>{`
//         /* Manrope font import */
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');
        
//         /* Apply ONLY to this blog's all text content */
//         #email-delivery-stack-content p,
//         #email-delivery-stack-content li,
//         #email-delivery-stack-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #email-delivery-stack-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }
        
//         /* Keep main headings unchanged */
//         #email-delivery-stack-content h1,
//         #email-delivery-stack-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }
        
//         /* Make subheadings bold */
//         #email-delivery-stack-content h3,
//         #email-delivery-stack-content h4 {
//           font-weight: 700 !important;
//         }
        
//         /* Drop cap for first paragraph's first letter */
//         #email-delivery-stack-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>
      
//       <div id="email-delivery-stack-content">
//         {/* Introduction Section */}
//         <Introduction>
//           <p className="mb-4 text-gray-900 font-semibold leading-relaxed first-paragraph">
//             Email delivery is no longer just about sending messages—it's about reliability, compliance, reputation, 
//             and operational accountability.
//           </p>
//           <p className="mb-4 text-gray-900 font-semibold leading-relaxed">
//             As businesses scale transactional emails, OTPs, alerts, and regulated communication, one core question 
//             repeatedly comes up: Should you build your own email infrastructure, rely on a global ESP, or work with 
//             a specialized regional provider?
//           </p>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             Each option offers a very different trade-off between control, risk, compliance, and long-term cost. 
//             This article breaks down those differences clearly—especially for businesses operating in or targeting 
//             India's regulatory and ISP ecosystem.
//           </p>
//         </Introduction>

//         {/* Table of Contents */}
//         <BlogSection variant="white">
//           <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
//             <ol className="space-y-2 text-gray-700">
//               <li className="flex gap-2">
//                 <span className="font-medium">1.</span>
//                 <a 
//                   href="#comparison-overview" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('comparison-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Email Delivery Options Compared
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">2.</span>
//                 <a 
//                   href="#what-reveals" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('what-reveals')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   What This Comparison Reveals
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">3.</span>
//                 <a 
//                   href="#in-house" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('in-house')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   In-House Email Infrastructure
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">4.</span>
//                 <a 
//                   href="#global-esps" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('global-esps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Global ESPs: Easy to Start, Less Local Control
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">5.</span>
//                 <a 
//                   href="#netgains" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('netgains')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   NetGains: Built for Indian Business Email
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">6.</span>
//                 <a 
//                   href="#who-should-choose" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('who-should-choose')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Who Should Choose What?
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">7.</span>
//                 <a 
//                   href="#transactional-email-qa" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('transactional-email-qa')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Transactional Email: Common Questions
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">8.</span>
//                 <a 
//                   href="#final-takeaway" 
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('final-takeaway')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Final Takeaway
//                 </a>
//               </li>
//             </ol>
//           </div>
//         </BlogSection>

//         {/* Key Stats */}
//         <div className="grid md:grid-cols-3 gap-6 my-12">
//           <div className="text-center py-4">
//             <div className="inline-flex items-center justify-center mb-3 text-gray-600">
//               <TrendingUp className="w-6 h-6" />
//             </div>
//             <div className="text-3xl md:text-4xl text-gray-900 mb-1">3</div>
//             <div className="text-sm text-gray-600">Infrastructure Options</div>
//           </div>
//           <div className="text-center py-4">
//             <div className="inline-flex items-center justify-center mb-3 text-gray-600">
//               <Shield className="w-6 h-6" />
//             </div>
//             <div className="text-3xl md:text-4xl text-gray-900 mb-1">13</div>
//             <div className="text-sm text-gray-600">Comparison Dimensions</div>
//           </div>
//           <div className="text-center py-4">
//             <div className="inline-flex items-center justify-center mb-3 text-gray-600">
//               <Target className="w-6 h-6" />
//             </div>
//             <div className="text-3xl md:text-4xl text-gray-900 mb-1">24/7</div>
//             <div className="text-sm text-gray-600">Support Required</div>
//           </div>
//         </div>

//         <SectionDivider />

//         {/* Section 1: Email Delivery Options Compared */}
//         <BlogSection variant="white">
//           <div id="comparison-overview">
//             <SectionHeader>Email Delivery Options Compared</SectionHeader>
            
//             <p className="text-gray-900 font-semibold mb-8 leading-relaxed">
//               A detailed side-by-side comparison of NetGains vs In-house vs Global ESPs across 13 critical dimensions 
//               that matter for enterprise email delivery.
//             </p>

//             <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 mb-8">
//               <h3 className="text-xl font-semibold text-gray-900 mb-6">Comparison Table: At a Glance</h3>
              
//               {/* Comprehensive Comparison Table */}
//               <div className="overflow-x-auto mb-8">
//                 <table className="w-full border-collapse bg-white rounded-lg overflow-hidden">
//                   <thead>
//                     <tr className="bg-gray-100">
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">Capability</th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">NetGains (India-based ESP)</th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">In-house Email Infra</th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">Global ESPs (SendGrid, Mailchimp, SES)</th>
//                     </tr>
//                   </thead>
//                   <tbody className="text-sm">
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">Control & Customization</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> High control with managed backbone</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Full control, custom everything</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Limited, template-driven</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Operational Ownership</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Fully managed by email specialists (24×7)</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Falls on internal IT teams</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Managed, but opaque</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">IP Reputation Management</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Actively monitored & managed</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Manual, expertise-heavy</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Shared / partially controlled</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Deliverability Optimization</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> ISP-aware (India + global)</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Hard to maintain</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Generic, global-first</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">Customer & Traffic Isolation</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Strong isolation by design</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Complex to implement</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Often shared environments</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Indian Data Residency</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Guaranteed</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Possible, but complex</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Typically offshore</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">DPDP Act Alignment</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Built-in controls</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> DIY compliance</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Limited India focus</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">IT Act & CERT-In Readiness</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Audit-ready logs & SOPs</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Heavy internal burden</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Not India-specific</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">RBI / SEBI Suitability</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Designed for regulated messaging</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Expands audit surface</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Often unsuitable</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Latency for OTPs & Alerts</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Optimized & predictable</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Depends on tuning</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Variable</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">Scalability & Spikes</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Managed burst handling</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Risky without planning</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> But throttled</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Vendor Lock-in Risk</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Low (transparent operations)</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> None</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> High</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">Cost at Scale</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Predictable & efficient</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Hidden operational costs</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> High recurring costs</td>
//                     </tr>
//                     <tr>
//                       <td className="p-4 font-medium text-gray-900">Failure Impact</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Isolated & contained</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Business-wide impact</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Account-level shutdowns</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>

//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 2: What This Comparison Reveals */}
//         <BlogSection variant="gray">
//           <div id="what-reveals">
//             <SectionHeader>What This Comparison Reveals</SectionHeader>
            
//             <p className="text-lg text-gray-700 mb-6 leading-relaxed">
//               The comparison table above tells a clear story: <strong>there is no universal "best" solution</strong>. 
//               The right choice depends on your business priorities, technical capabilities, and regulatory requirements.
//             </p>

//             <div className="space-y-6 my-8">
//               <HighlightBox 
//                 icon={<CheckCircle className="w-5 h-5 text-[#219E4A]" />}
//                 title="Key Insight #1"
//               >
//                 <p className="text-gray-700 leading-relaxed">
//                   <strong>In-house infrastructure</strong> gives you maximum control but comes with maximum responsibility. 
//                   You own the uptime, reputation, compliance, and troubleshooting 24/7.
//                 </p>
//               </HighlightBox>

//               <HighlightBox 
//                 icon={<Cloud className="w-5 h-5 text-[#0060b4]" />}
//                 title="Key Insight #2"
//               >
//                 <p className="text-gray-700 leading-relaxed">
//                   <strong>Global ESPs</strong> are convenient and scalable, but they optimize for global reach—not 
//                   India-specific deliverability, compliance nuances, or local ISP relationships.
//                 </p>
//               </HighlightBox>

//               <HighlightBox 
//                 icon={<Shield className="w-5 h-5 text-[#F7C947]" />}
//                 title="Key Insight #3"
//               >
//                 <p className="text-gray-700 leading-relaxed">
//                   <strong>NetGains</strong> sits in the middle: managed infrastructure with India-first optimization, 
//                   local compliance, and dedicated support—without the operational burden of self-hosting.
//                 </p>
//               </HighlightBox>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 3: In-House Email Infrastructure */}
//         <BlogSection variant="blue">
//           <div id="in-house">
//             <SectionHeader>In-House Email Infrastructure: More Control, More Work</SectionHeader>
            
//             <TwoColumnLayout>
//               <div>
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">When It Makes Sense</h3>
//                 <p className="text-gray-700 leading-relaxed mb-4">
//                   Building your own email infrastructure makes sense if:
//                 </p>
//                 <ul className="space-y-2 list-disc list-inside text-gray-700">
//                   <li>You send millions of emails daily with unique routing needs</li>
//                   <li>You have a dedicated DevOps team for email operations</li>
//                   <li>You need absolute control over data and infrastructure</li>
//                   <li>You can invest 6-12 months in initial setup and ongoing maintenance</li>
//                 </ul>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">Hidden Costs</h3>
//                 <div className="space-y-3">
//                   <div className="bg-white border border-gray-200 rounded-lg p-4">
//                     <div className="flex items-center gap-3 mb-2">
//                       <Users className="w-5 h-5 text-[#CE2232]" />
//                       <h4 className="font-semibold text-gray-900">Team Resources</h4>
//                     </div>
//                     <p className="text-sm text-gray-600">2-3 engineers dedicated to email ops</p>
//                   </div>
//                   <div className="bg-white border border-gray-200 rounded-lg p-4">
//                     <div className="flex items-center gap-3 mb-2">
//                       <Server className="w-5 h-5 text-[#CE2232]" />
//                       <h4 className="font-semibold text-gray-900">Infrastructure</h4>
//                     </div>
//                     <p className="text-sm text-gray-600">Servers, IPs, monitoring systems</p>
//                   </div>
//                   <div className="bg-white border border-gray-200 rounded-lg p-4">
//                     <div className="flex items-center gap-3 mb-2">
//                       <AlertCircle className="w-5 h-5 text-[#CE2232]" />
//                       <h4 className="font-semibold text-gray-900">Reputation Risk</h4>
//                     </div>
//                     <p className="text-sm text-gray-600">One mistake can tank deliverability</p>
//                   </div>
//                 </div>
//               </div>
//             </TwoColumnLayout>

//             <QuoteCallout
//               author="Rajesh Kumar"
//               role="CTO, FinTech Startup"
//             >
//               We built our own email system thinking it would save costs. After 8 months of constant firefighting, 
//               we realized the operational overhead wasn't worth it. We lost more in engineering time than we saved 
//               in ESP fees.
//             </QuoteCallout>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 4: Global ESPs */}
//         <BlogSection variant="white">
//           <div id="global-esps">
//             <SectionHeader>Global ESPs: Easy to Start, Less Local Control</SectionHeader>
            
//             <p className="text-lg text-gray-700 mb-6 leading-relaxed">
//               Global email service providers like SendGrid, Mailgun, or Amazon SES offer turnkey solutions with 
//               reliable infrastructure. They're excellent for getting started quickly.
//             </p>

//             <div className="grid md:grid-cols-2 gap-6 my-8">
//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="flex items-center gap-3 mb-4">
//                   <CheckCircle className="w-6 h-6 text-[#219E4A]" />
//                   <h3 className="text-xl font-semibold text-gray-900">Advantages</h3>
//                 </div>
//                 <ul className="space-y-2 text-gray-700">
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>Quick setup, minimal technical overhead</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>Global infrastructure and scale</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>Built-in analytics and reporting</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>Pay-as-you-grow pricing</span>
//                   </li>
//                 </ul>
//               </div>

//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="flex items-center gap-3 mb-4">
//                   <AlertTriangle className="w-6 h-6 text-[#F9B21D]" />
//                   <h3 className="text-xl font-semibold text-gray-900">Limitations</h3>
//                 </div>
//                 <ul className="space-y-2 text-gray-700">
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>Shared IP pools can hurt your reputation</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>Data stored in international data centers</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>Generic support, not India-optimized</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>Limited customization options</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             <HighlightBox 
//               icon={<AlertCircle className="w-6 h-6" />}
//               title="The India Challenge"
//             >
//               <p className="mb-3">
//                 Global ESPs optimize for worldwide deliverability, which means their infrastructure, IP reputation, 
//                 and ISP relationships are spread thin across many markets.
//               </p>
//               <p className="text-gray-700">
//                 For businesses that primarily target India, this can result in <strong>lower deliverability rates</strong> compared to India-optimized providers who maintain direct relationships with local ISPs and understand 
//                 regional spam filtering patterns.
//               </p>
//             </HighlightBox>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 5: NetGains */}
//         <BlogSection variant="gray">
//           <div id="netgains">
//             <SectionHeader>NetGains: Built for Indian Business Email</SectionHeader>
            
//             <p className="text-gray-900 font-semibold mb-8 leading-relaxed">
//               NetGains was built specifically for businesses that need reliable email delivery in India with local 
//               compliance, data sovereignty, and direct ISP relationships—without the burden of managing infrastructure.
//             </p>

//             <div className="grid md:grid-cols-3 gap-6 my-8">
//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
//                   <Shield className="w-6 h-6 text-[#0060b4]" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">India-First Infrastructure</h3>
//                 <p className="text-sm text-gray-600">
//                   Data hosted in India, optimized routes to Indian ISPs, and local compliance built-in.
//                 </p>
//               </div>

//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4">
//                   <Gauge className="w-6 h-6 text-[#219E4A]" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Superior Deliverability</h3>
//                 <p className="text-sm text-gray-600">
//                   Direct relationships with Gmail India, Rediffmail, and other local ISPs for better inbox rates.
//                 </p>
//               </div>

//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center mb-4">
//                   <Users className="w-6 h-6 text-[#F7C947]" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Local Support</h3>
//                 <p className="text-sm text-gray-600">
//                   India-based support team that understands local regulations, ISP policies, and business needs.
//                 </p>
//               </div>
//             </div>

//             <div className="bg-gray-50 rounded-lg p-8 border border-gray-200 my-8">
//               <h3 className="text-xl font-semibold text-gray-900 mb-6">What You Get with NetGains</h3>
//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <h4 className="font-semibold text-gray-900 mb-3">Technical Features</h4>
//                   <ul className="space-y-2 text-sm text-gray-700">
//                     <li>✓ Dedicated IP addresses</li>
//                     <li>✓ Custom domain authentication (SPF/DKIM/DMARC)</li>
//                     <li>✓ Real-time delivery monitoring</li>
//                     <li>✓ Bounce and complaint management</li>
//                     <li>✓ API access with webhooks</li>
//                     <li>✓ IP warming assistance</li>
//                   </ul>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-gray-900 mb-3">Business Benefits</h4>
//                   <ul className="space-y-2 text-sm text-gray-700">
//                     <li>✓ 99.9% uptime SLA</li>
//                     <li>✓ Data sovereignty compliance</li>
//                     <li>✓ Local billing in INR</li>
//                     <li>✓ Priority support</li>
//                     <li>✓ Transparent, predictable pricing</li>
//                     <li>✓ No shared IP reputation issues</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 6: Who Should Choose What */}
//         <BlogSection variant="highlight">
//           <div id="who-should-choose">
//             <SectionHeader>Who Should Choose What?</SectionHeader>
            
//             <p className="text-lg text-gray-700 mb-8 leading-relaxed">
//               The right email infrastructure depends on your specific needs, resources, and constraints. 
//               Here's a practical decision framework.
//             </p>

//             <div className="space-y-6">
//               <div className="bg-white rounded-lg p-6 border-l-4 border-[#CE2232]">
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">Choose In-House If:</h3>
//                 <ul className="space-y-2 text-gray-700">
//                   <li>• You send 10M+ emails per month with unique routing requirements</li>
//                   <li>• You have a dedicated email operations team (minimum 3 engineers)</li>
//                   <li>• You need complete infrastructure control for regulatory reasons</li>
//                   <li>• You're willing to invest 6-12 months in setup and ongoing maintenance</li>
//                   <li>• You can handle 24/7 on-call rotation for email infrastructure</li>
//                 </ul>
//               </div>

//               <div className="bg-white rounded-lg p-6 border-l-4 border-[#F9B21D]">
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">Choose Global ESP If:</h3>
//                 <ul className="space-y-2 text-gray-700">
//                   <li>• You're targeting international markets primarily</li>
//                   <li>• You need quick setup with minimal technical overhead</li>
//                   <li>• Data sovereignty isn't a compliance requirement</li>
//                   <li>• You send less than 1M emails per month</li>
//                   <li>• You want pay-as-you-grow pricing</li>
//                 </ul>
//               </div>

//               <div className="bg-white rounded-lg p-6 border-l-4 border-[#0060b4]">
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">Choose NetGains If:</h3>
//                 <ul className="space-y-2 text-gray-700">
//                   <li>• Your primary market is India or you target Indian ISPs heavily</li>
//                   <li>• You need data sovereignty and local compliance</li>
//                   <li>• You want managed infrastructure without operational burden</li>
//                   <li>• You need dedicated IPs and custom authentication</li>
//                   <li>• You value local support that understands Indian regulations</li>
//                   <li>• You send business-critical emails (OTPs, transactions, alerts)</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 7: Transactional Email Q&A */}
//         <BlogSection variant="gray">
//           <div id="transactional-email-qa">
//             <SectionHeader><strong>Transactional Email: Common Questions</strong></SectionHeader>
//             <div className="space-y-5">
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What is a transactional email service?</h3>
//                 <p className="text-gray-700 leading-relaxed">A transactional email service sends messages triggered by a user or system action, such as an OTP, password reset, order confirmation, or transaction failed email.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What is transactional email?</h3>
//                 <p className="text-gray-700 leading-relaxed">Transactional email is a message sent because something happened in an application or account. It is different from marketing email, which is usually sent to promote a product or service.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What is a transactional email API?</h3>
//                 <p className="text-gray-700 leading-relaxed">A transactional email API lets an application send email through code instead of a person sending each message manually. Teams can use an email API for sending OTPs, alerts, receipts, and other automated messages.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What should developers look for in a transactional email API service?</h3>
//                 <p className="text-gray-700 leading-relaxed">Developers should check API documentation, authentication, webhooks, delivery reporting, error handling, integration options, and support for the expected sending volume.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What are examples of transactional emails?</h3>
//                 <p className="text-gray-700 leading-relaxed">Common transactional emails examples include OTPs, password resets, account alerts, invoices, order confirmations, shipping updates, and payment notifications.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What are the best transactional email practices?</h3>
//                 <p className="text-gray-700 leading-relaxed">Use authenticated domains, keep sending lists clean, monitor bounces and complaints, separate transactional and marketing traffic, and track delivery problems early.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">How does marketing vs transactional email differ?</h3>
//                 <p className="text-gray-700 leading-relaxed">Marketing email promotes products, content, or offers. Transactional email is triggered by a specific user or system action and is usually expected by the recipient.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">How do I choose a transactional email service provider in India?</h3>
//                 <p className="text-gray-700 leading-relaxed">Compare delivery performance, API and SMTP support, data location, compliance needs, pricing, reporting, and local support. Businesses serving Indian users may also want an India-focused provider.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">What is the difference between an email API and an email delivery API?</h3>
//                 <p className="text-gray-700 leading-relaxed">Both can connect applications to email-sending infrastructure. The important point is whether the service provides the API features, delivery controls, reporting, and integrations your application needs.</p>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">Can a business use a cheap transactional email service?</h3>
//                 <p className="text-gray-700 leading-relaxed">Yes, but price should not be the only factor. Compare deliverability, support, limits, reporting, reliability, and the cost of failed or delayed business-critical emails.</p>
//               </div>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 8: Final Takeaway */}
//         <BlogSection variant="white">
//           <div id="final-takeaway">
//             <SectionHeader>Final Takeaway</SectionHeader>
            
//             <p className="text-gray-900 font-semibold mb-6 leading-relaxed">
//               Email delivery infrastructure is not a "set it and forget it" decision. It's an operational commitment 
//               that impacts customer experience, regulatory compliance, and business continuity.
//             </p>

//             <HighlightBox 
//               icon={<Zap className="w-6 h-6" />}
//               title="The Bottom Line"
//             >
//               <p className="mb-3">
//                 <strong>In-house infrastructure</strong> gives you maximum control but requires maximum investment. 
//                 <strong> Global ESPs</strong> offer convenience at the cost of regional optimization. 
//                 <strong> NetGains</strong> provides the middle ground: managed infrastructure with India-first delivery, 
//                 compliance, and support.
//               </p>
//               <p className="text-gray-700">
//                 The question isn't which option is "best"—it's which option best aligns with your business priorities, 
//                 technical capabilities, and target market.
//               </p>
//             </HighlightBox>

//             <div className="bg-[#0060b4] text-white rounded-lg p-8 my-8">
//               <h3 className="text-2xl font-semibold mb-4">Ready to Make the Right Choice?</h3>
//               <p className="mb-6 text-white/90">
//                 NetGains specializes in helping businesses navigate email infrastructure decisions. Whether you're 
//                 migrating from in-house, evaluating ESPs, or scaling your current setup, we can help.
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <button 
//                   onClick={() => onNavigate?.('contact')}
//                   className="bg-white text-[#0060b4] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
//                 >
//                   Schedule a Consultation
//                 </button>
//                 {/* <button 
//                   onClick={() => onNavigate?.('pricing')}
//                   className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
//                 >
//                   View Pricing
//                 </button> */}
//               </div>
//             </div>
//           </div>
//         </BlogSection>
//       </div>
//     </>
//   );

//   if (contentOnly) {
//     return content;
//   } else {
//     return (
//       <BlogLayout
//         title="Choosing the Right Email Delivery Stack: NetGains vs In-House vs Global ESPs"
//         subtitle="Compare a transactional email service, in-house infrastructure, and global email providers for business-critical messages"
//         author="NetGains Team"
//         date="January 16,2026"
//         readTime="10 min"
//         category="Email Infrastructure"
//         slug={slug}
//         onBack={onBack}
//         onNext={onNext}
//         onPrevious={onPrevious}
//         hasNext={hasNext}
//         hasPrevious={hasPrevious}
//         nextTitle={nextTitle}
//         previousTitle={previousTitle}
//         nextExcerpt={nextExcerpt}
//         previousExcerpt={previousExcerpt}
//       >
//         {content}
//       </BlogLayout>
//     );
//   }
// }
