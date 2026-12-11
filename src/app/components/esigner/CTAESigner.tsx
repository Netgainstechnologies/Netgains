import { Button } from "../ui/button";
import { ArrowRight, Phone } from "lucide-react";

interface CTAESignerProps {
  onNavigate?: (page: string) => void;
}

export function CTAESigner({ onNavigate }: CTAESignerProps) {
  return (
    <section className="py-16 sm:py-20 bg-[#EAF4FB]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-[#E5E7EB] p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1F2937] mb-4">
            Ready to Transform Your Contract Workflow?
          </h2>
          <p className="text-lg sm:text-xl text-[#6B7280] mb-8 max-w-2xl mx-auto">
            Join enterprises who trust NetGains eSigner.NET for secure, high-volume digital contract signing and delivery.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-[#1E88C8] hover:bg-[#176fa5] text-white shadow-md w-full sm:w-auto min-h-[48px]"
              onClick={() => onNavigate?.("contact?service=esigner")}
            >
              Schedule a Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-[#E5E7EB] text-[#1E88C8] hover:bg-[#EAF4FB] hover:text-[#1E88C8] hover:border-[#1E88C8] w-full sm:w-auto min-h-[48px] transition-all duration-150"
              onClick={() => onNavigate?.("contact?service=esigner")}
            >
              <Phone className="mr-2 w-5 h-5" />
              Talk to an Expert
            </Button>
          </div>

          <div className="mt-8 pt-8 border-t border-[#E5E7EB]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl sm:text-3xl text-[#1E88C8] mb-1">24/7</div>
                <div className="text-sm text-[#6B7280]">Support Available</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl text-[#1E88C8] mb-1">Free</div>
                <div className="text-sm text-[#6B7280]">Migration Assistance</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl text-[#8BC53F] mb-1">30 Days</div>
                <div className="text-sm text-[#6B7280]">Trial Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}