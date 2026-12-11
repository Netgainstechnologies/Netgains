import { AlertCircle, Mail, Building2, MessageSquare } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const threats = [
  {
    icon: Building2,
    title: "Compromised Salesforce or Google Workspace accounts",
    description: "Attackers hijack legitimate corporate accounts"
  },
  {
    icon: Mail,
    title: "Hijacked Microsoft 365 or Cisco mail servers",
    description: "Enterprise email systems turned into attack vectors"
  },
  {
    icon: MessageSquare,
    title: "Weaponized WhatsApp Business or Zoom notifications",
    description: "Trusted collaboration tools used for phishing"
  }
];

export function Problem() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#ee292c]/8 via-[#ee8880]/5 to-white rounded-3xl border-2 border-[#ee292c]/30 shadow-2xl p-5 sm:p-6 md:p-8 lg:p-12 relative overflow-hidden">
          {/* Decorative corner accent */}
          <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-[#ee292c]/10 rounded-bl-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-24 sm:h-24 bg-[#ee8880]/20 rounded-tr-full pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex items-start gap-3 sm:gap-4 mb-8 sm:mb-10">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#ee292c] to-[#ee292c]/90 rounded-2xl flex items-center justify-center shrink-0 shadow-xl border-2 border-[#ee292c]/20">
                <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 text-white" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 text-gray-900 font-bold leading-tight">
                  The Problem
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-[#726e6e] mb-4 sm:mb-6 leading-relaxed">
                  Even with <span className="text-[#ee292c] font-bold bg-[#ee292c]/10 px-2 py-1 rounded">SPF, DKIM, and DMARC</span> in place, 
                  sophisticated phishing attacks are still slipping through — because they originate 
                  from legitimate, trusted services like:
                </p>
              </div>
            </div>
            
            <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              {threats.map((threat, index) => (
                <Card key={index} className="border-2 border-[#ee8880]/50 bg-white/80 backdrop-blur-sm hover:border-[#ee292c] hover:shadow-xl hover:bg-white transition-all duration-150 group">
                  <CardContent className="pt-4 sm:pt-5 pb-4 sm:pb-5 px-4 sm:px-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#ee292c]/15 to-[#ee8880]/10 rounded-lg flex items-center justify-center shrink-0 border-2 border-[#ee292c]/30 group-hover:border-[#ee292c] group-hover:scale-110 transition-all duration-150 shadow-md">
                        <threat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#ee292c]" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg mb-2 text-gray-900 font-bold leading-tight">{threat.title}</h3>
                        <p className="text-sm sm:text-base text-[#726e6e] leading-relaxed">{threat.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="bg-white border-3 border-[#11a958] rounded-2xl p-5 sm:p-6 md:p-8 text-center shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#bad3c1]/10 to-transparent pointer-events-none"></div>
              <div className="relative z-10">
                <p className="text-base sm:text-lg md:text-xl mb-2 sm:mb-3">
                  <span className="text-[#726e6e]">Traditional gateways see these as </span>
                  <span className="text-[#11a958] font-bold text-lg sm:text-xl md:text-2xl">"safe."</span>
                </p>
                <p className="text-xl sm:text-2xl md:text-3xl text-[#ee292c] font-bold leading-tight">
                  ⚠️ SpamFence knows better.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}