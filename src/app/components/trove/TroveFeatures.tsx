import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Archive, Search, Shield, Database, Clock, FileText, Lock, Zap, Globe, AlertTriangle, CheckCircle2, Brain, Scale, HardDrive, Filter } from "lucide-react";

export function TroveFeatures() {
  const archivingFeatures = [
    { icon: Archive, title: "Automatic Archiving", description: "Journal-level email capture in real-time" },
    { icon: Clock, title: "Retention Policies", description: "Flexible retention rules by user, domain, or criteria" },
    { icon: Database, title: "Unlimited Storage", description: "Scale to billions of emails with no limits" },
    { icon: Lock, title: "Tamper-Proof", description: "Immutable storage prevents modification" },
    { icon: Zap, title: "Real-Time Indexing", description: "Instant searchability of archived emails" },
    { icon: Globe, title: "Multi-Platform", description: "Archive from any email server or platform" }
  ];

  const searchFeatures = [
    { icon: Search, title: "Advanced Search", description: "Boolean operators, wildcards, and filters" },
    { icon: Filter, title: "Smart Filters", description: "Search by sender, recipient, date, attachments" },
    { icon: FileText, title: "Full-Text Search", description: "Search email body and attachment content" },
    { icon: Brain, title: "AI-Assisted", description: "Intelligent search suggestions and clustering" }
  ];

  const complianceFeatures = [
    { icon: Scale, title: "Legal Hold", description: "Preserve emails for litigation and investigations" },
    { icon: Shield, title: "eDiscovery Ready", description: "Export in industry-standard formats (PST, EML, MBOX)" },
    { icon: CheckCircle2, title: "Audit Trails", description: "Complete logs of all access and actions" },
    { icon: AlertTriangle, title: "Regulatory Compliance", description: "GDPR, DPDPA, SOX, HIPAA, FINRA ready" }
  ];

  const protocols = [
    { name: "SMTP", description: "Simple Mail Transfer Protocol" },
    { name: "IMAP", description: "Internet Message Access Protocol" },
    { name: "POP3", description: "Post Office Protocol" },
    { name: "EWS", description: "Exchange Web Services" },
    { name: "Office 365", description: "Microsoft 365 Integration" },
    { name: "Google Workspace", description: "Gmail Integration" }
  ];

  return (
    <section id="features" className="py-20 bg-white relative overflow-hidden">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <Badge className="bg-[#0974B0] text-white border-[#0974B0] hover:bg-[#0974B0] mb-4 shadow-lg">
              Complete Archiving Solution
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6 text-[#000000]">
              <span className="text-[#0974B0]">Trove</span> <span className="text-2xl md:text-3xl">– Enterprise-Grade Email Archiving</span>
            </h2>
            <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
              Powered by NetGains FlexCloud platform for secure, searchable, and compliant email retention
            </p>
          </div>

          {/* Email Archiving & Retention Section */}
          <div className="mb-20">
            <Card className="p-8 md:p-10 border-2 border-[#CCCCCC] shadow-2xl bg-[#F5F5F5]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-3xl mb-2 text-[#000000]">
                    Automated <span className="text-[rgb(0,96,180)]">Email Archiving & Retention</span>
                  </h3>
                  <p className="text-[#000000] opacity-70">
                    Capture, store, and protect every email automatically with intelligent retention policies
                  </p>
                </div>
                <Badge className="bg-[#0974B0] text-white border-[#0974B0] hover:bg-[#0974B0] px-4 py-2 shadow-lg">
                  Zero Data Loss
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                {archivingFeatures.map((feature, index) => (
                  <div key={index} className="group bg-white hover:bg-[#F0F7FB] p-6 rounded-2xl border-2 border-[#CCCCCC] hover:border-[#0974B0] transition-all duration-300 hover:shadow-xl cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-[rgb(0,96,180)] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#000000] mb-2">{feature.title}</div>
                        <p className="text-sm text-[#000000] opacity-70">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#F0F7FB] p-5 rounded-xl border-2 border-[#0974B0]">
                <p className="text-[#000000] opacity-80">
                  <span className="text-[rgb(0,96,180)] font-semibold">Universal Compatibility:</span> Archive emails from any platform including 
                  Microsoft Exchange, Office 365, Google Workspace, Zimbra, IceWarp, and any SMTP-based email system
                </p>
              </div>
            </Card>
          </div>

          {/* Advanced Search & Retrieval Section */}
          <div className="mb-20">
            <Card className="p-8 md:p-10 border-2 border-[#CCCCCC] shadow-2xl bg-[#F5F5F5]">
              <div className="mb-8">
                <Badge className="bg-[#0974B0] text-white border-[#0974B0] hover:bg-[#0974B0] mb-4 shadow-lg">
                  Powerful Search Engine
                </Badge>
                <h3 className="text-3xl mb-3 text-[#000000]">
                  <span className="text-[rgb(0,96,180)]">Lightning-Fast Search & Retrieval</span>
                </h3>
                <p className="text-[#000000] opacity-70 text-lg">
                  Find any email in milliseconds with advanced search capabilities and AI-powered assistance
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {searchFeatures.map((feature, index) => (
                  <div key={index} className="group bg-white hover:bg-[#F0F7FB] p-6 rounded-2xl border-2 border-[#CCCCCC] hover:border-[#0974B0] transition-all duration-300 hover:shadow-xl cursor-pointer">
                    <div className="p-3 bg-[#0974B0] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4 w-fit">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-[#000000] mb-2">{feature.title}</div>
                    <p className="text-sm text-[#000000] opacity-70">{feature.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#0974B0] p-6 rounded-2xl shadow-xl">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Search className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-white mb-2 block font-semibold">Search Billions of Emails Instantly</span>
                    <p className="text-white opacity-90">
                      Our advanced indexing engine delivers sub-second search results across billions of archived emails. 
                      Search by any criteria: sender, recipient, subject, date range, attachments, or full-text content.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Compliance & eDiscovery Section */}
          <div className="mb-20">
            <Card className="p-8 md:p-10 border-2 border-[#CCCCCC] shadow-2xl bg-[#F5F5F5]">
              <div className="mb-8">
                <Badge className="bg-[#219E4A] text-white border-[#219E4A] hover:bg-[#219E4A] mb-4 shadow-lg">
                  Legal & Regulatory
                </Badge>
                <h3 className="text-3xl mb-3 text-[#000000]">
                  <span className="text-[#219E4A]">Compliance & eDiscovery</span>
                </h3>
                <p className="text-[#000000] opacity-70 text-lg">
                  Meet legal and regulatory requirements with comprehensive audit trails and eDiscovery tools
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {complianceFeatures.map((feature, index) => (
                  <div key={index} className="group bg-white hover:bg-[#EAF7F0] p-6 rounded-2xl border-2 border-[#CCCCCC] hover:border-[#219E4A] transition-all duration-300 hover:shadow-xl cursor-pointer">
                    <div className="p-3 bg-[#219E4A] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4 w-fit">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-[#000000] mb-2">{feature.title}</div>
                    <p className="text-sm text-[#000000] opacity-70">{feature.description}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#EAF7F0] p-6 rounded-xl border-2 border-[#219E4A]">
                  <h4 className="text-[#000000] font-semibold mb-3">Export Formats</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">PST (Outlook)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">EML (Individual Emails)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">MBOX (Unix Mailbox)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">PDF (Legal Evidence)</span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#EAF7F0] p-6 rounded-xl border-2 border-[#219E4A]">
                  <h4 className="text-[#000000] font-semibold mb-3">Compliance Standards</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">GDPR (EU Data Protection)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">DPDPA (India Data Privacy)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">HIPAA (Healthcare)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#219E4A]" />
                      <span className="text-sm text-[#000000] opacity-80">SOX, FINRA (Financial)</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Security & Data Protection Section */}
          <div className="mb-12">
            <Card className="p-8 md:p-10 border-2 border-[#CCCCCC] shadow-2xl bg-[#F5F5F5]">
              <div className="mb-8">
                <Badge className="bg-[#219E4A] text-white border-[#219E4A] hover:bg-[#219E4A] mb-4 shadow-lg">
                  Enterprise Security
                </Badge>
                <h3 className="text-3xl mb-3 text-[#000000]">
                    Military-Grade <span className="text-[#219E4A]">Security & Encryption</span>
                </h3>
                <p className="text-[#000000] opacity-70 text-lg">
                    Your archived emails are protected with multiple layers of security and encryption
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="group bg-white hover:bg-[#EAF7F0] p-6 rounded-2xl border-2 border-[#CCCCCC] hover:border-[#219E4A] transition-all duration-300 hover:shadow-xl cursor-pointer">
                  <div className="p-3 bg-[#219E4A] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4 w-fit">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-[#000000] mb-2 font-semibold">AES-256 Encryption</div>
                  <p className="text-sm text-[#000000] opacity-70">Data encrypted at rest and in transit</p>
                </div>

                <div className="group bg-white hover:bg-[#EAF7F0] p-6 rounded-2xl border-2 border-[#CCCCCC] hover:border-[#219E4A] transition-all duration-300 hover:shadow-xl cursor-pointer">
                  <div className="p-3 bg-[#219E4A] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4 w-fit">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-[#000000] mb-2 font-semibold">Tamper-Proof Storage</div>
                  <p className="text-sm text-[#000000] opacity-70">Immutable archives prevent modification</p>
                </div>

                <div className="group bg-white hover:bg-[#EAF7F0] p-6 rounded-2xl border-2 border-[#CCCCCC] hover:border-[#219E4A] transition-all duration-300 hover:shadow-xl cursor-pointer">
                  <div className="p-3 bg-[#219E4A] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4 w-fit">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-[#000000] mb-2 font-semibold">Role-Based Access</div>
                  <p className="text-sm text-[#000000] opacity-70">Granular permissions and access controls</p>
                </div>
              </div>

              <div className="bg-[#219E4A] p-6 rounded-2xl shadow-xl mb-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <HardDrive className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-white mb-2 block font-semibold">India-Based Data Centers</span>
                    <p className="text-white opacity-90">
                      All archived emails are stored in secure, tier-4 data centers located in India, ensuring 
                      complete data sovereignty and compliance with Indian data protection regulations including DPDPA.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#EAF7F0] p-5 rounded-xl border-2 border-[#219E4A]">
                <p className="text-[#000000] opacity-80">
                  <span className="text-[#219E4A] font-semibold">Powered by NetGains FlexCloud:</span> Enterprise-grade infrastructure 
                  with 99.99% uptime SLA, geo-redundant storage, and automated disaster recovery
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}