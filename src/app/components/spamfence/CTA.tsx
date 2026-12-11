import { Button } from "../ui/button";
import { ArrowRight, FileSearch } from "lucide-react";

interface CTAProps {
  onNavigate?: (page: string) => void;
}

export function CTA({ onNavigate }: CTAProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F5F9F7] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-2xl p-6 sm:p-8 md:p-10 lg:p-12">
            {/* Top accent bar */}
            <div className="w-20 sm:w-24 h-1 bg-[#11a958] mx-auto mb-5 sm:mb-6 rounded-full"></div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-5 sm:mb-6 font-bold text-gray-900 leading-tight">
              Experience the Future of Email Security
            </h2>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-[#726e6e] leading-relaxed">
              Request a demo or free assessment today and see how SpamFence™ Email Security 
              can protect your organization from threats that traditional filters miss.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
              <Button className="h-12 sm:h-13 bg-[#11a958] text-white hover:shadow-2xl transition-all duration-150 font-bold text-base sm:text-lg px-6 sm:px-8 border-2 border-[#11a958]" onClick={() => onNavigate?.("contact?service=SpamFence")}>
                Request Demo
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button variant="outline" className="h-12 sm:h-13 border-2 border-[#11a958] text-[#11a958] hover:bg-[#11a958] hover:text-white font-bold text-base sm:text-lg px-6 sm:px-8 shadow-lg hover:shadow-xl transition-all duration-150" onClick={() => onNavigate?.("contact?service=SpamFence")}>
                <FileSearch className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                Free Assessment
              </Button>
            </div>
            
            <div className="pt-5 sm:pt-6 border-t-2 border-gray-200">
              <p className="text-sm sm:text-base text-[#726e6e] leading-relaxed">
                Questions? Contact our sales team at <a href="mailto:sales@netgainstechnologies.com" className="text-[#11a958] font-bold hover:underline">sales@netgainstechnologies.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}