import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Cloud, Shield, Users, CheckCircle2 } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface Microsoft365HeroProps {
  onNavigate?: (page: string) => void;
}

export function Microsoft365Hero({ onNavigate }: Microsoft365HeroProps) {
  return (
    <section className="relative pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gray-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 w-fit">
                  <Cloud className="w-4 h-4 mr-2" />
                  Cloud-Powered
                </Badge>
                <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 w-fit">
                  <Shield className="w-4 h-4 mr-2" />
                  Enterprise Security
                </Badge>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6">
                <span className="text-[#0060b4]">Microsoft 365</span>
              </h1>
              
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 sm:mb-6 text-gray-800 leading-tight">
                Premium productivity suite for your business
              </p>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Get the complete Microsoft 365 experience with Exchange Online, Teams, Office apps, 
                OneDrive, and enterprise-grade security — all managed by NetGains with local Indian support.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                <Button 
                  size="lg" 
                  className="bg-[#0060b4] hover:shadow-lg transition-all duration-150 min-h-[48px]"
                  onClick={() => onNavigate?.('contact?service=microsoft365v2')}
                >
                  Get Microsoft 365
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#0060b4] text-[#0060b4] hover:shadow-md transition-all duration-150 min-h-[48px]"
                  onClick={() => onNavigate?.('#pricing')}
                >
                  Compare Plans
                </Button>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                Free migration assistance • 24×7 support • Hosted in India
              </p>
              
              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-[#0060b4]" />
                  <span className="text-xs sm:text-sm">Microsoft CSP Partner</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0060b4]" />
                  <span className="text-xs sm:text-sm">24×7 Support</span>
                </div>
              </div>
            </div>
            
            <div className="relative lg:block hidden">
              <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8 border border-gray-200">
                <div className="space-y-5 sm:space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.5 3v8.5H3V3h8.5zm0 18H3v-8.5h8.5V21zm9.5 0h-8.5v-8.5H21V21zm0-18v8.5h-8.5V3H21z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg text-gray-900">Microsoft 365 Business</h3>
                      <p className="text-xs sm:text-sm text-gray-500">Complete productivity suite</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Outlook, Word, Excel, PowerPoint</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Microsoft Teams collaboration</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">1TB OneDrive cloud storage</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Advanced threat protection</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Mobile apps for iOS & Android</span>
                    </div>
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