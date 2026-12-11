import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle,
  Database,
  Brain,
  Shield,
  Mail,
  MessageSquare,
  HardDrive,
} from "lucide-react";

interface PricingSectionProps {
  onNavigate?: (page: string) => void;
}

export function PricingSection({ onNavigate }: PricingSectionProps) {
  const productBenefits = [
    {
      icon: Database,
      title: "Controlled Archive Storage",
      description:
        "Move aged Microsoft 365 data into a dedicated secondary archive instead of continually expanding primary storage.",
    },
    {
      icon: Mail,
      title: "Microsoft 365 Coverage",
      description:
        "Archive Exchange Online data while extending coverage to Microsoft Teams and OneDrive.",
    },
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description:
        "Make archived communication more useful with semantic search, conversational search, summarization and intelligent analysis.",
    },
    {
      icon: Shield,
      title: "Governance & Compliance",
      description:
        "Support legal hold, eDiscovery, DSAR processing, breach notification and audit requirements.",
    },
  ];

  const highlights = [
    "Live secondary archive",
    "Retention-based data offloading",
    "Live IMAP access",
    "Preserved folder structure",
    "AI-powered search and analysis",
    "Microsoft Teams and OneDrive coverage",
  ];

  const handleContactSales = () => {
    onNavigate?.("contact?service=trovem365");
  };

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
          <div className="inline-flex items-center gap-2 bg-[#EAF4FB] text-[#0061bb] px-4 py-2 rounded-full text-sm mb-5 border border-[#0061bb]/20"
          >
            <Database className="w-4 h-4" />
            <span className="font-semibold">
              Flexible Pricing
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#000000]">
            Pricing That Fits Your Archive Requirements
          </h2>

          <p className="text-lg sm:text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
            Every organization has different Microsoft 365 storage,
            retention and compliance requirements. Talk to our team for a
            Trove.M365 setup and pricing proposal based on your needs.
          </p>
        </motion.div>

        {/* Main Pricing / Product Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-[#0061bb] text-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            {/* Left Content */}
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center">
                  <HardDrive className="w-6 h-6" />
                </div>

                <div>
                  <div className="text-sm text-white/70 mb-1">
                    Microsoft 365 Archiving
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold">
                    Trove.M365
                  </h3>
                </div>
              </div>

              <p className="text-white/80 leading-relaxed mb-8">
                A live, intelligent secondary archive designed to help
                organizations control Microsoft 365 storage growth while
                keeping historical communication accessible, searchable
                and governed.
              </p>

              <div className="space-y-3 mb-8">
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-[#99c0e4] flex-shrink-0 mt-0.5" />

                    <span className="text-sm text-white/90">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={handleContactSales}
                className="w-full sm:w-auto px-6 py-3 bg-white text-[#0061bb] rounded-lg flex items-center justify-center gap-2 font-semibold hover:bg-[#EAF4FB] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Right Content */}
            <div className="bg-white/10 p-8 sm:p-10 border-t lg:border-t-0 lg:border-l border-white/10">
              <h3 className="text-xl font-semibold mb-6">
                What Your Pricing Can Account For
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="font-semibold mb-1">
                      Microsoft 365 Email
                    </h4>

                    <p className="text-sm text-white/65 leading-relaxed">
                      Exchange Online archiving with retention-based
                      offloading and live access to historical data.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="font-semibold mb-1">
                      Teams & OneDrive
                    </h4>

                    <p className="text-sm text-white/65 leading-relaxed">
                      Extend your archive beyond email with Microsoft Teams
                      conversations and OneDrive content.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="font-semibold mb-1">
                      AI Intelligence
                    </h4>

                    <p className="text-sm text-white/65 leading-relaxed">
                      Add semantic search, conversational search,
                      summarization and intelligent analysis to archived
                      communication.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="font-semibold mb-1">
                      Governance & Compliance
                    </h4>

                    <p className="text-sm text-white/65 leading-relaxed">
                      Support legal hold, eDiscovery, DSAR processing,
                      breach notification and audit trails.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pricing Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 bg-[#EAF4FB] border-2 border-[#0061bb]/20 rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl mb-3 text-[#000000] font-semibold">
                Need to Understand Your Pricing?
              </h3>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Our team can discuss your Microsoft 365 environment,
                archiving requirements and expected data lifecycle, then
                provide a pricing proposal for your organization.
              </p>
            </div>

            <div className="flex md:justify-end">
              <motion.button
                onClick={handleContactSales}
                className="w-full md:w-auto px-6 py-3 bg-[#0061bb] text-white rounded-lg flex items-center justify-center gap-2 font-semibold hover:bg-[#4d90cf] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Check Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Closing Value Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-gray-500 max-w-3xl mx-auto">
            Trove.M365 combines controlled data lifecycle management with
            live archive access, AI-powered intelligence and enterprise
            governance — so your pricing conversation can start with what
            your organization actually needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "motion/react";
// import { Check, ArrowRight, Sparkles } from "lucide-react";

// interface PricingSectionProps {
//   onNavigate?: (page: string) => void;
// }

// export function PricingSection({ onNavigate }: PricingSectionProps) {
//   const plans = [
//     {
//       name: "Professional",
//       description: "For growing organizations (100-1,000 users)",
//       features: [
//         "Automated policy-based archiving",
//         "12-month default archiving policy",
//         "IMAP access to archived emails",
//         "Basic search & eDiscovery",
//         "99.5% uptime SLA",
//         "Email & chat support",
//         "Standard security (AES-256)",
//         "Monthly analytics reports"
//       ],
//       cta: "Get Quote",
//       highlighted: false
//     },
//     {
//       name: "Enterprise",
//       description: "For large organizations (1,000+ users)",
//       features: [
//         "Everything in Professional, plus:",
//         "Custom archiving policies per department",
//         "Advanced eDiscovery with legal hold",
//         "99.9% uptime SLA with priority support",
//         "24/7 phone & dedicated support engineer",
//         "SSO / Azure AD integration",
//         "Compliance certifications (SOC 2, ISO 27001)",
//         "Real-time analytics dashboard",
//         "API access for custom integrations",
//         "Quarterly business reviews"
//       ],
//       cta: "Request Demo",
//       highlighted: true
//     },
//     {
//       name: "MSP / Reseller",
//       description: "For managed service providers & resellers",
//       features: [
//         "Multi-tenant management console",
//         "White-label branding options",
//         "Per-tenant policy management",
//         "Reseller training & certification",
//         "Partner portal access",
//         "Volume-based tiered pricing",
//         "Co-marketing support",
//         "Dedicated partner success manager"
//       ],
//       cta: "Contact Sales",
//       highlighted: false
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
//           <h2 className="text-3xl sm:text-4xl mb-3 sm:mb-4 text-[#000000]">Transparent Pricing</h2>
//           <p className="text-lg sm:text-xl text-[#000000] opacity-70 max-w-3xl mx-auto">
//             Simple, predictable pricing that scales with your organization
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
//           {plans.map((plan, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className={`rounded-2xl overflow-hidden ${
//                 plan.highlighted
//                   ? 'bg-[#0061bb] text-white border-4 border-[#cf8c4d] shadow-2xl relative'
//                   : 'bg-white border-2 border-[#CCCCCC] hover:border-[#0061bb]'
//               } transition-all`}
//             >
//               {plan.highlighted && (
//                 <div className="absolute top-0 right-0 bg-[#cf8c4d] text-white px-4 py-1 text-xs font-semibold uppercase tracking-wide rounded-bl-lg flex items-center gap-1">
//                   <Sparkles className="w-3 h-3" />
//                   <span>Most Popular</span>
//                 </div>
//               )}

//               <div className={`p-8 ${plan.highlighted ? '' : 'border-b border-[#CCCCCC]'}`}>
//                 <h3 className={`text-2xl mb-2 ${plan.highlighted ? 'text-white' : 'text-[#000000]'}`}>
//                   {plan.name}
//                 </h3>
//                 <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white opacity-90' : 'text-[#000000] opacity-70'}`}>
//                   {plan.description}
//                 </p>

//                 <motion.button
//                   onClick={() => onNavigate?.('contact?service=troveofficeconnect')}
//                   className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 transition-colors font-semibold ${
//                     plan.highlighted
//                       ? 'bg-[#d69c66] text-white hover:bg-[#ddad80]'
//                       : 'bg-[#0061bb] text-white hover:bg-[#4d90cf]'
//                   }`}
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <span>{plan.cta}</span>
//                   <ArrowRight className="w-4 h-4" />
//                 </motion.button>
//               </div>

//               <div className={`p-8 ${plan.highlighted ? 'bg-white/10' : ''}`}>
//                 <ul className="space-y-3">
//                   {plan.features.map((feature, i) => (
//                     <li key={i} className="flex items-start gap-3">
//                       <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
//                         plan.highlighted ? 'text-[#99c0e4]' : 'text-[#66a0d6]'
//                       }`} />
//                       <span className={`text-sm ${
//                         plan.highlighted ? 'text-white' : 'text-[#000000] opacity-80'
//                       }`}>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Additional Pricing Info */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="bg-[#f0f7ff] border-2 border-[#0061bb] rounded-2xl p-8"
//         >
//           <h3 className="text-2xl mb-6 text-[#000000] text-center font-semibold">All Plans Include</h3>
//           <div className="grid md:grid-cols-4 gap-6">
//             <div className="text-center">
//               <div className="text-3xl text-[#0061bb] mb-2 font-bold">14 Days</div>
//               <div className="text-sm text-[#000000] opacity-80">Free Trial (No Credit Card)</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl text-[#0061bb] mb-2 font-bold">Unlimited</div>
//               <div className="text-sm text-[#000000] opacity-80">Archive Storage</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl text-[#0061bb] mb-2 font-bold">Free</div>
//               <div className="text-sm text-[#000000] opacity-80">Migration & Onboarding</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl text-[#0061bb] mb-2 font-bold">No</div>
//               <div className="text-sm text-[#000000] opacity-80">Long-Term Contracts</div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }