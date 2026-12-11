import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle,
  Archive,
  Search,
  Shield,
  Sparkles,
  MessageSquare,
  FolderOpen,
} from "lucide-react";

export function SolutionOverview() {
  const capabilities = [
    {
      icon: Sparkles,
      label: "AI-Native Intelligence",
      description:
        "Semantic search, conversational search, summarization, sentiment analysis, and intelligent data discovery.",
    },
    {
      icon: Archive,
      label: "Live Secondary Archive",
      description:
        "Automatically offload aged Microsoft 365 data while keeping historical mail instantly accessible.",
    },
    {
      icon: MessageSquare,
      label: "M365 Coverage",
      description:
        "Archive Exchange Online mail, Teams chats and channels, and synchronize OneDrive files.",
    },
    {
      icon: Shield,
      label: "Compliance & Governance",
      description:
        "Legal hold, eDiscovery, PII/PHI detection, DSAR processing, breach notification, and audit trails.",
    },
  ];

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#0061bb]">
            The Trove.M365 Solution
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            A live, intelligent secondary archive for Microsoft 365 that
            offloads aged data, keeps historical information accessible, and
            turns archived communication into an intelligent, governed asset.
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-[#E6F2FF] rounded-2xl p-8 border-2 border-[#4d90cf]/30"
          >
            <h3 className="text-2xl mb-8 text-center text-[#0061bb]">
              How It Works
            </h3>

            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Step 1: Microsoft 365 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#0061bb]/30"
              >
                <div className="w-16 h-16 bg-[#0061bb] rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <svg
                    className="w-9 h-9 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M2 3h7v7H2V3zm9 0h7v7h-7V3zM2 14h7v7H2v-7zm9 0h7v7h-7v-7z" />
                  </svg>
                </div>

                <h4 className="text-xl mb-2 text-center text-gray-900">
                  Microsoft 365
                </h4>

                <p className="text-sm text-gray-600 text-center mb-4">
                  Exchange Online, Teams & OneDrive
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#219E4A]" />
                    <span>Mailbox and archive data</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#219E4A]" />
                    <span>Teams chats & channels</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#219E4A]" />
                    <span>OneDrive files</span>
                  </div>
                </div>
              </motion.div>

              {/* Arrow */}
              <div className="hidden lg:flex flex-col items-center">
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight className="w-12 h-12 text-[#0061bb]" />
                </motion.div>

                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Archive className="w-4 h-4 text-[#0061bb]" />
                    <div className="text-sm text-gray-600">
                      Automated Offloading
                    </div>
                  </div>

                  <div className="bg-[#0061bb] text-white px-4 py-2 rounded-lg text-sm shadow-lg">
                    Retention Policy
                  </div>
                </div>
              </div>

              {/* Step 2: Trove.M365 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#0061bb] text-white rounded-xl p-6 shadow-lg border-2 border-[#0061bb]"
              >
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Sparkles className="w-9 h-9 text-white" />
                </div>

                <h4 className="text-xl mb-2 text-center">Trove.M365</h4>

                <p className="text-sm text-white/80 text-center mb-4">
                  Live, intelligent secondary archive
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#F9B21D]" />
                    <span>Aged data automatically offloaded</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#F9B21D]" />
                    <span>Live IMAP access</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#F9B21D]" />
                    <span>Original folder structure retained</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* User Experience Note */}
            <div className="mt-8 bg-white border-2 border-[#0061bb]/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#0061bb] rounded-full flex items-center justify-center flex-shrink-0">
                  <FolderOpen className="w-6 h-6 text-white" />
                </div>

                <div>
                  <h4 className="text-lg mb-2 text-gray-900">
                    Historical Data Without PST Management
                  </h4>

                  <p className="text-gray-600">
                    Trove.M365 keeps historical email available through live
                    IMAP access while preserving the original folder hierarchy.
                    Users can access older mail without relying on traditional
                    PST creation and distribution workflows.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl mb-8 text-center text-[#0061bb]">
            Powered By Four Core Capabilities
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#0061bb] hover:shadow-lg transition-all"
              >
                <div
                  className={`w-14 h-14 ${
                    index === 0 ? "bg-[#0061bb]" : "bg-[#4d90cf]"
                  } rounded-xl flex items-center justify-center mb-4`}
                >
                  <capability.icon className="w-7 h-7 text-white" />
                </div>

                <h4 className="text-xl mb-2 text-gray-900">
                  {capability.label}
                </h4>

                <p className="text-sm text-gray-600">
                  {capability.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#0061bb] text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-6 text-center">
            The Result: A Smarter Microsoft 365 Archive
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2 flex items-center justify-center gap-2">
                <Archive className="w-8 h-8" />
                Live
              </div>

              <div className="text-sm text-white/80">
                Historical email remains accessible without treating the
                archive as cold storage
              </div>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-2 flex items-center justify-center gap-2">
                <Search className="w-8 h-8" />
                AI
              </div>

              <div className="text-sm text-white/80">
                Semantic and conversational search turns historical data into
                an intelligent information source
              </div>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-2 flex items-center justify-center gap-2">
                <Shield className="w-8 h-8" />
                Governed
              </div>

              <div className="text-sm text-white/80">
                Compliance and governance controls help organizations manage
                historical communication responsibly
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { ArrowRight, CheckCircle, Settings, Clock, Shield, BarChart3, Sparkles, MessageSquare } from "lucide-react";

// export function SolutionOverview() {
//   const capabilities = [
//     { icon: Sparkles, label: "AI Intelligence", description: "Semantic search & PII detection" },
//     { icon: Settings, label: "Policy Engine", description: "Intelligent rule-based archiving" },
//     { icon: MessageSquare, label: "Teams Archive", description: "Chat & collaboration history" },
//     { icon: BarChart3, label: "Analytics Dashboard", description: "Cost & compliance insights" }
//   ];

//   return (
//     <section className="section-spacing-md bg-white">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-12 sm:mb-16"
//         >
//           <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#0061bb]">The Trove.M365 Solution</h2>
//           <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
//             An intelligent, AI-powered approach to Microsoft 365 lifecycle management that reduces costs, automates compliance, and unlocks collaboration intelligence.
//           </p>
//         </motion.div>

//         {/* Architecture Diagram */}
//         <div className="mb-12 sm:mb-16">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             className="bg-[#E6F2FF] rounded-2xl p-8 border-2 border-[#4d90cf]/30"
//           >
//             <h3 className="text-2xl mb-8 text-center text-[#0061bb]">How It Works</h3>
            
//             <div className="grid lg:grid-cols-3 gap-8 items-center">
//               {/* Step 1: Microsoft 365 */}
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#0061bb]/30"
//               >
//                 <div className="w-16 h-16 bg-[#0061bb] rounded-xl flex items-center justify-center mb-4 mx-auto">
//                   <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M2 3h7v7H2V3zm9 0h7v7h-7V3zM2 14h7v7H2v-7zm9 0h7v7h-7v-7z"/>
//                   </svg>
//                 </div>
//                 <h4 className="text-xl mb-2 text-center text-gray-900">Microsoft 365</h4>
//                 <p className="text-sm text-gray-600 text-center mb-4">Active Exchange, Teams, OneDrive</p>
//                 <div className="space-y-2 text-sm">
//                   <div className="flex items-center gap-2 text-gray-700">
//                     <CheckCircle className="w-4 h-4 text-[#219E4A]" />
//                     <span>Recent emails & chats</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-gray-700">
//                     <CheckCircle className="w-4 h-4 text-[#219E4A]" />
//                     <span>Active file versions</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-gray-700">
//                     <CheckCircle className="w-4 h-4 text-[#219E4A]" />
//                     <span>Graph API integration</span>
//                   </div>
//                 </div>
//               </motion.div>

//               {/* Arrow */}
//               <div className="hidden lg:flex flex-col items-center">
//                 <motion.div
//                   animate={{ x: [0, 10, 0] }}
//                   transition={{ duration: 2, repeat: Infinity }}
//                 >
//                   <ArrowRight className="w-12 h-12 text-[#0061bb]" />
//                 </motion.div>
//                 <div className="mt-4 text-center">
//                   <div className="flex items-center justify-center gap-1 mb-2">
//                     <Sparkles className="w-4 h-4 text-[#0061bb]" />
//                     <div className="text-sm text-gray-600">AI-Powered</div>
//                   </div>
//                   <div className="bg-[#0061bb] text-white px-4 py-2 rounded-lg text-sm shadow-lg">
//                     Delta Sync
//                   </div>
//                 </div>
//               </div>

//               {/* Step 2: Trove.365 */}
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-[#0061bb] text-white rounded-xl p-6 shadow-lg border-2 border-[#0061bb]"
//               >
//                 <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
//                   <Sparkles className="w-9 h-9 text-white" />
//                 </div>
//                 <h4 className="text-xl mb-2 text-center">Trove.365</h4>
//                 <p className="text-sm text-white/80 text-center mb-4">AI-powered intelligent archive</p>
//                 <div className="space-y-2 text-sm">
//                   <div className="flex items-center gap-2">
//                     <CheckCircle className="w-4 h-4 text-[#F9B21D]" />
//                     <span>Semantic search ready</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <CheckCircle className="w-4 h-4 text-[#F9B21D]" />
//                     <span>Teams chat indexed</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <CheckCircle className="w-4 h-4 text-[#F9B21D]" />
//                     <span>95% cost savings</span>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>

//             {/* User Experience Note */}
//             <div className="mt-8 bg-white border-2 border-[#0061bb]/30 rounded-xl p-6">
//               <div className="flex items-start gap-4">
//                 <div className="w-12 h-12 bg-[#0061bb] rounded-full flex items-center justify-center flex-shrink-0">
//                   <Sparkles className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <h4 className="text-lg mb-2 text-gray-900">Microsoft Graph API Integration</h4>
//                   <p className="text-gray-600">
//                     Trove.365 uses Microsoft Graph API for native, real-time synchronization across Exchange, Teams, OneDrive, and SharePoint. Delta Sync technology ensures only changes are transferred, minimizing bandwidth and API throttling. IMAP support available for legacy SmarterMail integration.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Core Capabilities */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//         >
//           <h3 className="text-3xl mb-8 text-center text-[#0061bb]">Powered By Four Core Capabilities</h3>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {capabilities.map((capability, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -5 }}
//                 className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#0061bb] hover:shadow-lg transition-all"
//               >
//                 <div className={`w-14 h-14 ${index === 0 ? 'bg-[#0061bb]' : 'bg-[#4d90cf]'} rounded-xl flex items-center justify-center mb-4`}>
//                   <capability.icon className="w-7 h-7 text-white" />
//                 </div>
//                 <h4 className="text-xl mb-2 text-gray-900">{capability.label}</h4>
//                 <p className="text-sm text-gray-600">{capability.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Key Benefits */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-16 bg-[#0061bb] text-white rounded-2xl p-8"
//         >
//           <h3 className="text-2xl mb-6 text-center">The Result: Transformative Business Impact</h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <div className="text-4xl mb-2 flex items-center justify-center gap-2">
//                 <Sparkles className="w-8 h-8" />
//                 60%
//               </div>
//               <div className="text-sm text-white/80">Reduction in Microsoft 365 costs with AI efficiency</div>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl mb-2">100%</div>
//               <div className="text-sm text-white/80">Teams chat & collaboration history preserved</div>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl mb-2">Auto</div>
//               <div className="text-sm text-white/80">GDPR/HIPAA compliance with AI PII detection</div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }