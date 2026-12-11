import { motion } from "motion/react";
import { Shield, Award, Lock, CheckCircle2, Globe, Server, Users, Clock } from "lucide-react";

export function LandingTrustCompliance() {
  const certifications = [
    {
      icon: Shield,
      title: "ISO 27001",
      description: "Information Security Management",
      color: "text-[#226DB4]",
      bgColor: "bg-[#E8F1FA]",
    },
    {
      icon: Award,
      title: "SOC 2",
      description: "Type II Compliant",
      color: "text-[#E42527]",
      bgColor: "bg-[#FFE8E8]",
    },
    {
      icon: Lock,
      title: "GDPR",
      description: "Data Protection Ready",
      color: "text-[#089949]",
      bgColor: "bg-[#E6F7EE]",
    },
    {
      icon: CheckCircle2,
      title: "DPDPA",
      description: "India Data Privacy",
      color: "text-[#F9B21D]",
      bgColor: "bg-[#FFF8E6]",
    },
  ];

  const trustMetrics = [
    {
      icon: Server,
      value: "99.99%",
      label: "Uptime SLA",
      description: "Enterprise-grade reliability",
      color: "#226DB4",
    },
    {
      icon: Globe,
      value: "India",
      label: "Hosted",
      description: "Data sovereignty guaranteed",
      color: "#089949",
    },
    {
      icon: Users,
      value: "1000+",
      label: "Enterprises",
      description: "Trust NetGains solutions",
      color: "#E42527",
    },
    {
      icon: Clock,
      value: "24/7",
      label: "Support",
      description: "Expert assistance anytime",
      color: "#F9B21D",
    },
  ];

  return (
    <section id="trust-section" className="py-8 sm:py-10 lg:py-12 bg-[#FAFAFA] overflow-visible">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mb-8 sm:mb-10 lg:mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-white text-[#089949] border border-[#E5E5E5] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium shadow-sm">
              <Shield className="w-4 h-4" />
              <span>Trust & Compliance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-[#1A1A1A]">
              Built on <span className="text-[#089949]">Trust</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
              Experience → Capability → Discipline
            </p>
          </motion.div>

          {/* Trust Description Text */}
          <div className="text-center">
            <p className="text-[#4A4A4A] max-w-6xl mx-auto leading-relaxed text-[20px]">
              Many of our customers have continued to trust NetGains for over a decade, based on our proven track record, technical capabilities, and service reliability. Our security and operational controls are mature, documented, and actively enforced across all services.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}