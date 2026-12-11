import { motion } from "motion/react";
import {
  TrendingUp,
  Archive,
  Search,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

export function ProblemSection() {
  const problems = [
    {
      icon: TrendingUp,
      title: "Microsoft 365 Storage Keeps Escalating",
      color: "bg-[#f0f7ff]",
      iconBg: "bg-white",
      iconColor: "text-[#4d90cf]",
      description:
        "Microsoft 365 data continues to accumulate as mailboxes and archives fill over time. Once primary mailboxes reach their limits, data moves into In-Place Archive, which can eventually fill as well—leading organizations toward additional storage and recurring costs.",
      impacts: [
        "Primary mailboxes reach storage limits as data accumulates",
        "Data is moved from primary mailboxes into In-Place Archive",
        "In-Place Archive can eventually reach capacity too",
        "Additional storage creates an ongoing cost as historical data continues to grow",
      ],
    },
    {
      icon: Archive,
      title: "Traditional Archives Become Cold Storage",
      color: "bg-[#e6f2ff]",
      iconBg: "bg-white",
      iconColor: "text-[#0061bb]",
      description:
        "Traditional archives often treat historical email as data that is stored and retrieved only when needed. That can make older communication harder to access and use in everyday work, while creating dependence on restore processes or PST-based workflows.",
      impacts: [
        "Archived information may require restore processes before it can be used",
        "Traditional workflows can make historical data less accessible",
        "PST creation and distribution can create additional IT overhead",
        "Historical communication becomes a stored record instead of an active information asset",
      ],
    },
    {
      icon: Search,
      title: "Keyword Search Misses Context",
      color: "bg-[#f8f5ff]",
      iconBg: "bg-white",
      iconColor: "text-[#7c3aed]",
      description:
        "Conventional discovery often depends on literal keyword matching. Important information can be difficult to identify when the same idea is expressed using different words, entities, context, or conversation patterns.",
      impacts: [
        "Keyword searches can return large numbers of irrelevant messages",
        "Meaning and context can be missed when searching only for exact terms",
        "Legal and compliance teams may need to manually review large result sets",
        "Relationships, sentiment, summaries, and other contextual signals remain difficult to use",
      ],
    },
    {
      icon: ShieldCheck,
      title: "Compliance & Governance Are Complex",
      color: "bg-[#fef8f3]",
      iconBg: "bg-white",
      iconColor: "text-[#cf8c4d]",
      description:
        "Email, Teams conversations, and historical business data can contain sensitive information that organizations need to discover, protect, retain, and review. Without intelligent governance capabilities, legal holds, eDiscovery, sensitive-data detection, and audit processes can become difficult to manage.",
      impacts: [
        "Legal holds need more than simple keyword matching",
        "eDiscovery requires meaningful discovery across large communication datasets",
        "Sensitive information such as PII and PHI needs to be identified",
        "Audit trails, DSAR processing, breach notification, and governance controls need to work together",
      ],
    },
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
          <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#000000]">
            The Problems We Solve
          </h2>

          <p className="text-lg sm:text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Microsoft 365 data does not stop growing when it leaves the primary
            mailbox. Organizations also need a better way to keep historical
            communication accessible, searchable, and governed.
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
                  <div
                    className={`w-14 h-14 ${problem.iconBg} rounded-xl flex items-center justify-center border-2 ${
                      problem.iconColor === "text-[#0061bb]"
                        ? "border-[#0061bb]"
                        : problem.iconColor === "text-[#cf8c4d]"
                          ? "border-[#cf8c4d]"
                          : problem.iconColor === "text-[#7c3aed]"
                            ? "border-[#7c3aed]"
                            : "border-[#4d90cf]"
                    }`}
                  >
                    <problem.icon
                      className={`w-7 h-7 ${problem.iconColor}`}
                    />
                  </div>

                  <h3 className={`text-2xl ${problem.iconColor}`}>
                    {problem.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[#000000] opacity-80 leading-relaxed mb-6">
                  {problem.description}
                </p>

                <div className="space-y-3">
                  <div className="text-sm text-[#000000] font-semibold mb-2">
                    Key Impacts:
                  </div>

                  {problem.impacts.map((impact, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          problem.iconColor === "text-[#0061bb]"
                            ? "bg-[#0061bb]"
                            : problem.iconColor === "text-[#cf8c4d]"
                              ? "bg-[#cf8c4d]"
                              : problem.iconColor === "text-[#7c3aed]"
                                ? "bg-[#7c3aed]"
                                : "bg-[#4d90cf]"
                        } mt-2 flex-shrink-0`}
                      ></div>

                      <p className="text-sm text-[#000000] opacity-70">
                        {impact}
                      </p>
                    </div>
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
          className="mt-12 text-center bg-[#0061bb] text-white rounded-2xl p-8"
        >
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>

          <h3 className="text-2xl mb-3">
            Your Historical Data Should Work for You
          </h3>

          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Trove.M365 turns archived Microsoft 365 data into an accessible,
            searchable, and intelligently governed information asset.
          </p>

          {/* <div className="inline-flex items-center gap-2 bg-white text-[#0061bb] px-6 py-3 rounded-lg hover:bg-[#99c0e4] transition-colors cursor-pointer font-semibold">
            <span>See How Trove.M365 Solves This</span>

            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { TrendingUp, Scale, DollarSign, AlertTriangle, Brain, FileWarning } from "lucide-react";

// export function ProblemSection() {
//   const problems = [
//     {
//       icon: Brain,
//       title: "AI Inefficiency & Search Limitations",
//       color: "bg-[#e6f2ff]",
//       iconBg: "bg-white",
//       iconColor: "text-[#0061bb]",
//       description: "Traditional email search relies on basic keyword matching, missing context, intent, and relationships. Finding specific information buried in years of email threads requires manual review. Critical business intelligence locked in unstructured email data remains inaccessible.",
//       impacts: [
//         "Users waste 2-3 hours weekly searching for specific emails or information",
//         "Legal teams manually review thousands of emails for eDiscovery requests",
//         "No semantic understanding of email content or conversation context",
//         "Missing AI-powered insights like PII detection, sentiment analysis, and summarization"
//       ]
//     },
//     {
//       icon: FileWarning,
//       title: "Compliance Gaps (GDPR/HIPAA)",
//       color: "bg-[#fef8f3]",
//       iconBg: "bg-white",
//       iconColor: "text-[#cf8c4d]",
//       description: "Modern regulations like GDPR, HIPAA, and SOC 2 require automated compliance controls, not manual processes. Data subject access requests (DSARs), PII detection, and legal holds are complex, error-prone, and time-consuming without intelligent automation.",
//       impacts: [
//         "GDPR DSAR requests take weeks to fulfill manually—regulation requires 30 days",
//         "HIPAA audits expose gaps in email retention and access logging",
//         "No automated PII detection creates privacy breach risks",
//         "Manual legal hold processes miss critical emails during litigation"
//       ]
//     },
//     {
//       icon: TrendingUp,
//       title: "Explosive Storage Growth",
//       color: "bg-[#f0f7ff]",
//       iconBg: "bg-white",
//       iconColor: "text-[#4d90cf]",
//       description: "Email volumes grow 30-50% annually, but Microsoft 365 storage costs scale linearly. Teams chat history, file attachments, and collaboration data compound the problem. A typical enterprise user generates 5-10 GB of email per year. With 1,000 users, that's 5-10 TB annually—translating to hundreds of thousands in additional licensing costs.",
//       impacts: [
//         "Mailbox size limits force constant user intervention",
//         "Additional storage licenses compound costs exponentially",
//         "Teams chat and file versioning add unexpected storage burdens",
//         "IT teams spend hours managing storage quotas and user complaints"
//       ]
//     },
//     {
//       icon: DollarSign,
//       title: "Rising Microsoft 365 Costs",
//       color: "bg-[#f5fbff]",
//       iconBg: "bg-white",
//       iconColor: "text-[#66a0d6]",
//       description: "Microsoft 365's pricing model incentivizes storage consumption. Organizations pay premium rates for mailbox storage that houses years of rarely-accessed emails. Native archiving options are expensive add-ons that don't fundamentally solve the cost problem. AI capabilities require additional licensing.",
//       impacts: [
//         "E3/E5 licenses cost ₹1,500-₹3,000/user/month with storage",
//         "Exchange Online Plan 2 Archive adds ₹420/user/year minimum",
//         "AI features like Copilot require ₹2,500/user/month additional cost",
//         "CFOs question why old emails cost as much as active data"
//       ]
//     }
//   ];

//   return (
//     <section className="section-spacing-md bg-[#F5F5F5]">
//       <div className="container-standard">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-12 sm:mb-16"
//         >
//           <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#000000]">The Problems We Solve</h2>
//           <p className="text-lg sm:text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
//             Organizations face mounting challenges with Microsoft 365 email management. These aren't minor inconveniences—they're strategic business problems with significant financial and operational impact.
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
//           {problems.map((problem, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-[#CCCCCC] hover:shadow-xl transition-all"
//             >
//               {/* Header */}
//               <div className={`${problem.color} p-6`}>
//                 <div className="flex items-center gap-4">
//                   <div className={`w-14 h-14 ${problem.iconBg} rounded-xl flex items-center justify-center border-2 ${problem.iconColor === 'text-[#0061bb]' ? 'border-[#0061bb]' : problem.iconColor === 'text-[#cf8c4d]' ? 'border-[#cf8c4d]' : problem.iconColor === 'text-[#66a0d6]' ? 'border-[#66a0d6]' : 'border-[#4d90cf]'}`}>
//                     <problem.icon className={`w-7 h-7 ${problem.iconColor}`} />
//                   </div>
//                   <h3 className={`text-2xl ${problem.iconColor}`}>{problem.title}</h3>
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="p-6">
//                 <p className="text-[#000000] opacity-80 leading-relaxed mb-6">
//                   {problem.description}
//                 </p>

//                 <div className="space-y-3">
//                   <div className="text-sm text-[#000000] font-semibold mb-2">Key Impacts:</div>
//                   {problem.impacts.map((impact, i) => (
//                     <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
//                       <div className={`w-1.5 h-1.5 rounded-full ${problem.iconColor === 'text-[#0061bb]' ? 'bg-[#0061bb]' : problem.iconColor === 'text-[#cf8c4d]' ? 'bg-[#cf8c4d]' : problem.iconColor === 'text-[#66a0d6]' ? 'bg-[#66a0d6]' : 'bg-[#4d90cf]'} mt-2 flex-shrink-0`}></div>
//                       <p className="text-sm text-[#000000] opacity-70">{impact}</p>
//                     </li>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-12 text-center bg-[#0061bb] text-white rounded-2xl p-8"
//         >
//           <h3 className="text-2xl mb-3">Sound Familiar?</h3>
//           <p className="text-lg opacity-90 mb-6">
//             These problems compound over time. The good news? Trove.M365 solves all of them with AI intelligence.
//           </p>
//           <div className="inline-flex items-center gap-2 bg-white text-[#0061bb] px-6 py-3 rounded-lg hover:bg-[#99c0e4] transition-colors cursor-pointer font-semibold">
//             <span>See How We Solve This</span>
//             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//             </svg>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }