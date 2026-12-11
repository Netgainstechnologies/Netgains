import { Button } from "../ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface TroveCTAProps {
  onNavigate?: (page: string) => void;
}

export function TroveCTA({ onNavigate }: TroveCTAProps) {
  const benefits = [
    "30-day free trial with full features",
    "No credit card required to start",
    "Free migration from existing archives",
    "24/7 expert support included"
  ];

  return (
    <section className="py-20 bg-[#0060b4] relative overflow-hidden">
      {/* Background decorative elements removed for flat design */}
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl text-white mb-6">
            Start Archiving Your Emails Today
          </h2>
          <p className="text-xl text-white opacity-90 mb-8 max-w-2xl mx-auto">
            Protect your business, meet compliance requirements, and gain peace of mind 
            with enterprise-grade email archiving.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-[#CE2232] hover:bg-[#B01D2A] text-white shadow-xl"
              onClick={() => onNavigate?.("contact?service=trove")}
            >
              Start Free 30-Day Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white bg-white text-[#0974B0] hover:bg-[#F5F5F5] hover:text-[#0974B0] font-semibold shadow-lg"
              onClick={() => onNavigate?.("contact?service=trove")}
            >
              Schedule a Demo
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 text-white">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#219E4A]" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}