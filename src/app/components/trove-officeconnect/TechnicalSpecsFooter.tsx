import { motion } from "motion/react";
import { Server, Database, Zap, Globe, Code, Shield } from "lucide-react";

export function TechnicalSpecsFooter() {
  const specs = [
    { icon: Code, label: "Next.js 16", color: "text-[#000000]", bg: "bg-[#F5F5F5]" },
    { icon: Database, label: "Supabase", color: "text-[#059669]", bg: "bg-[#ECFDF5]" },
    { icon: Zap, label: "Vercel AI SDK 6.0", color: "text-[#8B5CF6]", bg: "bg-[#F5F0FF]" },
    { icon: Globe, label: "Tailwind CSS v4", color: "text-[#0EA5E9]", bg: "bg-[#F0F9FF]" },
  ];

  return (
    <section className="section-spacing-md bg-[#0F172A] text-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl mb-4">Technical Stack & Architecture</h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            Built on modern, enterprise-grade technologies for maximum performance and scalability
          </p>
        </motion.div>

        {/* Tech Stack Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {specs.map((spec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all"
            >
              <div className={`w-12 h-12 ${spec.bg} rounded-lg flex items-center justify-center mb-4`}>
                <spec.icon className={`w-6 h-6 ${spec.color}`} />
              </div>
              <h3 className="text-lg font-semibold">{spec.label}</h3>
            </motion.div>
          ))}
        </div>

        {/* Architecture Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Database className="w-5 h-5 text-[#059669]" />
                <div className="text-3xl text-[#059669] font-bold">67</div>
              </div>
              <div className="text-sm text-white/70">Database Tables</div>
              <div className="text-xs text-white/50 mt-1">Normalized schema</div>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-[#8B5CF6]" />
                <div className="text-3xl text-[#8B5CF6] font-bold">42</div>
              </div>
              <div className="text-sm text-white/70">API Endpoints</div>
              <div className="text-xs text-white/50 mt-1">RESTful + GraphQL</div>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Server className="w-5 h-5 text-[#0060b4]" />
                <div className="text-3xl text-[#0060b4] font-bold">99.99%</div>
              </div>
              <div className="text-sm text-white/70">Uptime SLA</div>
              <div className="text-xs text-white/50 mt-1">Multi-region redundancy</div>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-[#F59E0B]" />
                <div className="text-3xl text-[#F59E0B] font-bold">256-bit</div>
              </div>
              <div className="text-sm text-white/70">AES Encryption</div>
              <div className="text-xs text-white/50 mt-1">At rest & in transit</div>
            </div>
          </div>
        </motion.div>

        {/* Enterprise Scalability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-[#8B5CF6] px-6 py-3 rounded-lg">
            <Server className="w-5 h-5" />
            <div className="text-left">
              <div className="text-sm font-semibold">Enterprise Scalability</div>
              <div className="text-xs opacity-80">Supports 100K+ users • Petabyte-scale storage • Global CDN</div>
            </div>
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
            Trove.M365 Archive integrates seamlessly with Microsoft Graph API, Azure AD, Exchange Online, Teams, OneDrive, and SharePoint. 
            Supports OAuth 2.0, SAML 2.0, and enterprise SSO providers including Okta, Azure AD B2C, and Google Workspace.
          </p>
        </motion.div>
      </div>
    </section>
  );
}