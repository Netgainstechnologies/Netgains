import { motion } from "motion/react";
import { ArrowRight, CheckCircle, Calendar, Users, FileText } from "lucide-react";

interface GetStartedFlexCloudProps {
  onNavigate?: (page: string) => void;
}

export function GetStartedFlexCloud({ onNavigate }: GetStartedFlexCloudProps) {
  const steps = [
    {
      icon: Calendar,
      title: "Schedule Consultation",
      description: "Meet with our infrastructure experts to discuss your requirements and goals"
    },
    {
      icon: FileText,
      title: "Custom Proposal",
      description: "Receive a tailored infrastructure plan with transparent pricing and migration timeline"
    },
    {
      icon: Users,
      title: "White-Glove Migration",
      description: "Our team handles the entire migration process with zero downtime guarantee"
    }
  ];

  return (
    <section className="section-spacing-md bg-[#0b89e3] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
      </div>

      <div className="container-standard relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 text-white">
            Ready to Transform Your Infrastructure?
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Join hundreds of enterprises running mission-critical applications on FlexCloud. 
            Get started with a personalized demo and migration assessment.
          </p>
        </motion.div>

        {/* Getting Started Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-xl mb-4">
                  <Icon className="w-7 h-7 text-[#0b89e3]" />
                </div>
                <div className="text-sm text-white/80 mb-2">Step {index + 1}</div>
                <h3 className="text-xl text-white mb-2">{step.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="flex items-center gap-2 text-white">
            <CheckCircle className="w-5 h-5 text-green-300" />
            <span>Free Migration Support</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <CheckCircle className="w-5 h-5 text-green-300" />
            <span>30-Day Trial Available</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <CheckCircle className="w-5 h-5 text-green-300" />
            <span>No Long-Term Contracts</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <motion.button
            onClick={() => onNavigate?.('contact?service=flexcloud')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#0b89e3] hover:bg-[#0a78cb] text-white px-8 py-4 rounded-lg text-lg shadow-xl transition-all border-2 border-white"
          >
            Start Free Trial
          </motion.button>
          <motion.button
            onClick={() => onNavigate?.('contact?service=flexcloud')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white hover:bg-gray-50 text-[#0b89e3] border-2 border-[#0b89e3] px-8 py-4 rounded-lg text-lg shadow-xl transition-all"
          >
            Talk to Expert
          </motion.button>
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-white/30 text-center"
        >
          <p className="text-white/90 text-sm">
            Trusted by 500+ enterprises • SOC 2 Type II Certified • 99.99% Uptime SLA
          </p>
        </motion.div>
      </div>
    </section>
  );
}