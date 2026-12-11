import { ArrowRight, Calendar, FileText, Phone } from "lucide-react";
import { Button } from "../ui/button";

interface SolutionsCTAProps {
  onNavigate?: (page: string) => void;
}

export function SolutionsCTA({ onNavigate }: SolutionsCTAProps) {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#EAF4FB] relative overflow-hidden border-t border-gray-200">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0060b4]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#089949]/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Content */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 text-gray-900 leading-tight">
              Ready to Find Your Perfect Solution?
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed">
              Let our experts help you choose the right solution for your business needs.
            </p>
          </div>

          {/* CTA Options */}
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <div
              onClick={() => onNavigate?.('contact')}
              className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#0060b4] hover:shadow-xl transition-all cursor-pointer"
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#0060b4' }}
              >
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl mb-2 text-gray-900 font-semibold">Get Custom Quote</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Receive a tailored proposal based on your requirements
              </p>
              <div className="flex items-center justify-center gap-2 text-[#0060b4] text-sm font-medium">
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div
              onClick={() => onNavigate?.('contact')}
              className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#089949] hover:shadow-xl transition-all cursor-pointer"
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#089949' }}
              >
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl mb-2 text-gray-900 font-semibold">Schedule Demo</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                See our solutions in action with a live demo
              </p>
              <div className="flex items-center justify-center gap-2 text-[#089949] text-sm font-medium">
                <span>Book Demo</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <div
              className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#226DB4] hover:shadow-xl transition-all cursor-pointer"
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#226DB4' }}
              >
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl mb-2 text-gray-900 font-semibold">Talk to Expert</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Speak with a solutions architect today
              </p>
              <a href="tel:+912248966000" className="flex items-center justify-center gap-2 text-[#226DB4] text-sm font-medium">
                <span>+91 22 4896 6000</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Primary CTA Button */}
          <div>
            <Button
              onClick={() => onNavigate?.('contact')}
              size="lg"
              className="bg-[#0060b4] text-white hover:bg-[#004d8f] px-8 sm:px-12 py-5 sm:py-6 text-base sm:text-lg h-auto shadow-xl inline-flex items-center gap-3"
            >
              Start Your Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
            <p className="text-gray-600 text-sm mt-4">
              Free consultation • No credit card required • 30-day money-back guarantee
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
