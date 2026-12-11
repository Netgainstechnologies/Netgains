import { motion } from "motion/react";
import {
  Shield,
  Lock,
  Globe,
  CheckCircle,
  Search,
  AlertTriangle,
  FileSearch,
  UserCheck,
  Bell,
  ClipboardCheck,
} from "lucide-react";

export function SecurityCompliance() {
  const complianceCapabilities = [
    {
      name: "GDPR",
      description: "Support for privacy and data governance requirements",
      icon: Globe,
    },
    {
      name: "ISO",
      description: "Designed with enterprise governance requirements in mind",
      icon: Shield,
    },
    {
      name: "SOC 2",
      description: "Supports governance and audit-oriented controls",
      icon: ClipboardCheck,
    },
    {
      name: "HIPAA",
      description: "Supports healthcare-focused compliance requirements",
      icon: Lock,
    },
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: "Spam & Phishing Detection",
      description:
        "Identify spam and phishing attempts across archived communication as part of Trove's security capabilities.",
    },
    {
      icon: AlertTriangle,
      title: "AI Phishing Detection",
      description:
        "Use AI-powered analysis to identify sophisticated phishing threats beyond traditional detection methods.",
    },
    {
      icon: Search,
      title: "Homoglyph Attack Detection",
      description:
        "Detect deceptive look-alike characters and domains used in homoglyph-based attacks.",
    },
    {
      icon: UserCheck,
      title: "Executive Impersonation Detection",
      description:
        "Identify communication patterns associated with executive impersonation and related security risks.",
    },
    {
      icon: Lock,
      title: "PII & PHI Detection",
      description:
        "Automatically identify sensitive personal and health information within archived content.",
    },
    {
      icon: FileSearch,
      title: "AI-Powered eDiscovery",
      description:
        "Search archived communication using context and meaning to help locate relevant information during investigations.",
    },
  ];

  const governanceFeatures = [
    {
      icon: FileSearch,
      title: "AI-Driven Legal Hold",
      description:
        "Use natural-language and context-aware search to identify relevant communication for legal hold.",
    },
    {
      icon: Search,
      title: "Semantic Discovery",
      description:
        "Find relevant content based on meaning and context rather than relying only on exact keywords.",
    },
    {
      icon: Bell,
      title: "Breach Notification",
      description:
        "Support breach-response workflows through documented notification capabilities.",
    },
    {
      icon: ClipboardCheck,
      title: "Audit Trails",
      description:
        "Maintain audit information to support governance, investigations and compliance processes.",
    },
    {
      icon: UserCheck,
      title: "DSAR Processing",
      description:
        "Support data-subject access request workflows across archived information.",
    },
    {
      icon: Shield,
      title: "Compliance Violation Detection",
      description:
        "Use AI intelligence to identify potential compliance issues within historical communication.",
    },
  ];

  return (
    <section className="section-spacing-lg bg-[#F5F5F5]">
      <div className="container-standard">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white text-[#0060b4] px-4 py-2 rounded-full text-sm mb-5 border border-[#0060b4]/20 shadow-sm">
            <Shield className="w-4 h-4" />
            <span className="font-semibold">
              Security & Governance
            </span>
          </div>

          <h2 className="text-4xl mb-4 text-[#000000]">
            Security, Compliance & Risk Intelligence
          </h2>

          <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Go beyond storing historical communication with security
            detection, AI-powered discovery and governance capabilities
            built into the archive.
          </p>
        </motion.div>

        {/* Compliance Frameworks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl mb-8 text-[#000000] text-center">
            Compliance Support
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {complianceCapabilities.map((compliance, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white border-2 border-[#0060b4]/20 rounded-xl p-6 text-center hover:border-[#0060b4] hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <compliance.icon className="w-6 h-6 text-white" />
                </div>

                <div className="text-lg text-[#000000] font-semibold mb-2">
                  {compliance.name}
                </div>

                <p className="text-sm text-[#000000] opacity-65 leading-relaxed">
                  {compliance.description}
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#219E4A]">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Supported</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl mb-3 text-[#000000]">
              Security & Threat Detection
            </h3>

            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Trove combines archive intelligence with security analysis to
              help identify threats and sensitive information within
              historical communication.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white border-2 border-[#CCCCCC] rounded-xl p-6 hover:border-[#0060b4] hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-[#F0F7FB] rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#0060b4]" />
                </div>

                <h4 className="text-lg mb-2 text-[#000000] font-semibold">
                  {feature.title}
                </h4>

                <p className="text-sm text-[#000000] opacity-70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Governance & Compliance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl mb-3 text-[#000000]">
              Governance & Compliance Controls
            </h3>

            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Turn archived communication into a source for investigations,
              compliance workflows and controlled information discovery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governanceFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white border-2 border-[#CCCCCC] rounded-xl p-6 hover:border-[#0060b4] hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#EAF4FB] rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-[#0060b4]" />
                  </div>

                  <div>
                    <h4 className="text-lg mb-2 text-[#000000] font-semibold">
                      {feature.title}
                    </h4>

                    <p className="text-sm text-[#000000] opacity-70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* India Data Residency */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-white border-2 border-[#0060b4]/30 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="w-14 h-14 bg-[#EAF4FB] rounded-xl flex items-center justify-center flex-shrink-0">
                <Globe className="w-7 h-7 text-[#0060b4]" />
              </div>

              <div>
                <h3 className="text-2xl mb-3 text-[#000000] font-semibold">
                  India Data Residency
                </h3>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                  Trove.M365 is hosted in India on NTT infrastructure,
                  providing an India-based environment for organizations
                  that require their archived Microsoft 365 data to remain
                  within India.
                </p>

                <div className="flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 bg-[#EAF7F0] text-[#219E4A] px-3 py-2 rounded-lg text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    <span>Hosted in India</span>
                  </div>

                  <div className="inline-flex items-center gap-2 bg-[#F0F7FB] text-[#0060b4] px-3 py-2 rounded-lg text-sm font-semibold">
                    <Shield className="w-4 h-4" />
                    <span>Enterprise Archive</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-sm text-gray-500 max-w-3xl mx-auto">
            Security and compliance requirements can vary by organization
            and regulatory context. Contact the NetGains team to discuss
            your specific requirements.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { Shield, Lock, Globe, CheckCircle, Server, Eye } from "lucide-react";

// // Reusing Shield for HIPAA icon
// const Heart = Shield;

// export function SecurityCompliance() {
//   const certifications = [
//     { name: "SOC 2 Type II", status: "Complete", icon: Shield },
//     { name: "ISO 27001:2013", status: "Complete", icon: Shield },
//     { name: "GDPR Compliant", status: "Complete", icon: Lock },
//     { name: "HIPAA Compatible", status: "Complete", icon: Heart },
//     { name: "India IT Act 2000", status: "Compliant", icon: Globe },
//     { name: "PCI DSS Ready", status: "Available", icon: Lock }
//   ];

//   const securityFeatures = [
//     {
//       icon: Lock,
//       title: "End-to-End Encryption",
//       description: "AES-256 encryption at rest, TLS 1.3 in transit. Zero-knowledge architecture option available for highly sensitive data."
//     },
//     {
//       icon: Eye,
//       title: "Role-Based Access Control (RBAC)",
//       description: "Granular permissions per user, department, or function. Audit logs track every access attempt and configuration change."
//     },
//     {
//       icon: Shield,
//       title: "Multi-Factor Authentication",
//       description: "MFA required for admin access. Integrates with Azure AD, Okta, Google Workspace, and hardware tokens."
//     },
//     {
//       icon: Server,
//       title: "Data Redundancy & Backups",
//       description: "Triple replication across availability zones. Daily snapshots with 30-day retention. Point-in-time recovery."
//     },
//     {
//       icon: Globe,
//       title: "Penetration Testing",
//       description: "Quarterly third-party penetration tests. Vulnerability scanning and remediation within 48 hours of discovery."
//     },
//     {
//       icon: Lock,
//       title: "Immutable Audit Logs",
//       description: "Tamper-proof logging of all system activities. Retention aligned with compliance requirements (3-10 years)."
//     }
//   ];

//   const dataResidency = [
//     { region: "India (Mumbai)", provider: "AWS Asia Pacific", status: "Available" },
//     { region: "Europe (Frankfurt)", provider: "AWS EU Central", status: "Available" },
//     { region: "United States (Virginia)", provider: "AWS US East", status: "Available" },
//     { region: "Singapore", provider: "AWS Asia Pacific", status: "Available" },
//     { region: "Australia (Sydney)", provider: "AWS Asia Pacific", status: "On Request" },
//     { region: "UK (London)", provider: "AWS EU West", status: "On Request" }
//   ];

//   return (
//     <section className="section-spacing-lg bg-[#F5F5F5]">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl mb-4 text-[#000000]">Security & Compliance</h2>
//           <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
//             Enterprise-grade security that meets or exceeds industry standards
//           </p>
//         </motion.div>

//         {/* Certifications */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-16"
//         >
//           <h3 className="text-3xl mb-8 text-[#000000] text-center">Certifications & Compliance</h3>
//           <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
//             {certifications.map((cert, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.05 }}
//                 className="bg-white border-2 border-[#0060b4] rounded-xl p-4 text-center hover:shadow-lg transition-all"
//               >
//                 <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center mx-auto mb-3">
//                   <cert.icon className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="text-sm text-[#000000] font-semibold mb-1">{cert.name}</div>
//                 <div className="text-xs text-[#219E4A] flex items-center justify-center gap-1">
//                   <CheckCircle className="w-3 h-3" />
//                   <span>{cert.status}</span>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Security Features */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-16"
//         >
//           <h3 className="text-3xl mb-8 text-[#000000] text-center">Security Features</h3>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {securityFeatures.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.05 }}
//                 className="bg-white border-2 border-[#CCCCCC] rounded-xl p-6 hover:border-[#0060b4] hover:shadow-lg transition-all"
//               >
//                 <div className="w-12 h-12 bg-[#F0F7FB] rounded-lg flex items-center justify-center mb-4">
//                   <feature.icon className="w-6 h-6 text-[#0060b4]" />
//                 </div>
//                 <h4 className="text-lg mb-2 text-[#000000] font-semibold">{feature.title}</h4>
//                 <p className="text-sm text-[#000000] opacity-70 leading-relaxed">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Data Residency */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//         >
//           <h3 className="text-3xl mb-8 text-[#000000] text-center">Data Residency Options</h3>
//           <div className="bg-white border-2 border-[#CCCCCC] rounded-xl overflow-hidden">
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-[#F5F5F5] border-b border-[#CCCCCC]">
//                     <th className="px-6 py-4 text-left text-[#000000] font-semibold">Region</th>
//                     <th className="px-6 py-4 text-left text-[#000000] font-semibold">Cloud Provider</th>
//                     <th className="px-6 py-4 text-center text-[#000000] font-semibold">Availability</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {dataResidency.map((region, index) => (
//                     <tr key={index} className="border-b border-[#F5F5F5] hover:bg-[#F0F7FB] transition-colors">
//                       <td className="px-6 py-4 text-[#000000] opacity-90 flex items-center gap-2">
//                         <Globe className="w-4 h-4 text-[#0060b4]" />
//                         {region.region}
//                       </td>
//                       <td className="px-6 py-4 text-[#000000] opacity-70">{region.provider}</td>
//                       <td className="px-6 py-4 text-center">
//                         <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
//                           region.status === "Available"
//                             ? "bg-[#EAF7F0] text-[#219E4A]"
//                             : "bg-[#FFFBEA] text-[#000000]"
//                         }`}>
//                           {region.status === "Available" && <CheckCircle className="w-3 h-3" />}
//                           {region.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div className="mt-6 bg-[#F0F7FB] border border-[#0060b4] rounded-lg p-4 text-sm text-[#000000] opacity-80">
//             <strong className="text-[#000000] opacity-100">Data Sovereignty:</strong> Your archived emails never leave the selected region. Hybrid deployments can span multiple regions with unified management.
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }