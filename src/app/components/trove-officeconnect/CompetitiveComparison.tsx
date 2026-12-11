import { motion } from "motion/react";
import { Check, X } from "lucide-react";

export function CompetitiveComparison() {
  const manualVsTrove = [
    { feature: "Setup Time", manual: "Weeks of planning", trove: "< 2 hours", winner: "trove" },
    { feature: "Automation", manual: "Manual PST export/import", trove: "Fully automated", winner: "trove" },
    { feature: "User Impact", manual: "Mailbox disruption", trove: "Zero user awareness", winner: "trove" },
    { feature: "Search Speed", manual: "Cannot search archived PSTs", trove: "Instant full-text search", winner: "trove" },
    { feature: "Compliance", manual: "Audit failures common", trove: "100% audit-ready", winner: "trove" },
    { feature: "IT Overhead", manual: "Ongoing manual work", trove: "Set-and-forget", winner: "trove" }
  ];

  const m365VsTrove = [
    { feature: "Cost (1,000 users)", m365: "₹42 lakh/year", trove: "₹18 lakh/year", winner: "trove" },
    { feature: "Storage Limits", m365: "100GB archive quota", trove: "Unlimited", winner: "trove" },
    { feature: "Search Performance", m365: "Slow for large archives", trove: "Sub-2 second", winner: "trove" },
    { feature: "Policy Flexibility", m365: "Basic retention only", trove: "Advanced multi-tier", winner: "trove" },
    { feature: "eDiscovery Export", m365: "Additional licensing", trove: "Included", winner: "trove" },
    { feature: "IMAP Access", m365: "Archive not IMAP-accessible", trove: "Full IMAP support", winner: "trove" }
  ];

  const thirdPartyVsTrove = [
    { feature: "Microsoft 365 Integration", thirdParty: "Via connectors (fragile)", trove: "Native API integration", winner: "trove" },
    { feature: "Pricing Model", thirdParty: "Per-GB + per-user fees", trove: "Simple per-user only", winner: "trove" },
    { feature: "Implementation", thirdParty: "6-12 weeks typical", trove: "4 weeks end-to-end", winner: "trove" },
    { feature: "Data Residency", thirdParty: "Limited regions", trove: "India + global options", winner: "trove" },
    { feature: "Support Quality", thirdParty: "Tiered support tiers", trove: "Dedicated CSM included", winner: "trove" },
    { feature: "Hidden Costs", thirdParty: "Storage, API, export fees", trove: "All-inclusive pricing", winner: "trove" }
  ];

  const renderComparisonTable = (data: any[], col1: string, col2: string, title: string) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white border-2 border-[#CCCCCC] rounded-xl overflow-hidden mb-8"
    >
      <div className="bg-[#0060b4] text-white px-6 py-4">
        <h3 className="text-2xl">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#F5F5F5] border-b border-[#CCCCCC]">
              <th className="px-6 py-4 text-left text-[#000000] font-semibold">Feature</th>
              <th className="px-6 py-4 text-center text-[#000000] font-semibold">{col1}</th>
              <th className="px-6 py-4 text-center text-[#0060b4] font-semibold">{col2}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b border-[#F5F5F5] hover:bg-[#F0F7FB] transition-colors">
                <td className="px-6 py-4 text-[#000000] opacity-90">{row.feature}</td>
                <td className="px-6 py-4 text-center text-[#000000] opacity-70">
                  {row[Object.keys(row)[1]]}
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    {row.winner === "trove" && (
                      <Check className="w-5 h-5 text-[#219E4A]" />
                    )}
                    <span className="text-[#000000] opacity-90">{row[Object.keys(row)[2]]}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  return (
    <section className="section-spacing-lg bg-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-[#000000]">Competitive Comparison</h2>
          <p className="text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            See why organizations choose Trove.OfficeConnect over alternatives
          </p>
        </motion.div>

        {renderComparisonTable(manualVsTrove, "Manual Archiving", "Trove.OfficeConnect", "Manual Archiving vs. Trove.OfficeConnect")}
        {renderComparisonTable(m365VsTrove, "Native M365 Archive", "Trove.OfficeConnect", "Microsoft 365 Native Archiving vs. Trove.OfficeConnect")}
        {renderComparisonTable(thirdPartyVsTrove, "Traditional Archives", "Trove.OfficeConnect", "Third-Party Archives vs. Trove.OfficeConnect")}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#0060b4] text-white rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl mb-3">The Verdict is Clear</h3>
          <p className="text-lg opacity-90 mb-6">
            Trove.OfficeConnect delivers better cost savings, faster implementation, and superior user experience than any alternative.
          </p>
          <div className="inline-flex items-center gap-2 bg-white text-[#0060b4] px-6 py-3 rounded-lg hover:bg-[#F5F5F5] transition-colors cursor-pointer font-semibold">
            <span>Start Your Free Trial Today</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}