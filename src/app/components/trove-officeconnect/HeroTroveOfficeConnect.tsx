import { motion } from "motion/react";
import { ArrowRight, Play, CheckCircle, Rocket, Sparkles } from "lucide-react";

interface HeroTroveOfficeConnectProps {
  onNavigate?: (page: string) => void;
}

export function HeroTroveOfficeConnect({ onNavigate }: HeroTroveOfficeConnectProps) {
  return (
    <section className="relative bg-white section-spacing-lg pt-24 md:pt-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0"></div>
      </div>

      <div className="container-standard relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#F5F0FF] text-[#8B5CF6] px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm mb-4 sm:mb-6 border border-[#8B5CF6]/20">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>AI-Powered Enterprise Archiving Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6 text-[#000000]">
              Trove.<span className="text-[#0060b4]">M365 Archive</span>
            </h1>

            <p className="text-xl sm:text-2xl text-[#000000] opacity-90 mb-3 sm:mb-4">
              Enterprise-grade Microsoft 365 archiving platform with AI intelligence and compliance automation
            </p>

            <p className="text-lg sm:text-xl text-[#000000] opacity-70 mb-6 sm:mb-8">
              Intelligent archiving meets AI-powered search, compliance automation, and Teams collaboration insights
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
              <motion.button
                onClick={() => onNavigate?.('contact?service=TroveM365Archive')}
                className="bg-[#CE2232] hover:bg-[#B01D2A] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-colors shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Rocket className="w-5 h-5" />
                Get Started
              </motion.button>

              <motion.button
                onClick={() => onNavigate?.('contact?service=TroveM365Archive')}
                className="bg-white hover:bg-[#F5F5F5] text-[#0060b4] border-2 border-[#0060b4] px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 text-base sm:text-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                Schedule a Demo
              </motion.button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div>
                <div className="text-2xl sm:text-3xl text-[#8B5CF6] mb-1 font-bold">93+</div>
                <div className="text-xs sm:text-sm text-[#000000] opacity-70">Enterprise Features</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl text-[#8B5CF6] mb-1 font-bold flex items-center gap-1">
                  <Sparkles className="w-5 h-5" />
                  AI
                </div>
                <div className="text-xs sm:text-sm text-[#000000] opacity-70">Semantic Search</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl text-[#8B5CF6] mb-1 font-bold">Auto</div>
                <div className="text-xs sm:text-sm text-[#000000] opacity-70">Compliance Health</div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual - AI Compliance Score Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-[#CCCCCC]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#8B5CF6] rounded-lg flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-[#000000] opacity-60">AI Compliance Dashboard</div>
                    <div className="text-lg text-[#000000] font-semibold">Organization Health</div>
                  </div>
                </div>
                <div className="px-3 py-1 bg-[#EAF7F0] text-[#219E4A] rounded-full text-xs font-semibold">
                  ✓ Healthy
                </div>
              </div>

              {/* Compliance Score Circle */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-36 h-36">
                  <svg className="w-36 h-36 transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="#F5F5F5"
                      strokeWidth="12"
                      fill="none"
                    />
                    <motion.circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="#8B5CF6"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={377}
                      strokeDashoffset={377 * (1 - 0.94)}
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: 377 }}
                      animate={{ strokeDashoffset: 377 * (1 - 0.94) }}
                      transition={{ duration: 2, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-3xl font-bold text-[#8B5CF6]">94%</div>
                    <div className="text-xs text-[#000000] opacity-60">Compliance</div>
                  </div>
                </div>
              </div>

              {/* AI-Powered Insights */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 bg-[#F5F0FF] border border-[#8B5CF6]/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                    <span className="text-sm text-[#000000] opacity-80">AI PII Detection</span>
                  </div>
                  <span className="text-sm text-[#8B5CF6] font-semibold">2,847 flagged</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#EAF7F0] border border-[#219E4A] rounded-lg">
                  <span className="text-sm text-[#000000] opacity-80">GDPR Compliance</span>
                  <span className="text-sm text-[#219E4A] font-semibold">98% Ready</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#F0F7FB] border border-[#0060b4] rounded-lg">
                  <span className="text-sm text-[#000000] opacity-80">Legal Hold Active</span>
                  <span className="text-sm text-[#0060b4] font-semibold">12 Cases</span>
                </div>
              </div>

              <div className="bg-[#8B5CF6] text-white p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4" />
                  <div className="text-sm opacity-90">AI-Powered Insights</div>
                </div>
                <div className="text-lg font-bold">47.2M Emails Analyzed</div>
                <div className="text-xs opacity-80">Semantic search ready · Teams threads indexed</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}