import { motion } from "motion/react";
import { ArrowRight, Play, MessageCircle, CheckCircle } from "lucide-react";

interface GetStartedCTAProps {
  onNavigate?: (page: string) => void;
}

export function GetStartedCTA({ onNavigate }: GetStartedCTAProps) {
  const benefits = [
    "14-day free trial with full features",
    "No credit card required",
    "Free migration & onboarding support",
    "Cancel anytime, no long-term contracts"
  ];

  return (
    <section className="section-spacing-md bg-[#EAF4FB] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230061bb' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container-standard relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 text-[#0061bb]">
            Ready to Transform Your Email Management?
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto">
            Join 500+ enterprises already saving millions with Trove.M365
          </p>
        </motion.div>

        {/* CTA Options */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Free Trial */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-8 text-center cursor-pointer shadow-xl border-2 border-gray-100 hover:border-[#4d90cf]/30 hover:shadow-2xl transition-all"
            onClick={() => onNavigate?.('contact?service=TroveOfficeConnect')}
          >
            <div className="w-16 h-16 bg-[#99c0e4]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-[#4d90cf]" />
            </div>
            <h3 className="text-2xl mb-3 text-gray-900">Start Free Trial</h3>
            <p className="text-gray-600 mb-6">
              Deploy Trove.M365 in your environment and see results within 48 hours
            </p>
            <motion.button
              className="bg-[#4d90cf] hover:bg-[#0061bb] text-white px-6 py-3 rounded-lg w-full flex items-center justify-center gap-2 transition-colors shadow-md"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Schedule Demo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 text-center cursor-pointer shadow-xl border-2 border-[#cf8c4d]/40 hover:border-[#cf8c4d]/60 hover:shadow-2xl transition-all relative"
            onClick={() => onNavigate?.('contact?product=TroveOfficeConnect')}
          >
            <div className="absolute top-0 right-0 bg-[#cf8c4d] text-white px-3 py-1 text-xs font-semibold uppercase tracking-wide rounded-bl-lg shadow-sm">
              Popular
            </div>
            <div className="w-16 h-16 bg-[#99c0e4]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-[#0061bb]" />
            </div>
            <h3 className="text-2xl mb-3 text-gray-900">Schedule a Demo</h3>
            <p className="text-gray-600 mb-6">
              See Trove.M365 in action with a personalized walkthrough from our solution experts
            </p>
            <motion.button
              className="bg-[#0061bb] hover:bg-[#4d90cf] text-white px-6 py-3 rounded-lg w-full flex items-center justify-center gap-2 transition-colors shadow-md"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Book Your Demo</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Contact Sales */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 text-center cursor-pointer shadow-xl border-2 border-gray-100 hover:border-[#66a0d6]/30 hover:shadow-2xl transition-all"
            onClick={() => onNavigate?.('contact?product=TroveOfficeConnect')}
          >
            <div className="w-16 h-16 bg-[#99c0e4]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-[#0061bb]" />
            </div>
            <h3 className="text-2xl mb-3 text-gray-900">Contact Sales</h3>
            <p className="text-gray-600 mb-6">
              Discuss custom requirements, enterprise pricing, or MSP partnership opportunities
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

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-700 mb-4">Trusted by leading enterprises worldwide</p>
          <div className="flex items-center justify-center gap-8 text-gray-600 text-sm">
            <div>SOC 2 Type II Certified</div>
            <div>•</div>
            <div>ISO 27001 Compliant</div>
            <div>•</div>
            <div>GDPR & HIPAA Ready</div>
            <div>•</div>
            <div>99.9% Uptime SLA</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}