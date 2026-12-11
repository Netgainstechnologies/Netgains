import { motion } from "motion/react";
import { Mail, Shield, Zap, Cloud, FileSignature, Database, ArrowRight, Search } from "lucide-react";
import { getServiceRoute } from "../../utils/serviceRoutes";

interface LandingQuickFinderProps {
  onNavigate?: (page: string) => void;
}

export function LandingQuickFinder({ onNavigate }: LandingQuickFinderProps) {
  const solutions = [
    {
      question: "Need enterprise email?",
      icon: Mail,
      options: [
        { label: "Microsoft 365", page: getServiceRoute("microsoft365") },
        { label: "Google Workspace", page: getServiceRoute("googleworkspace") },
      ],
      color: "#226DB4",
      bgColor: "#E8F1FA",
    },
    {
      question: "Want email security?",
      icon: Shield,
      options: [
        { label: "SpamFence Protection", page: getServiceRoute("spamfence") },
        { label: "Data Loss Prevention", page: getServiceRoute("dlp") },
      ],
      color: "#E42527",
      bgColor: "#FFE8E8",
    },
    {
      question: "Need digital signing?",
      icon: FileSignature,
      options: [
        { label: "eSigner.NET", page: getServiceRoute("esigner") },
      ],
      color: "#089949",
      bgColor: "#E6F7EE",
    },
    {
      question: "Looking for transactional email?",
      icon: Zap,
      options: [
        { label: "M3C Quantum API", page: getServiceRoute("m3c") },
        { label: "M3C.Promo", page: getServiceRoute("promo") },
      ],
      color: "#F9B21D",
      bgColor: "#FFF8E6",
    },
    {
      question: "Need cloud infrastructure?",
      icon: Cloud,
      options: [
        { label: "FlexCloud Platform", page: getServiceRoute("flexcloud") },
        { label: "DNSSync", page: getServiceRoute("dnssync") },
      ],
      color: "#226DB4",
      bgColor: "#E8F1FA",
    },
    {
      question: "Require data archival?",
      icon: Database,
      options: [
        { label: "Trove Archival", page: getServiceRoute("trove") },
        { label: "Trove.M365", page: getServiceRoute("trovem365") },
      ],
      color: "#089949",
      bgColor: "#E6F7EE",
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-white text-[#226DB4] border border-[#E5E5E5] px-4 py-2 rounded-full mb-3 text-sm font-medium shadow-sm">
              <Search className="w-4 h-4" />
              <span>Quick Finder</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[#1A1A1A]">
              Find Your <span className="text-[#226DB4]">Perfect Solution</span>
            </h2>
            <p className="text-lg md:text-xl text-[#4A4A4A] max-w-3xl mx-auto">
              Tell us what you need, and we'll guide you to the right product
            </p>
          </motion.div>

          {/* Solutions Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.question}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`${solution.bgColor} border-2 border-gray-200 rounded-2xl p-6 hover:border-[#226DB4]/30 hover:shadow-xl transition-all duration-300 h-full flex flex-col`}>
                  
                  {/* Icon & Question */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-md flex-shrink-0" style={{ backgroundColor: solution.color }}>
                      <solution.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1A1A1A] flex-1">
                      {solution.question}
                    </h3>
                  </div>

                  {/* Options */}
                  <div className="space-y-2 flex-grow">
                    {solution.options.map((option, optionIndex) => (
                      <motion.button
                        key={option.page}
                        onClick={() => onNavigate?.(option.page)}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-white border border-gray-200 rounded-lg p-3 text-left hover:border-[#226DB4]/30 hover:shadow-md transition-all group/btn flex items-center justify-between"
                      >
                        <span className="text-sm font-medium text-[#1A1A1A]">
                          {option.label}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover/btn:text-[#226DB4] group-hover/btn:translate-x-1 transition-all" />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Help CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12 md:mt-16"
          >
            <p className="text-[#4A4A4A] mb-4 text-lg">
              Still not sure which solution is right for you?
            </p>
            <motion.button
              onClick={() => onNavigate?.('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#226DB4] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#1B5A94] transition-all shadow-lg inline-flex items-center gap-2"
            >
              Get Expert Guidance
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}