import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface LandingCTAProps {
  onNavigate?: (page: string) => void;
}

export function LandingCTA({ onNavigate }: LandingCTAProps) {
  return (
    <section id="cta-section" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#CEE6F3] via-[#E3F2FD] to-[#CEE6F3] text-gray-900 relative">
      
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#226DB4]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#089949]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23226DB4' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.15 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#226DB4]/20 text-[#226DB4] px-4 py-2 rounded-full mb-5 sm:mb-6 text-sm font-medium shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#089949] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#089949]"></span>
              </span>
              <span>Trusted by 500+ Leading Enterprises</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
            >
              <span className="text-[#1a365d]">Ready to Transform Your</span>
              <br />
              <span className="text-[#226DB4]">
                Enterprise Cloud Journey?
              </span>
            </motion.h2>
            
            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.2 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl text-[#2d3748] mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Experience enterprise-grade cloud solutions with 99.99% uptime, ISO 27001 certification, and complete India data residency. Get started with a free consultation and migration support.
            </motion.p>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.15 }}
              className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 text-sm md:text-base"
            >
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full border border-[#089949]/20 shadow-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#089949]" />
                <span className="text-[#2d3748] font-medium text-xs sm:text-sm md:text-base">No Credit Card</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full border border-[#089949]/20 shadow-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#089949]" />
                <span className="text-[#2d3748] font-medium text-xs sm:text-sm md:text-base">Free Migration</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full border border-[#089949]/20 shadow-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#089949]" />
                <span className="text-[#2d3748] font-medium text-xs sm:text-sm md:text-base">24/7 Support</span>
              </div>
            </motion.div>

            {/* Primary CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.15 }}
            >
              <motion.button
                onClick={() => onNavigate?.('contact')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="group bg-[#226DB4] text-white px-6 sm:px-8 md:px-12 py-3 sm:py-4 min-h-[48px] rounded-xl text-base md:text-lg font-bold hover:bg-[#1B5A94] transition-all duration-150 shadow-lg hover:shadow-xl inline-flex items-center gap-2 sm:gap-3"
              >
                Start Your Free Consultation
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform duration-150" />
              </motion.button>
            </motion.div>

            {/* Additional Info */}
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.15 }}
              className="text-[#2d3748]/80 text-xs sm:text-sm mt-4 flex items-center justify-center gap-2 flex-wrap"
            >
              <span>✓ Expert consultation</span>
              <span className="hidden sm:inline">•</span>
              <span>✓ Custom recommendations</span>
              <span className="hidden sm:inline">•</span>
              <span>✓ Start in 48 hours</span>
            </motion.p>

            {/* Stats Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.15 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#226DB4]/20"
            >
              <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-10 max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 text-[#1a365d]">10+</div>
                  <div className="text-xs sm:text-sm text-[#2d3748]">Years Excellence</div>
                </div>
                <div className="text-center border-x border-[#226DB4]/20">
                  <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 text-[#1a365d]">500+</div>
                  <div className="text-xs sm:text-sm text-[#2d3748]">Enterprise Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 text-[#1a365d]">99.99%</div>
                  <div className="text-xs sm:text-sm text-[#2d3748]">Uptime SLA</div>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}