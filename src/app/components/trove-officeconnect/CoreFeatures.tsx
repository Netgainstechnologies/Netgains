import { motion } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Zap, Shield, Search, BarChart3, Clock, Users, FileText, Lock } from "lucide-react";

export function CoreFeatures() {
  const features = [
    {
      icon: Zap,
      title: "Intelligent Policy-Based Archiving",
      description: "Automate email lifecycle management with sophisticated, customizable archiving policies. Define rules based on email age, size, folder location, sender/recipient, or custom metadata.",
      benefits: [
        "Set-and-forget automation eliminates manual intervention",
        "Flexible policies adapt to organizational needs and compliance requirements",
        "Granular control at user, department, or organization level",
        "Whitelist/blacklist specific folders or email types"
      ],
      impact: "IT teams reclaim 10-15 hours weekly previously spent on manual mailbox management"
    },
    {
      icon: Search,
      title: "Unified Search & Seamless Access",
      description: "Archived emails remain fully searchable and accessible through Outlook, mobile devices, and webmail. Users interact with a unified inbox spanning both active Microsoft 365 and archived storage—no separate interfaces or logins.",
      benefits: [
        "Lightning-fast full-text search across billions of archived messages",
        "Access via IMAP protocol ensures compatibility with all mail clients",
        "Folder structures and labels preserved identically",
        "Download, forward, and reply to archived emails without restrictions"
      ],
      impact: "Users experience zero workflow disruption—95% never realize archiving is happening"
    },
    {
      icon: Shield,
      title: "Comprehensive Compliance & eDiscovery",
      description: "Meet regulatory requirements with automated retention, legal hold management, and instant eDiscovery capabilities. Trove.OfficeConnect maintains complete audit trails and tamper-proof storage.",
      benefits: [
        "Automated retention policies for GDPR, HIPAA, SOX, FINRA compliance",
        "Legal hold prevents deletion of relevant emails during litigation",
        "Chain-of-custody documentation for admissible evidence",
        "Export to PST, EML, or PDF for legal review in minutes vs. days"
      ],
      impact: "Reduce eDiscovery response time from weeks to hours, avoiding potential non-compliance fines"
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics & Reporting",
      description: "Gain complete visibility into email storage patterns, archiving effectiveness, and cost savings with comprehensive dashboards and customizable reports.",
      benefits: [
        "Track storage reduction and cost savings in real-time",
        "Identify heaviest email users and optimize policies",
        "Monitor archiving job status and performance metrics",
        "Export reports for executive stakeholders and CFO review"
      ],
      impact: "CFOs can quantify ROI quarterly, typically showing 300-500% return in year one"
    },
    {
      icon: Clock,
      title: "Automated Background Processing",
      description: "Archiving runs as background jobs during off-peak hours, ensuring zero impact on user productivity or Microsoft 365 performance. Intelligent throttling prevents service disruptions.",
      benefits: [
        "Schedule jobs for nights, weekends, or low-usage periods",
        "Auto-throttling respects Microsoft 365 API limits",
        "Incremental processing handles mailboxes of any size",
        "Automatic retry logic ensures eventual consistency"
      ],
      impact: "Process 100GB+ mailboxes overnight without user awareness or system slowdowns"
    },
    {
      icon: Users,
      title: "User Self-Service Portal",
      description: "Empower users to search their archived emails, request restores, and view their archiving status through an intuitive web portal—reducing IT support tickets.",
      benefits: [
        "Search personal archive without IT involvement",
        "Self-service email restore with approval workflows",
        "View mailbox size breakdown and archiving history",
        "Export personal archives for backup or migration"
      ],
      impact: "Reduce email-related IT tickets by 40-60%, freeing support teams for strategic work"
    },
    {
      icon: FileText,
      title: "Flexible Retention Policies",
      description: "Define retention periods by department, user role, or email characteristics. Automatically delete emails past retention deadlines to minimize storage and compliance risk.",
      benefits: [
        "Department-specific retention (e.g., 3 years Finance, 7 years Legal)",
        "Automatic permanent deletion after retention expiry",
        "Compliance with 'right to be forgotten' regulations",
        "Audit logs of all retention-related actions"
      ],
      impact: "Eliminate manual deletion processes and ensure consistent compliance across organization"
    },
    {
      icon: Lock,
      title: "Enterprise-Grade Security",
      description: "Protect archived emails with military-grade encryption, role-based access controls, and comprehensive security monitoring. Trove.OfficeConnect meets SOC 2, ISO 27001, and industry-specific standards.",
      benefits: [
        "AES-256 encryption at rest and TLS 1.3 in transit",
        "Multi-factor authentication and SSO integration",
        "Role-based access controls (RBAC) with audit logging",
        "Regular penetration testing and vulnerability scanning"
      ],
      impact: "Pass security audits with confidence—meet or exceed Microsoft 365's native security posture"
    }
  ];

  return (
    <section className="section-spacing-lg bg-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-[#000000]">Core Features & Benefits</h2>
          <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Comprehensive capabilities designed to solve real enterprise email challenges
          </p>
        </motion.div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {features.map((feature, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              className="bg-white rounded-xl border-2 border-[#CCCCCC] overflow-hidden hover:border-[#0060b4] transition-all"
            >
              <Accordion.Trigger className="w-full px-6 py-5 flex items-center justify-between hover:bg-[#F5F5F5] transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#F0F7FB] rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-xl text-left text-[#000000] group-hover:text-[#0060b4] transition-colors">
                    {feature.title}
                  </h3>
                </div>
                <ChevronDown className="w-5 h-5 text-[#CCCCCC] transition-transform group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>

              <Accordion.Content className="px-6 pb-6 pt-2">
                <div className="border-t border-[#CCCCCC] pt-4">
                  <p className="text-[#000000] opacity-80 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  <div className="mb-6">
                    <div className="text-sm text-[#000000] font-semibold mb-3">Key Benefits:</div>
                    <div className="grid md:grid-cols-2 gap-3">
                      {feature.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0060b4] mt-2 flex-shrink-0"></div>
                          <p className="text-sm text-[#000000] opacity-70">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#F0F7FB] border-l-4 border-[#0060b4] p-4 rounded-r-lg">
                    <div className="text-sm text-[#000000] font-semibold mb-1">Business Impact:</div>
                    <p className="text-sm text-[#000000] opacity-80">{feature.impact}</p>
                  </div>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}