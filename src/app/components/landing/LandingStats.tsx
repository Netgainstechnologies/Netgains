import { motion } from "motion/react";
import { Users, Building2, Shield, Clock, TrendingUp } from "lucide-react";

export function LandingStats() {
  const stats = [
    {
      icon: Users,
      number: "1+\nMillion",
      label: "Active Mailboxes",
      description: "",
      color: "from-[#226DB4] to-[#1B5A94]",
      bgColor: "from-[#E8F1FA] to-[#E8F1FA]/50",
    },
    {
      icon: TrendingUp,
      number: "10+\nMillion",
      label: "Emails Delivered Daily",
      description: "",
      color: "from-[#E42527] to-[#C71F21]",
      bgColor: "from-[#FFE8E8] to-[#FFE8E8]/50",
    },
    {
      icon: Building2,
      number: "500+",
      label: "Enterprise Clients",
      description: "Trusted organizations",
      color: "from-[#089949] to-[#067A3A]",
      bgColor: "from-[#E6F7EE] to-[#E6F7EE]/50",
    },
    {
      icon: Shield,
      number: "99.99%",
      label: "Uptime SLA",
      description: "Guaranteed availability (100% Uptime over 5 Years*)",
      color: "from-[#F9B21D] to-[#E0A119]",
      bgColor: "from-[#FFF8E6] to-[#FFF8E6]/50",
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Expert Support",
      description: "Just a call Away, Always Ready to Assist",
      color: "from-[#226DB4] to-[#1B5A94]",
      bgColor: "from-[#E8F1FA] to-[#E8F1FA]/50",
    },
  ];

  return (
    <section id="stats-section" className="py-8 sm:py-10 lg:py-12 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mb-8 sm:mb-10 lg:mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-2 bg-white text-[#E42527] border border-[#E5E5E5] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium shadow-sm"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Our Impact</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.2 }}
              className="text-[#1A1A1A] mb-3 sm:mb-4"
            >
              Enterprise-Grade Performance
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.2 }}
              className="text-[#5A5A5A] max-w-2xl mx-auto leading-relaxed"
            >
              Delivering exceptional service quality with industry-leading uptime and dedicated support for businesses across India
            </motion.p>
          </motion.div>
          
          {/* Stats Grid - Professional Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.2 }}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  className="group relative"
                >
                  {/* Card with Gradient Border Effect */}
                  <div className="relative bg-white border border-[#E5E5E5] rounded-xl p-4 sm:p-5 md:p-6 text-center hover:shadow-lg hover:border-[#E42527]/30 transition-all duration-200 overflow-hidden h-[240px] sm:h-[260px] md:h-[280px] flex flex-col justify-center items-center">
                    
                    {/* Icon Container */}
                    <div className="relative inline-flex items-center justify-center mb-4">
                      <div className={`w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-105 transition-all duration-200`}>
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                      </div>
                    </div>

                    {/* Number - Large and Prominent */}
                    <div className={`relative text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent leading-tight whitespace-pre-line`}>
                      {stat.number}
                    </div>

                    {/* Label */}
                    <div className="relative text-xs sm:text-sm font-bold text-[#1A1A1A] mb-2 leading-tight">
                      {stat.label}
                    </div>

                    {/* Description */}
                    <div className="relative text-[11px] sm:text-xs text-[#6A6A6A] leading-tight max-w-[200px]">
                      {stat.description}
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