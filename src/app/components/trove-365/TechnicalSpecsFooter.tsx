import { motion } from "motion/react";
import {
  Server,
  Database,
  Zap,
  Globe,
  Brain,
  Shield,
  Mail,
  MessageSquare,
  HardDrive,
  FolderArchive,
} from "lucide-react";

export function TechnicalSpecsFooter() {
  const capabilities = [
    {
      icon: Mail,
      label: "Microsoft 365 Email",
      description: "Exchange Online mailbox archiving with delta synchronization",
      color: "text-[#0060b4]",
      bg: "bg-[#E8F3FC]",
    },
    {
      icon: MessageSquare,
      label: "Teams & OneDrive",
      description: "Archive Teams conversations and synchronize OneDrive content",
      color: "text-[#4D90CF]",
      bg: "bg-[#EEF6FC]",
    },
    {
      icon: FolderArchive,
      label: "Live Secondary Archive",
      description: "Automatically offload aged data while preserving folder structure and live access",
      color: "text-[#059669]",
      bg: "bg-[#ECFDF5]",
    },
    {
      icon: Brain,
      label: "AI-Native Intelligence",
      description: "Semantic search, conversational search, summarization and intelligent analysis",
      color: "text-[#8B5CF6]",
      bg: "bg-[#F5F0FF]",
    },
  ];

  return (
    <section className="section-spacing-md bg-[#00315e] text-white">
      <div className="container-standard">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm mb-5">
            <Server className="w-4 h-4 text-[#0060b4]" />
            <span className="font-semibold text-white">
              Enterprise Archive Architecture
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl mb-4">
            Trove.M365 Architecture & Capabilities
          </h2>

          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            Built as an intelligent secondary archive for Microsoft 365,
            combining live access, resilient data processing, AI intelligence
            and enterprise governance.
          </p>
        </motion.div>

        {/* Platform Capabilities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all"
            >
              <div
                className={`w-12 h-12 ${capability.bg} rounded-lg flex items-center justify-center mb-4`}
              >
                <capability.icon
                  className={`w-6 h-6 ${capability.color}`}
                />
              </div>

              <h3 className="text-lg font-semibold mb-2">
                {capability.label}
              </h3>

              <p className="text-sm text-white/65 leading-relaxed">
                {capability.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Archive Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <Database className="w-5 h-5 text-[#0060b4]" />
            <h3 className="text-xl font-semibold">
              Intelligent Secondary Archive
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Microsoft 365 */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#E8F3FC] flex items-center justify-center">
                <Globe className="w-7 h-7 text-[#0060b4]" />
              </div>

              <h4 className="font-semibold mb-2">
                Microsoft 365
              </h4>

              <p className="text-sm text-white/60 leading-relaxed">
                Exchange Online, Teams and OneDrive data remain part of the
                archive lifecycle.
              </p>
            </div>

            {/* Automated Offloading */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#ECFDF5] flex items-center justify-center">
                <Zap className="w-7 h-7 text-[#059669]" />
              </div>

              <h4 className="font-semibold mb-2">
                Automated Offloading
              </h4>

              <p className="text-sm text-white/60 leading-relaxed">
                Retention policies move aged data from Microsoft In-Place
                Archive into Trove.M365.
              </p>
            </div>

            {/* Live Archive */}
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#F5F0FF] flex items-center justify-center">
                <HardDrive className="w-7 h-7 text-[#8B5CF6]" />
              </div>

              <h4 className="font-semibold mb-2">
                Live Trove Archive
              </h4>

              <p className="text-sm text-white/60 leading-relaxed">
                Archived data remains accessible through live IMAP access
                with the original folder hierarchy preserved.
              </p>
            </div>
          </div>

          {/* Flow */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-sm">
              <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10">
                Microsoft 365 Data
              </div>

              <div className="text-white/40 hidden md:block">→</div>
              <div className="text-white/40 md:hidden">↓</div>

              <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10">
                Retention & Offloading
              </div>

              <div className="text-white/40 hidden md:block">→</div>
              <div className="text-white/40 md:hidden">↓</div>

              <div className="px-4 py-2 rounded-lg bg-[#0060b4]/20 border border-[#0060b4]/40">
                Trove.M365 Archive
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enterprise Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid md:grid-cols-2 gap-6"
        >
          {/* Resilience */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#E8F3FC] flex items-center justify-center flex-shrink-0">
                <Server className="w-5 h-5 text-[#0060b4]" />
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Enterprise Resilience
                </h3>

                <p className="text-sm text-white/60 leading-relaxed">
                  The Job Resilience Engine supports checkpointing, resume
                  capability and protection against duplicate processing
                  during archive jobs.
                </p>
              </div>
            </div>
          </div>

          {/* Compliance */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-[#FEF3C7] flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#F59E0B]" />
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Governance & Compliance
                </h3>

                <p className="text-sm text-white/60 leading-relaxed">
                  Legal hold, DSAR processing, breach notification and audit
                  trails support governance across archived communication.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI & Compliance Standards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 px-6 py-4 rounded-xl max-w-4xl"
          >
            <Brain className="w-5 h-5 text-[#8B5CF6]" />

            <span className="text-sm text-white/70">
              AI-powered intelligence across archived communication
            </span>

            <span className="text-white/30">•</span>

            <span className="text-sm text-white/70">
              GDPR
            </span>

            <span className="text-white/30">•</span>

            <span className="text-sm text-white/70">
              ISO
            </span>

            <span className="text-white/30">•</span>

            <span className="text-sm text-white/70">
              SOC 2
            </span>

            <span className="text-white/30">•</span>

            <span className="text-sm text-white/70">
              HIPAA
            </span>
          </div>
        </motion.div>

        {/* Integration Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/60"
        >
          <p className="max-w-3xl mx-auto">
            Trove.M365 extends Microsoft 365 with a live secondary archive
            for Exchange Online, Teams and OneDrive, while adding intelligent
            search, AI-powered analysis, governance and controlled data
            lifecycle management.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { Server, Database, Zap, Globe, Code, Shield } from "lucide-react";

// export function TechnicalSpecsFooter() {
//   const specs = [
//     { icon: Code, label: "Next.js 16", color: "text-[#000000]", bg: "bg-[#F5F5F5]" },
//     { icon: Database, label: "Supabase", color: "text-[#059669]", bg: "bg-[#ECFDF5]" },
//     { icon: Zap, label: "Vercel AI SDK 6.0", color: "text-[#8B5CF6]", bg: "bg-[#F5F0FF]" },
//     { icon: Globe, label: "Tailwind CSS v4", color: "text-[#0EA5E9]", bg: "bg-[#F0F9FF]" },
//   ];

//   return (
//     <section className="section-spacing-md bg-[#0F172A] text-white">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-3xl sm:text-4xl mb-4">Technical Stack & Architecture</h2>
//           <p className="text-lg text-white/70 max-w-3xl mx-auto">
//             Built on modern, enterprise-grade technologies for maximum performance and scalability
//           </p>
//         </motion.div>

//         {/* Tech Stack Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           {specs.map((spec, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all"
//             >
//               <div className={`w-12 h-12 ${spec.bg} rounded-lg flex items-center justify-center mb-4`}>
//                 <spec.icon className={`w-6 h-6 ${spec.color}`} />
//               </div>
//               <h3 className="text-lg font-semibold">{spec.label}</h3>
//             </motion.div>
//           ))}
//         </div>

//         {/* Architecture Stats */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
//         >
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Database className="w-5 h-5 text-[#059669]" />
//                 <div className="text-3xl text-[#059669] font-bold">67</div>
//               </div>
//               <div className="text-sm text-white/70">Database Tables</div>
//               <div className="text-xs text-white/50 mt-1">Normalized schema</div>
//             </div>

//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Zap className="w-5 h-5 text-[#8B5CF6]" />
//                 <div className="text-3xl text-[#8B5CF6] font-bold">42</div>
//               </div>
//               <div className="text-sm text-white/70">API Endpoints</div>
//               <div className="text-xs text-white/50 mt-1">RESTful + GraphQL</div>
//             </div>

//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Server className="w-5 h-5 text-[#0060b4]" />
//                 <div className="text-3xl text-[#0060b4] font-bold">99.99%</div>
//               </div>
//               <div className="text-sm text-white/70">Uptime SLA</div>
//               <div className="text-xs text-white/50 mt-1">Multi-region redundancy</div>
//             </div>

//             <div>
//               <div className="flex items-center justify-center gap-2 mb-2">
//                 <Shield className="w-5 h-5 text-[#F59E0B]" />
//                 <div className="text-3xl text-[#F59E0B] font-bold">256-bit</div>
//               </div>
//               <div className="text-sm text-white/70">AES Encryption</div>
//               <div className="text-xs text-white/50 mt-1">At rest & in transit</div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Enterprise Scalability */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-8 text-center"
//         >
//           <div className="inline-flex items-center gap-3 bg-[#8B5CF6] px-6 py-3 rounded-lg">
//             <Server className="w-5 h-5" />
//             <div className="text-left">
//               <div className="text-sm font-semibold">Enterprise Scalability</div>
//               <div className="text-xs opacity-80">Supports 100K+ users • Petabyte-scale storage • Global CDN</div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Integration Note */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/60"
//         >
//           <p className="max-w-3xl mx-auto">
//             Trove.M365 integrates seamlessly with Microsoft Graph API, Azure AD, Exchange Online, Teams, OneDrive, and SharePoint. 
//             Supports OAuth 2.0, SAML 2.0, and enterprise SSO providers including Okta, Azure AD B2C, and Google Workspace.
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }