import { Button } from "../ui/button";
import { Send, ArrowRight } from "lucide-react";

interface FinalCTASectionProps {
  onNavigate?: (page: string) => void;
}

export function FinalCTASection({ onNavigate }: FinalCTASectionProps) {
  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20" style={{ backgroundColor: '#fffbeb' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full mb-5 sm:mb-6" style={{ backgroundColor: '#fef3c7' }}>
            <Send className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: '#FBC300' }} />
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-5 sm:mb-6 leading-tight text-gray-900">
            Start Sending in Minutes
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-gray-700 leading-relaxed">
            Join Indian enterprises who trust M3C.quantum for DPDPA-compliant, reliable email delivery. 
            Get 5,000 free emails every month — no credit card required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
            <Button 
              className="h-12 sm:h-13 text-white hover:opacity-90 text-base sm:text-lg px-6 sm:px-8"
              style={{ backgroundColor: '#F54900' }}
              onClick={() => onNavigate && onNavigate('contact?service=m3c')}
            >
              Get Started Free
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            <Button 
              variant="outline" 
              className="h-12 sm:h-13 border-2 bg-white font-semibold shadow-lg text-base sm:text-lg px-6 sm:px-8 transition-transform duration-150 hover:scale-105 hover:bg-[#F54900] hover:text-white text-[#F54900]"
              style={{ borderColor: '#F54900' }}
              onClick={() => onNavigate && onNavigate('contact?service=m3c')}
            >
              Schedule Demo
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#F54900' }}></span>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#F54900' }}></span>
              <span>5,000 free emails/month forever</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#F54900' }}></span>
              <span>DPDPA-ready infrastructure</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#F54900' }}></span>
              <span>Setup in 5 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}