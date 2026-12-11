import { motion } from "motion/react";
import {
  Cloud,
  Database,
  CheckCircle,
  Shield,
  Mail,
  MessageSquare,
  HardDrive,
  Brain,
  FolderArchive,
} from "lucide-react";

export function DeploymentOptions() {
  const platformFeatures = [
    {
      icon: Database,
      title: "India Data Residency",
      description:
        "Trove.M365 is hosted in India on NTT infrastructure, keeping archived data within the India-based deployment environment.",
    },
    {
      icon: Mail,
      title: "Microsoft 365 Email",
      description:
        "Exchange Online mailbox data can be archived through the Trove.M365 secondary archive with delta synchronization.",
    },
    {
      icon: MessageSquare,
      title: "Teams & OneDrive",
      description:
        "Trove.M365 extends archive coverage beyond email to Microsoft Teams conversations and OneDrive content.",
    },
    {
      icon: HardDrive,
      title: "Controlled Data Lifecycle",
      description:
        "Retention policies allow aged data to be moved from Microsoft In-Place Archive into Trove.M365.",
    },
  ];

  return (
    <section className="section-spacing-lg bg-[#EAF4FB]">
      <div className="container-standard">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white text-[#0061bb] px-4 py-2 rounded-full text-sm mb-6 border border-[#0061bb]/20 shadow-sm">
            <Cloud className="w-4 h-4" />
            <span className="font-semibold">
              India-Hosted SaaS
            </span>
          </div>

          <h2 className="text-4xl mb-4 text-[#0061bb]">
            Deployment & Data Residency
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trove.M365 provides an India-hosted secondary archive for
            Microsoft 365, combining controlled data lifecycle management
            with live access and AI-powered intelligence.
          </p>
        </motion.div>

        {/* Primary Deployment Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border-2 border-[#0061bb]/30 overflow-hidden"
        >
          <div className="bg-[#0061bb] text-white p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Cloud className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl">
                    India-Hosted SaaS
                  </h3>
                </div>

                <p className="text-white/80 max-w-2xl">
                  A managed secondary archive for Microsoft 365 with
                  India-based data residency.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-4 py-2 rounded-lg text-sm self-start sm:self-center">
                <Shield className="w-4 h-4" />
                <span>Data Hosted in India</span>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Data Residency */}
            <div className="bg-[#f5fbff] border border-[#80b0dd]/30 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-[#E8F3FC] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Database className="w-5 h-5 text-[#0061bb]" />
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    India Data Residency
                  </h4>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    Trove.M365 is hosted in India on NTT infrastructure,
                    providing an India-based environment for organizations
                    that require their archived Microsoft 365 data to remain
                    within India.
                  </p>
                </div>
              </div>
            </div>

            {/* Platform Coverage */}
            <div className="grid md:grid-cols-2 gap-5">
              {platformFeatures.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start gap-4 p-5 bg-gray-50 border border-gray-200 rounded-xl"
                >
                  <div className="w-10 h-10 bg-white border border-[#0061bb]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#0061bb]" />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h4>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Archive Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 bg-[#0061bb] text-white rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl mb-3">
              How Trove.M365 Fits Into Microsoft 365
            </h3>

            <p className="text-white/75 max-w-2xl mx-auto text-sm">
              Trove.M365 works as a secondary archive, helping organizations
              control the Microsoft 365 storage lifecycle while keeping
              historical communication accessible.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {/* Microsoft 365 */}
            <div className="w-full md:w-auto min-w-[200px] bg-white/10 border border-white/20 rounded-xl p-5 text-center">
              <div className="w-11 h-11 mx-auto mb-3 bg-white/15 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>

              <div className="font-semibold mb-1">
                Microsoft 365
              </div>

              <div className="text-xs text-white/65">
                Exchange Online • Teams • OneDrive
              </div>
            </div>

            <div className="text-2xl text-white/50 hidden md:block">
              →
            </div>

            <div className="text-2xl text-white/50 md:hidden">
              ↓
            </div>

            {/* Retention */}
            <div className="w-full md:w-auto min-w-[200px] bg-white/10 border border-white/20 rounded-xl p-5 text-center">
              <div className="w-11 h-11 mx-auto mb-3 bg-white/15 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5" />
              </div>

              <div className="font-semibold mb-1">
                Retention & Offloading
              </div>

              <div className="text-xs text-white/65">
                Aged data moved according to retention policies
              </div>
            </div>

            <div className="text-2xl text-white/50 hidden md:block">
              →
            </div>

            <div className="text-2xl text-white/50 md:hidden">
              ↓
            </div>

            {/* Trove */}
            <div className="w-full md:w-auto min-w-[200px] bg-white/15 border border-white/30 rounded-xl p-5 text-center">
              <div className="w-11 h-11 mx-auto mb-3 bg-white/15 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>

              <div className="font-semibold mb-1">
                Trove.M365
              </div>

              <div className="text-xs text-white/65">
                India-hosted secondary archive
              </div>
            </div>
          </div>
        </motion.div>

        {/* What the Archive Provides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-11 h-11 bg-[#E8F3FC] rounded-lg flex items-center justify-center mb-4">
              <HardDrive className="w-5 h-5 text-[#0061bb]" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Live Archive Access
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Archived data remains accessible through live IMAP access,
              rather than becoming inaccessible cold storage.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-11 h-11 bg-[#F5F0FF] rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-5 h-5 text-[#8B5CF6]" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              AI Intelligence
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Historical communication can be analyzed using semantic search,
              conversational search, summarization and other AI capabilities.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="w-11 h-11 bg-[#ECFDF5] rounded-lg flex items-center justify-center mb-4">
              <FolderArchive className="w-5 h-5 text-[#059669]" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Preserved Context
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
              Folder hierarchy is retained, helping users access historical
              communication without relying on manual PST management.
            </p>
          </div>
        </motion.div>

        {/* Closing Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-gray-600 max-w-3xl mx-auto">
            Trove.M365 is designed around a controlled Microsoft 365 data
            lifecycle: move aged information into an India-hosted secondary
            archive while keeping historical communication accessible,
            searchable and ready for intelligent analysis.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { Cloud, Server, CheckCircle, XCircle } from "lucide-react";

// export function DeploymentOptions() {
//   const saasFeatures = [
//     { feature: "Setup Time", value: "< 2 hours", included: true },
//     { feature: "Infrastructure Management", value: "NetGains managed", included: true },
//     { feature: "Automatic Updates", value: "Included", included: true },
//     { feature: "Scalability", value: "Auto-scaling", included: true },
//     { feature: "Uptime SLA", value: "99.9%", included: true },
//     { feature: "Data Residency", value: "India / Global options", included: true },
//     { feature: "Pricing Model", value: "Per-user/month", included: true },
//     { feature: "Best For", value: "Most organizations", included: true }
//   ];

//   const selfHostedFeatures = [
//     { feature: "Setup Time", value: "1-2 weeks", included: true },
//     { feature: "Infrastructure Management", value: "Customer managed", included: true },
//     { feature: "Automatic Updates", value: "Manual deployment", included: false },
//     { feature: "Scalability", value: "Customer provisions", included: true },
//     { feature: "Uptime SLA", value: "Customer responsibility", included: false },
//     { feature: "Data Residency", value: "Complete control", included: true },
//     { feature: "Pricing Model", value: "Perpetual license", included: true },
//     { feature: "Best For", value: "Highly regulated / air-gapped", included: true }
//   ];

//   return (
//     <section className="section-spacing-lg bg-[#EAF4FB]">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl mb-4 text-[#0061bb]">Deployment Options</h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Choose the deployment model that fits your security, compliance, and operational requirements
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-8">
//           {/* SaaS Hosted */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             whileHover={{ y: -5 }}
//             className="bg-white rounded-2xl shadow-xl border-2 border-[#0061bb]/30 overflow-hidden"
//           >
//             <div className="bg-[#0061bb] text-white p-6">
//               <div className="flex items-center gap-3 mb-3">
//                 <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
//                   <Cloud className="w-6 h-6" />
//                 </div>
//                 <h3 className="text-2xl">SaaS Hosted</h3>
//               </div>
//               <p className="text-white/80">Fully managed cloud service—deploy in hours</p>
//               <div className="mt-4 inline-flex items-center gap-2 bg-[#80b0dd] px-4 py-2 rounded-lg text-sm">
//                 <CheckCircle className="w-4 h-4" />
//                 <span>Recommended for 95% of customers</span>
//               </div>
//             </div>

//             <div className="p-6">
//               <div className="space-y-3">
//                 {saasFeatures.map((item, index) => (
//                   <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
//                     <span className="text-sm text-gray-600">{item.feature}</span>
//                     <span className="text-sm text-gray-900">{item.value}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-6 bg-[#f5fbff] border border-[#80b0dd]/30 rounded-lg p-4">
//                 <h4 className="text-sm text-gray-900 mb-2">Typical Setup Timeline:</h4>
//                 <ul className="space-y-1 text-sm text-gray-700">
//                   <li>• Hour 1: Account provisioning & Azure AD integration</li>
//                   <li>• Hour 2: Policy configuration & test archiving</li>
//                   <li>• Production ready immediately</li>
//                 </ul>
//               </div>
//             </div>
//           </motion.div>

//           {/* Self-Hosted */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             whileHover={{ y: -5 }}
//             className="bg-white rounded-2xl shadow-xl border-2 border-gray-300 overflow-hidden"
//           >
//             <div className="bg-[#4d90cf] text-white p-6">
//               <div className="flex items-center gap-3 mb-3">
//                 <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
//                   <Server className="w-6 h-6" />
//                 </div>
//                 <h3 className="text-2xl">Self-Hosted</h3>
//               </div>
//               <p className="text-white/80">On-premises or private cloud deployment</p>
//               <div className="mt-4 inline-flex items-center gap-2 bg-[#cf8c4d] text-white px-4 py-2 rounded-lg text-sm">
//                 <Server className="w-4 h-4" />
//                 <span>For regulated / air-gapped environments</span>
//               </div>
//             </div>

//             <div className="p-6">
//               <div className="space-y-3">
//                 {selfHostedFeatures.map((item, index) => (
//                   <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
//                     <span className="text-sm text-gray-600">{item.feature}</span>
//                     <span className="text-sm text-gray-900">{item.value}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
//                 <h4 className="text-sm text-gray-900 mb-2">Minimum Requirements:</h4>
//                 <ul className="space-y-1 text-sm text-gray-700">
//                   <li>• 4 vCPU, 16GB RAM (per archiving server)</li>
//                   <li>• Storage: 2x expected archive size</li>
//                   <li>• Network: Outbound access to Microsoft 365</li>
//                 </ul>
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Hybrid Option */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-8 bg-[#0061bb] text-white rounded-2xl p-8"
//         >
//           <h3 className="text-2xl mb-3">Hybrid Deployment</h3>
//           <p className="text-white/80 mb-4">
//             Combine both models: Use SaaS for most users, self-hosted for highly sensitive departments (e.g., Legal, Executive). Share a unified management console.
//           </p>
//           <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/30 transition-colors">
//             <span>Contact us to discuss hybrid architecture</span>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }