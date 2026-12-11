import { motion } from "motion/react";
import { ArrowRight, Play, Server, Zap, Shield, CheckCircle, Rocket } from "lucide-react";

interface HeroFlexCloudProps {
  onNavigate?: (page: string) => void;
}

export function HeroFlexCloud({ onNavigate }: HeroFlexCloudProps) {
  return (
    <section className="relative bg-white pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#e3f4fc] text-[#0b89e3] px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 sm:mb-6">
                <Server className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Enterprise Cloud Infrastructure</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 text-gray-900 leading-tight">
                <span className="text-[#0b89e3]">FlexCloud</span> Platform
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-3 sm:mb-4 leading-tight">
                Fully Managed Private Cloud Infrastructure
              </p>

              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Enterprise-grade platform with high availability, security, and compliance
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
                <motion.button
                  onClick={() => onNavigate?.('contact?service=flexcloud')}
                  className="bg-[#0b89e3] hover:bg-[#0a78cb] text-white px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-all duration-150 shadow-lg shadow-[#0b89e3]/30"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Rocket className="w-5 h-5" />
                  Get Started
                </motion.button>

                <motion.button
                  onClick={() => {
                    const pricingSection = document.getElementById('pricing');
                    if (!pricingSection) return;

                    const headerOffset = 80;
                    const elementPosition = pricingSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }}
                  className="bg-white hover:bg-gray-50 text-[#0b89e3] border-2 border-[#0b89e3] px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-all duration-150"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Plans
                </motion.button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6">
                <div>
                  <div className="text-xl sm:text-2xl md:text-3xl text-[#0b89e3] mb-1 font-bold">99.99%</div>
                  <div className="text-xs sm:text-sm text-gray-600 leading-tight">Uptime SLA</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl md:text-3xl text-[#0b89e3] mb-1 font-bold">24/7</div>
                  <div className="text-xs sm:text-sm text-gray-600 leading-tight">Support</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl md:text-3xl text-[#0b89e3] mb-1 font-bold">500+</div>
                  <div className="text-xs sm:text-sm text-gray-600 leading-tight">Enterprises</div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              className="relative mt-8 lg:mt-0"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-5 sm:p-6 md:p-8 border border-gray-200">
                {/* Infrastructure Stats */}
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0b89e3] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Server className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs sm:text-sm text-gray-500">FlexCloud Infrastructure</div>
                    <div className="text-sm sm:text-base md:text-lg font-medium truncate">Enterprise Platform Status</div>
                  </div>
                </div>

                <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6">
                  <div className="flex items-center justify-between p-2.5 sm:p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm">Compute Resources</span>
                    </div>
                    <span className="text-xs sm:text-sm text-green-700 font-semibold">Optimal</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 sm:p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm">Network Performance</span>
                    </div>
                    <span className="text-xs sm:text-sm text-green-700 font-semibold">99.99%</span>
                  </div>
                  <motion.div
                    className="flex items-center justify-between p-2.5 sm:p-3 bg-[#e3f4fc] border border-[#0b89e3]/30 rounded-lg"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#0b89e3] flex-shrink-0" />
                      <span className="text-xs sm:text-sm">Security Status</span>
                    </div>
                    <span className="text-xs sm:text-sm text-[#0b89e3] font-semibold">Protected</span>
                  </motion.div>
                  <div className="flex items-center justify-between p-2.5 sm:p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm">Response Time</span>
                    </div>
                    <span className="text-xs sm:text-sm text-green-700 font-semibold">&lt;5min</span>
                  </div>
                </div>

                <div className="bg-[#0b89e3] text-white p-4 rounded-lg">
                  <div className="text-xs sm:text-sm mb-1">Platform Reliability</div>
                  <div className="text-xl sm:text-2xl font-bold">99.99% Uptime</div>
                  <div className="text-xs opacity-90">SOC 2 Type II Certified Infrastructure</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}