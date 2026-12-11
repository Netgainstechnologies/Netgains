import { BlogLayout } from '../BlogLayout';
import {
  Introduction,
  BlogSection,
  SectionHeader,
  SectionDivider,
  HighlightBox,
  TwoColumnLayout,
  InlineImagePlaceholder,
} from '../BlogSection';
import {
  Shield,
  Server,
  Mail,
  Lock,
  Settings,
  CheckCircle,
  AlertTriangle,
  Users,
  Zap,
  Database,
  TrendingUp,
  Code,
  BarChart3,
  Send,
  KeyRound,
  CreditCard,
  Truck,
  ShoppingCart,
  Bell,
  FileCheck,
  ChevronDown,
  Webhook,
  Layers,
} from 'lucide-react';

interface TransactionalEmailServicesComparedProps {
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

/* ── Shared status icon ── */
function Status({ value }: { value: 'yes' | 'no' | 'partial'; }) {
  if (value === 'yes') return <span className="text-[#219E4A]">✔</span>;
  if (value === 'partial') return <span className="text-[#F9B21D]">⚠</span>;
  return <span className="text-[#CE2232]">❌</span>;
}

/* ── Quick comparison data ── */
const quickComparisonRows: {
  criterion: string;
  netgains: string;
  sendgrid: string;
  mailgun: string;
  brevo: string;
  ses: string;
  postmark: string;
}[] = [
  { criterion: 'Best For', netgains: 'Enterprises needing reliable infrastructure', sendgrid: 'Large-scale email infrastructure', mailgun: 'Developer-focused email APIs', brevo: 'Transactional + marketing combined', ses: 'AWS-based cost-conscious teams', postmark: 'App-focused transactional email' },
  { criterion: 'API', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Yes', postmark: 'Yes' },
  { criterion: 'SMTP', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Yes', postmark: 'Yes' },
  { criterion: 'Webhooks', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Via SNS', postmark: 'Yes' },
  { criterion: 'Templates', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Basic', postmark: 'Yes' },
  { criterion: 'Analytics', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Basic', postmark: 'Yes' },
  { criterion: 'Bounce Handling', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Yes', postmark: 'Yes' },
  { criterion: 'Domain Authentication', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Yes', postmark: 'Yes' },
  { criterion: 'Scalability', netgains: 'Yes', sendgrid: 'Very high', mailgun: 'High', brevo: 'Moderate–high', ses: 'Very high', postmark: 'Transactional-focused, not bulk' },
  { criterion: 'Developer Experience', netgains: 'Growing ecosystem', sendgrid: 'Mature', mailgun: 'Mature, dev-first', brevo: 'Good', ses: 'Requires more setup', postmark: 'Streamlined' },
  { criterion: 'Security / Compliance', netgains: 'Yes', sendgrid: 'Yes', mailgun: 'Yes', brevo: 'Yes', ses: 'Yes', postmark: 'Yes' },
  { criterion: 'India Data Residency', netgains: 'Yes — Mumbai & Bangalore', sendgrid: 'No', mailgun: 'No', brevo: 'No', ses: 'No', postmark: 'No' },
];

/* ── Provider data for the 5 non-NetGains sections ── */
const providers = [
  {
    id: 'sendgrid',
    name: 'SendGrid',
    bestFor: 'Large-scale email infrastructure',
    overview:
      'SendGrid is one of the longest-established transactional email providers, widely used by companies sending high volumes of application and marketing email.',
    features: ['REST API and SMTP relay', 'Email validation tools', 'Detailed analytics dashboard', 'Template engine with dynamic content'],
    advantages: ['Mature platform with broad documentation', 'Strong ecosystem of integrations', 'Handles very high sending volumes'],
    limitations: ['Pricing can scale quickly with volume', 'Interface can feel dense for smaller teams'],
    useCases: 'Best suited to larger organizations already sending significant email volume that need a proven, high-scale provider.',
  },
  {
    id: 'mailgun',
    name: 'Mailgun',
    bestFor: 'Developer-focused email APIs',
    overview:
      'Mailgun is built primarily for developers, with an API-first approach to sending, validating, and tracking transactional email.',
    features: ['Developer-first REST API', 'Email validation API', 'Detailed delivery logs', 'Inbound email routing'],
    advantages: ['Strong documentation for developers', 'Flexible API design', 'Good for custom integrations'],
    limitations: ['Less emphasis on non-technical/marketing tooling', 'Support responsiveness varies by plan'],
    useCases: 'Best suited to engineering teams that want granular API control over sending and delivery logic.',
  },
  {
    id: 'brevo',
    name: 'Brevo',
    bestFor: 'Transactional + marketing communication',
    overview:
      'Brevo (formerly Sendinblue) combines transactional email sending with marketing email and automation tools in a single platform.',
    features: ['Transactional email API/SMTP', 'Marketing automation tools', 'Template builder', 'Combined analytics'],
    advantages: ['Useful for teams that want transactional and marketing email in one place', 'Approachable interface for non-developers'],
    limitations: ['Enterprise-scale transactional throughput may need evaluation', 'Marketing features add complexity if only transactional email is needed'],
    useCases: 'Best suited to teams that want transactional and marketing email managed through the same platform.',
  },
  {
    id: 'amazon-ses',
    name: 'Amazon SES',
    bestFor: 'AWS-based applications and cost-conscious teams',
    overview:
      'Amazon Simple Email Service (SES) is AWS\'s email-sending infrastructure, commonly used by teams already building on AWS.',
    features: ['SMTP and API sending', 'Deep AWS ecosystem integration', 'Pay-as-you-go pricing', 'Bounce/complaint handling via SNS'],
    advantages: ['Cost-effective at scale', 'Tightly integrated with other AWS services', 'Highly scalable infrastructure'],
    limitations: ['More manual setup than most competitors', 'Basic templating and analytics compared to dedicated providers'],
    useCases: 'Best suited to teams already running on AWS infrastructure who want to minimize cost per email.',
  },
  {
    id: 'postmark',
    name: 'Postmark',
    bestFor: 'Application-focused transactional email',
    overview:
      'Postmark is built specifically for transactional email and intentionally does not support bulk marketing sends, keeping its infrastructure focused on fast, reliable delivery of application email.',
    features: ['Transactional-only sending API', 'Message streams to separate transactional from broadcast email', 'Built-in templates', 'Detailed delivery and open tracking'],
    advantages: ['Strong focus on transactional deliverability', 'Clean, developer-friendly interface'],
    limitations: ['Not designed for marketing/bulk email', 'Smaller feature set outside transactional use cases'],
    useCases: 'Best suited to applications that need fast, reliable transactional email without marketing-sending features.',
  },
];

/* ── Feature comparison categories (second table) ── */
const featureCategories = [
  {
    title: 'Integration',
    icon: Code,
    items: [
      { label: 'REST API', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'SMTP', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'SDKs', values: ['partial', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'Webhooks', values: ['yes', 'yes', 'yes', 'yes', 'partial', 'yes'] },
    ],
  },
  {
    title: 'Deliverability',
    icon: Send,
    items: [
      { label: 'Domain Authentication', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'Bounce Handling', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'Complaint Monitoring', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'Delivery Tracking', values: ['yes', 'yes', 'yes', 'yes', 'partial', 'yes'] },
    ],
  },
  {
    title: 'Management',
    icon: BarChart3,
    items: [
      { label: 'Templates', values: ['yes', 'yes', 'yes', 'yes', 'partial', 'yes'] },
      { label: 'Analytics', values: ['yes', 'yes', 'yes', 'yes', 'partial', 'yes'] },
      { label: 'Logs', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'Reporting', values: ['yes', 'yes', 'yes', 'yes', 'partial', 'yes'] },
    ],
  },
  {
    title: 'Scalability',
    icon: Layers,
    items: [
      { label: 'Applications', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'SaaS', values: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
      { label: 'Enterprise', values: ['yes', 'yes', 'yes', 'partial', 'yes', 'partial'] },
      { label: 'High-Volume Sending', values: ['yes', 'yes', 'yes', 'partial', 'yes', 'partial'] },
    ],
  },
];

const featureColumns = ['M3C.quantum', 'SendGrid', 'Mailgun', 'Brevo', 'Amazon SES', 'Postmark'];

/* ── How to choose ── */
const howToChoose = [
  { icon: Send, title: 'Deliverability', desc: 'How consistently a provider gets email into the inbox rather than spam, across major mailbox providers.' },
  { icon: Code, title: 'API & SMTP', desc: 'Whether integration fits your team\'s workflow — a clean API for developers, or straightforward SMTP for simpler setups.' },
  { icon: Layers, title: 'Scalability', desc: 'Whether the provider can grow with your sending volume without a disruptive migration later.' },
  { icon: BarChart3, title: 'Analytics', desc: 'Visibility into opens, bounces, and complaints — the data you need to catch problems early.' },
  { icon: Shield, title: 'Security', desc: 'Encryption in transit, authenticated sending, and protection against your domain being spoofed.' },
  { icon: FileCheck, title: 'Compliance', desc: 'Support for the authentication and data-handling standards relevant to your business and region.' },
  { icon: CreditCard, title: 'Pricing', desc: 'How cost scales with volume, and whether pricing stays predictable as you grow.' },
  { icon: Users, title: 'Developer Experience', desc: 'Documentation quality, SDK support, and how quickly a team can get sending in production.' },
];

/* ── Use cases ── */
const useCases = [
  { icon: KeyRound, title: 'OTP & Authentication', desc: 'One-time passcodes delivered instantly for login and identity verification.' },
  { icon: Lock, title: 'Password Reset', desc: 'Secure, time-sensitive links sent the moment a reset is requested.' },
  { icon: CheckCircle, title: 'Account Verification', desc: 'Confirming a new signup or email address before granting full access.' },
  { icon: ShoppingCart, title: 'Order Confirmation', desc: 'Immediate confirmation the moment a purchase is placed.' },
  { icon: CreditCard, title: 'Payment Confirmation', desc: 'Transaction receipts triggered right after a payment completes.' },
  { icon: FileCheck, title: 'Invoices & Receipts', desc: 'Billing documents delivered reliably and on schedule.' },
  { icon: Truck, title: 'Shipping Notifications', desc: 'Status updates as an order moves from dispatch to delivery.' },
  { icon: Bell, title: 'SaaS Application Alerts', desc: 'System and account notifications triggered by in-app events.' },
];

const faqs = [
  { q: 'What is transactional email?', a: 'Transactional email is a message triggered automatically by a specific user or system action — like a password reset, order confirmation, or OTP — rather than sent as part of a broadcast campaign.' },
  { q: 'What is the difference between transactional and marketing email?', a: 'Transactional email is triggered by an individual action and expected by the recipient (e.g. a receipt). Marketing email is campaign-driven and sent to a broader list, such as newsletters or promotions.' },
  { q: 'What are the best transactional email services in 2026?', a: 'Widely used options include M3C.quantum, SendGrid, Mailgun, Brevo, Amazon SES, and Postmark — each with different strengths depending on scale, budget, and developer workflow.' },
  { q: 'Why use a transactional email API?', a: 'An API lets applications trigger emails programmatically and reliably, with delivery tracking, bounce handling, and authentication built in — rather than managing a mail server directly.' },
  { q: 'What is SMTP relay?', a: 'SMTP relay is a way to send email through a third-party provider\'s servers using the standard SMTP protocol, without needing to run your own mail server infrastructure.' },
  { q: 'How can I improve transactional email deliverability?', a: 'Authenticate your sending domain (SPF, DKIM, DMARC), monitor bounce and complaint rates, keep your sending reputation clean, and use a provider with strong inbox placement.' },
  { q: 'Can transactional emails be automated?', a: 'Yes — transactional emails are inherently automated, triggered by application events through an API or SMTP integration rather than sent manually.' },
  { q: 'Which transactional email service is suitable for businesses in India?', a: 'Businesses in India should weigh factors like data handling practices, support responsiveness in relevant time zones, and integration ease alongside the general criteria covered in this comparison.' },
];

/* ── FAQ accordion item (native details/summary, no new dependency) ── */
function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group bg-white border border-gray-200 rounded-lg p-5">
      <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-gray-900">
        {q}
        <ChevronDown className="w-5 h-5 text-gray-500 transition-transform duration-200 group-open:rotate-180 flex-shrink-0 ml-4" />
      </summary>
      <p className="text-gray-700 leading-relaxed mt-3">{a}</p>
    </details>
  );
}

export function EmailInfrastructureBestPractices({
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
  onNavigate,
}: TransactionalEmailServicesComparedProps) {
  const content = (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');

        #transactional-email-compared-content p,
        #transactional-email-compared-content li,
        #transactional-email-compared-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
        #transactional-email-compared-content div {
          font-family: 'Manrope', sans-serif !important;
          font-size: 16px !important;
          font-weight: 400 !important;
          color: #111827 !important;
          line-height: 160% !important;
        }

        #transactional-email-compared-content h1,
        #transactional-email-compared-content h2 {
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: inherit !important;
          color: inherit !important;
          line-height: inherit !important;
        }

        #transactional-email-compared-content h3,
        #transactional-email-compared-content h4 {
          font-weight: 700 !important;
        }

        #transactional-email-compared-content .first-paragraph::first-letter {
          font-size: 2.8rem;
          font-weight: 700;
          float: left;
          margin-right: 0.5rem;
          line-height: 1;
          color: #111827;
          font-family: 'Manrope', sans-serif;
        }
      `}</style>

      <div id="transactional-email-compared-content">

        {/* Introduction */}
        <Introduction>
          <p className="mb-4 text-gray-900 font-semibold leading-relaxed first-paragraph">
            Transactional email is the quiet infrastructure behind almost every digital product — the OTP that
            lands in seconds, the order confirmation that arrives right after checkout, the password reset link
            that has to work every single time. Choosing the right provider affects deliverability, developer
            experience, and how much of this you have to build yourself.
          </p>
          <p className="mb-4 text-gray-900 font-semibold leading-relaxed">
            Unlike marketing email, which is sent in bulk to a list, transactional email is triggered by a
            specific action a user or system takes — and it's expected to arrive reliably and fast. Common
            examples include OTPs, password resets, account verification, order confirmations, payment
            confirmations, invoices, shipping notifications, and application alerts.
          </p>
          <p className="text-gray-900 font-semibold leading-relaxed">
            This comparison looks at six transactional email services — M3C.quantum, SendGrid, Mailgun,
            Brevo, Amazon SES, and Postmark — across API and SMTP support, deliverability, analytics,
            scalability, and developer experience, to help you choose the right fit.
          </p>
        </Introduction>

        <div className="px-8 md:px-20">
        {/*}
          <InlineImagePlaceholder
            src="https://images.unsplash.com/photo-1733412505442-36cfa59a4240?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSRVNUJTIwQVBJJTIwY29kZSUyMGRldmVsb3BlciUyMGRhcmslMjBzY3JlZW58ZW58MXx8fHwxNzg2NTM4MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Code editor showing a REST API call to send a transactional email via M3C.quantum"
            caption="Sending a transactional email via the M3C.quantum REST API."
          />
        */}
        </div>

        {/* Table of Contents */}
        <BlogSection variant="white">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
            <ol className="space-y-2 text-gray-700">
              {[
                ['quick-comparison', 'Quick Comparison'],
                ['provider-reviews', 'Provider Reviews'],
                ['feature-comparison', 'Feature Comparison'],
                ['how-to-choose', 'How to Choose'],
                ['why-netgains', 'Why Choose M3C.quantum?'],
                ['testimonials', 'What Customers Say'],
                ['use-cases', 'Use Cases'],
                ['transactional-vs-marketing', 'Transactional vs Marketing Email'],
                ['faq', 'Frequently Asked Questions'],
              ].map(([id, label], i) => (
                <li className="flex gap-2" key={id}>
                  <span className="font-medium">{i + 1}.</span>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="text-blue-600 hover:underline cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </BlogSection>

        {/* Key stats */}
        <div className="grid md:grid-cols-3 gap-6 my-12">
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center mb-3 text-gray-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl text-gray-900 mb-1">6</div>
            <div className="text-sm text-gray-600">Services Compared</div>
          </div>
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center mb-3 text-gray-600">
              <Shield className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl text-gray-900 mb-1">11</div>
            <div className="text-sm text-gray-600">Comparison Criteria</div>
          </div>
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center mb-3 text-gray-600">
              <Bell className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl text-gray-900 mb-1">8</div>
            <div className="text-sm text-gray-600">Common Use Cases</div>
          </div>
        </div>

        <SectionDivider />

        {/* Quick Comparison */}
        <BlogSection variant="gray">
          <div id="quick-comparison">
            <SectionHeader>Quick Comparison</SectionHeader>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              A side-by-side look at how M3C.quantum compares with five widely used transactional email
              providers, across the criteria that matter most for reliable application email.
            </p>

            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse bg-white rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-3 font-semibold text-gray-900 border-b-2 border-gray-300 text-sm">Criterion</th>
                    <th className="text-left p-3 font-semibold border-b-2 border-gray-300 text-sm" style={{ background: 'rgba(0,96,180,0.08)', color: '#0060b4' }}>M3C.quantum</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border-b-2 border-gray-300 text-sm">SendGrid</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border-b-2 border-gray-300 text-sm">Mailgun</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border-b-2 border-gray-300 text-sm">Brevo</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border-b-2 border-gray-300 text-sm">Amazon SES</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border-b-2 border-gray-300 text-sm">Postmark</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {quickComparisonRows.map((row, i) => (
                    <tr key={row.criterion} className={`border-b border-gray-200 ${i % 2 === 1 ? 'bg-gray-50' : ''}`}>
                      <td className="p-3 font-medium text-gray-900 text-sm">{row.criterion}</td>
                      <td className="p-3 font-medium text-sm" style={{ background: 'rgba(0,96,180,0.05)', color: '#0060b4' }}>{row.netgains}</td>
                      <td className="p-3 text-gray-700 text-sm">{row.sendgrid}</td>
                      <td className="p-3 text-gray-700 text-sm">{row.mailgun}</td>
                      <td className="p-3 text-gray-700 text-sm">{row.brevo}</td>
                      <td className="p-3 text-gray-700 text-sm">{row.ses}</td>
                      <td className="p-3 text-gray-700 text-sm">{row.postmark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-500 italic">
              Scroll horizontally on smaller screens to see the full comparison.
            </p>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Provider Reviews */}
        <BlogSection variant="white">
          <div id="provider-reviews">
            <SectionHeader>Provider Reviews</SectionHeader>

            {/* 01 — M3C.quantum (featured, most detailed) */}
            <div className="rounded-lg p-8 mb-10 border-2" style={{ background: 'rgba(0,96,180,0.04)', borderColor: 'rgba(0,96,180,0.25)' }}>
              <p className="text-sm font-semibold uppercase tracking-wide mb-2" style={{ color: '#0060b4' }}>01 — Featured</p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">M3C.quantum</h3>
              <p className="font-medium mb-4" style={{ color: '#0060b4' }}>Best for: Businesses and enterprises looking for reliable transactional email infrastructure</p>
              <p className="text-gray-700 leading-relaxed mb-6">
                M3C.quantum is built for teams that need dependable transactional email delivery backed by
                enterprise-grade infrastructure, with the API and SMTP flexibility developers expect.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {[
                  { icon: Send, label: 'Transactional Email' },
                  { icon: Code, label: 'REST API' },
                  { icon: Server, label: 'SMTP Relay' },
                  { icon: FileCheck, label: 'Templates' },
                  { icon: Webhook, label: 'Webhooks' },
                  { icon: TrendingUp, label: 'Delivery Tracking' },
                  { icon: AlertTriangle, label: 'Bounce Monitoring' },
                  { icon: Shield, label: 'Complaint Monitoring' },
                  { icon: Lock, label: 'DKIM / Domain Authentication' },
                  { icon: BarChart3, label: 'Analytics' },
                  { icon: Layers, label: 'Scalable Infrastructure' },
                  { icon: Users, label: 'Enterprise Communication' },
                  { icon: Shield, label: 'DPDPA Compliance' },
                  { icon: Database, label: 'India Data Residency' },
                ].map((f) => (
                  <div key={f.label} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3">
                    <f.icon className="w-5 h-5 flex-shrink-0" style={{ color: '#0060b4' }} />
                    <span className="text-sm font-medium text-gray-900">{f.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  className="border-2 px-6 py-3 rounded-lg font-semibold transition-colors"
                  style={{ borderColor: '#0060b4', color: '#0060b4' }}
                  onClick={() => onNavigate?.('contact?service=m3c')}
                >
                  Talk to an Expert
                </button>
              </div>
            </div>

            {/* 02–06 — other providers */}
            <div className="space-y-8">
              {providers.map((p, i) => (
                <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                  <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
                    {String(i + 2).padStart(2, '0')}
                  </p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{p.name}</h3>
                  <p className="text-gray-600 font-medium mb-4">Best for: {p.bestFor}</p>

                  <p className="text-gray-700 leading-relaxed mb-5">{p.overview}</p>

                  <TwoColumnLayout
                    left={
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Key Features</h4>
                        <ul className="space-y-1.5 list-disc list-inside text-gray-700 mb-4">
                          {p.features.map((f) => <li key={f}>{f}</li>)}
                        </ul>
                        <h4 className="font-semibold text-gray-900 mb-2">Advantages</h4>
                        <ul className="space-y-1.5 list-disc list-inside text-gray-700">
                          {p.advantages.map((a) => <li key={a}>{a}</li>)}
                        </ul>
                      </div>
                    }
                    right={
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Limitations</h4>
                        <ul className="space-y-1.5 list-disc list-inside text-gray-700 mb-4">
                          {p.limitations.map((l) => <li key={l}>{l}</li>)}
                        </ul>
                        <h4 className="font-semibold text-gray-900 mb-2">Best Use Cases</h4>
                        <p className="text-gray-700">{p.useCases}</p>
                      </div>
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Feature Comparison */}
        <BlogSection variant="gray">
          <div id="feature-comparison">
            <SectionHeader>Feature Comparison</SectionHeader>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              A closer look across integration, deliverability, management, and scalability.
            </p>

            <div className="space-y-8">
              {featureCategories.map((cat) => (
                <div key={cat.title} className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <cat.icon className="w-6 h-6" style={{ color: '#0060b4' }} />
                    <h3 className="text-xl font-semibold text-gray-900">{cat.title}</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="text-left p-3 font-medium text-gray-700 border-b border-gray-200 text-sm">Feature</th>
                          {featureColumns.map((col) => (
                            <th key={col} className="text-center p-3 font-medium text-gray-700 border-b border-gray-200 text-sm">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {cat.items.map((item) => (
                          <tr key={item.label} className="border-b border-gray-100">
                            <td className="p-3 text-sm font-medium text-gray-900">{item.label}</td>
                            {item.values.map((v, i) => (
                              <td key={i} className="p-3 text-center">
                                <Status value={v as 'yes' | 'no' | 'partial'} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* How to Choose */}
        <BlogSection variant="white">
          <div id="how-to-choose">
            <SectionHeader>How to Choose a Transactional Email Service</SectionHeader>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
              {howToChoose.map((item) => (
                <div key={item.title} className="bg-white border border-gray-200 rounded-lg p-5">
                  <item.icon className="w-6 h-6 mb-3" style={{ color: '#0060b4' }} />
                  <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Why M3C.quantum */}
        <BlogSection variant="blue">
          <div id="why-netgains">
            <SectionHeader>Why Choose M3C.quantum for Transactional Email?</SectionHeader>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              M3C.quantum is built specifically for reliable delivery at scale, backed by India-based
              infrastructure and compliance support for DPDPA, the IT Act, SEBI, and RBI frameworks —
              something global providers built outside India generally don't offer.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 mb-6">
              {[
                '150M+ emails delivered monthly',
                '99.99% uptime SLA',
                'Under 5 second average delivery time',
                'India data centers (Mumbai, Bangalore, Hyderabad)',
                'DPDPA, IT Act, SEBI & RBI compliance support',
                'India-based 24/7 delivery expert support',
                'REST API, SMTP relay & real-time webhooks',
                'SDKs for Node.js, Python, PHP, .NET & Java',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 bg-white border border-gray-200 rounded-lg p-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: '#219E4A' }} />
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <div className="px-8 md:px-20">
              {/*}
              <InlineImagePlaceholder
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMGFuYWx5dGljcyUyMGRhc2hib2FyZCUyMGRhdGElMjBtZXRyaWNzfGVufDF8fHx8MTc4NjUzODIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="M3C.quantum real-time delivery analytics dashboard"
                caption="M3C.quantum's real-time delivery analytics dashboard."
              />
              */}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                className="border-2 bg-white px-6 py-3 rounded-lg font-semibold transition-colors"
                style={{ borderColor: '#0060b4', color: '#0060b4' }}
                onClick={() => onNavigate?.('contact?service=m3c')}
              >
                Contact M3C.quantum
              </button>
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Testimonials */}
        {/* <BlogSection variant="white">
          <div id="testimonials">
            <SectionHeader>What Customers Say</SectionHeader>
            <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              {[
                {
                  quote: "M3C.quantum's Indian data residency was critical for our SEBI compliance. Their DPDPA-ready infrastructure and Mumbai-based support team made the migration seamless.",
                  name: 'Rajesh Kumar',
                  title: 'CTO',
                  company: 'FinTech Solutions',
                },
                {
                  quote: 'Switching to M3C.quantum cut our email delivery time by 40% — from 5 seconds to under 3 seconds — while maintaining 99.8% deliverability.',
                  name: 'Sarah Chen',
                  title: 'CTO',
                  company: 'TechFlow Inc',
                },
                {
                  quote: 'The real-time webhook integration and Indian data centers gave us the compliance and performance we needed. Best decision for our RBI-regulated platform.',
                  name: 'Priya Sharma',
                  title: 'Engineering Manager',
                  company: 'PayServe India',
                },
              ].map((t) => (
                <div key={t.name} className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-4">
                  <p className="text-gray-700 leading-relaxed flex-1">"{t.quote}"</p>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-gray-500 text-sm">{t.title}, {t.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BlogSection>

        <SectionDivider /> */}

        {/* Use Cases */}
        <BlogSection variant="gray">
          <div id="use-cases">
            <SectionHeader>Common Use Cases</SectionHeader>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
              {useCases.map((uc) => (
                <div key={uc.title} className="bg-white border border-gray-200 rounded-lg p-5">
                  <uc.icon className="w-6 h-6 mb-3" style={{ color: '#0060b4' }} />
                  <h4 className="font-semibold text-gray-900 mb-2">{uc.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{uc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        {/* Transactional vs Marketing */}
        <BlogSection variant="white">
          <div id="transactional-vs-marketing">
            <SectionHeader>Transactional vs Marketing Email</SectionHeader>
            <TwoColumnLayout
              left={
                <div className="bg-white border-2 rounded-lg p-6 h-full" style={{ borderColor: 'rgba(0,96,180,0.25)' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <Send className="w-5 h-5" style={{ color: '#0060b4' }} />
                    <h3 className="text-lg font-semibold text-gray-900">Transactional Email</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2"><span>•</span><span>Triggered by user/system activity</span></li>
                    <li className="flex gap-2"><span>•</span><span>OTPs</span></li>
                    <li className="flex gap-2"><span>•</span><span>Password resets</span></li>
                    <li className="flex gap-2"><span>•</span><span>Order confirmations</span></li>
                    <li className="flex gap-2"><span>•</span><span>Account notifications</span></li>
                  </ul>
                </div>
              }
              right={
                <div className="bg-white border-2 border-gray-200 rounded-lg p-6 h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <Mail className="w-5 h-5 text-gray-500" />
                    <h3 className="text-lg font-semibold text-gray-900">Marketing Email</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex gap-2"><span>•</span><span>Campaign-driven</span></li>
                    <li className="flex gap-2"><span>•</span><span>Promotions</span></li>
                    <li className="flex gap-2"><span>•</span><span>Newsletters</span></li>
                    <li className="flex gap-2"><span>•</span><span>Product campaigns</span></li>
                    <li className="flex gap-2"><span>•</span><span>Offers</span></li>
                  </ul>
                </div>
              }
            />
          </div>
        </BlogSection>

        <SectionDivider />

        {/* FAQ */}
        <BlogSection variant="gray">
          <div id="faq">
            <SectionHeader>Frequently Asked Questions</SectionHeader>
            <div className="space-y-3 mt-6">
              {faqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </div>
        </BlogSection>

        <SectionDivider />

        <div className="px-8 md:px-20">
          {/*}
          <InlineImagePlaceholder
            src="https://images.unsplash.com/photo-1596526131083-e8c633c948d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMHRlY2hub2xvZ3klMjBidXNpbmVzcyUyMGNvbW11bmljYXRpb24lMjBjb21wYXJpc29ufGVufDF8fHx8MTc4NjUzODIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Comparing M3C.quantum against global transactional email providers"
            caption="Comparing M3C.quantum against global transactional email providers."
          />
          */}
        </div>

        {/* Closing CTA */}
        <BlogSection variant="white">
          <div className="text-white rounded-lg p-8 my-8" style={{ background: '#0060b4' }}>
            <h3 className="text-2xl font-semibold mb-4">Make Every Transactional Email Count</h3>
            <p className="mb-4 text-white/90">
              Deliver important application and business emails through reliable transactional email
              infrastructure built for modern businesses.
            </p>
            <p className="mb-6 text-white/90 font-medium">
              Start with 5,000 free emails every month — no credit card required.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                onClick={() => onNavigate?.('contact?service=m3c')}
              >
                Talk to an Expert
              </button>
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
        title="6 Best Transactional Email Services Compared [2026]"
        subtitle="Compare the best transactional email services for reliable delivery, APIs, SMTP integration, analytics, scalability, security, and business communication."
        author="NetGains Team"
        date="August 10, 2026"
        readTime="14 min"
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
//   TwoColumnLayout,
// } from '../BlogSection';
// import {
//   Shield,
//   Server,
//   Mail,
//   Lock,
//   Settings,
//   CheckCircle,
//   AlertTriangle,
//   Users,
//   Zap,
//   Database,
//   AlertCircle,
//   TrendingUp,
// } from 'lucide-react';

// interface EmailInfrastructureBestPracticesProps {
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
// }

// export function EmailInfrastructureBestPractices({
//   onBack,
//   onNext,
//   onPrevious,
//   hasNext,
//   hasPrevious,
//   nextTitle,
//   previousTitle,
//   nextExcerpt,
//   previousExcerpt,
//   slug,
//   contentOnly = false,
// }: EmailInfrastructureBestPracticesProps) {
//   const content = (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&display=swap');

//         #email-infra-best-practices-content p,
//         #email-infra-best-practices-content li,
//         #email-infra-best-practices-content span:not(.text-lg):not(.text-xl):not(.text-2xl):not(.text-4xl):not(.text-5xl),
//         #email-infra-best-practices-content div {
//           font-family: 'Manrope', sans-serif !important;
//           font-size: 16px !important;
//           font-weight: 400 !important;
//           color: #111827 !important;
//           line-height: 160% !important;
//         }

//         #email-infra-best-practices-content h1,
//         #email-infra-best-practices-content h2 {
//           font-family: inherit !important;
//           font-size: inherit !important;
//           font-weight: inherit !important;
//           color: inherit !important;
//           line-height: inherit !important;
//         }

//         #email-infra-best-practices-content h3,
//         #email-infra-best-practices-content h4 {
//           font-weight: 700 !important;
//         }

//         #email-infra-best-practices-content .first-paragraph::first-letter {
//           font-size: 2.8rem;
//           font-weight: 700;
//           float: left;
//           margin-right: 0.5rem;
//           line-height: 1;
//           color: #111827;
//           font-family: 'Manrope', sans-serif;
//         }
//       `}</style>

//       <div id="email-infra-best-practices-content">

//         {/* Introduction */}
//         <Introduction>
//           <p className="mb-4 text-gray-900 font-semibold leading-relaxed first-paragraph">
//             [PLACEHOLDER] As a team grows, the email infrastructure that worked at ten people rarely scales cleanly to a hundred.
//             Shared inboxes fill up, authentication gaps appear, and the absence of a documented sending policy
//             starts to show in deliverability metrics.
//           </p>
//           <p className="mb-4 text-gray-900 font-semibold leading-relaxed">
//             [PLACEHOLDER] This article is a working draft covering the foundational best practices that growing teams
//             should address before they become bottlenecks. The content below uses generic placeholder sections
//             and will be replaced with final copy before publication.
//           </p>
//           <p className="text-gray-900 font-semibold leading-relaxed">
//             [PLACEHOLDER] Topics covered include authentication setup, IP and domain hygiene, team access policies,
//             and a comparison of configuration approaches at different organisation sizes.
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
//                   href="#authentication-foundations"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('authentication-foundations')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Authentication Foundations
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">2.</span>
//                 <a
//                   href="#capacity-by-team-size"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('capacity-by-team-size')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Capacity Planning by Team Size
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">3.</span>
//                 <a
//                   href="#access-and-policy"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('access-and-policy')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Access Controls and Sending Policy
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">4.</span>
//                 <a
//                   href="#monitoring-and-hygiene"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('monitoring-and-hygiene')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Monitoring and List Hygiene
//                 </a>
//               </li>
//               <li className="flex gap-2">
//                 <span className="font-medium">5.</span>
//                 <a
//                   href="#placeholder-summary"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     document.getElementById('placeholder-summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   }}
//                   className="text-blue-600 hover:underline cursor-pointer"
//                 >
//                   Summary Checklist
//                 </a>
//               </li>
//             </ol>
//           </div>
//         </BlogSection>

//         {/* Key stats */}
//         <div className="grid md:grid-cols-3 gap-6 my-12">
//           <div className="text-center py-4">
//             <div className="inline-flex items-center justify-center mb-3 text-gray-600">
//               <TrendingUp className="w-6 h-6" />
//             </div>
//             <div className="text-3xl md:text-4xl text-gray-900 mb-1">4</div>
//             <div className="text-sm text-gray-600">Practice Areas</div>
//           </div>
//           <div className="text-center py-4">
//             <div className="inline-flex items-center justify-center mb-3 text-gray-600">
//               <Shield className="w-6 h-6" />
//             </div>
//             <div className="text-3xl md:text-4xl text-gray-900 mb-1">3</div>
//             <div className="text-sm text-gray-600">Auth Records Required</div>
//           </div>
//           <div className="text-center py-4">
//             <div className="inline-flex items-center justify-center mb-3 text-gray-600">
//               <Users className="w-6 h-6" />
//             </div>
//             <div className="text-3xl md:text-4xl text-gray-900 mb-1">4</div>
//             <div className="text-sm text-gray-600">Team-Size Tiers Covered</div>
//           </div>
//         </div>

//         <SectionDivider />

//         {/* Section 1: Authentication Foundations */}
//         <BlogSection variant="white">
//           <div id="authentication-foundations">
//             <SectionHeader>Authentication Foundations</SectionHeader>

//             <p className="text-gray-900 font-semibold mb-8 leading-relaxed">
//               [PLACEHOLDER] SPF, DKIM, and DMARC form the baseline of a trustworthy sending domain.
//               Without all three configured correctly, messages are more likely to be filtered or rejected
//               by receiving mail servers — regardless of content quality.
//             </p>

//             <div className="space-y-6 my-8">
//               <HighlightBox
//                 icon={<CheckCircle className="w-5 h-5 text-[#219E4A]" />}
//                 title="SPF — Sender Policy Framework"
//               >
//                 <p className="text-gray-700 leading-relaxed">
//                   [PLACEHOLDER] An SPF record tells receiving servers which IP addresses are authorised to
//                   send email on behalf of your domain. Misconfigured SPF — particularly records with too
//                   many DNS lookups — is one of the most common causes of deliverability failures at scale.
//                 </p>
//               </HighlightBox>

//               <HighlightBox
//                 icon={<Lock className="w-5 h-5 text-[#0060b4]" />}
//                 title="DKIM — DomainKeys Identified Mail"
//               >
//                 <p className="text-gray-700 leading-relaxed">
//                   [PLACEHOLDER] DKIM adds a cryptographic signature to outgoing messages. This allows
//                   receiving servers to verify that the message was not modified in transit and that it
//                   genuinely originates from the signing domain. Rotate DKIM keys at least annually.
//                 </p>
//               </HighlightBox>

//               <HighlightBox
//                 icon={<Shield className="w-5 h-5 text-[#F7C947]" />}
//                 title="DMARC — Domain-based Message Authentication"
//               >
//                 <p className="text-gray-700 leading-relaxed">
//                   [PLACEHOLDER] DMARC builds on SPF and DKIM by specifying what receiving servers should
//                   do when authentication fails (none, quarantine, or reject), and provides aggregate
//                   reporting so you can identify unauthorised use of your domain.
//                 </p>
//               </HighlightBox>
//             </div>

//             <QuoteCallout
//               author="Placeholder Author"
//               role="Infrastructure Lead, Placeholder Organisation"
//             >
//               [PLACEHOLDER] We spent three months troubleshooting deliverability issues before realising
//               our DMARC policy was set to none and we were never receiving the aggregate reports.
//               Once we moved to quarantine and reviewed the data, the picture became clear immediately.
//             </QuoteCallout>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 2: Capacity Planning by Team Size — comparison table */}
//         <BlogSection variant="gray">
//           <div id="capacity-by-team-size">
//             <SectionHeader>Capacity Planning by Team Size</SectionHeader>

//             <p className="text-lg text-gray-700 mb-6 leading-relaxed">
//               [PLACEHOLDER] The right infrastructure configuration depends heavily on how many people are
//               sending, how many messages go out per day, and whether you operate transactional and
//               marketing sending from the same domain. The table below is a placeholder framework —
//               column values will be replaced with final guidance before publication.
//             </p>

//             <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 mb-8">
//               <h3 className="text-xl font-semibold text-gray-900 mb-6">
//                 Placeholder Comparison Table — Infrastructure Requirements by Team Size
//               </h3>

//               <div className="overflow-x-auto mb-8">
//                 <table className="w-full border-collapse bg-white rounded-lg overflow-hidden">
//                   <thead>
//                     <tr className="bg-gray-100">
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
//                         Practice Area
//                       </th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
//                         Small Team (1–50)
//                       </th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
//                         Growing Team (51–200)
//                       </th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
//                         Scaled Team (201–500)
//                       </th>
//                       <th className="text-left p-4 font-semibold text-gray-900 border-b-2 border-gray-300">
//                         Enterprise (500+)
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="text-sm">
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">Dedicated Sending IPs</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Usually not needed</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Evaluate at 100k/month</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Recommended</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Required</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Separate Transactional Domain</td>
//                       <td className="p-4"><span className="text-[#CE2232]">❌</span> Optional</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Advisable</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Strongly recommended</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Standard practice</td>
//                     </tr>
//                     <tr className="border-b border-gray-200">
//                       <td className="p-4 font-medium text-gray-900">DMARC Policy</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> p=none, monitor</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> p=quarantine</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> p=reject</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> p=reject + reporting</td>
//                     </tr>
//                     <tr className="border-b border-gray-200 bg-gray-50">
//                       <td className="p-4 font-medium text-gray-900">Bounce Monitoring</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Periodic review</td>
//                       <td className="p-4"><span className="text-[#F9B21D]">⚠</span> Weekly</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Daily</td>
//                       <td className="p-4"><span className="text-[#219E4A]">✔</span> Real-time alerts</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>

//               <p className="text-sm text-gray-500 italic">
//                 [PLACEHOLDER] Table values above are illustrative placeholders. Final thresholds and
//                 recommendations will be reviewed and updated before this article is published.
//               </p>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 3: Access Controls and Sending Policy */}
//         <BlogSection variant="blue">
//           <div id="access-and-policy">
//             <SectionHeader>Access Controls and Sending Policy</SectionHeader>

//             <TwoColumnLayout
//               left={
//                 <div>
//                   <h3 className="text-xl font-semibold mb-3 text-gray-900">
//                     [PLACEHOLDER] Who Should Have Sending Access?
//                   </h3>
//                   <p className="text-gray-700 leading-relaxed mb-4">
//                     [PLACEHOLDER] As teams grow, the number of people and systems that can send email on
//                     behalf of the company increases. Without a documented policy, it becomes difficult to:
//                   </p>
//                   <ul className="space-y-2 list-disc list-inside text-gray-700">
//                     <li>[PLACEHOLDER] Audit which systems are sending what volume</li>
//                     <li>[PLACEHOLDER] Respond quickly to a reputation incident</li>
//                     <li>[PLACEHOLDER] Ensure compliance with unsubscribe and suppression lists</li>
//                     <li>[PLACEHOLDER] Identify and revoke credentials for departed employees or legacy systems</li>
//                   </ul>
//                 </div>
//               }
//               right={
//                 <div>
//                   <h3 className="text-xl font-semibold mb-3 text-gray-900">
//                     [PLACEHOLDER] Placeholder Policy Elements
//                   </h3>
//                   <div className="space-y-3">
//                     <div className="bg-white border border-gray-200 rounded-lg p-4">
//                       <div className="flex items-center gap-3 mb-2">
//                         <Users className="w-5 h-5 text-[#0060b4]" />
//                         <h4 className="font-semibold text-gray-900">Role-Based Access</h4>
//                       </div>
//                       <p className="text-sm text-gray-600">
//                         [PLACEHOLDER] Define who can create sending credentials and under what conditions.
//                       </p>
//                     </div>
//                     <div className="bg-white border border-gray-200 rounded-lg p-4">
//                       <div className="flex items-center gap-3 mb-2">
//                         <Settings className="w-5 h-5 text-[#0060b4]" />
//                         <h4 className="font-semibold text-gray-900">Credential Rotation</h4>
//                       </div>
//                       <p className="text-sm text-gray-600">
//                         [PLACEHOLDER] API keys and SMTP credentials should have defined expiry and rotation schedules.
//                       </p>
//                     </div>
//                     <div className="bg-white border border-gray-200 rounded-lg p-4">
//                       <div className="flex items-center gap-3 mb-2">
//                         <Database className="w-5 h-5 text-[#0060b4]" />
//                         <h4 className="font-semibold text-gray-900">Suppression List Ownership</h4>
//                       </div>
//                       <p className="text-sm text-gray-600">
//                         [PLACEHOLDER] One team should own the global suppression list and be responsible for its accuracy.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               }
//             />
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 4: Monitoring and List Hygiene */}
//         <BlogSection variant="white">
//           <div id="monitoring-and-hygiene">
//             <SectionHeader>Monitoring and List Hygiene</SectionHeader>

//             <p className="text-lg text-gray-700 mb-6 leading-relaxed">
//               [PLACEHOLDER] Deliverability degrades gradually, not suddenly. By the time a domain lands
//               on a blocklist, the signals were usually visible in the data for weeks. Teams that monitor
//               bounce rates, complaint rates, and open rates on a rolling basis catch problems early.
//             </p>

//             <div className="grid md:grid-cols-2 gap-6 my-8">
//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="flex items-center gap-3 mb-4">
//                   <CheckCircle className="w-6 h-6 text-[#219E4A]" />
//                   <h3 className="text-xl font-semibold text-gray-900">
//                     [PLACEHOLDER] Healthy Metrics
//                   </h3>
//                 </div>
//                 <ul className="space-y-2 text-gray-700">
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>[PLACEHOLDER] Hard bounce rate below threshold X</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>[PLACEHOLDER] Complaint rate below threshold Y</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>[PLACEHOLDER] Unsubscribe rate within expected range</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>✓</span>
//                     <span>[PLACEHOLDER] No blocklist entries on major RBLs</span>
//                   </li>
//                 </ul>
//               </div>

//               <div className="bg-white border border-gray-200 rounded-lg p-6">
//                 <div className="flex items-center gap-3 mb-4">
//                   <AlertTriangle className="w-6 h-6 text-[#F9B21D]" />
//                   <h3 className="text-xl font-semibold text-gray-900">
//                     [PLACEHOLDER] Warning Signs
//                   </h3>
//                 </div>
//                 <ul className="space-y-2 text-gray-700">
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>[PLACEHOLDER] Sudden increase in soft bounces</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>[PLACEHOLDER] Drop in open rates across a sending domain</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>[PLACEHOLDER] Spike in complaints from a specific segment</span>
//                   </li>
//                   <li className="flex gap-2">
//                     <span>⚠</span>
//                     <span>[PLACEHOLDER] DMARC reports showing unexpected sending sources</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             <HighlightBox
//               icon={<AlertCircle className="w-6 h-6" />}
//               title="[PLACEHOLDER] List Hygiene Note"
//             >
//               <p className="mb-3">
//                 [PLACEHOLDER] Removing invalid addresses is not just about bounce rates — it also
//                 reduces the risk of sending to spam traps, which can cause blocklist listings that
//                 take weeks to resolve.
//               </p>
//               <p className="text-gray-700">
//                 [PLACEHOLDER] A simple hygiene pass before each major send — removing addresses that
//                 have not engaged in the past rolling period — is one of the most effective and
//                 underused practices for growing teams.
//               </p>
//             </HighlightBox>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Section 5: Summary Checklist */}
//         <BlogSection variant="highlight">
//           <div id="placeholder-summary">
//             <SectionHeader>[PLACEHOLDER] Summary Checklist</SectionHeader>

//             <p className="text-lg text-gray-700 mb-8 leading-relaxed">
//               [PLACEHOLDER] The items below are a draft checklist. Each item will be expanded into a
//               specific, actionable recommendation with pass/fail criteria before publication.
//             </p>

//             <div className="space-y-6">
//               <div className="bg-white rounded-lg p-6 border-l-4 border-[#219E4A]">
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">
//                   [PLACEHOLDER] Authentication (Do First)
//                 </h3>
//                 <ul className="space-y-2 text-gray-700">
//                   <li>• [PLACEHOLDER] SPF record published and valid</li>
//                   <li>• [PLACEHOLDER] DKIM signing active on all sending streams</li>
//                   <li>• [PLACEHOLDER] DMARC policy set to at least quarantine</li>
//                   <li>• [PLACEHOLDER] DMARC aggregate reports being received and reviewed</li>
//                 </ul>
//               </div>

//               <div className="bg-white rounded-lg p-6 border-l-4 border-[#F9B21D]">
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">
//                   [PLACEHOLDER] Infrastructure (Revisit as You Grow)
//                 </h3>
//                 <ul className="space-y-2 text-gray-700">
//                   <li>• [PLACEHOLDER] Sending domains separated by stream type</li>
//                   <li>• [PLACEHOLDER] Dedicated IPs evaluated against current monthly volume</li>
//                   <li>• [PLACEHOLDER] Bounce handling configured at the SMTP level</li>
//                   <li>• [PLACEHOLDER] Sending credentials documented and under access control</li>
//                 </ul>
//               </div>

//               <div className="bg-white rounded-lg p-6 border-l-4 border-[#0060b4]">
//                 <h3 className="text-xl font-semibold mb-3 text-gray-900">
//                   [PLACEHOLDER] Ongoing Hygiene
//                 </h3>
//                 <ul className="space-y-2 text-gray-700">
//                   <li>• [PLACEHOLDER] Bounce and complaint rates monitored on a defined cadence</li>
//                   <li>• [PLACEHOLDER] Suppression list reviewed and updated regularly</li>
//                   <li>• [PLACEHOLDER] Blocklist status checked for all sending IPs and domains</li>
//                   <li>• [PLACEHOLDER] List hygiene pass performed before large sends</li>
//                   <li>• [PLACEHOLDER] DKIM keys on a documented rotation schedule</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </BlogSection>

//         <SectionDivider />

//         {/* Closing CTA */}
//         <BlogSection variant="white">
//           <div className="bg-[#0060b4] text-white rounded-lg p-8 my-8">
//             <h3 className="text-2xl font-semibold mb-4">
//               [PLACEHOLDER] Need Help Reviewing Your Setup?
//             </h3>
//             <p className="mb-6 text-white/90">
//               [PLACEHOLDER] This article is a draft. Final content, recommendations, and CTAs will be
//               added before publication. Contact details and next steps will appear here.
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <button className="bg-white text-[#0060b4] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
//                 [Placeholder CTA]
//               </button>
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
//         title="Email Infrastructure Best Practices for Growing Teams"
//         subtitle="A placeholder draft covering authentication, capacity planning, access controls, and list hygiene for teams scaling their email operations"
//         author="NetGains Team"
//         date="August 10, 2026"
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
