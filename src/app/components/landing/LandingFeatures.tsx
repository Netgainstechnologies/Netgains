import { motion } from "motion/react";
import { MapPin, Clock, Shield, Headphones, TrendingUp, Award } from "lucide-react";
import dataSovereigntyImage from '@/assets/27908e084ff511469d245c092813cd2d24221542.png';
import enterpriseSecurityImage from '@/assets/9dc4e3e1ee73a38e42f61bac48dbd1c1e76fc5a8.png';

export function LandingFeatures() {
  const features = [
    {
      icon: MapPin,
      benefit: "Complete Data Sovereignty",
      explanation: "Your data stays in India with servers located locally, ensuring compliance with data protection regulations and faster access.",
      stats: "100% India-hosted",
      image: dataSovereigntyImage,
    },
    {
      icon: Shield,
      benefit: "Enterprise-Grade Security",
      explanation: "Multi-layered protection with encryption, DDoS mitigation, and compliance certifications including ISO 27001 and SOC 2.",
      stats: "Zero security breaches",
      image: enterpriseSecurityImage,
    },
    {
      icon: Clock,
      benefit: "Always-On Expert Support",
      explanation: "Round-the-clock assistance from certified professionals who understand your business and respond within minutes.",
      stats: "<5 min response time",
    },
    {
      icon: Award,
      benefit: "Guaranteed Availability",
      explanation: "Industry-leading 99.99% uptime SLA backed by redundant infrastructure across multiple availability zones.",
      stats: "99.99% uptime SLA",
    },
    {
      icon: TrendingUp,
      benefit: "Scalable Infrastructure",
      explanation: "Grow without limits. Our platform automatically scales resources based on your needs, from startup to enterprise.",
      stats: "Auto-scaling enabled",
    },
    {
      icon: Headphones,
      benefit: "Dedicated Success Team",
      explanation: "Every client gets a dedicated account manager who provides personalized support and strategic guidance.",
      stats: "1:1 account management",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F8F8F8]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-[#E6F7EE] border border-[#089949]/20 text-[#089949] px-4 py-2 rounded-full mb-4 text-sm font-medium">
              <Award className="w-4 h-4" />
              <span>Why NetGains?</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[#1A1A1A]">
              Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#089949] to-[#226DB4]">Enterprise Success</span>
            </h2>
            <p className="text-lg md:text-xl text-[#4A4A4A] max-w-3xl mx-auto">
              Combining cutting-edge technology with exceptional service to deliver real business value
            </p>
          </motion.div>

          {/* Features Grid - Zig-Zag Layout */}
          <div className="space-y-8 md:space-y-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={feature.benefit}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`grid md:grid-cols-2 gap-8 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Icon & Benefit - Order switches for zig-zag */}
                  <div className={`${!isEven ? 'md:order-2' : ''}`}>
                    <div className="bg-white border border-[#0000001A] rounded-xl p-8 hover:border-[#089949] hover:shadow-lg transition-all duration-300">
                      
                      {/* Icon */}
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br from-[#E6F7EE] to-[#E8F1FA] mb-5">
                        <Icon className="w-8 h-8 text-[#089949]" />
                      </div>

                      {/* Benefit Headline */}
                      <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">
                        {feature.benefit}
                      </h3>

                      {/* Explanation */}
                      <p className="text-base md:text-lg text-[#4A4A4A] leading-relaxed mb-4">
                        {feature.explanation}
                      </p>

                      {/* Stats Badge */}
                      <div className="inline-flex items-center gap-2 bg-[#E6F7EE] border border-[#089949]/20 text-[#089949] px-4 py-2 rounded-lg text-sm font-semibold">
                        <div className="w-2 h-2 bg-[#089949] rounded-full"></div>
                        {feature.stats}
                      </div>
                    </div>
                  </div>

                  {/* Visual Representation */}
                  <div className={`${!isEven ? 'md:order-1' : ''} hidden md:block`}>
                    <div className="relative">
                      {/* Abstract Visual Element */}
                      <div className="relative bg-gradient-to-br from-[#E8F1FA] to-[#E6F7EE] rounded-xl p-8 border border-[#0000001A]">
                        <div className="flex items-center justify-center h-48">
                          {feature.image ? (
                            <motion.img
                              src={feature.image}
                              alt={feature.benefit}
                              animate={{ 
                                scale: [1, 1.02, 1],
                              }}
                              transition={{ 
                                duration: 3, 
                                repeat: Infinity,
                                ease: "easeInOut" 
                              }}
                              className="w-full h-full object-cover rounded-lg shadow-lg"
                            />
                          ) : (
                            <motion.div
                              animate={{ 
                                scale: [1, 1.05, 1],
                              }}
                              transition={{ 
                                duration: 3, 
                                repeat: Infinity,
                                ease: "easeInOut" 
                              }}
                              className="w-32 h-32 rounded-xl bg-gradient-to-br from-[#089949] to-[#226DB4] flex items-center justify-center shadow-lg"
                            >
                              <Icon className="w-16 h-16 text-white" />
                            </motion.div>
                          )}
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute top-4 right-4 w-12 h-12 bg-[#E6F7EE]/50 rounded-lg"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-[#E8F1FA]/50 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}