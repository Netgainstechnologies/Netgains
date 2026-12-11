import { CheckCircle2 } from "lucide-react";

const integrations = [
  "REST API",
  "SMTP Protocol",
  "Webhook Events",
  "Node.js SDK",
  "Python SDK",
  "PHP SDK",
  ".NET SDK",
  "Java SDK",
  "Zoho Integration",
  "Freshworks Integration",
  "Razorpay Webhooks",
  "Custom Integrations"
];

export function M3CIntegrations() {
  return (
    <section id="integrations" className="py-12 sm:py-16 lg:py-20 bg-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 leading-tight">
              Integrate in Minutes
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              Choose your preferred integration method with comprehensive documentation and SDKs
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-10 sm:mb-12">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-3 bg-white border-2 border-orange-100 rounded-lg p-3 sm:p-4 hover:border-orange-300 hover:shadow-md transition-all duration-150">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 shrink-0" />
                <span className="text-sm sm:text-base md:text-lg text-gray-900">{integration}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6 sm:p-8 text-center">
            <p className="text-base sm:text-lg md:text-xl text-gray-900 leading-relaxed">
              <span className="text-orange-600 font-medium">Get started in under 5 minutes</span> — with comprehensive API documentation and code samples.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}