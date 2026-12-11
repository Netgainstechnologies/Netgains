import { Button } from "../ui/button";
import { Shield, Lock } from "lucide-react";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import spamFenceLogo from "@/assets/ec50fffbc610fb8376fa07d4eac0a9d736a3d2f7.png";

interface HeroDLPProps {
  onNavigate?: (page: string) => void;
}

export function HeroDLP({ onNavigate }: HeroDLPProps) {
  return (
    <section className="relative overflow-hidden bg-[#F2F7FB] pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="inline-flex items-center gap-2 bg-[#E5EEF7] text-[#0060b4] px-3 sm:px-4 py-2 rounded-full w-fit text-xs sm:text-sm">
              <Lock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>AI-Powered Data Loss Prevention</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight">
              Prevent Data Leaks Before They Happen
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-900 leading-tight">
              Outbound Email Protection with AI DLP
            </p>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              SpamFence™ AI DLP uses advanced behavioral analytics and content inspection 
              to stop sensitive data from leaving your organization through email, 
              ensuring compliance with SOC 2 and ISO 27001 requirements.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-2 sm:px-3 py-1 bg-[#E5EEF7] text-[#0060b4] border border-[#C0D6E8] text-xs sm:text-sm">
                <Shield className="w-3 h-3 mr-1" />
                SOC 2 Compliant
              </Badge>
              <Badge variant="secondary" className="px-2 sm:px-3 py-1 bg-[#E5EEF7] text-[#0060b4] border border-[#C0D6E8] text-xs sm:text-sm">
                <Shield className="w-3 h-3 mr-1" />
                ISO 27001
              </Badge>
              <Badge variant="secondary" className="px-2 sm:px-3 py-1 bg-[#F5E8BD] text-gray-700 border border-[#E9C874] text-xs sm:text-sm">
                Data Protection Standards
              </Badge>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button 
                size="lg" 
                className="bg-[#0060b4] hover:bg-[#004d91] text-white w-full sm:w-auto transition-all duration-150 min-h-[48px]"
                onClick={() => onNavigate?.("contact?service=dlp")}
              >
                Request Demo
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-[#0060b4] text-[#0060b4] hover:bg-[#E5EEF7] hover:text-[#0060b4] bg-white w-full sm:w-auto transition-all duration-150 min-h-[48px]"
                onClick={() => onNavigate?.("contact?service=dlp")}
              >
                Free Assessment
              </Button>
            </div>
          </div>
          
          <div className="relative mt-8 lg:mt-0">
            {/* Hero Image - Right Column */}
            <div className="flex items-center justify-center">
            </div>
            
            <div className="relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-2xl border border-[#C0D6E8]">
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-[#E5EEF7] rounded-lg sm:rounded-xl p-4 sm:p-6 border border-[#C0D6E8]">
                  <h3 className="text-base sm:text-lg md:text-xl mb-3 sm:mb-4 text-[#0060b4] font-semibold">Data Protection Flow</h3>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0060b4] rounded-full flex items-center justify-center text-white flex-shrink-0 text-sm sm:text-base font-bold">1</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-gray-900">User sends email with attachment</p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#C0D6E8] ml-4 sm:ml-5 h-4 sm:h-6"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0060b4] rounded-full flex items-center justify-center text-white flex-shrink-0 text-sm sm:text-base font-bold">2</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-gray-900">AI scans for sensitive data (PII, PHI, PCI)</p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#C0D6E8] ml-4 sm:ml-5 h-4 sm:h-6"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0060b4] rounded-full flex items-center justify-center text-white flex-shrink-0 text-sm sm:text-base font-bold">3</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-gray-900">Policy enforcement (block/encrypt/alert)</p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#C0D6E8] ml-4 sm:ml-5 h-4 sm:h-6"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-600 rounded-full flex items-center justify-center text-white flex-shrink-0 font-bold">✓</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-gray-900">Safe delivery or remediation</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-3 sm:gap-4 text-center">
                  <div className="bg-[#E5EEF7] rounded-lg p-3 sm:p-4 border border-[#C0D6E8]">
                    <div className="text-lg sm:text-xl md:text-2xl text-[#0060b4] mb-1 font-bold">99.9%</div>
                    <div className="text-xs sm:text-sm text-gray-600">Accuracy</div>
                  </div>
                  <div className="bg-[#F9F2DD] rounded-lg p-3 sm:p-4 border border-[#E9C874]">
                    <div className="text-lg sm:text-xl md:text-2xl text-gray-800 mb-1 font-bold">{'<1ms'}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Scan Time</div>
                  </div>
                  <div className="bg-[#E5EEF7] rounded-lg p-3 sm:p-4 border border-[#C0D6E8]">
                    <div className="text-lg sm:text-xl md:text-2xl text-[#0060b4] mb-1 font-bold">0.01%</div>
                    <div className="text-xs sm:text-sm text-gray-600">False Positive</div>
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