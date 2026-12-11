import { motion } from "motion/react";
import { TrendingUp, Scale, DollarSign, AlertTriangle, Brain, FileWarning } from "lucide-react";

export function ProblemSection() {
  const problems = [
    {
      icon: Brain,
      title: "AI Inefficiency & Search Limitations",
      color: "bg-[#F5F0FF]",
      iconBg: "bg-[#F5F0FF]",
      iconColor: "text-[#8B5CF6]",
      description: "Traditional email search relies on basic keyword matching, missing context, intent, and relationships. Finding specific information buried in years of email threads requires manual review. Critical business intelligence locked in unstructured email data remains inaccessible.",
      impacts: [
        "Users waste 2-3 hours weekly searching for specific emails or information",
        "Legal teams manually review thousands of emails for eDiscovery requests",
        "No semantic understanding of email content or conversation context",
        "Missing AI-powered insights like PII detection, sentiment analysis, and summarization"
      ]
    },
    {
      icon: FileWarning,
      title: "Compliance Gaps (GDPR/HIPAA)",
      color: "bg-[#FEF2F2]",
      iconBg: "bg-[#FEF2F2]",
      iconColor: "text-[#CE2232]",
      description: "Modern regulations like GDPR, HIPAA, and SOC 2 require automated compliance controls, not manual processes. Data subject access requests (DSARs), PII detection, and legal holds are complex, error-prone, and time-consuming without intelligent automation.",
      impacts: [
        "GDPR DSAR requests take weeks to fulfill manually—regulation requires 30 days",
        "HIPAA audits expose gaps in email retention and access logging",
        "No automated PII detection creates privacy breach risks",
        "Manual legal hold processes miss critical emails during litigation"
      ]
    },
    {
      icon: TrendingUp,
      title: "Explosive Storage Growth",
      color: "bg-[#E6F2FA]",
      iconBg: "bg-[#F0F7FB]",
      iconColor: "text-[#0060b4]",
      description: "Email volumes grow 30-50% annually, but Microsoft 365 storage costs scale linearly. Teams chat history, file attachments, and collaboration data compound the problem. A typical enterprise user generates 5-10 GB of email per year. With 1,000 users, that's 5-10 TB annually—translating to hundreds of thousands in additional licensing costs.",
      impacts: [
        "Mailbox size limits force constant user intervention",
        "Additional storage licenses compound costs exponentially",
        "Teams chat and file versioning add unexpected storage burdens",
        "IT teams spend hours managing storage quotas and user complaints"
      ]
    },
    {
      icon: DollarSign,
      title: "Rising Microsoft 365 Costs",
      color: "bg-[#E6F2FA]",
      iconBg: "bg-[#F0F7FB]",
      iconColor: "text-[#0060b4]",
      description: "Microsoft 365's pricing model incentivizes storage consumption. Organizations pay premium rates for mailbox storage that houses years of rarely-accessed emails. Native archiving options are expensive add-ons that don't fundamentally solve the cost problem. AI capabilities require additional licensing.",
      impacts: [
        "E3/E5 licenses cost ₹1,500-₹3,000/user/month with storage",
        "Exchange Online Plan 2 Archive adds ₹420/user/year minimum",
        "AI features like Copilot require ₹2,500/user/month additional cost",
        "CFOs question why old emails cost as much as active data"
      ]
    }
  ];

  return (
    <section className="section-spacing-md bg-[#F5F5F5]">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#000000]">The Problems We Solve</h2>
          <p className="text-lg sm:text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Organizations face mounting challenges with Microsoft 365 email management. These aren't minor inconveniences—they're strategic business problems with significant financial and operational impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-[#CCCCCC] hover:shadow-xl transition-all"
            >
              {/* Header */}
              <div className={`${problem.color} p-6`}>
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${problem.iconBg} rounded-xl flex items-center justify-center border-2 ${problem.iconColor === 'text-[#8B5CF6]' ? 'border-[#8B5CF6]' : problem.iconColor === 'text-[#CE2232]' ? 'border-[#CE2232]' : 'border-[#0060b4]'}`}>
                    <problem.icon className={`w-7 h-7 ${problem.iconColor}`} />
                  </div>
                  <h3 className={`text-2xl ${problem.iconColor}`}>{problem.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[#000000] opacity-80 leading-relaxed mb-6">
                  {problem.description}
                </p>

                <div className="space-y-3">
                  <div className="text-sm text-[#000000] font-semibold mb-2">Key Impacts:</div>
                  {problem.impacts.map((impact, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <div className={`w-1.5 h-1.5 rounded-full ${problem.iconColor === 'text-[#8B5CF6]' ? 'bg-[#8B5CF6]' : problem.iconColor === 'text-[#CE2232]' ? 'bg-[#CE2232]' : 'bg-[#0060b4]'} mt-2 flex-shrink-0`}></div>
                      <p className="text-sm text-[#000000] opacity-70">{impact}</p>
                    </li>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-[#8B5CF6] text-white rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-3">Sound Familiar?</h3>
          <p className="text-lg opacity-90 mb-6">
            These problems compound over time. The good news? Trove.M365 Archive solves all of them with AI intelligence.
          </p>
          <div className="inline-flex items-center gap-2 bg-white text-[#8B5CF6] px-6 py-3 rounded-lg hover:bg-[#F5F5F5] transition-colors cursor-pointer font-semibold">
            <span>See How We Solve This</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}