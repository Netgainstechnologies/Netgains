import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { SEOHead } from "../components/shared/SEOHead";
import { 
  Server, 
  Shield, 
  Zap, 
  Mail, 
  Database, 
  TrendingUp, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Activity,
  Globe,
  Settings,
  BarChart3,
  FileText,
  HelpCircle,
  MessageSquare
} from "lucide-react";

interface EmailArchitectureDocsPageProps {
  onNavigate?: (page: string) => void;
}

export function EmailArchitectureDocsPage({ onNavigate }: EmailArchitectureDocsPageProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Email Delivery Infrastructure Documentation - Enterprise Architecture Guide",
    "description": "Comprehensive technical documentation for NetGains' traffic-segmented email infrastructure. Learn about architecture overview, system diagrams, security compliance, reliability, integration points, and operational best practices.",
    "author": {
      "@type": "Organization",
      "name": "NetGains Technologies",
      "url": "https://www.netgainstechnologies.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "NetGains Technologies",
      "url": "https://www.netgainstechnologies.com"
    },
    "keywords": "email infrastructure documentation, SMTP architecture, email delivery system, traffic segmentation, IP pool management, email security, DKIM SPF DMARC, email API integration"
  };

  return (
    <>
      <SEOHead 
        title="Email Infrastructure Documentation - Technical Architecture Guide | NetGains"
        description="Complete technical documentation for NetGains' enterprise email delivery infrastructure. Architecture overview, system diagrams, security compliance, reliability, API integration, and operational guidelines."
        keywords="email infrastructure documentation, SMTP relay documentation, email API guide, transactional email architecture, email security compliance, email delivery best practices, SMTP integration guide, email infrastructure monitoring"
        canonicalUrl="https://www.netgainstechnologies.com/emailarchitecturedocs"
        ogType="article"
        ogImage="https://www.netgainstechnologies.com/og-email-docs.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={<Header activeService="Documentation" onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white">
          <Breadcrumb 
            items={[
              { label: "Resources", onClick: () => onNavigate?.('supportcenter') },
              { label: "Architecture", onClick: () => onNavigate?.('emailarchitecture') },
              { label: "Documentation" }
            ]}
            onNavigate={onNavigate}
          />
          
          <main role="main" aria-label="Email Infrastructure Documentation">
            {/* Hero Section */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                  <div className="inline-flex items-center gap-3 bg-[#E6F2FF] text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
                    <FileText className="w-5 h-5" />
                    <span>Technical Documentation</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl mb-6">
                    Email Delivery Infrastructure
                    <span className="block text-[#0060b4]">Architecture Documentation</span>
                  </h1>
                  <p className="text-xl text-gray-600">
                    Comprehensive guide to our enterprise-grade, traffic-segmented email delivery platform
                  </p>
                </div>
              </div>
            </section>

            {/* Architecture Overview */}
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Server className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">Architecture Overview</h2>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 mb-8">
                    <h3 className="text-2xl mb-4 text-[#0060b4]">Traffic Segmentation Model</h3>
                    <p className="text-lg text-gray-700 mb-6">
                      Our infrastructure follows industry-leading practices used by Microsoft 365, Amazon SES, SendGrid, and Mailgun. 
                      We maintain completely separate infrastructure paths for three distinct traffic types, ensuring optimal deliverability 
                      and IP reputation protection.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="bg-[#E6F2FF] rounded-xl p-6 border border-[#0060b4]/20">
                        <div className="flex items-center gap-3 mb-4">
                          <Mail className="w-8 h-8 text-[#0060b4]" />
                          <h4 className="text-xl text-[#0060b4]">Business Email</h4>
                        </div>
                        <p className="text-gray-700 mb-4">OfficeConnect Platform</p>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Multi-protocol support (IMAP, POP3, SMTP, MAPI, EWS)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Real-time email synchronization</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Ultra-high reputation IP pools</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Dedicated MTA clusters in Mumbai</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-[#E6F2FF] rounded-xl p-6 border border-[#0060b4]/20">
                        <div className="flex items-center gap-3 mb-4">
                          <Zap className="w-8 h-8 text-[#0060b4]" />
                          <h4 className="text-xl text-[#0060b4]">Transactional</h4>
                        </div>
                        <p className="text-gray-700 mb-4">M3C.quantum Platform</p>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Sub-10-second OTP delivery</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Priority classification & routing</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Protected transactional IP pools</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Multi-DC MTA clusters (Mumbai + Chennai)</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-[#E6F2FF] rounded-xl p-6 border border-[#0060b4]/20">
                        <div className="flex items-center gap-3 mb-4">
                          <TrendingUp className="w-8 h-8 text-[#0060b4]" />
                          <h4 className="text-xl text-[#0060b4]">Promotional</h4>
                        </div>
                        <p className="text-gray-700 mb-4">M3C.promo Platform</p>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>High-volume capacity: 10 crore+ emails</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Advanced throttling management</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Isolated promotional IP pools</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Bulk MTA clusters in Chennai</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* System Diagram */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">High-Level System Diagram</h2>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                    <h3 className="text-2xl mb-6 text-[#0060b4]">Email Processing Pipeline</h3>
                    
                    {/* Inbound Flow */}
                    <div className="mb-12">
                      <h4 className="text-xl mb-6 text-gray-900">Inbound Email Flow</h4>
                      <div className="bg-gray-50 rounded-xl p-6">
                        <div className="flex flex-col gap-6">
                          {/* Row 1: Internet Traffic → Load Balancers */}
                          <div className="flex items-center justify-center gap-6">
                            <div className="bg-gray-800 text-white rounded-lg px-6 py-4 w-[220px] text-center font-medium">
                              Internet Traffic
                            </div>
                            <div className="flex items-center">
                              <ArrowRight className="w-8 h-8 text-[#0060b4]" strokeWidth={2.5} />
                            </div>
                            <div className="bg-[#E6F2FF] text-[#0060b4] rounded-lg px-6 py-4 w-[220px] text-center border-2 border-[#0060b4]/30 font-medium">
                              FlexCloud Load Balancers
                            </div>
                          </div>
                          
                          {/* Connector: Vertical Arrow */}
                          <div className="flex justify-center">
                            <div className="flex flex-col items-center">
                              <div className="w-0.5 h-8 bg-[#0060b4]"></div>
                              <ArrowRight className="w-8 h-8 text-[#0060b4] rotate-90" strokeWidth={2.5} />
                            </div>
                          </div>
                          
                          {/* Row 2: Traffic Classification */}
                          <div className="flex items-center justify-center">
                            <div className="bg-[#E6F2FF] text-[#0060b4] rounded-lg px-6 py-4 w-[220px] text-center border-2 border-[#0060b4]/30 font-medium">
                              Traffic Classification
                            </div>
                          </div>
                          
                          {/* Connector: Vertical Arrow */}
                          <div className="flex justify-center">
                            <div className="flex flex-col items-center">
                              <div className="w-0.5 h-8 bg-[#0060b4]"></div>
                              <ArrowRight className="w-8 h-8 text-[#0060b4] rotate-90" strokeWidth={2.5} />
                            </div>
                          </div>
                          
                          {/* Row 3: Three Queues */}
                          <div className="flex items-center justify-center gap-4">
                            <div className="bg-[#0060b4] text-white rounded-lg px-5 py-4 w-[180px] text-center font-medium shadow-md">
                              Business Queue
                            </div>
                            <div className="bg-[#0060b4] text-white rounded-lg px-5 py-4 w-[180px] text-center font-medium shadow-md">
                              Transactional Queue
                            </div>
                            <div className="bg-[#0060b4] text-white rounded-lg px-5 py-4 w-[180px] text-center font-medium shadow-md">
                              Promotional Queue
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Outbound Flow */}
                    <div className="mb-12">
                      <h4 className="text-xl mb-6 text-gray-900">Outbound Email Flow</h4>
                      <div className="bg-gray-50 rounded-xl p-6">
                        <div className="flex items-center justify-center gap-6 flex-wrap">
                          <div className="bg-[#0060b4] text-white rounded-lg px-6 py-4 w-[220px] text-center font-medium shadow-md">
                            Dedicated MTA Clusters
                          </div>
                          <div className="flex items-center">
                            <ArrowRight className="w-8 h-8 text-[#0060b4]" strokeWidth={2.5} />
                          </div>
                          <div className="bg-[#E6F2FF] text-[#0060b4] rounded-lg px-6 py-4 w-[220px] text-center border-2 border-[#0060b4]/30 font-medium">
                            Segmented IP Pools
                          </div>
                          <div className="flex items-center">
                            <ArrowRight className="w-8 h-8 text-[#0060b4]" strokeWidth={2.5} />
                          </div>
                          <div className="bg-[#E6F2FF] text-[#0060b4] rounded-lg px-6 py-4 w-[220px] text-center border-2 border-[#0060b4]/30 font-medium">
                            IP Warm-up & Reputation
                          </div>
                          <div className="flex items-center">
                            <ArrowRight className="w-8 h-8 text-[#0060b4]" strokeWidth={2.5} />
                          </div>
                          <div className="bg-gray-800 text-white rounded-lg px-6 py-4 w-[220px] text-center font-medium">
                            Recipient Servers
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Components */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h5 className="text-lg mb-3 text-gray-900">Core Infrastructure Components</h5>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Load Balancers:</strong> Multi-DC active-active configuration</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>MTA Clusters:</strong> Dedicated clusters per traffic type</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Database Servers:</strong> Real-time replication and sync</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Queue Managers:</strong> Priority-based email routing</span>
                          </li>
                        </ul>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h5 className="text-lg mb-3 text-gray-900">IP Pool Management</h5>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Business IPs:</strong> Ultra-high reputation, low volume</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Transactional IPs:</strong> Protected pools with SLA guarantees</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Promotional IPs:</strong> Bulk-optimized, isolated reputation</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Warm-up Strategy:</strong> Gradual volume increase protocol</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Security & Compliance */}
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">Security & Compliance</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Lock className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Transport Security</h3>
                      </div>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>TLS 1.2/1.3 Encryption:</strong> All email traffic encrypted in transit with modern TLS protocols
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>Certificate Management:</strong> Automated SSL/TLS certificate rotation and monitoring
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>Perfect Forward Secrecy:</strong> Session keys never reused, protecting past communications
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Email Authentication</h3>
                      </div>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>DKIM Signing:</strong> All outbound emails cryptographically signed with 2048-bit keys
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>SPF Records:</strong> Authorized sender IP lists published in DNS for verification
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>DMARC Policy:</strong> Domain-level authentication reporting and policy enforcement
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <CheckCircle2 className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Compliance Standards</h3>
                      </div>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>SOC 2 Type II:</strong> Annual third-party audits for security, availability, and confidentiality
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>DPDPA Alignment:</strong> Data protection practices aligned with Digital Personal Data Protection Act
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>ISO 27001:</strong> Information security management system certification
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Lock className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Data Protection</h3>
                      </div>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>Encryption at Rest:</strong> All stored email data encrypted using AES-256
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>Access Controls:</strong> Role-based access with multi-factor authentication requirements
                          </div>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <div>
                            <strong>Audit Logging:</strong> Comprehensive activity logs retained for compliance and forensics
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Reliability & Scalability */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">Reliability & Scalability</h2>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20 mb-8">
                    <h3 className="text-2xl mb-6 text-[#0060b4]">High Availability Architecture</h3>
                    
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h4 className="text-lg mb-4 text-gray-900">Infrastructure Redundancy</h4>
                        <ul className="space-y-3 text-gray-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <div>
                              <strong>Multi-DC Setup:</strong> Active-active configuration across Mumbai and Chennai data centers
                            </div>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <div>
                              <strong>N+1 Redundancy:</strong> All critical components have backup capacity
                            </div>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <div>
                              <strong>Geographic Distribution:</strong> Traffic distributed across multiple availability zones
                            </div>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg mb-4 text-gray-900">Failover Mechanisms</h4>
                        <ul className="space-y-3 text-gray-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <div>
                              <strong>Automatic Failover:</strong> Sub-60-second detection and recovery for MTA failures
                            </div>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <div>
                              <strong>Database Replication:</strong> Real-time synchronous replication with automatic promotion
                            </div>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <div>
                              <strong>Load Balancer HA:</strong> Active-passive pairs with health check monitoring
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-[#E6F2FF] rounded-xl p-6 border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-6 h-6 text-[#0060b4]" />
                        <h4 className="text-lg text-[#0060b4]">99.99% Uptime SLA</h4>
                      </div>
                      <p className="text-gray-700 mb-4">
                        Our infrastructure is designed to deliver 99.99% uptime, equivalent to less than 53 minutes of downtime per year. 
                        This is achieved through redundant systems, automated failover, and proactive monitoring.
                      </p>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-white rounded-lg p-4">
                          <div className="text-2xl text-[#0060b4] mb-1">53m</div>
                          <div className="text-sm text-gray-600">Max Downtime/Year</div>
                        </div>
                        <div className="bg-white rounded-lg p-4">
                          <div className="text-2xl text-[#0060b4] mb-1">&lt;60s</div>
                          <div className="text-sm text-gray-600">Failover Time</div>
                        </div>
                        <div className="bg-white rounded-lg p-4">
                          <div className="text-2xl text-[#0060b4] mb-1">24/7</div>
                          <div className="text-sm text-gray-600">NOC Monitoring</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                    <h3 className="text-2xl mb-6 text-[#0060b4]">Rate Limiting & Throttling</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="text-lg mb-3 text-gray-900">Inbound Rate Limits</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Connection Limits:</strong> Per-IP connection throttling to prevent abuse</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Message Rate:</strong> Configurable per-sender message rate controls</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Greylisting:</strong> Temporary rejection of suspicious traffic patterns</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="text-lg mb-3 text-gray-900">Outbound Throttling</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Recipient Throttling:</strong> ISP-specific sending rate optimization</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Domain Limits:</strong> Per-domain sending limits to maintain reputation</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                            <span><strong>Adaptive Throttling:</strong> Dynamic rate adjustment based on recipient feedback</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Integration Points */}
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">Integration Points</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Server className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">SMTP Relay</h3>
                      </div>
                      <p className="text-gray-700 mb-4">
                        Standard SMTP relay integration for existing applications and email clients.
                      </p>
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <code className="text-sm text-gray-800">
                          <div>Host: smtp.netgains.in</div>
                          <div>Port: 587 (TLS) | 465 (SSL)</div>
                          <div>Auth: Username + Password</div>
                        </code>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Standard SMTP authentication</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>TLS 1.2/1.3 encryption required</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Automatic traffic classification</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Settings className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">REST API</h3>
                      </div>
                      <p className="text-gray-700 mb-4">
                        RESTful API for transactional and promotional email with advanced features.
                      </p>
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <code className="text-sm text-gray-800">
                          <div>POST /v1/send</div>
                          <div>Authorization: Bearer &lt;token&gt;</div>
                          <div>Content-Type: application/json</div>
                        </code>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Template management & variables</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Batch sending capabilities</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Real-time delivery tracking</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Activity className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Webhooks</h3>
                      </div>
                      <p className="text-gray-700 mb-4">
                        Real-time event notifications for delivery status, bounces, and engagement.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>Delivery Events:</strong> Sent, delivered, bounced, deferred</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>Engagement Events:</strong> Opens, clicks, unsubscribes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>Security:</strong> HMAC signature verification</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>Retry Logic:</strong> Exponential backoff for failed deliveries</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Mail className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Protocol Support</h3>
                      </div>
                      <p className="text-gray-700 mb-4">
                        Multi-protocol support for business email clients and applications.
                      </p>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>IMAP:</strong> Full mailbox synchronization support</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>POP3:</strong> Legacy email client compatibility</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>MAPI:</strong> Microsoft Outlook native protocol</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span><strong>EWS:</strong> Exchange Web Services for enterprise</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Operational Model */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Settings className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">Operational Model</h2>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <FileText className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Logging</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>SMTP Logs:</strong> Complete transaction logs for every email</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Delivery Logs:</strong> Recipient server responses and status codes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Audit Logs:</strong> All administrative actions and configuration changes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Retention:</strong> 90-day default retention with extended options</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <Activity className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Retries</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Soft Bounces:</strong> Retry up to 72 hours with exponential backoff</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Hard Bounces:</strong> Immediate failure with no retry attempts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Deferral Handling:</strong> Intelligent retry scheduling based on recipient feedback</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Priority Queues:</strong> OTP/transactional retries prioritized over promotional</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <div className="flex items-center gap-3 mb-4">
                        <AlertCircle className="w-6 h-6 text-[#0060b4]" />
                        <h3 className="text-xl text-[#0060b4]">Alerting</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Performance Alerts:</strong> Queue depth, delivery rates, latency spikes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Security Alerts:</strong> Authentication failures, suspicious patterns</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Infrastructure:</strong> Server health, disk space, network connectivity</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2"></div>
                          <span><strong>Escalation:</strong> 24/7 NOC with automated escalation procedures</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-[#E6F2FF] rounded-2xl p-8 border border-[#0060b4]/20">
                    <h3 className="text-xl mb-4 text-[#0060b4]">Monitoring & Analytics</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg mb-3 text-gray-900">Real-time Metrics</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Messages sent, delivered, bounced, deferred per minute</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Queue depth and processing time by traffic type</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>IP pool reputation scores and blacklist monitoring</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Server resource utilization (CPU, RAM, disk, network)</span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-lg mb-3 text-gray-900">Historical Analytics</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Delivery trends and performance over time</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Bounce rate analysis and categorization</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Engagement metrics (opens, clicks, conversions)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0060b4] mt-0.5 flex-shrink-0" />
                            <span>Custom reporting and data export capabilities</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQs & Troubleshooting */}
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <HelpCircle className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl text-gray-900">FAQs & Troubleshooting</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <h3 className="text-xl mb-3 text-[#0060b4]">How does traffic segmentation improve deliverability?</h3>
                      <p className="text-gray-700">
                        Traffic segmentation isolates different email types onto separate infrastructure and IP pools. This means promotional 
                        campaigns never impact the reputation of your business email or critical transactional messages. Each traffic type 
                        maintains its own IP reputation, optimized sending patterns, and ISP relationships. This architectural separation 
                        is the same approach used by Microsoft 365, Amazon SES, and SendGrid to achieve industry-leading inbox rates.
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <h3 className="text-xl mb-3 text-[#0060b4]">What happens if one data center fails?</h3>
                      <p className="text-gray-700 mb-4">
                        Our active-active multi-DC architecture ensures automatic failover within 60 seconds. Email traffic is continuously 
                        load-balanced across Mumbai and Chennai data centers. If one location experiences issues:
                      </p>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Load balancers automatically redirect all traffic to healthy data center</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Database replication ensures no data loss with real-time synchronization</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>Queued emails continue processing without interruption</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] mt-0.5 flex-shrink-0" />
                          <span>NOC team receives immediate alerts and begins recovery procedures</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <h3 className="text-xl mb-3 text-[#0060b4]">How long does IP warm-up take?</h3>
                      <p className="text-gray-700 mb-4">
                        IP warm-up typically takes 4-6 weeks depending on your sending volume and email quality. We follow a gradual 
                        volume increase protocol:
                      </p>
                      <div className="bg-gray-50 rounded-lg p-6">
                        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                          <div>
                            <strong className="block text-[#0060b4] mb-2">Week 1-2:</strong>
                            <p>Start with 50-100 emails/day to your most engaged users. Focus on recipients who regularly open and click.</p>
                          </div>
                          <div>
                            <strong className="block text-[#0060b4] mb-2">Week 3-4:</strong>
                            <p>Double volume every 2-3 days while monitoring bounce and complaint rates closely.</p>
                          </div>
                          <div>
                            <strong className="block text-[#0060b4] mb-2">Week 5-6:</strong>
                            <p>Gradually reach full production volume while maintaining list hygiene and engagement metrics.</p>
                          </div>
                          <div>
                            <strong className="block text-[#0060b4] mb-2">Ongoing:</strong>
                            <p>Continue monitoring reputation scores and adjust sending patterns based on ISP feedback.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <h3 className="text-xl mb-3 text-[#0060b4]">Why are my emails going to spam?</h3>
                      <p className="text-gray-700 mb-4">
                        Email deliverability depends on multiple factors. Common issues and solutions:
                      </p>
                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-[#0060b4]" />
                            <strong>Authentication Not Configured</strong>
                          </h4>
                          <p className="text-sm text-gray-700 ml-7">
                            Ensure DKIM, SPF, and DMARC records are properly configured in your DNS. Our system provides the exact 
                            records you need to publish. Without proper authentication, ISPs treat your emails as suspicious.
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-[#0060b4]" />
                            <strong>Poor List Quality</strong>
                          </h4>
                          <p className="text-sm text-gray-700 ml-7">
                            High bounce rates damage IP reputation. Remove invalid addresses, implement double opt-in, and suppress 
                            complainers. Aim for bounce rates below 2% and complaint rates below 0.1%.
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-[#0060b4]" />
                            <strong>Content Triggers</strong>
                          </h4>
                          <p className="text-sm text-gray-700 ml-7">
                            Avoid spam trigger words, excessive punctuation, all caps, and misleading subject lines. Maintain a good 
                            text-to-image ratio and always include a clear unsubscribe link.
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-[#0060b4]" />
                            <strong>Engagement Issues</strong>
                          </h4>
                          <p className="text-sm text-gray-700 ml-7">
                            ISPs track recipient engagement. Segment your list and send relevant content to engaged users. Remove 
                            recipients who haven't opened emails in 6+ months. Re-engagement campaigns can help but may need separate IPs.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#0060b4]/20">
                      <h3 className="text-xl mb-3 text-[#0060b4]">How do I troubleshoot API integration issues?</h3>
                      <p className="text-gray-700 mb-4">Common API troubleshooting steps:</p>
                      <div className="space-y-3 text-gray-700">
                        <div className="flex items-start gap-2">
                          <div className="bg-[#0060b4] text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">1</div>
                          <div>
                            <strong>Verify API credentials:</strong> Ensure your API key is active and has the correct permissions. 
                            Check for typos in the Authorization header.
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="bg-[#0060b4] text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">2</div>
                          <div>
                            <strong>Check request format:</strong> Validate JSON syntax, ensure Content-Type header is set to 
                            application/json, and confirm all required fields are present.
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="bg-[#0060b4] text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">3</div>
                          <div>
                            <strong>Review error responses:</strong> API returns detailed error messages with specific codes. 
                            Common: 400 (bad request), 401 (unauthorized), 429 (rate limit), 500 (server error).
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="bg-[#0060b4] text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">4</div>
                          <div>
                            <strong>Test with API logs:</strong> Enable detailed logging in your application to see full request/response 
                            cycle. Check our API logs in the dashboard for server-side processing details.
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="bg-[#0060b4] text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">5</div>
                          <div>
                            <strong>Contact support:</strong> If issues persist, provide: API endpoint, request payload (sanitized), 
                            response code, timestamp, and your account ID for faster resolution.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                  <div className="bg-[#E6F2FF] rounded-3xl p-12 text-center border border-[#0060b4]/20">
                    <h2 className="text-3xl md:text-4xl mb-4">
                      Need Help with Implementation?
                    </h2>
                    <p className="text-xl text-gray-700 mb-8">
                      Our technical team is available 24/7 to assist with architecture questions, integration support, and best practices.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button
                        onClick={() => onNavigate?.("contact?service=emailarchitecture")}
                        className="bg-[#0060b4] text-white hover:bg-[#0060b4]/90 px-8 py-4 rounded-lg text-lg transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-5 h-5" />
                        Talk to Technical Team
                      </button>
                      <button
                        onClick={() => onNavigate?.("supportcenter")}
                        className="border-2 border-[#0060b4] bg-white text-[#0060b4] hover:bg-[#E6F2FF] px-8 py-4 rounded-lg text-lg transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <HelpCircle className="w-5 h-5" />
                        Visit Support Center
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
