import { motion } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ChevronDown,
  ArrowRight,
  Mail,
  Archive,
  Brain,
  Shield,
  Search,
  Database,
  Globe,
} from "lucide-react";

interface FAQSectionProps {
  onNavigate?: (page: string) => void;
}

export const troveM365Faqs = [
  {
    question: "How does Trove.M365 help control Microsoft 365 storage growth?",
    answer:
      "Trove.M365 works as a secondary archive for Microsoft 365. Retention policies can move aged data from Microsoft In-Place Archive into Trove.M365, helping release Microsoft 365 storage while keeping historical communication accessible.",
  },
  {
    question: "How is Trove.M365 different from traditional email archiving?",
    answer:
      "Traditional archives can turn historical communication into cold storage that requires restoration before it can be used. Trove.M365 is designed as a live secondary archive, providing direct access to archived data through IMAP while preserving the original folder hierarchy.",
  },
  {
    question: "Can users still access their archived emails?",
    answer:
      "Yes. Trove.M365 provides live IMAP access to archived email, allowing historical communication to remain accessible without relying on manual PST management. The original folder structure is also preserved so users can continue working with their historical data in a familiar way.",
  },
  {
    question: "What Microsoft 365 services does Trove.M365 cover?",
    answer:
      "Trove.M365 captures eligible mail and attachments from Exchange Online primary mailboxes and Online Archive folders on the configured schedule. Previously captured Teams conversations are available in Trove's Chat Archive. OneDrive archiving is built in; confirm file capture availability for each deployment.",
  },
  {
    question: "How does AI-powered search work in Trove.M365?",
    answer:
      "Trove.M365 supports semantic and conversational search, allowing users to find relevant information based on meaning and context rather than relying only on exact keyword matches. Conversational search allows users to interact with archived information using natural-language queries.",
  },
  {
    question: "What AI capabilities are available in Trove.M365?",
    answer:
      "Trove.M365 includes AI-powered capabilities such as email and thread summarization, semantic search, conversational search, sentiment analysis, PII and PHI detection, phishing detection, multi-provider AI with intelligent fallback, and support for self-hosted private models.",
  },
  {
    question: "How does Trove.M365 support compliance and eDiscovery?",
    answer:
      "Trove.M365 provides governance capabilities including legal hold, AI-powered eDiscovery, DSAR processing, breach notification and audit trails. Its context-aware discovery capabilities can help identify relevant communication for investigations and legal workflows.",
  },
  {
    question: "What security and risk detection capabilities does Trove.M365 provide?",
    answer:
      "Trove.M365 includes spam filtering, phishing detection and AI-powered phishing detection, along with capabilities such as homoglyph attack detection, executive impersonation detection and PII/PHI identification. These capabilities add security intelligence to the archived communication environment.",
  },
  {
    question: "Where is Trove.M365 hosted?",
    answer:
      "The archive copy is hosted on NetGains FlexCloud in India. NetGains support is reachable 24×7. Confirm application hosting, support terms and any service commitments separately for proposals.",
  },
];

export function FAQSection({ onNavigate }: FAQSectionProps) {

  const highlights = [
    {
      icon: Archive,
      title: "Live Secondary Archive",
      description:
        "Keep historical communication accessible while controlling the Microsoft 365 storage lifecycle.",
    },
    {
      icon: Brain,
      title: "AI-Native Intelligence",
      description:
        "Search, summarize and analyze archived communication using AI-powered capabilities.",
    },
    {
      icon: Shield,
      title: "Governance & Security",
      description:
        "Support legal discovery, compliance workflows and security risk detection.",
    },
    {
      icon: Database,
      title: "Microsoft 365 Coverage",
      description:
        "Archive Exchange Online, Teams and OneDrive data within one archive platform.",
    },
  ];

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#EAF4FB] text-[#0060b4] px-4 py-2 rounded-full text-sm mb-5 border border-[#0060b4]/20"
          >
            <Search className="w-4 h-4" />
            <span className="font-semibold">
              Trove.M365 FAQ
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about Microsoft 365 archiving,
            AI intelligence, security and governance with Trove.M365.
          </p>
        </motion.div>

        {/* Product Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-[#F5F9FC] border border-gray-200 rounded-xl p-5"
            >
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 border border-[#0060b4]/15">
                <item.icon className="w-5 h-5 text-[#0060b4]" />
              </div>

              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <dl hidden aria-hidden="true">
          {troveM365Faqs.map((faq) => (
            <div key={faq.question}>
              <dt>{faq.question}</dt>
              <dd>{faq.answer}</dd>
            </div>
          ))}
        </dl>

        {/* FAQ Accordion */}
        <div className="max-w-5xl mx-auto">
          <Accordion.Root
            type="single"
            collapsible
            className="space-y-4"
          >
            {troveM365Faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Accordion.Item
                  value={`item-${index}`}
                  className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#0060b4] transition-all"
                >
                  <Accordion.Trigger className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                    <h3 className="text-lg text-left text-gray-900 pr-4 group-hover:text-[#0060b4] transition-colors font-semibold">
                      {faq.question}
                    </h3>

                    <ChevronDown className="w-5 h-5 text-gray-500 transition-transform flex-shrink-0 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>

                  <Accordion.Content className="px-6 pb-5">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              </motion.div>
            ))}
          </Accordion.Root>
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-[#EAF4FB] border-2 border-[#0060b4]/20 rounded-2xl p-8 text-center"
        >
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4">
            <Mail className="w-6 h-6 text-[#0060b4]" />
          </div>

          <h3 className="text-2xl mb-3 text-gray-900 font-semibold">
            Still Have Questions?
          </h3>

          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Talk to the NetGains team about your Microsoft 365 environment,
            archive requirements, data residency and compliance needs.
          </p>

          <button
            onClick={() => onNavigate?.("contact?service=trovem365")}
            className="inline-flex items-center gap-2 bg-[#0060b4] hover:bg-[#4d90cf] text-white px-6 py-3 rounded-lg transition-colors cursor-pointer font-semibold"
          >
            <span>Contact Sales</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Closing Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 text-sm text-gray-500">
            <Globe className="w-4 h-4 text-[#0060b4]" />
            <span>
              India-hosted Microsoft 365 secondary archiving
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import * as Accordion from "@radix-ui/react-accordion";
// import { ChevronDown } from "lucide-react";

// interface FAQSectionProps {
//   onNavigate?: (page: string) => void;
// }

// export function FAQSection({ onNavigate }: FAQSectionProps) {
//   const faqs = [
//     {
//       question: "How does Trove.M365 reduce Microsoft 365 costs?",
//       answer: "Trove.M365 moves older emails (typically 12+ months) from expensive Microsoft 365 storage to cost-effective IMAP-compatible archive storage. Microsoft 365 storage costs ₹5,000-₹8,000/user/year for large mailboxes, while Trove archiving costs ₹1,800-₹2,880/user/year. By archiving 60-70% of email volume, organizations achieve 50-70% cost reduction while maintaining full user access."
//     },
//     {
//       question: "Will users notice any difference in how they access emails?",
//       answer: "No. Archived emails appear in Outlook, mobile apps, and webmail exactly like active emails. Users can search, read, reply, forward, and download archived emails without knowing they've been moved. The only difference—invisible to users—is where the email data physically resides."
//     },
//     {
//       question: "How long does implementation take?",
//       answer: "SaaS deployment: 2-4 weeks from kickoff to full production. Week 1: Account setup and integration. Week 2: Policy configuration and pilot testing. Weeks 3-4: Phased rollout to all users. Self-hosted deployment takes 4-6 weeks due to infrastructure provisioning requirements."
//     },
//     {
//       question: "What happens if we cancel Trove.M365?",
//       answer: "You retain full ownership of your archived data. We provide multiple exit options: (1) Restore all archived emails back to Microsoft 365 mailboxes, (2) Export to PST/EML format for offline storage, (3) Transition archive to self-hosted deployment. All exports include metadata and folder structures. No vendor lock-in—your data is always yours."
//     },
//     {
//       question: "How does archiving work with Microsoft 365's native archive mailbox feature?",
//       answer: "Microsoft's native archive is a separate mailbox that users must switch to manually, breaking workflow. It costs ₹420-₹840/user/year extra and has storage limits. Trove.M365 presents a unified inbox—users never switch contexts. It's also 60-75% cheaper and has unlimited storage. Many customers disable M365 archive and use Trove exclusively."
//     },
//     {
//       question: "Can we customize archiving policies per department?",
//       answer: "Yes (Enterprise tier). Set different retention policies for Legal (10 years), Finance (7 years), Sales (3 years), etc. Policies can be based on age, size, sender/recipient, folder location, or custom tags. Whitelist critical folders (e.g., 'Litigation Hold') to never archive. The policy engine supports complex Boolean logic for precise control."
//     },
//     {
//       question: "Is archived email searchable?",
//       answer: "Absolutely. Trove.M365 indexes every archived email for instant full-text search. Search speed averages under 2 seconds even across billions of messages. Users search through Outlook's standard search bar—they don't need to learn a new interface. Advanced search supports filters like date range, sender, attachment type, and keywords."
//     },
//     {
//       question: "How do you ensure compliance with regulations like GDPR and HIPAA?",
//       answer: "Trove.M365 is built for regulatory compliance: (1) Automated retention policies prevent over-retention (GDPR Article 5), (2) Legal hold prevents deletion during litigation, (3) Immutable audit logs track all access, (4) Data residency options keep data in required jurisdictions, (5) Encryption at rest and in transit meets HIPAA technical safeguards. We're SOC 2 Type II and ISO 27001 certified."
//     },
//     {
//       question: "What's the difference between SaaS and self-hosted deployment?",
//       answer: "SaaS: NetGains manages infrastructure, updates, and scaling. Deploy in 2 hours. Best for 95% of customers. Self-Hosted: You control servers, data location, and security perimeter. Required for air-gapped environments or extreme data sovereignty needs. Takes 1-2 weeks to deploy. Both options have identical features; deployment model is purely operational preference."
//     },
//     {
//       question: "How does eDiscovery work?",
//       answer: "Enterprise tier includes advanced eDiscovery: (1) Search across all users or specific departments, (2) Apply filters (date range, keywords, sender/recipient), (3) Place legal hold on matching emails to prevent deletion, (4) Export results to PST, EML, or PDF with chain-of-custody documentation, (5) Generate audit-ready reports. Average eDiscovery request completed in 4 hours vs. 2-3 weeks manual process."
//     },
//     {
//       question: "Can Trove.M365 handle very large mailboxes (100GB+)?",
//       answer: "Yes. We've successfully archived individual mailboxes exceeding 500GB. The system uses incremental archiving—first run may take days for a huge mailbox, but subsequent runs complete in minutes. Large mailboxes are processed in background chunks to avoid disrupting Microsoft 365 API limits. Users can continue working normally during archiving."
//     },
//     {
//       question: "What if we need to restore archived emails back to Microsoft 365?",
//       answer: "Restores are simple: (1) Single email restore: User clicks 'Move to Inbox' in Outlook, (2) Bulk restore: Admin selects emails and restores to original or new folder, (3) Full mailbox restore: Uncommon, but supported for user departures or migrations. Restores preserve all metadata, timestamps, and folder structures. Most customers never need bulk restores—search and IMAP access eliminate the need."
//     }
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
//           <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-gray-900">Frequently Asked Questions</h2>
//           <p className="text-lg sm:text-xl text-gray-600">
//             Everything you need to know about Trove.M365
//           </p>
//         </motion.div>

//         <Accordion.Root type="single" collapsible className="space-y-4">
//           {faqs.map((faq, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.05 }}
//             >
//               <Accordion.Item
//                 value={`item-${index}`}
//                 className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-400 transition-all"
//               >
//                 <Accordion.Trigger className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors group">
//                   <h3 className="text-lg text-left text-gray-900 pr-4 group-hover:text-blue-600 transition-colors">
//                     {faq.question}
//                   </h3>
//                   <ChevronDown className="w-5 h-5 text-gray-500 transition-transform flex-shrink-0 group-data-[state=open]:rotate-180" />
//                 </Accordion.Trigger>

//                 <Accordion.Content className="px-6 pb-5">
//                   <div className="border-t border-gray-200 pt-4">
//                     <p className="text-gray-700 leading-relaxed">
//                       {faq.answer}
//                     </p>
//                   </div>
//                 </Accordion.Content>
//               </Accordion.Item>
//             </motion.div>
//           ))}
//         </Accordion.Root>

//         {/* Still have questions? */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-12 bg-[#EAF4FB] border-2 border-blue-200 rounded-2xl p-8 text-center"
//         >
//           <h3 className="text-2xl mb-3 text-gray-900">Still Have Questions?</h3>
//           <p className="text-gray-600 mb-6">
//             Our solutions engineers are here to help. Schedule a personalized demo and get all your questions answered.
//           </p>
//           <button 
//             onClick={() => onNavigate?.("contact?service=troveofficeconnect")}
//             className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors cursor-pointer"
//           >
//             <span>Contact Support</span>
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
