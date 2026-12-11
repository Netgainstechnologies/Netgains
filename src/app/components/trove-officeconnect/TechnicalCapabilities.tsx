import { motion } from "motion/react";
import { Plug, TrendingUp, Server, Gauge } from "lucide-react";

export function TechnicalCapabilities() {
  const integrations = [
    { name: "Microsoft 365 / Exchange Online", status: "Native Integration", icon: "✓" },
    { name: "Azure Active Directory / Entra ID", status: "SSO Support", icon: "✓" },
    { name: "Google Workspace (Migration)", status: "Import Tool", icon: "✓" },
    { name: "IMAP-Compatible Email Clients", status: "Universal", icon: "✓" },
    { name: "ServiceNow / Jira (Ticketing)", status: "API Integration", icon: "✓" },
    { name: "Splunk / ELK (Logging)", status: "Syslog Export", icon: "✓" }
  ];

  const performanceMetrics = [
    { metric: "Mailboxes Supported", value: "Unlimited", detail: "Scales to 100,000+ users" },
    { metric: "Processing Speed", value: "5-10 GB/hour", detail: "Per archiving job" },
    { metric: "Search Performance", value: "<2 seconds", detail: "Across 1B+ messages" },
    { metric: "API Rate Limit Handling", value: "Automatic", detail: "Respects M365 throttling" },
    { metric: "Storage Efficiency", value: "Single-instance", detail: "Deduplication enabled" },
    { metric: "Maximum Archive Size", value: "Petabyte-scale", detail: "No practical limit" }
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
          <h2 className="text-4xl mb-4 text-[#0974B0]">Technical Capabilities</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade architecture built for scale, performance, and reliability
          </p>
        </motion.div>

        {/* Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#EAF4FB] rounded-lg flex items-center justify-center">
              <Plug className="w-6 h-6 text-[#0974B0]" />
            </div>
            <h3 className="text-3xl text-gray-900">Integrations</h3>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-sm text-gray-900">Platform / Service</th>
                    <th className="px-6 py-4 text-left text-sm text-gray-900">Integration Type</th>
                    <th className="px-6 py-4 text-center text-sm text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {integrations.map((integration, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-[#EAF4FB] transition-colors">
                      <td className="px-6 py-4 text-gray-800">{integration.name}</td>
                      <td className="px-6 py-4 text-gray-600">{integration.status}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-[#EAF7F0] text-[#219E4A] rounded-full text-sm">
                          {integration.icon}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Scalability & Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#EAF4FB] rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#0974B0]" />
            </div>
            <h3 className="text-3xl text-gray-900">Scalability & Performance</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {performanceMetrics.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-[#EAF4FB] border-2 border-[#0974B0]/20 rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <div className="text-sm text-gray-600 mb-2">{item.metric}</div>
                <div className="text-2xl text-[#0974B0] mb-2">{item.value}</div>
                <div className="text-xs text-gray-500">{item.detail}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Architecture Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-[#0974B0] text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-6">Enterprise Architecture</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <Server className="w-8 h-8 mb-3" />
              <div className="text-lg mb-2">Microservices Architecture</div>
              <div className="text-sm text-white/80">Containerized, auto-scaling components for reliability</div>
            </div>
            <div>
              <Gauge className="w-8 h-8 mb-3" />
              <div className="text-lg mb-2">99.9% Uptime SLA</div>
              <div className="text-sm text-white/80">Redundant infrastructure with automatic failover</div>
            </div>
            <div>
              <Plug className="w-8 h-8 mb-3" />
              <div className="text-lg mb-2">RESTful API</div>
              <div className="text-sm text-white/80">Full programmatic access for custom integrations</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}