import { motion } from "motion/react";
import { Sparkles, Database, MessageSquare, Scale, Shield, RotateCcw, CheckCircle } from "lucide-react";

export function FeatureBentoGrid() {
  const features = [
    {
      icon: Sparkles,
      title: "AI Intelligence",
      color: "#8B5CF6",
      bgColor: "bg-[#F5F0FF]",
      borderColor: "border-[#8B5CF6]",
      capabilities: [
        "AI-Powered Summarization",
        "PII Detection & Redaction",
        "Semantic Search Engine",
        "Sentiment Analysis",
        "Conversational Search",
        "Entity Recognition"
      ]
    },
    {
      icon: Database,
      title: "M365 Archiving",
      color: "#0060b4",
      bgColor: "bg-[#F0F7FB]",
      borderColor: "border-[#0060b4]",
      capabilities: [
        "Microsoft Graph API Integration",
        "Delta Sync Technology",
        "Intelligent Policy Engine",
        "Automated Mailbox Management",
        "Exchange Online Optimization",
        "Zero-Downtime Migration"
      ]
    },
    {
      icon: MessageSquare,
      title: "Teams & OneDrive",
      color: "#7C3AED",
      bgColor: "bg-[#FAF5FF]",
      borderColor: "border-[#7C3AED]",
      capabilities: [
        "Teams Chat Archiving",
        "Channel Thread Preservation",
        "OneDrive File Versioning",
        "SharePoint Document Tracking",
        "Meeting Recording Archive",
        "Collaboration Timeline"
      ]
    },
    {
      icon: Scale,
      title: "Compliance & Legal",
      color: "#059669",
      bgColor: "bg-[#ECFDF5]",
      borderColor: "border-[#059669]",
      capabilities: [
        "Legal Hold Management",
        "DSAR Automation (GDPR)",
        "Case Tracking System",
        "eDiscovery Acceleration",
        "Retention Policy Engine",
        "Audit Trail Generation"
      ]
    },
    {
      icon: Shield,
      title: "Security",
      color: "#DC2626",
      bgColor: "bg-[#FEF2F2]",
      borderColor: "border-[#DC2626]",
      capabilities: [
        "AES-256 Encryption",
        "Key Rotation System",
        "Anomaly Detection AI",
        "Zero-Trust Architecture",
        "Multi-Factor Auth (MFA)",
        "SOC 2 / ISO 27001 Certified"
      ]
    },
    {
      icon: RotateCcw,
      title: "Restoration",
      color: "#EA580C",
      bgColor: "bg-[#FFF7ED]",
      borderColor: "border-[#EA580C]",
      capabilities: [
        "Deleted Message Recovery",
        "Archive Browser Interface",
        "Granular Restore Options",
        "PST/EML Export",
        "Point-in-Time Recovery",
        "Bulk Restoration Tools"
      ]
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
          <div className="inline-flex items-center gap-2 bg-[#F5F0FF] text-[#8B5CF6] px-4 py-2 rounded-full text-sm mb-6 border border-[#8B5CF6]/20">
            <Sparkles className="w-4 h-4" />
            <span>93+ Enterprise Features</span>
          </div>
          <h2 className="text-4xl mb-4 text-[#000000]">Comprehensive Platform Capabilities</h2>
          <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Six integrated pillars delivering enterprise-grade archiving with AI intelligence
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-2xl p-6 border-2 ${feature.borderColor} hover:shadow-2xl transition-all group`}
            >
              {/* Header */}
              <div className="mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`} style={{ backgroundColor: feature.color }}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl text-[#000000] font-semibold">{feature.title}</h3>
              </div>

              {/* Capabilities */}
              <div className="space-y-3">
                {feature.capabilities.map((capability, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${feature.borderColor.replace('border-', 'text-')}`} />
                    <span className="text-sm text-[#000000] opacity-80">{capability}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Badge */}
              <div className={`mt-6 pt-4 border-t ${feature.borderColor} ${feature.bgColor} -mx-6 -mb-6 px-6 py-3 rounded-b-xl`}>
                <div className="text-xs text-[#000000] opacity-60 text-center">
                  {feature.capabilities.length} Core Features
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#8B5CF6] text-white rounded-2xl p-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <h3 className="text-2xl font-semibold">Full Feature Parity</h3>
          </div>
          <p className="text-lg opacity-90 mb-2">
            Every capability integrated seamlessly across Exchange, Teams, OneDrive, and SharePoint
          </p>
          <p className="text-sm opacity-75">
            Powered by Microsoft Graph API • Real-time synchronization • Zero vendor lock-in
          </p>
        </motion.div>
      </div>
    </section>
  );
}