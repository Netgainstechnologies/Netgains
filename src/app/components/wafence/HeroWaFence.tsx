import { ArrowRight, Shield, Globe, Lock, Activity } from "lucide-react";

interface HeroWaFenceProps {
  onNavigate?: (page: string) => void;
}

export function HeroWaFence({ onNavigate }: HeroWaFenceProps) {
  return (
    <section className="relative bg-white pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 bg-[#1d71b7]/10 border border-[#1d71b7]/20 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-[#1d71b7]" />
                <span className="text-xs sm:text-sm text-gray-900">Web Application Firewall</span>
              </div>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 text-gray-900 leading-tight">
                Secure Your Digital Assets with{" "}
                <span className="text-[#1d71b7]">NetGains WAFence</span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Enterprise-grade Web Application Firewall (WAF) designed to protect web applications and APIs from external threats. Real-time threat detection, customizable rules, and proactive mitigation ensure your digital assets remain secure and resilient.
              </p>

              {/* Key Features List */}
              <div className="grid sm:grid-cols-2 gap-3 mb-6 sm:mb-8">
                {[
                  "OWASP Top 10 Protection",
                  "DDoS Mitigation",
                  "AI-Powered Detection",
                  "Zero-Day Defense"
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#089949] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={() => onNavigate?.('contact?service=wafence')}
                  title="Request a demo of WAFence Web Application Firewall"
                  aria-label="Request a demo of WAFence Web Application Firewall"
                  className="bg-[#e52c6f] text-white px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-150 border-2 border-[#e52c6f]"
                >
                  Request Demo
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    const featuresSection = document.getElementById('features');
                    featuresSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  title="Explore WAFence features and capabilities"
                  aria-label="Explore WAFence features and capabilities"
                  className="bg-white text-[#1d71b7] border-2 border-[#1d71b7] px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-all duration-150"
                >
                  Explore Features
                  <Activity className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block mt-8 lg:mt-0">
              <div className="relative w-full h-[450px] flex items-center justify-center">
                {/* Central Shield - Main Focus */}
                <div 
                  className="absolute z-20 w-40 h-40 lg:w-48 lg:h-48 bg-gradient-to-br from-[#e52c6f] to-[#c7245d] rounded-2xl lg:rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white"
                  role="img"
                  aria-label="WAFence security shield and API protection diagram"
                >
                  <Shield className="w-20 h-20 lg:w-24 lg:h-24 text-white" />
                </div>

                {/* Web Apps - Top Left */}
                <div className="absolute top-8 left-8 bg-white p-4 lg:p-5 rounded-xl shadow-xl border-2 border-[#1d71b7]">
                  <Globe className="w-8 h-8 lg:w-10 lg:h-10 text-[#1d71b7] mb-2" />
                  <p className="text-xs sm:text-sm text-gray-900">Web Apps</p>
                </div>

                {/* APIs - Top Right */}
                <div className="absolute top-8 right-8 bg-white p-4 lg:p-5 rounded-xl shadow-xl border-2 border-[#1d71b7]">
                  <Activity className="w-8 h-8 lg:w-10 lg:h-10 text-[#1d71b7] mb-2" />
                  <p className="text-xs sm:text-sm text-gray-900">APIs</p>
                </div>

                {/* Blocked Threats - Bottom */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white p-4 lg:p-5 rounded-xl shadow-xl border-2 border-[#e52c6f]">
                  <Lock className="w-8 h-8 lg:w-10 lg:h-10 text-[#e52c6f] mb-2" />
                  <p className="text-xs sm:text-sm text-gray-900">Threats Blocked</p>
                </div>

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  <line
                    x1="25%" y1="20%" x2="50%" y2="50%"
                    stroke="#1d71b7"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  <line
                    x1="75%" y1="20%" x2="50%" y2="50%"
                    stroke="#1d71b7"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                  <line
                    x1="50%" y1="70%" x2="50%" y2="50%"
                    stroke="#e52c6f"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                </svg>

                {/* Decorative Circles */}
                <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-[#1d71b7]/5 rounded-full blur-2xl" />
                <div className="absolute bottom-1/3 left-1/4 w-40 h-40 bg-[#e52c6f]/5 rounded-full blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}