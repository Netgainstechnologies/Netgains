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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Works with Your Email Platform
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              SpamFence AI DLP integrates seamlessly with your existing email infrastructure
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-10 sm:mb-12">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-3 bg-white border-2 border-[#C0D6E8] rounded-lg p-3 sm:p-4 hover:border-[#0060b4] transition-colors duration-150 shadow-sm">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0060b4] shrink-0" />
                <span className="text-sm sm:text-base md:text-lg text-gray-900">{integration}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-[#F9F2DD] border border-[#E9C874] rounded-xl p-6 sm:p-8 text-center shadow-lg">
            <p className="text-base sm:text-lg md:text-xl text-gray-900 leading-relaxed">
              <span className="font-semibold">Deployment takes minutes</span> — with no MX record disruption or user reconfiguration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}