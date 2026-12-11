import { ArrowRight, Shield, CheckCircle2 } from "lucide-react";

interface CTAProps {
  onNavigate?: (page: string) => void;
}

export function CTA({ onNavigate }: CTAProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-[#1d71b7] to-[#155a94] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14 shadow-2xl relative overflow-hidden border-4 border-white">
            {/* Decorative corner accents */}
            <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-60 h-60 sm:w-80 sm:h-80 bg-[#e52c6f]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10">
                {/* Icon */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg border-2 border-white/30">
                  <Shield className="w-10 h-10 sm:w-12 sm:h-12 text-white drop-shadow-md" />
                </div>

                {/* Content */}
                <div className="flex-1 text-center lg:text-left">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-3 sm:mb-4 text-white leading-tight">
                    Ready to Secure Your Applications?
                  </h2>
                  <p className="text-base sm:text-lg md:text-xl text-white/95 mb-6 sm:mb-8 max-w-2xl leading-relaxed">
                    Join hundreds of enterprises protecting their digital assets with WAFence. Get started with a personalized demo and see how we can secure your web applications and APIs.
                  </p>

                  {/* Benefits */}
                  <div className="grid sm:grid-cols-2 gap-2 sm:gap-3 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
                    {[
                      "24/7 Enterprise Support",
                      "Zero-Touch Deployment",
                      "30-Day Money-Back Guarantee",
                      "Free Migration Assistance",
                    ].map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 sm:gap-3 text-white/95"
                      >
                        <div className="bg-[#089949] rounded-full p-1 flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-sm sm:text-base">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                    <button
                      onClick={() => onNavigate?.('contact?service=wafence')}
                      className="h-12 sm:h-13 bg-[#e52c6f] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:bg-[#c7245d] transition-all duration-150 border-2 border-[#e52c6f] text-sm sm:text-base"
                    >
                      <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                      Request Security Assessment
                    </button>
                    <button
                      onClick={() => onNavigate?.('contact?service=wafence')}
                      className="h-12 sm:h-13 bg-white text-[#1d71b7] border-2 border-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-all duration-150 text-sm sm:text-base"
                    >
                      Talk to Sales
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}