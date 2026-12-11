import { CheckCircle2 } from "lucide-react";

const integrations = [
  "Microsoft 365 & Exchange Online",
  "Google Workspace",
  "Zimbra",
  "Any SMTP/POP3 compliant Mail Servers"
];

export function Integrations() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Decorative background elements */}
        <div className="absolute top-10 sm:top-20 right-0 w-56 h-56 sm:w-72 sm:h-72 bg-[#11a958]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-[#bad3c1]/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            {/* Top accent decoration */}
            <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
              <div className="w-6 sm:w-8 h-1 bg-[#11a958] rounded-full"></div>
              <div className="w-2 h-2 bg-[#11a958] rounded-full"></div>
              <div className="w-6 sm:w-8 h-1 bg-[#11a958] rounded-full"></div>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 font-bold leading-tight">
              Seamless Integration
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#726e6e] max-w-2xl mx-auto leading-relaxed">
              SpamFence integrates directly with your existing infrastructure
            </p>
          </div>
          
          {/* Integration cards grid */}
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-10 sm:mb-12">
            {integrations.map((integration, index) => (
              <div key={index} className="group relative bg-white border-2 border-[#11a958]/20 rounded-xl p-5 sm:p-6 hover:border-[#11a958]/50 hover:shadow-xl transition-all duration-150 overflow-hidden">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#11a958]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"></div>
                
                <div className="relative flex items-center gap-3 sm:gap-4">
                  {/* Enhanced checkmark icon */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#11a958] to-[#11a958]/80 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-150 flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  
                  <span className="text-base sm:text-lg text-gray-900 font-semibold leading-snug">{integration}</span>
                </div>
                
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#bad3c1]/20 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"></div>
              </div>
            ))}
          </div>
          
          {/* Enhanced deployment callout box */}
          <div className="relative bg-gradient-to-br from-white via-[#bad3c1]/10 to-white border-2 border-[#11a958] rounded-2xl p-6 sm:p-8 md:p-10 text-center shadow-2xl overflow-hidden">
            {/* Decorative geometric patterns */}
            <div className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-[#11a958]/5 rounded-full -translate-x-12 sm:-translate-x-16 -translate-y-12 sm:-translate-y-16 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-[#bad3c1]/10 rounded-full translate-x-12 sm:translate-x-16 translate-y-12 sm:translate-y-16 pointer-events-none"></div>
            
            {/* Top badge accent */}
            <div className="inline-block bg-[#11a958] text-white text-sm font-bold px-6 py-2 rounded-full mb-4 shadow-lg">
              FAST DEPLOYMENT
            </div>
            
            <p className="text-2xl text-gray-900 font-medium leading-relaxed relative z-10">
              <span className="text-[#11a958] font-bold">Deployment takes minutes</span> — with no MX record disruption or user reconfiguration.
            </p>
            
            {/* Bottom decorative dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-2 h-2 bg-[#11a958]/30 rounded-full"></div>
              <div className="w-2 h-2 bg-[#11a958]/50 rounded-full"></div>
              <div className="w-2 h-2 bg-[#11a958] rounded-full"></div>
              <div className="w-2 h-2 bg-[#11a958]/50 rounded-full"></div>
              <div className="w-2 h-2 bg-[#11a958]/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}