import { Button } from "../ui/button";
import { FileSignature, Lock, Mail, Shield } from "lucide-react";
import { Badge } from "../ui/badge";
import { ArrowRight } from "lucide-react";

interface HeroESignerProps {
  onNavigate?: (page: string) => void;
}

export function HeroESigner({ onNavigate }: HeroESignerProps) {
  return (
    <section className="relative overflow-hidden bg-[#EAF4FB] pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="inline-flex items-center gap-2 bg-[#1E88C8] text-white px-3 sm:px-4 py-2 rounded-full w-fit text-xs sm:text-sm shadow-md">
              <FileSignature className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Digital Contract & Mailing Software</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1F2937] leading-tight">
              Sign, Encrypt, Deliver — All in a Flash
            </h1>
            
            <p className="text-xl sm:text-2xl text-[#1E88C8] leading-tight">
              with NetGains eSigner.NET
            </p>
            
            <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
              NetGains eSigner.NET is a powerful web-based digital contract and mailing solution designed for seamless accessibility and high-volume processing. Capable of sending up to <span className="font-semibold text-[#1E88C8]">60,000 contracts per hour</span> via a dedicated SMTP Gateway, it removes dependency on MS Outlook/Express while ensuring enterprise-grade encryption and secure document archival.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-2 sm:px-3 py-1 bg-[#EAF4FB] text-[#1E88C8] border border-[#E5E7EB] text-xs sm:text-sm">
                <Shield className="w-3 h-3 mr-1" />
                Enterprise-Grade Encryption
              </Badge>
              <Badge variant="secondary" className="px-2 sm:px-3 py-1 bg-[#EAF4FB] text-[#1E88C8] border border-[#E5E7EB] text-xs sm:text-sm">
                <Mail className="w-3 h-3 mr-1" />
                60K Contracts/Hour
              </Badge>
              <Badge variant="secondary" className="px-2 sm:px-3 py-1 bg-[#EAF4FB] text-[#8BC53F] border border-[#E5E7EB] text-xs sm:text-sm">
                <Lock className="w-3 h-3 mr-1" />
                Class III Certificates
              </Badge>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button 
                size="lg" 
                className="bg-[#1E88C8] hover:bg-[#176fa5] text-white w-full sm:w-auto shadow-md transition-all duration-150 min-h-[48px]"
                onClick={() => onNavigate?.("contact?service=esigner")}
              >
                Request Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-[#1E88C8] text-[#1E88C8] hover:bg-[#EAF4FB] hover:text-[#0060b4] w-full sm:w-auto transition-all duration-150 min-h-[48px]"
                onClick={() => {
                  const element = document.getElementById('features');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Explore Features
              </Button>
            </div>
          </div>
          
          <div className="relative mt-8 lg:mt-0">
            <div 
              className="relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border border-[#E5E7EB]"
              role="img"
              aria-label="Automated digital signature workflow diagram for enterprise bulk document processing"
            >
              <div className="space-y-4 sm:space-y-6">
                {/* Signing Flow Visualization */}
                <div className="bg-[#EAF4FB] rounded-xl p-4 sm:p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg sm:text-xl mb-3 sm:mb-4 text-[#1E88C8]">Document Signing Flow</h2>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center text-[#1E88C8] border border-[#E5E7EB] flex-shrink-0 text-sm sm:text-base" aria-label="Step 1">1</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-[#1F2937]">Upload contracts (PDF, HTML, TXT)</p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#E5E7EB] ml-4 sm:ml-5 h-4 sm:h-6" aria-hidden="true"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center text-[#1E88C8] border border-[#E5E7EB] flex-shrink-0 text-sm sm:text-base" aria-label="Step 2">2</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-[#1F2937]">Sign & encrypt with Class III certs</p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#E5E7EB] ml-4 sm:ml-5 h-4 sm:h-6" aria-hidden="true"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center text-[#1E88C8] border border-[#E5E7EB] flex-shrink-0 text-sm sm:text-base" aria-label="Step 3">3</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-[#1F2937]">Deliver via SMTP Gateway at scale</p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#E5E7EB] ml-4 sm:ml-5 h-4 sm:h-6" aria-hidden="true"></div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#8BC53F] rounded-full flex items-center justify-center text-white flex-shrink-0" aria-label="Complete">✓</div>
                      <div className="flex-1">
                        <p className="text-sm sm:text-base text-[#1F2937]">Archive & track delivery status</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 text-center">
                  <div className="bg-[#EAF4FB] rounded-lg p-3 sm:p-4 border border-[#E5E7EB]">
                    <div className="text-xl sm:text-2xl text-[#1E88C8] mb-1">60K</div>
                    <div className="text-xs sm:text-sm text-[#6B7280]">Per Hour</div>
                  </div>
                  <div className="bg-[#EAF4FB] rounded-lg p-3 sm:p-4 border border-[#E5E7EB]">
                    <div className="text-xl sm:text-2xl text-[#1E88C8] mb-1">100%</div>
                    <div className="text-xs sm:text-sm text-[#6B7280]">Web-Based</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 sm:p-4 border border-[#E5E7EB]">
                    <div className="text-xl sm:text-2xl text-[#8BC53F] mb-1">Class III</div>
                    <div className="text-xs sm:text-sm text-[#6B7280]">Certificates</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -top-4 -right-4 bg-[#8BC53F] text-white px-4 py-2 rounded-full shadow-lg transform rotate-12 hidden lg:block">
              <div className="text-xs font-semibold">Secure & Compliant</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}