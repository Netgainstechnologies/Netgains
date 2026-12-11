import { Button } from "../ui/button";
import { ArrowRight, FileSearch } from "lucide-react";

interface CTAProps {
  onNavigate?: (page: string) => void;
}

export function CTA({ onNavigate }: CTAProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-5 sm:mb-6 leading-tight text-gray-900">
            Don't Let Data Leaks Compromise Your Business
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-gray-700 leading-relaxed">
            Request a demo or free DLP assessment today and see how SpamFence™ AI DLP 
            can protect your sensitive data from leaving your organization.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
            <Button 
              className="h-12 sm:h-13 bg-[#0060b4] text-white hover:bg-[#004d91] text-base sm:text-lg px-6 sm:px-8"
              onClick={() => onNavigate?.("contact?service=dlp")}
            >
              Request Demo
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            <Button 
              variant="outline" 
              className="h-12 sm:h-13 border-2 border-[#0060b4] bg-white text-gray-900 font-semibold shadow-lg transition-transform duration-150 hover:scale-105 text-base sm:text-lg px-6 sm:px-8"
              onClick={() => onNavigate?.("contact?service=dlp")}
            >
              <FileSearch className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
              Free DLP Assessment
            </Button>
          </div>
          
          <a href="&#109;&#97;&#105;&#108;&#116;&#111;&#58;&#115;&#97;&#108;&#101;&#115;&#64;&#110;&#101;&#116;&#103;&#97;&#105;&#110;&#115;&#116;&#101;&#99;&#104;&#110;&#111;&#108;&#111;&#103;&#105;&#101;&#115;&#46;&#99;&#111;&#109;" className="text-gray-700 text-sm sm:text-base leading-relaxed block">
            Questions? Contact our sales team at <span className="text-[#0060b4] underline">sales@netgainstechnologies.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}