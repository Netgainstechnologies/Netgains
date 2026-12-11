import { motion } from "motion/react";
import { Lightbulb, Globe, Archive, Zap, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { getServiceRoute } from "../../utils/serviceRoutes";

interface LandingInnovationsProps {
  onNavigate?: (page: string) => void;
}

export function LandingInnovations({ onNavigate }: LandingInnovationsProps) {
  const innovations = [
    {
      name: "DNSSync",
      tagline: "World's First Multi-Provider DNS Orchestration",
      description: "Synchronize DNS across AWS Route53, Cloudflare, Google DNS, and Azure DNS simultaneously—eliminating downtime forever.",
      icon: Globe,
      bgColor: "bg-[#E6F7EE]",
      iconColor: "text-[#089949]",
      taglineColor: "text-[#089949]",
      statColor: "text-[#089949]",
      buttonBg: "bg-[#089949] hover:bg-[#067A3A]",
      innovations: [
        {
          title: "Zero DNS Downtime",
          description: "Automatic failover across multiple DNS providers in real-time"
        },
        {
          title: "Unified Control Panel",
          description: "Manage all DNS providers from a single, intuitive interface"
        },
        {
          title: "Real-Time Synchronization",
          description: "Changes propagate instantly across all configured providers"
        },
        {
          title: "DDoS Protection",
          description: "Multi-provider architecture provides built-in DDoS resilience"
        }
      ],
      stats: [
        { value: "4+", label: "DNS Providers" },
        { value: "99.99%", label: "Uptime SLA" },
        { value: "Real-time", label: "Sync Speed" },
      ],
      page: getServiceRoute("dnssync"),
      badge: "Industry First",
      badgeColor: "bg-[#089949]"
    },
    {
      name: "Trove.M365",
      tagline: "Microsoft 365 In-Place Archive Cost Reduction",
      description: "Reduce Microsoft 365 archive storage costs by up to 70% while maintaining instant user access and full compliance.",
      icon: Archive,
      bgColor: "bg-[#E8F1FA]",
      iconColor: "text-[#226DB4]",
      taglineColor: "text-[#226DB4]",
      statColor: "text-[#226DB4]",
      buttonBg: "bg-[#226DB4] hover:bg-[#1B5A94]",
      innovations: [
        {
          title: "Storage Cost Optimization",
          description: "Move M365 in-place archive data to low-cost storage infrastructure"
        },
        {
          title: "Seamless End-User Access",
          description: "Archived data remains accessible to users without performance degradation"
        },
        {
          title: "Additional Backup Protection",
          description: "Built-in backup capabilities for comprehensive data protection"
        },
        {
          title: "Zero Mailbox Impact",
          description: "Archive without affecting user mailbox performance or quota"
        }
      ],
      stats: [
        { value: "70%+", label: "Cost Savings" },
        { value: "Instant", label: "User Access" },
        { value: "100%", label: "Data Safe" },
      ],
      page: "troveofficeconnect",
      badge: "Cost Optimizer",
      badgeColor: "bg-[#226DB4]"
    }
  ];

  return (
    <section id="innovations-section" className="py-12 sm:py-16 lg:py-20 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.4, ease: "easeOut" }}
  className="text-center mb-8 sm:mb-10 lg:mb-12"
> 
        
  {/* Badge */}
  <div className="inline-flex items-center gap-2 bg-white text-[#089949] border border-[#E5E5E5] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium shadow-sm">
    <Lightbulb className="w-4 h-4" />
    <span>NetGains Innovations</span>
  </div>
 
  {/* Heading */}
  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 text-[#1A1A1A]">
    Industry-First <span className="text-[#089949]">Innovations</span>
  </h2>
<p className="text-lg sm:text-xl text-[#1A1A1A] mb-2">
        <span className="font-bold text-xl sm:text-2xl text-[#1A1A1A]">
          Innovation is our DNA
        </span>
      </p>
      <p className="text-base sm:text-lg md:text-xl text-[#4A4A4A] leading-relaxed">
        NetGains doesn’t just adopt technology — we engineer it. Our engineering
        team continuously develops breakthrough solutions that set new industry
        standards.
      </p>
  {/* Content Group */}
  <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto">

    {/* Supporting Line */}
    <p className="text-base sm:text-lg md:text-xl text-[#4A4A4A] leading-relaxed">
      Solutions that redefine what’s possible in enterprise cloud infrastructure
    </p>
  </div>
</motion.div>


          {/* Innovations Grid */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10">
            {innovations.map((innovation, index) => (
              <motion.div
                key={innovation.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.2 }}
                className="group"
              >
                <div className="bg-white backdrop-blur-lg border-2 border-[#E5E5E5] rounded-2xl sm:rounded-3xl overflow-hidden hover:border-[#226DB4]/30 hover:shadow-xl transition-all duration-200">
                  
                  <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 p-5 sm:p-6 md:p-8 lg:p-10">
                    {/* Left: Innovation Details */}
                    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
                      {/* Badge & Icon */}
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl ${innovation.bgColor} flex items-center justify-center shadow-lg flex-shrink-0`}>
                          <innovation.icon className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${innovation.iconColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`inline-flex items-center gap-2 ${innovation.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold shadow-md mb-2`}>
                            <Sparkles className="w-3 h-3" />
                            <span>{innovation.badge}</span>
                          </div>
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-1 sm:mb-2">
                            {innovation.name}
                          </h3>
                          <p className={`text-xs sm:text-sm font-semibold ${innovation.taglineColor}`}>
                            {innovation.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-[#4A4A4A] leading-relaxed text-sm sm:text-base md:text-lg">
                        {innovation.description}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                        {innovation.stats.map((stat, statIndex) => (
                          <div
                            key={statIndex}
                            className="bg-[#F5F5F5] backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 text-center border border-[#E5E5E5]"
                          >
                            <div className={`text-lg sm:text-xl md:text-2xl font-bold ${innovation.statColor}`}>
                              {stat.value}
                            </div>
                            <div className="text-xs text-[#7A7A7A] mt-0.5 sm:mt-1">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* CTA Button */}
                      <motion.button
                        onClick={() => onNavigate?.(innovation.page)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className={`w-full sm:w-auto ${innovation.buttonBg} text-white px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-150 flex items-center justify-center gap-2 group/btn`}
                      >
                        <span>Explore {innovation.name}</span>
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-150" />
                      </motion.button>
                    </div>

                    {/* Right: Innovation Features */}
                    <div className="space-y-2.5 sm:space-y-3 md:space-y-4">
                      <h4 className="text-base sm:text-lg md:text-xl font-bold text-[#1A1A1A] mb-3 sm:mb-4 md:mb-6 flex items-center gap-2">
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#F9B21D]" />
                        Key Innovations
                      </h4>
                      {innovation.innovations.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + featureIndex * 0.05, duration: 0.15 }}
                          className="bg-[#FAFAFA] backdrop-blur-sm border border-[#E5E5E5] rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-[#226DB4]/20 transition-all duration-150"
                        >
                          <div className="flex items-start gap-2 sm:gap-3">
                            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#089949] flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <h5 className="text-[#1A1A1A] font-semibold mb-1 text-sm sm:text-base">
                                {feature.title}
                              </h5>
                              <p className="text-xs sm:text-sm text-[#7A7A7A] leading-relaxed">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mt-8 sm:mt-10 lg:mt-12"
          >
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}