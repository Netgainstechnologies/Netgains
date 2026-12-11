import { motion } from "motion/react";
import {
  Sparkles,
  Database,
  MessageSquare,
  Scale,
  Shield,
  BarChart3,
  CheckCircle,
  Search,
} from "lucide-react";

export function FeatureBentoGrid() {
  const features = [
    {
      icon: Sparkles,
      title: "AI Intelligence",
      color: "#0061bb",
      bgColor: "bg-[#e6f2ff]",
      borderColor: "border-[#0061bb]",
      capabilities: [
        "Email & Thread Summarization",
        "PII & PHI Detection",
        "Semantic Search",
        "Conversational Search",
        "Sentiment Analysis",
        "Multi-Provider AI",
        "Self-Hosted LLM Support",
      ],
    },
    {
      icon: Database,
      title: "M365 Archiving",
      color: "#4d90cf",
      bgColor: "bg-[#f0f7ff]",
      borderColor: "border-[#4d90cf]",
      capabilities: [
        "Exchange Online Archiving",
        "Delta Sync",
        "Retention-Based Offloading",
        "Automated Storage Release",
        "Live IMAP Access",
        "Folder Structure Preservation",
        "Job Resilience Engine",
      ],
    },
    {
      icon: MessageSquare,
      title: "Teams & OneDrive",
      color: "#66a0d6",
      bgColor: "bg-[#f5fbff]",
      borderColor: "border-[#66a0d6]",
      capabilities: [
        "Teams Chat Archiving",
        "Teams Channel Archiving",
        "Complete Conversation History",
        "OneDrive File Synchronization",
        "Document Lifecycle Management",
        "Historical Communication Access",
      ],
    },
    {
      icon: Scale,
      title: "Compliance & Legal",
      color: "#80b0dd",
      bgColor: "bg-[#f7fcff]",
      borderColor: "border-[#80b0dd]",
      capabilities: [
        "AI Context-Aware Legal Hold",
        "Natural Language Legal Hold",
        "AI-Powered eDiscovery",
        "Bulk AI-Selected Hold",
        "DSAR Processing",
        "Breach Notification",
        "Audit Trails",
      ],
    },
    {
      icon: Shield,
      title: "Security & Risk",
      color: "#cf8c4d",
      bgColor: "bg-[#fef8f3]",
      borderColor: "border-[#cf8c4d]",
      capabilities: [
        "Spam Filtering",
        "Phishing Detection",
        "AI Phishing Detection",
        "Homoglyph Attack Detection",
        "Executive Impersonation Detection",
        "Anomaly Detection",
        "PII & PHI Identification",
      ],
    },
    {
      icon: BarChart3,
      title: "AI Insights & Intelligence",
      color: "#d69c66",
      bgColor: "bg-[#fffaf5]",
      borderColor: "border-[#d69c66]",
      capabilities: [
        "Relationship Intelligence",
        "Response Time Analytics",
        "Smart Insights Dashboard",
        "Compliance Violation Detection",
        "Sentiment-Based Analysis",
        "Context-Aware Discovery",
        "AI-Enriched Historical Data",
      ],
    },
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
          <div className="inline-flex items-center gap-2 bg-[#e6f2ff] text-[#0061bb] px-4 py-2 rounded-full text-sm mb-6 border border-[#0061bb]/20">
            <Sparkles className="w-4 h-4" />
            <span>AI-Native Intelligence Platform</span>
          </div>

          <h2 className="text-4xl mb-4 text-[#000000]">
            Comprehensive Platform Capabilities
          </h2>

          <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            From live Microsoft 365 archiving to AI-powered discovery,
            security, and governance, Trove.M365 turns historical
            communication into an intelligent, accessible information asset.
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
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl text-[#000000] font-semibold">
                  {feature.title}
                </h3>
              </div>

              {/* Capabilities */}
              <div className="space-y-3">
                {feature.capabilities.map((capability, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${feature.borderColor.replace(
                        "border-",
                        "text-"
                      )}`}
                    />

                    <span className="text-sm text-[#000000] opacity-80">
                      {capability}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Badge */}
              <div
                className={`mt-6 pt-4 border-t ${feature.borderColor} ${feature.bgColor} -mx-6 -mb-6 px-6 py-3 rounded-b-xl`}
              >
                <div className="text-xs text-[#000000] opacity-60 text-center">
                  {feature.capabilities.length} Key Capabilities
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
          className="mt-12 bg-[#0061bb] text-white rounded-2xl p-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Search className="w-6 h-6" />

            <h3 className="text-2xl font-semibold">
              Beyond Archiving. Into Understanding.
            </h3>
          </div>

          <p className="text-lg opacity-90 mb-2">
            Trove.M365 combines live archiving with AI-powered search,
            intelligent governance, security analysis, and compliance controls.
          </p>

          <p className="text-sm opacity-75">
            Turn historical Microsoft 365 communication into searchable,
            governed, and actionable intelligence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { Sparkles, Database, MessageSquare, Scale, Shield, RotateCcw, CheckCircle } from "lucide-react";

// export function FeatureBentoGrid() {
//   const features = [
//     {
//       icon: Sparkles,
//       title: "AI Intelligence",
//       color: "#0061bb",
//       bgColor: "bg-[#e6f2ff]",
//       borderColor: "border-[#0061bb]",
//       capabilities: [
//         "AI-Powered Summarization",
//         "PII Detection & Redaction",
//         "Semantic Search Engine",
//         "Sentiment Analysis",
//         "Conversational Search",
//         "Entity Recognition"
//       ]
//     },
//     {
//       icon: Database,
//       title: "M365 Archiving",
//       color: "#4d90cf",
//       bgColor: "bg-[#f0f7ff]",
//       borderColor: "border-[#4d90cf]",
//       capabilities: [
//         "Microsoft Graph API Integration",
//         "Delta Sync Technology",
//         "Intelligent Policy Engine",
//         "Automated Mailbox Management",
//         "Exchange Online Optimization",
//         "Zero-Downtime Migration"
//       ]
//     },
//     {
//       icon: MessageSquare,
//       title: "Teams & OneDrive",
//       color: "#66a0d6",
//       bgColor: "bg-[#f5fbff]",
//       borderColor: "border-[#66a0d6]",
//       capabilities: [
//         "Teams Chat Archiving",
//         "Channel Thread Preservation",
//         "OneDrive File Versioning",
//         "SharePoint Document Tracking",
//         "Meeting Recording Archive",
//         "Collaboration Timeline"
//       ]
//     },
//     {
//       icon: Scale,
//       title: "Compliance & Legal",
//       color: "#80b0dd",
//       bgColor: "bg-[#f7fcff]",
//       borderColor: "border-[#80b0dd]",
//       capabilities: [
//         "Legal Hold Management",
//         "DSAR Automation (GDPR)",
//         "Case Tracking System",
//         "eDiscovery Acceleration",
//         "Retention Policy Engine",
//         "Audit Trail Generation"
//       ]
//     },
//     {
//       icon: Shield,
//       title: "Security",
//       color: "#cf8c4d",
//       bgColor: "bg-[#fef8f3]",
//       borderColor: "border-[#cf8c4d]",
//       capabilities: [
//         "AES-256 Encryption",
//         "Key Rotation System",
//         "Anomaly Detection AI",
//         "Zero-Trust Architecture",
//         "Multi-Factor Auth (MFA)",
//         "SOC 2 / ISO 27001 Certified"
//       ]
//     },
//     {
//       icon: RotateCcw,
//       title: "Restoration",
//       color: "#d69c66",
//       bgColor: "bg-[#fffaf5]",
//       borderColor: "border-[#d69c66]",
//       capabilities: [
//         "Deleted Message Recovery",
//         "Archive Browser Interface",
//         "Granular Restore Options",
//         "PST/EML Export",
//         "Point-in-Time Recovery",
//         "Bulk Restoration Tools"
//       ]
//     }
//   ];

//   return (
//     <section className="section-spacing-lg bg-white">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <div className="inline-flex items-center gap-2 bg-[#e6f2ff] text-[#0061bb] px-4 py-2 rounded-full text-sm mb-6 border border-[#0061bb]/20">
//             <Sparkles className="w-4 h-4" />
//             <span>93+ Enterprise Features</span>
//           </div>
//           <h2 className="text-4xl mb-4 text-[#000000]">Comprehensive Platform Capabilities</h2>
//           <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
//             Six integrated pillars delivering enterprise-grade archiving with AI intelligence
//           </p>
//         </motion.div>

//         {/* Bento Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className={`bg-white rounded-2xl p-6 border-2 ${feature.borderColor} hover:shadow-2xl transition-all group`}
//             >
//               {/* Header */}
//               <div className="mb-6">
//                 <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`} style={{ backgroundColor: feature.color }}>
//                   <feature.icon className="w-7 h-7 text-white" />
//                 </div>
//                 <h3 className="text-2xl text-[#000000] font-semibold">{feature.title}</h3>
//               </div>

//               {/* Capabilities */}
//               <div className="space-y-3">
//                 {feature.capabilities.map((capability, i) => (
//                   <div key={i} className="flex items-start gap-2">
//                     <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${feature.borderColor.replace('border-', 'text-')}`} />
//                     <span className="text-sm text-[#000000] opacity-80">{capability}</span>
//                   </div>
//                 ))}
//               </div>

//               {/* Bottom Badge */}
//               <div className={`mt-6 pt-4 border-t ${feature.borderColor} ${feature.bgColor} -mx-6 -mb-6 px-6 py-3 rounded-b-xl`}>
//                 <div className="text-xs text-[#000000] opacity-60 text-center">
//                   {feature.capabilities.length} Core Features
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Bottom Callout */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-12 bg-[#0061bb] text-white rounded-2xl p-8 text-center"
//         >
//           <div className="flex items-center justify-center gap-2 mb-4">
//             <Sparkles className="w-6 h-6" />
//             <h3 className="text-2xl font-semibold">Full Feature Parity</h3>
//           </div>
//           <p className="text-lg opacity-90 mb-2">
//             Every capability integrated seamlessly across Exchange, Teams, OneDrive, and SharePoint
//           </p>
//           <p className="text-sm opacity-75">
//             Powered by Microsoft Graph API • Real-time synchronization • Zero vendor lock-in
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }