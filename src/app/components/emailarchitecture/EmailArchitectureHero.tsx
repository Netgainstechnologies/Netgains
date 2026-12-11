import { Button } from "../ui/button";
import { Server, Shield, Zap, CheckCircle2 } from "lucide-react";
import { Badge } from "../ui/badge";

interface EmailArchitectureHeroProps {
  onNavigate?: (page: string) => void;
}

export function EmailArchitectureHero({ onNavigate }: EmailArchitectureHeroProps) {
  return (
    <section className="relative bg-white py-16 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="flex flex-wrap justify-center items-center gap-3 mb-6">
              <Badge className="bg-white text-[#0060b4] border-[#0060b4]/20 hover:bg-white w-fit">
                <Server className="w-4 h-4 mr-2" />
                Enterprise Infrastructure
              </Badge>
              <Badge className="bg-white text-[#0060b4] border-[#0060b4]/20 hover:bg-white w-fit">
                <Shield className="w-4 h-4 mr-2" />
                Industry Standard Architecture
              </Badge>
            </div>
            
            <h1 className="text-5xl md:text-6xl mb-6">
              Email Delivery Infrastructure
              <span className="block text-[#0060b4]">Built Right From The Ground Up</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Our traffic-segmented architecture follows the same proven model used by Microsoft 365, Amazon SES, SendGrid, and Mailgun. 
              Because different email types require different infrastructure to deliver reliably at scale.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="bg-[#0060b4] hover:bg-[#0060b4]/90 text-lg px-8"
                onClick={() => onNavigate?.("emailarchitecturedocs")}
              >
                View Architecture
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#0060b4] text-[#0060b4] hover:bg-[#E6F2FF] hover:text-[#0060b4] text-lg px-8"
                onClick={() => onNavigate?.("contact?service=emailarchitecture")}
              >
                Contact Sales
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0060b4]" />
                <span>99.99% Uptime SLA</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0060b4]" />
                <span>Isolated Traffic Flows</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0060b4]" />
                <span>IP Reputation Protection</span>
              </div>
            </div>
          </div>
          
          {/* Visual Architecture Overview */}
          <div className="mt-16">
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-[#0060b4]/20">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Business Email */}
                <div className="bg-[#E6F2FF] rounded-2xl p-6 border-2 border-[#0060b4]/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Server className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg">Business Email</h3>
                      <p className="text-sm text-gray-600">OfficeConnect</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>Multi-protocol (IMAP, MAPI, EWS)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>Real-time sync</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>High inbox rate</span>
                    </div>
                  </div>
                </div>

                {/* Transactional Email */}
                <div className="bg-[#E6F2FF] rounded-2xl p-6 border-2 border-[#0060b4]/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg">Transactional</h3>
                      <p className="text-sm text-gray-600">M3C.quantum</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>OTP delivery: 5-10 seconds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>SLA-driven routing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>Protected IP pools</span>
                    </div>
                  </div>
                </div>

                {/* Promotional Email */}
                <div className="bg-[#E6F2FF] rounded-2xl p-6 border-2 border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Server className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg">Promotional</h3>
                      <p className="text-sm text-gray-600">M3C.promo</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>High-volume: 10 crore+ emails</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>Throttling management</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span>Isolated IP reputation</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="inline-flex items-center gap-2 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20">
                  <Shield className="w-5 h-5" />
                  <span>Completely Segregated Infrastructure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}