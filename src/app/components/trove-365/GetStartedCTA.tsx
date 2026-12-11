import { motion } from "motion/react";
import { ArrowRight, Play, MessageCircle, CheckCircle } from "lucide-react";

interface GetStartedCTAProps {
  onNavigate?: (page: string) => void;
}

export function GetStartedCTA({ onNavigate }: GetStartedCTAProps) {
  const benefits = [
    "Live secondary archive for Microsoft 365",
    "Exchange Online, Teams & OneDrive coverage",
    "AI-powered search, analysis & governance",
    "Archive copy hosted on NetGains FlexCloud in India",
  ];

  return (
    <section className="section-spacing-md bg-[#e6f2ff] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230061bb' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container-standard relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 text-[#0061bb]">
            Ready to Transform Your Microsoft 365 Archive?
          </h2>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto">
            See how Trove.M365 can help you control storage growth while making
            historical communication live, searchable and intelligent.
          </p>
        </motion.div>

        {/* CTA Option */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-8 text-center cursor-pointer shadow-xl border-2 border-gray-100 hover:border-[#66a0d6]/30 hover:shadow-2xl transition-all max-w-md w-full"
            onClick={() => onNavigate?.("contact?service=trovem365")}
          >
            <div className="w-16 h-16 bg-[#99c0e4]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-[#0061bb]" />
            </div>

            <h3 className="text-2xl mb-3 text-gray-900">
              Contact Sales
            </h3>

            <p className="text-gray-600 mb-6">
              Discuss your Microsoft 365 archive requirements, data volumes,
              deployment needs and enterprise requirements with our team.
            </p>

            <motion.button
              className="bg-[#0061bb] hover:bg-[#66a0d6] text-white px-6 py-3 rounded-lg w-full flex items-center justify-center gap-2 transition-colors shadow-md"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Talk to Sales</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/60 border-2 border-white rounded-2xl p-8 shadow-lg"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#4d90cf] flex-shrink-0" />
                <span className="text-gray-700 text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust / Capability Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-700 mb-4">
            Built for modern Microsoft 365 archiving and governance
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-gray-600 text-sm">
            <div>Microsoft 365</div>
            <div>•</div>
            <div>Teams & OneDrive</div>
            <div>•</div>
            <div>AI-Native Intelligence</div>
            <div>•</div>
            <div>Compliance & eDiscovery</div>
            <div>•</div>
            <div>India Data Residency</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
