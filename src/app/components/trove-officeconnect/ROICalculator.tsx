import { motion } from "motion/react";
import { TrendingDown, TrendingUp, DollarSign, CheckCircle, Sparkles } from "lucide-react";

export function ROICalculator() {
  const comparison = [
    {
      category: "Microsoft 365 Storage Costs",
      without: "₹60,00,000/year",
      with: "₹24,00,000/year",
      savings: "₹36,00,000"
    },
    {
      category: "Archive Licensing (E3/E5 Add-on)",
      without: "₹21,00,000/year",
      with: "₹0",
      savings: "₹21,00,000"
    },
    {
      category: "IT Labor (Mailbox Management)",
      without: "₹15,00,000/year",
      with: "₹3,00,000/year",
      savings: "₹12,00,000"
    },
    {
      category: "eDiscovery / Compliance Costs",
      without: "₹8,00,000/year",
      with: "₹1,00,000/year",
      savings: "₹7,00,000"
    },
    {
      category: "AI Token Savings (vs Copilot)",
      without: "₹25,00,000/year",
      with: "₹5,00,000/year",
      savings: "₹20,00,000"
    },
    {
      category: "Compliance Health Score Automation",
      without: "₹12,00,000/year",
      with: "₹2,00,000/year",
      savings: "₹10,00,000"
    },
    {
      category: "Trove.M365 Archive License",
      without: "₹0",
      with: "₹22,00,000/year",
      savings: "-₹22,00,000"
    }
  ];

  return (
    <section className="section-spacing-md bg-[#EAF4FB]">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white text-[#0061bb] px-4 py-2 rounded-full text-sm mb-4 border-2 border-[#0061bb] shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold">AI-Enhanced ROI Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#0061bb]">ROI Calculator</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Typical savings for a 1,000-user organization with 50GB average mailbox size and AI capabilities
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden mb-6 md:mb-8"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-200">
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-gray-900 text-sm sm:text-base">Cost Category</th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-gray-900">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#cf8c4d]" />
                      <span className="text-xs sm:text-sm md:text-base">Without Trove</span>
                    </div>
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-gray-900">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#66a0d6]" />
                      <span className="text-xs sm:text-sm md:text-base">With Trove</span>
                    </div>
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-gray-900 text-xs sm:text-sm md:text-base">Annual Savings</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-[#EAF4FB] transition-colors">
                    <td className="px-6 py-4 text-gray-800">{row.category}</td>
                    <td className="px-6 py-4 text-right text-[#cf8c4d]">{row.without}</td>
                    <td className="px-6 py-4 text-right text-[#66a0d6]">{row.with}</td>
                    <td className={`px-6 py-4 text-right ${row.savings.startsWith('-') ? 'text-[#cf8c4d]' : 'text-[#66a0d6]'}`}>
                      {row.savings}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#0061bb] text-white">
                  <td className="px-6 py-4 text-lg">Total Annual Cost</td>
                  <td className="px-6 py-4 text-right text-lg">₹1,04,00,000</td>
                  <td className="px-6 py-4 text-right text-lg">₹46,00,000</td>
                  <td className="px-6 py-4 text-right text-2xl">₹58,00,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ROI Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#0061bb] text-white rounded-xl p-6 text-center"
          >
            <DollarSign className="w-12 h-12 mx-auto mb-3 opacity-80" />
            <div className="text-sm mb-2 opacity-90">Annual Savings</div>
            <div className="text-4xl mb-1">₹58 Lakhs</div>
            <div className="text-sm opacity-80">56% cost reduction</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#4d90cf] text-white rounded-xl p-6 text-center"
          >
            <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-80" />
            <div className="text-sm mb-2 opacity-90">3-Year ROI</div>
            <div className="text-4xl mb-1">867%</div>
            <div className="text-sm opacity-80">Based on ₹1.74 Cr total savings</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#66a0d6] text-white rounded-xl p-6 text-center"
          >
            <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-80" />
            <div className="text-sm mb-2 opacity-90">Payback Period</div>
            <div className="text-4xl mb-1">3.7 Months</div>
            <div className="text-sm opacity-80">Average across customers</div>
          </motion.div>
        </div>

        {/* Calculator Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 bg-white border-2 border-[#0061bb]/30 rounded-xl p-6"
        >
          <h4 className="text-lg mb-3 text-gray-900">Calculation Assumptions</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
            <ul className="space-y-2">
              <li>• 1,000 Microsoft 365 users (E3 tier)</li>
              <li>• Average 50GB mailbox size per user</li>
              <li>• 30% annual email growth rate</li>
              <li>• ₹6,000/user/year storage cost (blended)</li>
            </ul>
            <ul className="space-y-2">
              <li>• 70% of email volume eligible for archiving</li>
              <li>• ₹1,800/user/year Trove.OfficeConnect cost</li>
              <li>• IT team salary ₹15 lakh/year (1 FTE equivalent)</li>
              <li>• eDiscovery: 4 requests/year averaging ₹2 lakh each</li>
            </ul>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <strong>Note:</strong> Your actual savings may vary based on licensing tier, mailbox sizes, and archiving policies. Contact us for a customized ROI analysis.
          </div>
        </motion.div>
      </div>
    </section>
  );
}