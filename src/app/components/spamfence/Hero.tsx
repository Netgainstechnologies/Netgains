import { Button } from "../ui/button";
import { Shield, AlertTriangle } from "lucide-react";
import { Badge } from "../ui/badge";
import emailDiagram from "@/assets/564e75b7e6c9aa35068fa459d802c4879ce92cc0.png";
import spamFenceLogo from "@/assets/ec50fffbc610fb8376fa07d4eac0a9d736a3d2f7.png";

interface HeroProps {
  onNavigate?: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#bad3c1]/20 to-white pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-24 md:pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
            <div className="inline-flex items-center gap-2 bg-[#ee292c]/10 border-2 border-[#ee292c]/30 text-[#ee292c] px-3 sm:px-4 py-2 sm:py-2.5 rounded-full w-fit shadow-sm">
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="font-semibold text-xs sm:text-sm md:text-base">AI-Powered Email Security & Threat Protection</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight">
              Block What Others Miss
              <span className="sr-only">- AI Email Security</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium leading-snug">
              Detect Phishing Beyond SPF, DKIM & DMARC
            </p>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              SpamFence™ uses AI-driven behavioral analysis to catch sophisticated 
              phishing and spam attacks from compromised trusted services — 
              even when traditional security headers pass all checks.
            </p>
            
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Badge variant="secondary" className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#11a958]/10 border border-[#11a958]/30 text-[#11a958] hover:bg-[#11a958]/20 text-xs sm:text-sm">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                SOC 2 Compliant
              </Badge>
              <Badge variant="secondary" className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#11a958]/10 border border-[#11a958]/30 text-[#11a958] hover:bg-[#11a958]/20 text-xs sm:text-sm">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                ISO 27001
              </Badge>
              <Badge variant="secondary" className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#bad3c1]/40 border border-[#11a958]/20 text-gray-700 hover:bg-[#bad3c1]/60 text-xs sm:text-sm">
                Zero Trust Architecture
              </Badge>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
              <Button size="lg" className="bg-[#11a958] hover:bg-[#11a958]/90 text-white shadow-lg hover:shadow-xl transition-all w-full sm:w-auto" onClick={() => onNavigate?.("contact?service=SpamFence")}>
                Request Demo
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-[#ee8880] text-[#ee292c] hover:bg-[#ee8880]/10 hover:border-[#ee292c] hover:text-[#ee292c] w-full sm:w-auto" onClick={() => onNavigate?.("contact?service=SpamFence")}>
                Free Assessment
              </Button>
            </div>
          </div>
          
          <div className="relative order-first lg:order-last">
            {/* SpamFence Logo above the box */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <button onClick={() => onNavigate?.("about")} className="cursor-pointer">
                <img 
                  src={spamFenceLogo} 
                  alt="SpamFence Logo" 
                  className="w-24 h-24 sm:w-32 sm:h-32"
                />
              </button>
            </div>
            
            <div className="relative bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl border-2 border-[#bad3c1]">
              <img 
                src={emailDiagram} 
                alt="SpamFence AI email filtering process diagram" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}