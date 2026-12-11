import { Button } from "../ui/button";
import { Rocket, CircleCheck, ArrowRight } from "lucide-react";

interface CTAProps {
  onNavigate?: (page: string) => void;
}

export function CTA({
  onNavigate
}: CTAProps) {
  return (
    <section className="py-16 bg-[#E8F4FC]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-[#0060b4] rounded-full flex items-center justify-center">
                <Rocket className="w-10 h-10 text-white" />
              </div>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Ready to Eliminate DNS Downtime?
            </h2>
            
            {/* Subheading */}
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
              Join hundreds of enterprises who have eliminated DNS as a single point of failure. 
              Start your free 14-day trial today—no credit card required.
            </p>

            {/* Key Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <CircleCheck className="w-5 h-5 flex-shrink-0" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <CircleCheck className="w-5 h-5 flex-shrink-0" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <CircleCheck className="w-5 h-5 flex-shrink-0" />
                <span>Cancel anytime</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg"
                className="bg-[#0060b4] text-white hover:bg-[#004d94] shadow-xl hover:shadow-2xl transition-all text-lg px-8 py-6"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-[#0060b4] bg-white text-gray-900 shadow-lg text-lg px-8 py-6 hover:bg-white hover:text-[#0060b4] transition-all duration-200"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Contact Sales
              </Button>
            </div>

            {/* Trust Line */}
            <p className="mt-8 text-sm text-gray-600">
              Trusted by Fortune 500 companies and leading MSPs worldwide
            </p>
          </div>

          {/* Bottom Stats Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="text-3xl mb-2 text-gray-900">500+</div>
              <div className="text-sm text-gray-600">Customers</div>
            </div>
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="text-3xl mb-2 text-gray-900">50K+</div>
              <div className="text-sm text-gray-600">Domains</div>
            </div>
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="text-3xl mb-2 text-gray-900">99.99%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="text-3xl mb-2 text-gray-900">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}