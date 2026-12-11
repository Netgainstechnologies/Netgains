import { Button } from "../ui/button";
import { ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";

interface EmailArchitectureCTAProps {
  onNavigate?: (page: string) => void;
}

export function EmailArchitectureCTA({ onNavigate }: EmailArchitectureCTAProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#E6F2FF] rounded-3xl p-12 md:p-16 shadow-lg relative overflow-hidden border border-[#0060b4]/20">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[#E6F2FF]/30 rounded-3xl"></div>

            <div className="relative z-10">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                  Start Sending Email
                  <span className="block text-[#0060b4]">The Right Way</span>
                </h2>
                <p className="text-xl text-gray-700">
                  Traffic segregation isn't optional — it's essential for maintaining delivery performance and sender reputation at scale.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white rounded-2xl p-6 border border-[#0060b4]/20">
                  <div className="w-12 h-12 bg-[#0060b4]/10 rounded-xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">Business Email</h3>
                  <p className="text-gray-600">Fast, clean, and inbox-optimized for your team communication</p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-[#0060b4]/20">
                  <div className="w-12 h-12 bg-[#0060b4]/10 rounded-xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">Transactional</h3>
                  <p className="text-gray-600">Sub-10-second OTP delivery with 99.99% uptime SLA</p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-[#0060b4]/20">
                  <div className="w-12 h-12 bg-[#0060b4]/10 rounded-xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">Promotional</h3>
                  <p className="text-gray-600">Scale to 10 crore+ emails without impacting other traffic</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-[#0060b4] text-white hover:bg-[#0060b4]/90 text-sm sm:text-base md:text-lg px-3 sm:px-6 md:px-8 whitespace-normal"
                  onClick={() => onNavigate?.("contact?service=emailarchitecture")}
                >
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  <span>Talk to Our Sales Team</span>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-[#0060b4] bg-white text-[#0060b4] font-semibold shadow-lg text-sm sm:text-base md:text-lg px-3 sm:px-6 md:px-8 hover:bg-[#E6F2FF] hover:text-[#0060b4] whitespace-normal"
                  onClick={() => onNavigate?.("emailarchitecturedocs")}
                >
                  <span>View Technical Documentation</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 flex-shrink-0" />
                </Button>
              </div>

              <div className="mt-12 pt-8 border-t border-[#0060b4]/20 text-center">
                <p className="text-gray-700 mb-4">Trusted by businesses processing billions of emails monthly</p>
                <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0060b4]" />
                    <span>99.99% Uptime SLA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0060b4]" />
                    <span>24/7 Expert Support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0060b4]" />
                    <span>SOC 2 Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0060b4]" />
                    <span>DPDPA Ready</span>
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